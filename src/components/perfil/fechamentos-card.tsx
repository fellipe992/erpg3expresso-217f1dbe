import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Calendar, ChevronDown, ChevronUp, FileCheck2, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { resumirFechamentoMotorista } from "@/lib/motorista-financeiro";

const brl = (v: number) => Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const fmtData = (d: string | null) => (d ? d.slice(0, 10).split("-").reverse().join("/") : "—");

type FechamentoRow = {
  id: string;
  numero: number;
  periodo_inicio: string;
  periodo_fim: string;
  vencimento: string;
  valor: number;
  valor_viagens: number;
  valor_descontos_extras: number;
  status: string;
  observacoes: string | null;
};

export function FechamentosCard({ motoristaId }: { motoristaId: string }) {
  const [abertoId, setAbertoId] = useState<string | null>(null);

  const { data: fechamentos = [], isLoading } = useQuery({
    queryKey: ["meus-fechamentos", motoristaId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("fechamentos")
        .select("id, numero, periodo_inicio, periodo_fim, vencimento, valor, valor_viagens, valor_descontos_extras, status, observacoes")
        .eq("tipo", "motorista")
        .eq("motorista_id", motoristaId)
        .neq("status", "cancelado")
        .order("vencimento", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(50);
      if (error) throw error;
      return (data ?? []) as FechamentoRow[];
    },
  });

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <FileCheck2 className="size-4 text-brand" />
          Fechamentos
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 pt-0">
        {isLoading ? (
          <div className="grid place-items-center py-6">
            <Loader2 className="size-5 animate-spin text-brand" />
          </div>
        ) : fechamentos.length === 0 ? (
          <p className="py-4 text-center text-sm text-muted-foreground">Nenhum fechamento gerado ainda.</p>
        ) : (
          fechamentos.map((f) => {
            const aberto = abertoId === f.id;
            const { bruto, descontos, liquido } = resumirFechamentoMotorista(f);
            return (
              <div key={f.id} className="rounded-lg border border-border/70">
                <button
                  type="button"
                  onClick={() => setAbertoId(aberto ? null : f.id)}
                  className="flex w-full items-center gap-3 p-3 text-left transition-colors hover:bg-accent/40"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="flex items-center gap-1 text-sm font-semibold">
                        <Calendar className="size-3.5 text-brand" />
                        Pagamento {fmtData(f.vencimento)}
                      </span>
                      <Badge variant={f.status === "pago" ? "default" : "secondary"} className="text-[10px] capitalize">
                        {f.status}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Fechamento #{f.numero} · {fmtData(f.periodo_inicio)} a {fmtData(f.periodo_fim)}
                    </div>
                    <div className="flex flex-wrap gap-x-3 text-[11px] text-muted-foreground">
                      <span>Bruto: {brl(bruto)}</span>
                      <span>Descontos: {brl(descontos)}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Líquido</div>
                    <div className="font-mono text-sm font-bold tabular-nums">{brl(liquido)}</div>
                  </div>
                  {aberto ? <ChevronUp className="size-4 text-muted-foreground" /> : <ChevronDown className="size-4 text-muted-foreground" />}
                </button>
                {aberto && <DetalhesFechamento fechamentoId={f.id} observacoes={f.observacoes} />}
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}

function DetalhesFechamento({ fechamentoId, observacoes }: { fechamentoId: string; observacoes: string | null }) {
  const { data, isLoading } = useQuery({
    queryKey: ["meu-fechamento-detalhe", fechamentoId],
    queryFn: async () => {
      const [{ data: viagens, error: e1 }, { data: descontos, error: e2 }] = await Promise.all([
        supabase
          .from("fechamento_viagens")
          .select("id, frete, pedagio, adicionais, descontos, total, viagem:viagens(codigo, data_prevista_saida, origem_cidade, destino_cidade)")
          .eq("fechamento_id", fechamentoId)
          .eq("tipo", "motorista")
          .eq("ativo", true),
        supabase
          .from("fechamento_descontos")
          .select("id, data, origem, descricao, valor")
          .eq("fechamento_id", fechamentoId)
          .order("data", { ascending: false }),
      ]);
      if (e1) throw e1;
      if (e2) throw e2;
      return { viagens: viagens ?? [], descontos: descontos ?? [] };
    },
  });

  if (isLoading) {
    return (
      <div className="grid place-items-center border-t border-border/60 py-4">
        <Loader2 className="size-4 animate-spin text-brand" />
      </div>
    );
  }

  return (
    <div className="space-y-3 border-t border-border/60 bg-muted/20 p-3 text-xs">
      <div>
        <div className="mb-1.5 font-semibold uppercase tracking-wider text-muted-foreground">
          Viagens ({data?.viagens.length ?? 0})
        </div>
        {data?.viagens.length ? (
          <div className="divide-y divide-border/50 rounded border border-border/50 bg-background">
            {data.viagens.map((v) => {
              const vi = v.viagem as { codigo: string | null; data_prevista_saida: string | null; origem_cidade: string | null; destino_cidade: string | null } | null;
              return (
                <div key={v.id} className="flex items-center justify-between gap-2 px-2.5 py-1.5">
                  <div className="min-w-0">
                    <div className="truncate font-medium">
                      {vi?.codigo ? `#${vi.codigo} · ` : ""}
                      {vi?.origem_cidade ?? "—"} → {vi?.destino_cidade ?? "—"}
                    </div>
                    <div className="text-[11px] text-muted-foreground">{fmtData(vi?.data_prevista_saida ?? null)}</div>
                  </div>
                  <span className="font-mono font-medium tabular-nums">{brl(Number(v.total) || 0)}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-muted-foreground">Sem viagens vinculadas.</p>
        )}
      </div>

      {data && data.descontos.length > 0 && (
        <div>
          <div className="mb-1.5 font-semibold uppercase tracking-wider text-muted-foreground">
            Descontos ({data.descontos.length})
          </div>
          <div className="divide-y divide-border/50 rounded border border-border/50 bg-background">
            {data.descontos.map((d) => (
              <div key={d.id} className="flex items-center justify-between gap-2 px-2.5 py-1.5">
                <div className="min-w-0">
                  <div className="truncate font-medium">{d.descricao}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {fmtData(d.data)}{d.origem ? ` · ${d.origem}` : ""}
                  </div>
                </div>
                <span className="font-mono font-medium tabular-nums text-destructive">-{brl(Number(d.valor) || 0)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {observacoes && <p className="text-[11px] text-muted-foreground">Obs.: {observacoes}</p>}
    </div>
  );
}