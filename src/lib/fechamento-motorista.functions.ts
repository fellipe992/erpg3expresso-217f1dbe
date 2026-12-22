import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { ComplementoFechamentoMotorista } from "@/lib/motorista-financeiro";

const faixaRotulo = (f: { km_min: number; km_max: number; descricao: string | null }) =>
  f.descricao?.trim() || `${f.km_min} a ${f.km_max} km`;

/**
 * Dados do relatório de fechamento que o motorista não lê direto (placa de veículos
 * anteriores, raio e descrição dos ajustes). Só responde para um fechamento de motorista
 * que o próprio usuário enxerga, e nunca devolve valores do cliente.
 */
export const complementoFechamentoMotorista = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ fechamentoId: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }): Promise<ComplementoFechamentoMotorista> => {
    // Leitura com as permissões do usuário: motorista só encontra o próprio fechamento.
    const { data: fech, error } = await context.supabase
      .from("fechamentos")
      .select("id")
      .eq("id", data.fechamentoId)
      .eq("tipo", "motorista")
      .maybeSingle();
    if (error) throw new Error("Não foi possível carregar o fechamento.");
    if (!fech) throw new Error("Fechamento não encontrado.");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: itens, error: e1 } = await supabaseAdmin
      .from("fechamento_viagens")
      .select("viagem_id, viagem:viagens(frete_faixa_id, veiculo:veiculos(placa, tipo, tipologia_id))")
      .eq("fechamento_id", fech.id)
      .eq("tipo", "motorista");
    if (e1) throw new Error("Não foi possível carregar as viagens do fechamento.");

    const viagemIds = (itens ?? []).map((i) => String(i.viagem_id));
    const [ajRes, tipRes, faixaRes] = await Promise.all([
      viagemIds.length
        ? supabaseAdmin
            .from("viagem_ajustes")
            .select("id, viagem_id, tipo, descricao, valor_motorista")
            .in("viagem_id", viagemIds)
            // Ajuste cobrado só do cliente não é do motorista: nem a descrição sai daqui.
            .gt("valor_motorista", 0)
        : Promise.resolve({ data: [] as never[], error: null }),
      supabaseAdmin.from("tipologias_veiculo").select("id, codigo, nome"),
      supabaseAdmin.from("frete_faixas").select("id, km_min, km_max, descricao"),
    ]);
    if (ajRes.error || tipRes.error || faixaRes.error) {
      throw new Error("Não foi possível carregar os detalhes do fechamento.");
    }

    const tipoNome = new Map<string, string>();
    const tipoPorCodigo = new Map<string, string>();
    for (const t of tipRes.data ?? []) {
      tipoNome.set(String(t.id), String(t.nome));
      tipoPorCodigo.set(String(t.codigo), String(t.nome));
    }
    const raioPorFaixa = new Map<string, string>();
    for (const fx of faixaRes.data ?? []) {
      raioPorFaixa.set(
        String(fx.id),
        faixaRotulo({ km_min: Number(fx.km_min), km_max: Number(fx.km_max), descricao: fx.descricao }),
      );
    }

    return {
      viagens: (itens ?? []).map((i) => {
        const v = i.viagem as unknown as {
          frete_faixa_id: string | null;
          veiculo: { placa: string | null; tipo: string | null; tipologia_id: string | null } | null;
        } | null;
        const veic = v?.veiculo ?? null;
        return {
          viagemId: String(i.viagem_id),
          placa: veic?.placa ?? null,
          tipologia:
            (veic?.tipologia_id ? tipoNome.get(veic.tipologia_id) : undefined) ??
            (veic?.tipo ? (tipoPorCodigo.get(veic.tipo) ?? veic.tipo) : null),
          raio: v?.frete_faixa_id ? (raioPorFaixa.get(String(v.frete_faixa_id)) ?? null) : null,
        };
      }),
      ajustes: (ajRes.data ?? []).map((a) => ({
        id: String(a.id),
        viagem_id: String(a.viagem_id),
        tipo: a.tipo === "desconto" ? ("desconto" as const) : ("adicional" as const),
        descricao: String(a.descricao ?? ""),
        valor_motorista: Number(a.valor_motorista) || 0,
      })),
    };
  });
