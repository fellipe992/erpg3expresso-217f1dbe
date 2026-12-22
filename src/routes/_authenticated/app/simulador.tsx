import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Bike,
  Car,
  Clock,
  Fuel,
  Loader2,
  MapPinned,
  Plus,
  Route as RouteIcon,
  Save,
  Sparkles,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DecimalInput } from "@/components/ui/decimal-input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LocalInput } from "@/components/planejador/local-input";
import { MapaRota } from "@/components/planejador/mapa-rota";
import { ExportarSimulacaoPdfButton } from "@/components/planejador/exportar-simulacao-pdf";
import {
  DemonstrativoViagem,
  brl,
  calcularProvisao,
  num,
} from "@/components/viagem/demonstrativo-viagem";
import { cn } from "@/lib/utils";
import { useZonasRisco, avaliarRota, rotuloRisco, observacaoRisco, TIPOS_CARGA, NIVEIS } from "@/lib/zonas-risco";
import { aplicarOrdem, otimizarParadas } from "@/lib/otimizar-paradas";

export const Route = createFileRoute("/_authenticated/app/simulador")({
  head: () => ({
    meta: [
      { title: "Planejador de viagens — G3 Expresso" },
      {
        name: "description",
        content:
          "Calcule rota, distância, tempo, combustível e pedágios por eixo e veja o resultado financeiro da viagem antes de fechar o frete.",
      },
      { property: "og:title", content: "Planejador de viagens — G3 Expresso" },
      {
        property: "og:description",
        content: "Rota, pedágios por eixo, combustível e lucro estimado da viagem em uma tela.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PlanejadorPage,
});

type Trecho = { indice: number; de: string; para: string; km: number; minutos: number; pedagio: number };
type PracaRota = {
  chave: string;
  nome: string;
  concessionaria: string;
  rodovia: string;
  uf: string;
  freeFlow: boolean;
  valor: number;
  kmNaRota: number;
};
type Resultado = {
  km: number;
  minutos: number;
  polyline: string;
  pedagioTotal: number;
  pedagioFonte?: "base" | "google";
  pracas?: PracaRota[];
  trechos: Trecho[];
  fatorEixos: number;
  alternativas?: Alternativa[];
};
type Alternativa = {
  km: number;
  minutos: number;
  polyline: string;
  pedagioTotal: number;
  pedagioFonte?: "base" | "google";
  pracas?: PracaRota[];
  descricao: string;
  principal: boolean;
};

const VEICULOS = [
  { id: "moto", nome: "Moto", icon: Bike, eixos: 2 },
  { id: "carro", nome: "Carro", icon: Car, eixos: 2 },
  { id: "van", nome: "Van / Utilitário", icon: Car, eixos: 2 },
  { id: "caminhao", nome: "Caminhão", icon: Truck, eixos: 3 },
  { id: "carreta", nome: "Carreta", icon: Truck, eixos: 6 },
];

const formatarDuracao = (min: number) => {
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  return h > 0 ? `${h}h ${String(m).padStart(2, "0")}min` : `${m}min`;
};

const cidadeUf = (endereco: string) => {
  const partes = endereco.split(",").map((p) => p.trim());
  const uf = partes.find((p) => /^[A-Z]{2}$/.test(p.replace(/\s*-\s*Brasil$/i, "").trim()));
  const matchUf = endereco.match(/\b([A-Z]{2})\b(?!.*\b[A-Z]{2}\b)/);
  return { cidade: partes[0] ?? endereco, uf: (uf ?? matchUf?.[1] ?? "").slice(0, 2) };
};

function PlanejadorPage() {
  const { role } = useAuth();
  const isStaff = role === "administrador" || role === "gestor" || role === "financeiro";
  const queryClient = useQueryClient();

  const [origem, setOrigem] = useState("");
  const [destino, setDestino] = useState("");
  const [paradas, setParadas] = useState<string[]>([]);
  const [tipoRota, setTipoRota] = useState<"eficiente" | "curta" | "sem_pedagio">("eficiente");
  const [tipoVeiculo, setTipoVeiculo] = useState("carreta");
  const [eixos, setEixos] = useState(6);

  const [veiculoId, setVeiculoId] = useState("__none");
  const [consumo, setConsumo] = useState("2.5");
  const [precoDiesel, setPrecoDiesel] = useState("6.20");
  const [frete, setFrete] = useState("");
  const [comissaoPct, setComissaoPct] = useState("10");
  const [pedagioManual, setPedagioManual] = useState("");
  const [outros, setOutros] = useState("");
  const [manutKm, setManutKm] = useState("");
  const [pneusKm, setPneusKm] = useState("");

  const [otimizando, setOtimizando] = useState(false);
  const [resultadoApi, setResultadoApiRaw] = useState<Resultado | null>(null);
  const [opcao, setOpcao] = useState(0);
  const [tipoCarga, setTipoCarga] = useState("geral");
  const { data: zonas = [] } = useZonasRisco();
  const setResultado = (r: Resultado | null) => {
    setResultadoApiRaw(r);
    setOpcao(0);
  };
  const opcoes = useMemo(() => {
    if (!resultadoApi) return [];
    const alts: Alternativa[] = resultadoApi.alternativas?.length
      ? resultadoApi.alternativas
      : [{ km: resultadoApi.km, minutos: resultadoApi.minutos, polyline: resultadoApi.polyline, pedagioTotal: resultadoApi.pedagioTotal, descricao: "", principal: true }];
    const ordenadas = [...alts].sort((a, b) => Number(b.principal) - Number(a.principal));
    const avaliadas = ordenadas.map((a) => ({ ...a, risco: avaliarRota(a.polyline, zonas, tipoCarga) }));
    const menorRisco = Math.min(...avaliadas.map((a) => a.risco.nota));
    return avaliadas.map((a, i) => ({ ...a, maisSegura: a.risco.nota === menorRisco && avaliadas.length > 1 && avaliadas[0].risco.nota > menorRisco, idx: i }));
  }, [resultadoApi, zonas, tipoCarga]);
  // Sugere automaticamente a rota mais segura ao escolher a carga / recalcular.
  useEffect(() => {
    const i = opcoes.findIndex((o) => o.maisSegura);
    setOpcao(i >= 0 ? i : 0);
  }, [opcoes]);
  const resultado = useMemo<Resultado | null>(() => {
    if (!resultadoApi) return null;
    const o = opcoes[opcao];
    if (!o || o.principal) return resultadoApi;
    return {
      ...resultadoApi,
      km: o.km,
      minutos: o.minutos,
      polyline: o.polyline,
      pedagioTotal: o.pedagioFonte ? o.pedagioTotal : o.pedagioTotal || resultadoApi.pedagioTotal,
      ...(o.pedagioFonte ? { pedagioFonte: o.pedagioFonte, pracas: o.pracas ?? [] } : {}),
      trechos: [],
    };
  }, [resultadoApi, opcoes, opcao]);
  const [converterOpen, setConverterOpen] = useState(false);
  const [clienteId, setClienteId] = useState("__none");
  const [motoristaId, setMotoristaId] = useState("__none");
  const [dataSaida, setDataSaida] = useState("");

  const { data: veiculos = [] } = useQuery({
    queryKey: ["veiculos-provisao"],
    enabled: isStaff,
    queryFn: async () => {
      const { data } = await supabase
        .from("veiculos")
        .select("id, placa, modelo, tipo, provisao_manutencao_km, provisao_pneus_km")
        .eq("ativo", true)
        .order("placa");
      return data ?? [];
    },
  });

  const { data: clientes = [] } = useQuery({
    queryKey: ["clientes-planejador"],
    enabled: isStaff,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("clientes")
        .select("id, razao_social, nome_fantasia, ativo")
        .order("razao_social", { ascending: true });
      if (error) {
        toast.error("Não foi possível carregar os clientes.");
        throw error;
      }
      return (data ?? []).filter((c) => c.ativo !== false);
    },
  });


  const { data: motoristas = [] } = useQuery({
    queryKey: ["motoristas-planejador"],
    enabled: isStaff,
    queryFn: async () => {
      const { data } = await supabase.from("motoristas").select("id, nome").eq("ativo", true).order("nome");
      return data ?? [];
    },
  });

  const { data: historico = [] } = useQuery({
    queryKey: ["simulacoes-viagem"],
    enabled: isStaff,
    queryFn: async () => {
      const { data } = await supabase
        .from("simulacoes_viagem")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(20);
      return data ?? [];
    },
  });

  useEffect(() => {
    const v = veiculos.find((x: any) => x.id === veiculoId) as any;
    if (!v) return;
    setManutKm(v.provisao_manutencao_km ? String(v.provisao_manutencao_km) : "");
    setPneusKm(v.provisao_pneus_km ? String(v.provisao_pneus_km) : "");
  }, [veiculoId, veiculos]);

  const pontos = useMemo(
    () => [origem, ...paradas, destino].map((p) => p.trim()).filter(Boolean),
    [origem, paradas, destino],
  );

  /** Reordena as paradas na melhor sequência (mesma otimização do roteirizador). */
  const otimizarRota = async () => {
    setOtimizando(true);
    try {
      const { ordem, km, minutos } = await otimizarParadas({ origem, destino, paradas });
      setParadas(aplicarOrdem(paradas, ordem));
      toast.success("Paradas otimizadas", {
        description: `${km.toFixed(0)} km · ${formatarDuracao(minutos)} na melhor sequência.`,
      });
    } catch (e) {
      toast.error("Não foi possível otimizar", { description: (e as Error).message });
    } finally {
      setOtimizando(false);
    }
  };

  const calcular = useMutation({
    mutationFn: async () => {
      if (pontos.length < 2) throw new Error("Informe origem e destino.");
      const { data } = await supabase.auth.getSession();
      const res = await fetch("/api/planejador-rota", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(data.session?.access_token
            ? { Authorization: `Bearer ${data.session.access_token}` }
            : {}),
        },
        body: JSON.stringify({ pontos, tipoRota, eixos, tipoVeiculo }),
      });
      if (!res.ok) throw new Error((await res.text()) || "Falha ao calcular a rota");
      return (await res.json()) as Resultado;
    },
    onSuccess: (r) => {
      setResultado(r);
      setPedagioManual("");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const km = resultado?.km ?? 0;
  const litros = num(consumo) > 0 && km > 0 ? km / num(consumo) : 0;
  const custoCombustivel = litros * num(precoDiesel);
  const pedagio = pedagioManual.trim() !== "" ? num(pedagioManual) : (resultado?.pedagioTotal ?? 0);
  const receita = num(frete);
  const comissao = (receita * num(comissaoPct)) / 100;

  const custos = {
    receita,
    combustivel: custoCombustivel,
    pedagio,
    comissao,
    provisaoManutencao: calcularProvisao(km || null, manutKm),
    provisaoPneus: calcularProvisao(km || null, pneusKm),
    outros: num(outros),
    km: km || null,
  };
  const custoTotal =
    custos.combustivel +
    custos.pedagio +
    custos.comissao +
    custos.provisaoManutencao +
    custos.provisaoPneus +
    custos.outros;
  const lucro = receita - custoTotal;

  const salvar = useMutation({
    mutationFn: async () => {
      if (!resultado) throw new Error("Calcule a rota antes de salvar.");
      const { data: userData } = await supabase.auth.getUser();
      const { error } = await supabase.from("simulacoes_viagem").insert({
        nome: `${origem} → ${destino}`,
        origem,
        destino,
        paradas,
        tipo_veiculo: tipoVeiculo,
        eixos,
        tipo_rota: tipoRota,
        consumo_km_l: num(consumo) || null,
        preco_combustivel: num(precoDiesel) || null,
        distancia_km: resultado.km,
        duracao_min: resultado.minutos,
        litros,
        custo_combustivel: custoCombustivel,
        custo_pedagios: pedagio,
        valor_frete: receita || null,
        comissao_percentual: num(comissaoPct) || null,
        comissao_valor: comissao,
        provisao_manutencao_km: num(manutKm) || null,
        provisao_pneus_km: num(pneusKm) || null,
        custo_total: custoTotal,
        lucro,
        margem: receita > 0 ? (lucro / receita) * 100 : null,
        polyline: resultado.polyline,
        veiculo_id: veiculoId === "__none" ? null : veiculoId,
        created_by: userData.user?.id ?? null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Simulação salva no histórico.");
      queryClient.invalidateQueries({ queryKey: ["simulacoes-viagem"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const excluir = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("simulacoes_viagem").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["simulacoes-viagem"] }),
    onError: (e: Error) => toast.error(e.message),
  });

  const converter = useMutation({
    mutationFn: async () => {
      if (!resultado) throw new Error("Calcule a rota antes de converter.");
      const o = cidadeUf(origem);
      const d = cidadeUf(destino);
      const { data: userData } = await supabase.auth.getUser();
      const { data, error } = await supabase
        .from("viagens")
        .insert({
          cliente_id: clienteId === "__none" ? null : clienteId,
          motorista_id: motoristaId === "__none" ? null : motoristaId,
          veiculo_id: veiculoId === "__none" ? null : veiculoId,
          origem_cidade: o.cidade,
          origem_uf: o.uf || null,
          destino_cidade: d.cidade,
          destino_uf: d.uf || null,
          data_prevista_saida: dataSaida || null,
          valor_frete: receita || null,
          comissao_percentual: num(comissaoPct) || null,
          comissao_valor: comissao || null,
          provisao_manutencao_km: num(manutKm) || null,
          provisao_pneus_km: num(pneusKm) || null,
          pedagio_estimado: pedagio || null,
          outros_custos_estimados: num(outros) || null,
          distancia_estimada_km: resultado.km || null,
          status: "planejada" as const,
          created_by: userData.user?.id ?? null,
          observacoes: [
            `Planejada pelo Planejador Inteligente.`,
            `Distância: ${resultado.km.toFixed(0)} km · Tempo: ${formatarDuracao(resultado.minutos)}`,
            paradas.length ? `Paradas: ${paradas.join(" | ")}` : null,
            `Combustível estimado: ${litros.toFixed(0)} L · Pedágios: ${eixos} eixos`,
            opcoes[opcao]
              ? observacaoRisco(opcoes[opcao].risco, {
                  descricao: opcoes[opcao].descricao,
                  tipoCarga,
                  sugerida: !!opcoes[opcao].maisSegura,
                })
              : null,
          ]
            .filter(Boolean)
            .join("\n"),
        })

        .select("id")
        .single();
      if (error) throw error;
      const viagemId = data.id as string;

      // Gera o roteiro do motorista com as paradas na sequência planejada.
      const roteiro = [...paradas.map((p) => p.trim()).filter(Boolean), destino.trim()].filter(Boolean);
      if (roteiro.length) {
        const { error: erroParadas } = await supabase.from("viagem_paradas").insert(
          roteiro.map((endereco, i) => ({ viagem_id: viagemId, ordem: i + 1, endereco })),
        );
        if (erroParadas) throw erroParadas;
      }
      return viagemId;
    },
    onSuccess: () => {
      toast.success("Viagem criada com status planejada.");
      setConverterOpen(false);
      queryClient.invalidateQueries({ queryKey: ["viagens"] });
      queryClient.invalidateQueries({ queryKey: ["viagem-paradas"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  if (!isStaff) {
    return (
      <div className="mx-auto max-w-2xl p-6">
        <Card className="p-8 text-center text-sm text-muted-foreground">Acesso restrito.</Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-5 p-4 md:p-8">
      <div className="flex items-center gap-3">
        <RouteIcon className="size-6 text-brand" />
        <div>
          <h1 className="font-display text-xl font-bold md:text-2xl">Planejador de viagens</h1>
          <p className="text-xs text-muted-foreground">
            Rota, distância, tempo, combustível e pedágios por eixo com resultado financeiro imediato.
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[380px_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">

          <Card className="space-y-4 p-4">
            <div className="space-y-2">
              <Label className="text-xs">Origem</Label>
              <LocalInput value={origem} onChange={setOrigem} placeholder="Cidade, endereço ou CEP" />
            </div>

            {paradas.map((p, i) => (
              <div key={i} className="space-y-2">
                <Label className="text-xs">Parada {i + 1}</Label>
                <div className="flex gap-2">
                  <LocalInput
                    className="flex-1"
                    value={p}
                    onChange={(v) => setParadas((atual) => atual.map((x, idx) => (idx === i ? v : x)))}
                    placeholder="Ponto intermediário"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Remover parada ${i + 1}`}
                    onClick={() => setParadas((atual) => atual.filter((_, idx) => idx !== i))}
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setParadas((atual) => [...atual, ""])}
              >
                <Plus className="mr-1 size-4" /> Adicionar parada
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={otimizando || paradas.length < 2}
                onClick={otimizarRota}
              >
                {otimizando ? <Loader2 className="mr-1 size-4 animate-spin" /> : <Sparkles className="mr-1 size-4" />}
                Otimizar rota
              </Button>
            </div>

            <div className="space-y-2">
              <Label className="text-xs">Destino</Label>
              <LocalInput value={destino} onChange={setDestino} placeholder="Cidade, endereço ou CEP" />
            </div>

            <div className="space-y-2">
              <Label className="text-xs">Tipo de veículo</Label>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {VEICULOS.map((v) => {
                  const Icon = v.icon;
                  const ativo = tipoVeiculo === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      title={v.nome}
                      aria-pressed={ativo}
                      onClick={() => {
                        setTipoVeiculo(v.id);
                        setEixos(v.eixos);
                      }}
                      className={cn(
                        "flex min-w-0 flex-col items-center gap-1 rounded-lg border p-2 text-[10px] transition",
                        ativo
                          ? "border-brand bg-brand-subtle text-brand"
                          : "border-border text-muted-foreground hover:border-brand/50",
                      )}
                    >
                      <Icon className="size-5 shrink-0" />
                      <span className="w-full truncate text-center">{v.nome.split(" ")[0]}</span>

                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs">Eixos (define a tarifa do pedágio)</Label>
              <div className="flex flex-wrap gap-1.5">
                {[2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={eixos === n}
                    onClick={() => setEixos(n)}
                    className={cn(
                      "size-9 rounded-md border text-sm font-semibold transition",
                      eixos === n
                        ? "border-brand bg-brand text-brand-foreground"
                        : "border-border text-muted-foreground hover:border-brand/50",
                    )}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Campo label="Tipo de rota">
                <Select value={tipoRota} onValueChange={(v) => setTipoRota(v as typeof tipoRota)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="eficiente">Mais eficiente</SelectItem>
                    <SelectItem value="curta">Menor distância</SelectItem>
                    <SelectItem value="sem_pedagio">Evitar pedágios</SelectItem>
                  </SelectContent>
                </Select>
              </Campo>
              <Campo label="Tipo de carga (risco)">
                <Select value={tipoCarga} onValueChange={setTipoCarga}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(TIPOS_CARGA).map(([k, v]) => (
                      <SelectItem key={k} value={k}>{v.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Campo>
              <Campo label="Veículo do ERP (provisões)">
                <Select value={veiculoId} onValueChange={setVeiculoId}>
                  <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__none">Sem veículo</SelectItem>
                    {veiculos.map((v: any) => (
                      <SelectItem key={v.id} value={v.id}>
                        {v.placa} · {v.modelo}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Campo>
              <Campo label="Consumo médio (km/l)">
                <DecimalInput decimais={1} value={consumo} onChange={setConsumo} />
              </Campo>
              <Campo label="Preço do combustível (R$/l)">
                <DecimalInput decimais={2} value={precoDiesel} onChange={setPrecoDiesel} />
              </Campo>
            </div>

            <Button
              className="w-full"
              onClick={() => calcular.mutate()}
              disabled={calcular.isPending || pontos.length < 2}
            >
              {calcular.isPending ? <Loader2 className="mr-2 size-4 animate-spin" /> : <MapPinned className="mr-2 size-4" />}
              Calcular rota
            </Button>
          </Card>

          <Card className="space-y-3 p-4">
            <p className="text-sm font-semibold">Dados financeiros da viagem</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Campo label="Valor do frete (R$)">
                <DecimalInput decimais={2} value={frete} onChange={setFrete} />
              </Campo>
              <Campo label="Comissão do motorista (%)">
                <DecimalInput decimais={1} value={comissaoPct} onChange={setComissaoPct} />
              </Campo>
              <Campo label="Pedágios (R$) — ajuste manual">
                <DecimalInput decimais={2} placeholder={resultado ? resultado.pedagioTotal.toFixed(2) : "Calculado pela rota"}
                  value={pedagioManual} onChange={setPedagioManual} />
              </Campo>
              <Campo label="Outros custos (R$)">
                <DecimalInput decimais={2} value={outros} onChange={setOutros} />
              </Campo>
              <Campo label="Provisão manutenção (R$/km)">
                <DecimalInput decimais={2} value={manutKm} onChange={setManutKm} />
              </Campo>
              <Campo label="Provisão pneus (R$/km)">
                <DecimalInput decimais={2} value={pneusKm} onChange={setPneusKm} />
              </Campo>
            </div>
            <p className="text-xs text-muted-foreground">
              Provisionamentos vazios ou zerados não entram no cálculo.
            </p>
          </Card>
        </div>

        <div className="min-w-0 space-y-4">
          <MapaRota polyline={resultado?.polyline ?? ""} pontos={pontos} zonas={zonas} />

          {opcoes.length > 0 && (
            <Card className="space-y-2 p-4">
              <p className="text-sm font-semibold">Rotas e risco</p>
              {opcoes[0].risco.temVermelha && (TIPOS_CARGA[tipoCarga]?.peso ?? 1) >= 1.5 && (
                <p className="rounded-md bg-destructive/10 p-2 text-xs text-destructive">
                  A rota mais eficiente passa por zona vermelha e a carga é visada. Prefira a rota mais segura ou programe escolta.
                </p>
              )}
              <div className="grid gap-2 sm:grid-cols-2">
                {opcoes.map((o, i) => {
                  const r = rotuloRisco(o.risco.nota);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setOpcao(i)}
                      className={cn(
                        "rounded-lg border p-3 text-left text-sm transition",
                        opcao === i ? "border-brand bg-brand/5" : "border-border/60 hover:bg-muted/50",
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold">{o.principal ? "Mais eficiente" : `Alternativa ${i}`}</span>
                        {o.maisSegura && <Badge variant="outline">Mais segura · sugerida</Badge>}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {o.km.toFixed(0)} km · {formatarDuracao(o.minutos)}
                        {o.descricao ? ` · via ${o.descricao}` : ""}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs">
                        <span className="size-2.5 rounded-full" style={{ background: r.cor }} />
                        Risco {r.label.toLowerCase()} ({o.risco.nota} pts)
                      </p>
                      {o.risco.zonas.length > 0 && (
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          Passa por: {o.risco.zonas.slice(0, 3).map((z) => `${z.nome} (${NIVEIS[z.nivel].label})`).join("; ")}
                          {o.risco.zonas.length > 3 ? ` e +${o.risco.zonas.length - 3}` : ""}
                        </p>
                      )}
                      {o.risco.trechos.length > 0 && (
                        <ul className="mt-2 space-y-0.5 text-[11px]">
                          {o.risco.trechos.slice(0, 6).map((t, k) => (
                            <li key={k} className="flex items-center gap-1.5">
                              <span className="size-2 shrink-0 rounded-full" style={{ background: NIVEIS[t.zona.nivel].cor }} />
                              <span className="min-w-0 truncate">km {t.kmInicio.toFixed(0)}–{(t.kmInicio + t.km).toFixed(0)} · {t.zona.nome}</span>
                            </li>
                          ))}
                          {o.risco.trechos.length > 6 && <li className="text-muted-foreground">+{o.risco.trechos.length - 6} trechos</li>}
                        </ul>
                      )}
                    </button>
                  );
                })}
              </div>
              {opcoes.length === 1 && (
                <p className="text-xs text-muted-foreground">
                  O Google só sugere rotas alternativas sem paradas intermediárias.
                </p>
              )}
            </Card>
          )}

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Indicador icon={RouteIcon} label="Distância" valor={km ? `${km.toFixed(0)} km` : "—"} />
            <Indicador
              icon={Clock}
              label="Tempo estimado"
              valor={resultado ? formatarDuracao(resultado.minutos) : "—"}
            />
            <Indicador
              icon={Fuel}
              label="Combustível"
              valor={litros ? `${litros.toFixed(0)} L` : "—"}
              sub={litros ? brl(custoCombustivel) : undefined}
            />
            <Indicador
              icon={MapPinned}
              label={`Pedágios (${eixos} eixos)`}
              valor={resultado ? brl(pedagio) : "—"}
              sub={
                pedagioManual.trim() !== ""
                  ? "Ajuste manual"
                  : resultado?.pedagioFonte === "base"
                    ? `${resultado.pracas?.length ?? 0} praças/pórticos no trajeto`
                    : "Estimativa do Google"
              }
            />
          </div>

          {resultado?.pedagioFonte === "base" && (resultado.pracas?.length ?? 0) > 0 && (
            <Card className="p-4">
              <details>
                <summary className="cursor-pointer text-sm font-semibold">
                  Pedágios no trajeto ({resultado.pracas!.length}) — {brl(resultado.pedagioTotal)}
                </summary>
                <div className="mt-2 divide-y divide-border/60">
                  {resultado.pracas!.map((p, i) => (
                    <div key={`${p.chave}-${i}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2 text-sm">
                      <span className="min-w-0">
                        <span className="block truncate">
                          {p.nome}
                          {p.freeFlow && <Badge variant="outline" className="ml-2">Free flow</Badge>}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          km {p.kmNaRota.toFixed(0)} da rota · {[p.rodovia, p.uf, p.concessionaria].filter(Boolean).join(" · ")}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono tabular-nums">{brl(p.valor)}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Tarifas cheias para {eixos} eixos, sem desconto de tag. Fontes: tabelas da ANTT e © OpenStreetMap.
                  Confira os valores em rotas novas e ajuste no campo de pedágio se precisar.
                </p>
              </details>
            </Card>
          )}

          {resultado && resultado.trechos.length > 1 && (
            <Card className="p-4">
              <p className="mb-2 text-sm font-semibold">Trechos da rota</p>
              <div className="divide-y divide-border/60">
                {resultado.trechos.map((t) => (
                  <div key={t.indice} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <span className="min-w-0 flex-1 truncate text-muted-foreground">
                      {t.de} → {t.para}
                    </span>
                    <span className="font-mono tabular-nums">{t.km.toFixed(0)} km</span>
                    <span className="font-mono tabular-nums text-muted-foreground">
                      {formatarDuracao(t.minutos)}
                    </span>
                    <span className="font-mono tabular-nums">{brl(t.pedagio)}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}

          <div>
            <h2 className="mb-2 font-display text-lg font-bold">Demonstrativo financeiro</h2>
            <DemonstrativoViagem custos={custos} />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => salvar.mutate()} disabled={!resultado || salvar.isPending}>
              <Save className="mr-2 size-4" /> Salvar simulação
            </Button>
            <Button onClick={() => setConverterOpen(true)} disabled={!resultado}>
              <Truck className="mr-2 size-4" /> Converter em viagem
            </Button>
            {resultado && (
              <ExportarSimulacaoPdfButton
                info={{
                  origem,
                  destino,
                  paradas,
                  veiculo: VEICULOS.find((v) => v.id === tipoVeiculo)?.nome ?? tipoVeiculo,
                  duracao: formatarDuracao(resultado.minutos),
                  polyline: resultado.polyline,
                }}
                custos={custos}
              />
            )}
          </div>

          <Card className="p-4">
            <p className="mb-2 text-sm font-semibold">Histórico de simulações</p>
            {historico.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">Nenhuma simulação salva ainda.</p>
            ) : (
              <div className="divide-y divide-border/60">
                {historico.map((s: any) => (
                  <div key={s.id} className="flex items-center gap-3 py-2 text-sm">
                    <button
                      type="button"
                      className="min-w-0 flex-1 text-left"
                      onClick={() => {
                        setOrigem(s.origem);
                        setDestino(s.destino);
                        setParadas(Array.isArray(s.paradas) ? (s.paradas as string[]) : []);
                        setTipoVeiculo(s.tipo_veiculo);
                        setEixos(s.eixos);
                        setTipoRota(s.tipo_rota);
                        setConsumo(s.consumo_km_l ? String(s.consumo_km_l) : "");
                        setPrecoDiesel(s.preco_combustivel ? String(s.preco_combustivel) : "");
                        setFrete(s.valor_frete ? String(s.valor_frete) : "");
                        setComissaoPct(s.comissao_percentual ? String(s.comissao_percentual) : "0");
                        setManutKm(s.provisao_manutencao_km ? String(s.provisao_manutencao_km) : "");
                        setPneusKm(s.provisao_pneus_km ? String(s.provisao_pneus_km) : "");
                        setPedagioManual(s.custo_pedagios ? String(s.custo_pedagios) : "");
                        setResultado({
                          km: Number(s.distancia_km ?? 0),
                          minutos: Number(s.duracao_min ?? 0),
                          polyline: s.polyline ?? "",
                          pedagioTotal: Number(s.custo_pedagios ?? 0),
                          trechos: [],
                          fatorEixos: 1,
                        });
                      }}
                    >
                      <span className="block truncate font-medium">{s.nome ?? `${s.origem} → ${s.destino}`}</span>
                      <span className="text-xs text-muted-foreground">
                        {Number(s.distancia_km ?? 0).toFixed(0)} km · {brl(Number(s.lucro ?? 0))} de lucro
                      </span>
                    </button>
                    <Badge variant="outline">{s.eixos} eixos</Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Excluir simulação"
                      onClick={() => excluir.mutate(s.id)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      <Dialog open={converterOpen} onOpenChange={setConverterOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Converter em viagem</DialogTitle>
            <DialogDescription>
              Cria uma viagem planejada com a rota, o frete e os custos estimados nas observações.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Campo label="Cliente">
              <Select value={clienteId} onValueChange={setClienteId}>
                <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none">Sem cliente</SelectItem>
                  {clientes.map((c: any) => (
                    <SelectItem key={c.id} value={c.id}>{c.nome_fantasia || c.razao_social}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Campo>
            <Campo label="Motorista">
              <Select value={motoristaId} onValueChange={setMotoristaId}>
                <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none">Sem motorista</SelectItem>
                  {motoristas.map((m: any) => (
                    <SelectItem key={m.id} value={m.id}>{m.nome}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Campo>
            <Campo label="Veículo">
              <Select value={veiculoId} onValueChange={setVeiculoId}>
                <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none">Sem veículo</SelectItem>
                  {veiculos.map((v: any) => (
                    <SelectItem key={v.id} value={v.id}>{v.placa} · {v.modelo}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Campo>
            <Campo label="Saída prevista">
              <Input type="datetime-local" value={dataSaida} onChange={(e) => setDataSaida(e.target.value)} />
            </Campo>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConverterOpen(false)}>Cancelar</Button>
            <Button onClick={() => converter.mutate()} disabled={converter.isPending}>
              {converter.isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
              Criar viagem
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Campo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      {children}
    </div>
  );
}

function Indicador({
  icon: Icon,
  label,
  valor,
  sub,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  valor: string;
  sub?: string;
}) {
  return (
    <Card className="p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
        <Icon className="size-4 text-brand" />
      </div>
      <div className="mt-1 font-display text-lg font-bold">{valor}</div>
      {sub && <div className="text-xs text-muted-foreground">{sub}</div>}
    </Card>
  );
}
