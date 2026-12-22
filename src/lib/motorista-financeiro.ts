export type OrigemDescontoMotorista = "antecipacao" | "peca" | "abastecimento";

export type ItemDescontoMotorista = {
  id: string;
  origem: OrigemDescontoMotorista;
  data: string;
  descricao: string;
  placa: string | null;
  valor: number;
  fechamento_id: string | null;
};

export function resumirDescontosMotorista(itens: Pick<ItemDescontoMotorista, "valor" | "fechamento_id">[]) {
  let totalEmAberto = 0;
  let totalDescontado = 0;
  for (const item of itens) {
    const v = Number(item.valor) || 0;
    if (item.fechamento_id) totalDescontado += v;
    else totalEmAberto += v;
  }
  return {
    totalEmAberto: Math.round(totalEmAberto * 100) / 100,
    totalDescontado: Math.round(totalDescontado * 100) / 100,
  };
}

export function resumirFechamentoMotorista(f: {
  valor: number | null;
  valor_viagens: number | null;
  valor_descontos_extras: number | null;
}) {
  const bruto = Math.round((Number(f.valor_viagens) || 0) * 100) / 100;
  const descontos = Math.round((Number(f.valor_descontos_extras) || 0) * 100) / 100;
  const liquido = f.valor != null ? Math.round(Number(f.valor) * 100) / 100 : Math.round((bruto - descontos) * 100) / 100;
  return { bruto, descontos, liquido };
}
/** Complemento do relatório de fechamento do motorista — sem nenhum valor do cliente. */
export type ComplementoFechamentoMotorista = {
  viagens: { viagemId: string; placa: string | null; tipologia: string | null; raio: string | null }[];
  ajustes: {
    id: string;
    viagem_id: string;
    tipo: "desconto" | "adicional";
    descricao: string;
    valor_motorista: number;
  }[];
};

type LinhaComplementavel = {
  viagemId: string;
  placa: string;
  tipologia: string;
  raio: string;
  ajustes: {
    id: string;
    viagem_id: string;
    tipo: "desconto" | "adicional";
    descricao: string;
    valor_cliente: number;
    valor_motorista: number;
  }[];
};

/** Preenche placa, tipologia, raio e ajustes das viagens; o valor do cliente fica sempre zerado. */
export function aplicarComplementoFechamento<L extends LinhaComplementavel>(
  linhas: L[],
  complemento: ComplementoFechamentoMotorista | null,
): L[] {
  if (!complemento) return linhas;
  const porViagem = new Map(complemento.viagens.map((v) => [v.viagemId, v]));
  return linhas.map((l) => {
    const c = porViagem.get(l.viagemId);
    return {
      ...l,
      placa: c?.placa ?? l.placa,
      tipologia: c?.tipologia ?? l.tipologia,
      raio: c?.raio ?? l.raio,
      ajustes: complemento.ajustes
        .filter((a) => a.viagem_id === l.viagemId)
        .map((a) => ({ ...a, valor_cliente: 0 })),
    };
  });
}
