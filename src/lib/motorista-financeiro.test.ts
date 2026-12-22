import { describe, expect, it } from "vitest";
import { aplicarComplementoFechamento, resumirDescontosMotorista, resumirFechamentoMotorista } from "./motorista-financeiro";

describe("motorista-financeiro", () => {
  it("soma descontos em aberto e já descontados separadamente", () => {
    const res = resumirDescontosMotorista([
      { valor: 150.5, fechamento_id: null },
      { valor: 89.5, fechamento_id: null },
      { valor: 300, fechamento_id: "fech-1" },
    ]);
    expect(res.totalEmAberto).toBe(240);
    expect(res.totalDescontado).toBe(300);
  });

  it("calcula bruto, descontos e líquido do fechamento do motorista", () => {
    const res = resumirFechamentoMotorista({
      valor_viagens: 2850,
      valor_descontos_extras: 420.75,
      valor: 2429.25,
    });
    expect(res).toEqual({ bruto: 2850, descontos: 420.75, liquido: 2429.25 });
  });

  it("completa o relatório do motorista sem nunca trazer valor do cliente", () => {
    const linhas = [{ viagemId: "v1", placa: "—", tipologia: "—", raio: "—", ajustes: [] }];
    const [l] = aplicarComplementoFechamento(linhas, {
      viagens: [{ viagemId: "v1", placa: "UDT2A76", tipologia: "VAN", raio: "0 a 100 km" }],
      ajustes: [{ id: "a1", viagem_id: "v1", tipo: "desconto", descricao: "AVARIA", valor_motorista: 50 }],
    });
    expect(l?.placa).toBe("UDT2A76");
    expect(l?.raio).toBe("0 a 100 km");
    expect(l?.ajustes).toEqual([
      { id: "a1", viagem_id: "v1", tipo: "desconto", descricao: "AVARIA", valor_cliente: 0, valor_motorista: 50 },
    ]);
  });
});
