import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import {
  decodificarPolyline,
  pedagiosNoTrajeto,
  somarPedagios,
  type PracaNoTrajeto,
  type PracaPedagio,
} from "@/lib/pedagios";

const bodySchema = z.object({
  pontos: z.array(z.string().min(2).max(300)).min(2).max(30),
  tipoRota: z.enum(["eficiente", "curta", "sem_pedagio"]).default("eficiente"),
  eixos: z.number().int().min(2).max(9).default(6),
  tipoVeiculo: z.string().max(30).default("caminhao"),
});

const COORD_RE = /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/;

function toWaypoint(valor: string) {
  const m = COORD_RE.exec(valor);
  if (m) {
    return { location: { latLng: { latitude: Number(m[1]), longitude: Number(m[2]) } } };
  }
  return { address: valor };
}

type Money = { units?: string; nanos?: number } | undefined;

const toNumber = (p: Money) => (p ? Number(p.units ?? 0) + (p.nanos ?? 0) / 1e9 : 0);

const COLUNAS_PRACA =
  "chave, grupo, nome, concessionaria, rodovia, uf, tipo, latitude, longitude, direcao, raio_m, tarifa_passeio, tarifa_moto, tarifa_eixo, tarifa_comercial_fixa, tarifa_data";

/** Estimativa do Google (reserva quando a base própria não acha praça): tarifa de passeio × eixos. */
function fatorEixos(tipoVeiculo: string, eixos: number) {
  if (tipoVeiculo === "moto") return 0.5;
  if (tipoVeiculo === "carro" || tipoVeiculo === "van") return Math.max(1, eixos / 2);
  return eixos / 2;
}

