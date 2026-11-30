import { describe, expect, it } from "vitest";
import { resumirDescontosMotorista, resumirFechamentoMotorista } from "./motorista-financeiro";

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
});