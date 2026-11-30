import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2, Trash2, Package, HandCoins } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { PageShell } from "@/components/crud/page-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { DecimalInput } from "@/components/ui/decimal-input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FaturaFornecedorPanel } from "@/components/faturas/fatura-fornecedor";
import { type ItemDescontoMotorista, resumirDescontosMotorista } from "@/lib/motorista-financeiro";

type Modo = "peca" | "antecipacao";
const hoje = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
const brl = (v: number) => Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const up = (v: string) => v.toUpperCase();

type Registro = {
  id: string;
  data: string;
  descricao: string;
  valor: number;
  quantidade?: number;
  fornecedor?: string | null;
  nota_fiscal?: string | null;
  fechamento_id: string | null;
  fatura_id?: string | null;
  fatura?: { numero: number; status: string } | null;
  veiculo?: { placa: string; agregado: boolean | null } | null;
  motorista?: { nome: string } | null;
};

export function LancamentosMotoristaPage({ modo }: { modo: Modo }) {
  const peca = modo === "peca";
  const tabela = peca ? "pecas" : "motorista_antecipacoes";
  const { user, role } = useAuth();
  const staff = role !== "motorista";
  const isMotorista = role === "motorista";
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const vazio = { data: hoje(), veiculo_id: "", motorista_id: "", descricao: "", quantidade: "1", valor: "", fornecedor: "", nota_fiscal: "", observacoes: "" };
  const [form, setForm] = useState(vazio);

  const { data: meuMotorista } = useQuery({
    queryKey: ["meu-motorista-lanc", user?.id],
    enabled: isMotorista && !!user?.id,
    queryFn: async () => {
      const { data } = await supabase
        .from("motoristas")
        .select("id, nome, veiculo_id, veiculo:veiculos(id, placa, agregado)")
        .eq("user_id", user!.id)
        .maybeSingle();
      return data as { id: string; nome: string; veiculo_id: string | null; veiculo: { id: string; placa: string; agregado: boolean | null } | null } | null;
    },
  });

  const { data: veiculos = [] } = useQuery({
    queryKey: ["veiculos-min"],
    enabled: staff,
    queryFn: async () => (await supabase.from("veiculos").select("id, placa, agregado").order("placa")).data ?? [],
  });
  const { data: motoristas = [] } = useQuery({
    queryKey: ["motoristas-min"],
    enabled: staff,
    queryFn: async () =>
      (await supabase.from("motoristas").select("id, nome, veiculo_id").eq("ativo", true).order("nome")).data ?? [],
  });

  const { data = [], isLoading } = useQuery({
    queryKey: [tabela],
    enabled: staff || peca,
    queryFn: async () => {
      const sel = peca
        ? "id, data, descricao, valor:valor_total, quantidade, fornecedor, nota_fiscal, fechamento_id, fatura_id, fatura:faturas_fornecedor(numero, status), veiculo:veiculos(placa, agregado), motorista:motoristas(nome)"
        : "id, data, descricao, valor, fechamento_id, veiculo:veiculos(placa, agregado), motorista:motoristas(nome)";
      const { data, error } = await supabase.from(tabela).select(sel).order("data", { ascending: false }).limit(500);
      if (error) throw error;
      return data as unknown as Registro[];
    },
  });

  const { data: descontosMotorista = [], isLoading: loadingDescontosMot } = useQuery({
    queryKey: ["meus-descontos-unificados", user?.id],
    enabled: isMotorista && !peca,
    queryFn: async (): Promise<ItemDescontoMotorista[]> => {
      const [{ data: ant }, { data: pec }, { data: ab }] = await Promise.all([
        supabase.from("motorista_antecipacoes").select("id, data, descricao, valor, fechamento_id, veiculo:veiculos(placa)").order("data", { ascending: false }).limit(200),
        supabase.from("pecas").select("id, data, descricao, valor_total, fechamento_id, veiculo:veiculos(placa, agregado)").order("data", { ascending: false }).limit(200),
        supabase.from("abastecimentos").select("id, data, posto, combustivel, valor_total, fechamento_id, veiculo:veiculos(placa, agregado)").order("data", { ascending: false }).limit(200),
      ]);
      const itens: ItemDescontoMotorista[] = [];
      for (const a of ant ?? []) {
        const v = a.veiculo as { placa: string } | null;
        itens.push({ id: `ant-${a.id}`, origem: "antecipacao", data: a.data, descricao: a.descricao, placa: v?.placa ?? null, valor: Number(a.valor) || 0, fechamento_id: a.fechamento_id });
      }
      for (const p of pec ?? []) {
        const v = p.veiculo as { placa: string; agregado: boolean | null } | null;
        if (!v?.agregado) continue;
        itens.push({ id: `pec-${p.id}`, origem: "peca", data: p.data, descricao: p.descricao, placa: v.placa, valor: Number(p.valor_total) || 0, fechamento_id: p.fechamento_id });
      }
      for (const b of ab ?? []) {
        const v = b.veiculo as { placa: string; agregado: boolean | null } | null;
        if (!v?.agregado) continue;
        const desc = [b.combustivel, b.posto].filter(Boolean).join(" · ") || "ABASTECIMENTO";
        itens.push({ id: `ab-${b.id}`, origem: "abastecimento", data: b.data, descricao: desc, placa: v.placa, valor: Number(b.valor_total) || 0, fechamento_id: b.fechamento_id });
      }
      return itens.sort((x, y) => y.data.localeCompare(x.data));
    },
  });

  const filtrados = useMemo(() => {
    const t = search.trim().toLowerCase();
    if (!t) return data;
    return data.filter((r) =>
      [r.descricao, r.veiculo?.placa, r.motorista?.nome, r.fornecedor].some((x) => (x ?? "").toLowerCase().includes(t)),
    );
  }, [data, search]);

  const descontosFiltrados = useMemo(() => {
    const t = search.trim().toLowerCase();
    if (!t) return descontosMotorista;
    return descontosMotorista.filter((r) => [r.descricao, r.placa, r.origem].some((x) => (x ?? "").toLowerCase().includes(t)));
  }, [descontosMotorista, search]);

  const salvar = useMutation({
    mutationFn: async () => {
      const valor = Number(form.valor);
      if (!form.descricao.trim()) throw new Error("Informe a descrição");
      if (!valor || valor <= 0) throw new Error("Informe o valor");
      const veiculoId = isMotorista ? (meuMotorista?.veiculo_id ?? "") : form.veiculo_id;
      const motoristaId = isMotorista ? (meuMotorista?.id ?? "") : form.motorista_id;
      if (peca && !veiculoId) throw new Error(isMotorista ? "Seu cadastro não tem veículo vinculado" : "Selecione a placa");
      if (isMotorista && !motoristaId) throw new Error("Cadastro de motorista não encontrado");
      if (!peca && !motoristaId) throw new Error("Selecione o motorista");
      const base = {
        data: form.data,
        veiculo_id: veiculoId || null,
        motorista_id: motoristaId || null,
        descricao: up(form.descricao.trim()),
        observacoes: form.observacoes.trim() ? up(form.observacoes.trim()) : null,
      };
      const { error } = peca
        ? await supabase.from("pecas").insert({
            ...base,
            quantidade: Number(form.quantidade) || 1,
            valor_total: valor,
            fornecedor: form.fornecedor.trim() ? up(form.fornecedor.trim()) : null,
            nota_fiscal: form.nota_fiscal.trim() || null,
          })
        : await supabase.from("motorista_antecipacoes").insert({ ...base, motorista_id: motoristaId, valor });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success(peca ? "Peça lançada" : "Antecipação lançada");
      qc.invalidateQueries({ queryKey: [tabela] });
      qc.invalidateQueries({ queryKey: ["meus-descontos-unificados"] });
      setOpen(false);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const excluir = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from(tabela).delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [tabela] }),
    onError: (e: Error) => toast.error(e.message),
  });

  const veicSel = veiculos.find((v) => v.id === form.veiculo_id);
  const resumoDescontos = useMemo(() => resumirDescontosMotorista(descontosMotorista), [descontosMotorista]);
  const origemLabel: Record<ItemDescontoMotorista["origem"], string> = {
    antecipacao: "Antecipação",
    peca: "Peça",
    abastecimento: "Abastecimento",
  };

  return (
    <PageShell
      icon={peca ? Package : HandCoins}
      title={peca ? "Peças" : "Descontos"}
      subtitle={
        peca
          ? isMotorista
            ? "Lance e acompanhe as peças compradas para o seu veículo."
            : "Peças compradas: entram no Contas a Pagar e, em placa de agregado, também viram desconto no fechamento do motorista."
          : isMotorista
            ? "Peças, abastecimentos e antecipações que entram no seu fechamento."
            : "Antecipações e descontos do motorista — saem como \"Antecipação\" no fechamento."
      }
      search={search}
      onSearch={setSearch}
      canAdd={staff || peca}
      addLabel={peca ? "Nova peça" : "Novo desconto"}
      onAdd={() => {
        setForm({
          ...vazio,
          veiculo_id: isMotorista ? (meuMotorista?.veiculo_id ?? "") : "",
          motorista_id: isMotorista ? (meuMotorista?.id ?? "") : "",
        });
        setOpen(true);
      }}
    >
      {peca && staff && <FaturaFornecedorPanel tipo="peca" />}
      {isMotorista && !peca ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <Card className="p-3">
              <div className="text-xs text-muted-foreground">Em aberto (próximo fechamento)</div>
              <div className="font-mono text-lg font-bold tabular-nums">{brl(resumoDescontos.totalEmAberto)}</div>
            </Card>
            <Card className="p-3">
              <div className="text-xs text-muted-foreground">Já descontado em fechamentos</div>
              <div className="font-mono text-lg font-bold tabular-nums">{brl(resumoDescontos.totalDescontado)}</div>
            </Card>
          </div>
          <Card className="divide-y divide-border/60">
            {loadingDescontosMot ? (
              <div className="grid place-items-center p-12"><Loader2 className="size-6 animate-spin text-brand" /></div>
            ) : descontosFiltrados.length === 0 ? (
              <div className="p-10 text-center text-sm text-muted-foreground">Nenhum desconto encontrado.</div>
            ) : (
              descontosFiltrados.map((d) => (
                <div key={d.id} className="flex items-center gap-3 p-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold">{d.descricao}</span>
                      <Badge variant="outline" className="text-[10px]">{origemLabel[d.origem]}</Badge>
                      <Badge variant={d.fechamento_id ? "default" : "secondary"} className="text-[10px]">
                        {d.fechamento_id ? "Descontado no fechamento" : "Em aberto"}
                      </Badge>
                    </div>
                    <div className="truncate text-xs text-muted-foreground">
                      {d.data.split("-").reverse().join("/")}
                      {d.placa ? ` · ${d.placa}` : ""}
                    </div>
                  </div>
                  <span className="font-mono text-sm tabular-nums">{brl(d.valor)}</span>
                </div>
              ))
            )}
          </Card>
        </>
      ) : (
      <Card className="divide-y divide-border/60">
        {isLoading ? (
          <div className="grid place-items-center p-12"><Loader2 className="size-6 animate-spin text-brand" /></div>
        ) : filtrados.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">Nenhum lançamento.</div>
        ) : (
          filtrados.map((r) => (
            <div key={r.id} className="flex items-center gap-3 p-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold">{r.descricao}</span>
                  {r.veiculo?.agregado && <Badge variant="outline" className="text-[10px]">Agregado</Badge>}
                  {r.fechamento_id ? (
                    <Badge className="text-[10px]">Descontado no fechamento</Badge>
                  ) : (peca ? r.veiculo?.agregado : true) ? (
                    <Badge variant="secondary" className="text-[10px]">Desconto pendente</Badge>
                  ) : null}
                  {staff && r.fatura && r.fatura.status !== "cancelada" && (
                    <Badge variant="outline" className="text-[10px]">Fatura #{r.fatura.numero}</Badge>
                  )}
                </div>
                <div className="truncate text-xs text-muted-foreground">
                  {r.data.split("-").reverse().join("/")}
                  {r.veiculo?.placa ? ` · ${r.veiculo.placa}` : ""}
                  {r.motorista?.nome ? ` · ${r.motorista.nome}` : ""}
                  {r.quantidade && r.quantidade !== 1 ? ` · ${r.quantidade} un.` : ""}
                  {r.fornecedor ? ` · ${r.fornecedor}` : ""}
                  {r.nota_fiscal ? ` · NF ${r.nota_fiscal}` : ""}
                </div>
              </div>
              <span className="font-mono text-sm tabular-nums">{brl(r.valor)}</span>
              {(staff || peca) && !r.fechamento_id && !r.fatura_id && (
                <Button variant="ghost" size="icon" aria-label="Excluir"
                  onClick={() => confirm("Excluir este lançamento?") && excluir.mutate(r.id)}>
                  <Trash2 className="size-4" />
                </Button>
              )}
            </div>
          ))
        )}
      </Card>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{peca ? "Lançar peça" : "Lançar antecipação / desconto"}</DialogTitle></DialogHeader>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs">Data</Label>
              <Input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
            </div>
            {isMotorista ? (
              <div className="space-y-1.5">
                <Label className="text-xs">Veículo</Label>
                <Input value={meuMotorista?.veiculo?.placa ?? "Sem veículo vinculado"} disabled />
              </div>
            ) : (
              <>
            <div className="space-y-1.5">
              <Label className="text-xs">Placa{peca ? "" : " (opcional)"}</Label>
              <Select value={form.veiculo_id || "none"} onValueChange={(v) => {
                const veiculo_id = v === "none" ? "" : v;
                const m = motoristas.find((x) => x.veiculo_id === veiculo_id);
                setForm({ ...form, veiculo_id, motorista_id: form.motorista_id || m?.id || "" });
              }}>
                <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                <SelectContent>
                  {!peca && <SelectItem value="none">Sem placa</SelectItem>}
                  {veiculos.map((v) => (
                    <SelectItem key={v.id} value={v.id}>{v.placa}{v.agregado ? " · AGREGADO" : ""}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-xs">Motorista</Label>
              <Select value={form.motorista_id || "none"} onValueChange={(v) => setForm({ ...form, motorista_id: v === "none" ? "" : v })}>
                <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                <SelectContent>
                  {peca && <SelectItem value="none">Não informado</SelectItem>}
                  {motoristas.map((m) => <SelectItem key={m.id} value={m.id}>{m.nome}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
              </>
            )}
            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-xs">{peca ? "Peça (descrição)" : "Descrição"}</Label>
              <Input value={form.descricao} onChange={(e) => setForm({ ...form, descricao: up(e.target.value) })}
                placeholder={peca ? "EX.: FILTRO DE ÓLEO PSL655" : "EX.: ADIANTAMENTO EM DINHEIRO"} />
            </div>
            {peca && (
              <div className="space-y-1.5">
                <Label className="text-xs">Quantidade</Label>
                <DecimalInput value={form.quantidade} onChange={(v) => setForm({ ...form, quantidade: String(v ?? "") })} />
              </div>
            )}
            <div className="space-y-1.5">
              <Label className="text-xs">Valor total (R$)</Label>
              <DecimalInput value={form.valor} onChange={(v) => setForm({ ...form, valor: String(v ?? "") })} placeholder="0,00" />
            </div>
            {peca && (
              <>
                <div className="space-y-1.5">
                  <Label className="text-xs">Fornecedor</Label>
                  <Input value={form.fornecedor} onChange={(e) => setForm({ ...form, fornecedor: up(e.target.value) })} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Nota fiscal</Label>
                  <Input value={form.nota_fiscal} onChange={(e) => setForm({ ...form, nota_fiscal: e.target.value })} />
                </div>
              </>
            )}
            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-xs">Observações</Label>
              <Textarea value={form.observacoes} onChange={(e) => setForm({ ...form, observacoes: up(e.target.value) })} />
            </div>
            {staff && peca && veicSel && (
              <p className="text-xs text-muted-foreground sm:col-span-2">
                {veicSel.agregado
                  ? "Placa de agregado: entra no Contas a Pagar (a empresa paga o fornecedor) e é descontado no fechamento do motorista do período desta data."
                  : "Carro próprio: o valor entra no Contas a Pagar da empresa."}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button onClick={() => salvar.mutate()} disabled={salvar.isPending}>
              {salvar.isPending && <Loader2 className="size-4 animate-spin" />} Salvar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