export const Route = createFileRoute("/api/planejador-rota")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authHeader =
          request.headers.get("Authorization") || request.headers.get("authorization");
        const token = authHeader?.toLowerCase().startsWith("bearer ")
          ? authHeader.slice(7).trim()
          : "";
        if (!token) return new Response("Unauthorized", { status: 401 });

        const supabaseUrl = process.env.SUPABASE_URL;
        const supabasePublishable = process.env.SUPABASE_PUBLISHABLE_KEY;
        if (!supabaseUrl || !supabasePublishable)
          return new Response("Server misconfigured", { status: 500 });

        const supabase = createClient(supabaseUrl, supabasePublishable, {
          auth: { persistSession: false, autoRefreshToken: false },
          global: { headers: { Authorization: `Bearer ${token}` } },
        });
        const { data: userData, error: userErr } = await supabase.auth.getUser(token);
        if (userErr || !userData?.user) return new Response("Unauthorized", { status: 401 });

        let parsed;
        try {
          parsed = bodySchema.parse(await request.json());
        } catch {
          return new Response("Dados inválidos", { status: 400 });
        }

        const lovableKey = process.env.LOVABLE_API_KEY;
        const connectionKey = process.env.GOOGLE_MAPS_API_KEY;
        if (!lovableKey || !connectionKey)
          return new Response("Google Maps não configurado no backend", { status: 500 });

        const pontos = parsed.pontos;
        const body = {
          origin: toWaypoint(pontos[0]!),
          destination: toWaypoint(pontos[pontos.length - 1]!),
          intermediates: pontos.slice(1, -1).map((p) => toWaypoint(p)),
          travelMode: "DRIVE",
          routingPreference: "TRAFFIC_AWARE",
          computeAlternativeRoutes: pontos.length === 2,
          extraComputations: ["TOLLS"],
          routeModifiers: {
            avoidTolls: parsed.tipoRota === "sem_pedagio",
            vehicleInfo: { emissionType: "DIESEL" },
          },
          languageCode: "pt-BR",
          regionCode: "BR",
          units: "METRIC",
        };

        const response = await fetch(
          "https://connector-gateway.lovable.dev/google_maps/routes/directions/v2:computeRoutes",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${lovableKey}`,
              "X-Connection-Api-Key": connectionKey,
              "Content-Type": "application/json",
              "X-Goog-FieldMask":
                "routes.distanceMeters,routes.duration,routes.polyline.encodedPolyline,routes.viewport,routes.description,routes.travelAdvisory.tollInfo,routes.legs.distanceMeters,routes.legs.duration,routes.legs.polyline.encodedPolyline,routes.legs.travelAdvisory.tollInfo",
            },
            body: JSON.stringify(body),
          },
        );

        if (!response.ok) {
          const text = await response.text();
          console.error(`Routes API falhou [${response.status}]: ${text}`);
          return new Response(`Falha ao calcular a rota [${response.status}]: ${text}`, {
            status: response.status,
          });
        }

        const json = (await response.json()) as { routes?: any[] };
        const rotas = json.routes ?? [];
        if (!rotas.length) return new Response("Nenhuma rota encontrada", { status: 404 });

        const rota =
          parsed.tipoRota === "curta"
            ? rotas.reduce((a, b) => (b.distanceMeters < a.distanceMeters ? b : a))
            : rotas[0];

        // Base própria de praças e pórticos (falha na leitura = segue só com a estimativa do Google).
        const pracas: PracaPedagio[] = [];
        for (let de = 0; ; de += 1000) {
          const { data, error } = await supabase
            .from("pracas_pedagio")
            .select(COLUNAS_PRACA)
            .eq("ativo", true)
            .order("chave")
            .range(de, de + 999);
          if (error) {
            console.error(`Leitura de pracas_pedagio falhou: ${error.message}`);
            pracas.length = 0;
            break;
          }
          pracas.push(...((data ?? []) as PracaPedagio[]));
          if (!data || data.length < 1000) break;
        }

        const fator = fatorEixos(parsed.tipoVeiculo, parsed.eixos);
        const googleDe = (o: any) => toNumber(o?.travelAdvisory?.tollInfo?.estimatedPrice?.[0] as Money) * fator;
        const semPedagio = parsed.tipoRota === "sem_pedagio";

        /** Pedágio de uma rota: praças da base no traçado; sem nenhuma, a estimativa do Google. */
        const pedagioDaRota = (r: any) => {
          const porTrecho: PracaNoTrajeto[][] = [];
          let kmAcumulado = 0;
          const trechosRota: any[] = r.legs ?? [];
          for (const leg of trechosRota) {
            const enc = leg.polyline?.encodedPolyline as string | undefined;
            porTrecho.push(
              enc && !semPedagio
                ? pedagiosNoTrajeto(decodificarPolyline(enc), pracas, parsed.tipoVeiculo, parsed.eixos, kmAcumulado)
                : [],
            );
            kmAcumulado += (leg.distanceMeters ?? 0) / 1000;
          }
          const lista = porTrecho.flat();
          const google = googleDe(r) || trechosRota.reduce((s: number, l: any) => s + googleDe(l), 0);
          const usaBase = lista.length > 0;
          return {
            porTrecho,
            lista,
            google,
            fonte: (usaBase ? "base" : "google") as "base" | "google",
            total: usaBase ? somarPedagios(lista) : google,
          };
        };

        const ped = pedagioDaRota(rota);
        const legs = (rota.legs ?? []).map((leg: any, i: number) => ({
          indice: i,
          de: pontos[i],
          para: pontos[i + 1],
          km: (leg.distanceMeters ?? 0) / 1000,
          minutos: Math.round(Number(String(leg.duration ?? "0s").replace("s", "")) / 60),
          pedagio: ped.fonte === "base" ? somarPedagios(ped.porTrecho[i] ?? []) : googleDe(leg),
        }));

        const pedagioTotal = ped.total;

        return Response.json(
          {
            km: (rota.distanceMeters ?? 0) / 1000,
            minutos: Math.round(Number(String(rota.duration ?? "0s").replace("s", "")) / 60),
            polyline: rota.polyline?.encodedPolyline ?? "",
            viewport: rota.viewport ?? null,
            pedagioTotal,
            pedagioFonte: ped.fonte,
            pedagioGoogle: ped.google,
            pracas: ped.lista,
            trechos: legs,
            fatorEixos: fator,
            alternativas: rotas.map((r: any) => {
              const alt = r === rota ? ped : pedagioDaRota(r);
              return {
                km: (r.distanceMeters ?? 0) / 1000,
                minutos: Math.round(Number(String(r.duration ?? "0s").replace("s", "")) / 60),
                polyline: r.polyline?.encodedPolyline ?? "",
                pedagioTotal: alt.total,
                pedagioFonte: alt.fonte,
                pracas: alt.lista,
                descricao: r.description ?? "",
                principal: r === rota,
              };
            }),
          },
          { headers: { "Cache-Control": "no-store" } },
        );
      },
    },
  },
});
