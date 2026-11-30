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