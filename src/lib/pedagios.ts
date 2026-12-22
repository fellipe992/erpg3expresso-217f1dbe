/**
 * Pedágio pela base própria (`pracas_pedagio`): cruza o traçado da rota com as praças e
 * pórticos free flow e soma a tarifa conforme o veículo. Cada linha é uma cabine/pórtico com o
 * rumo do tráfego cobrado (`direcao`; nulo = cobra nos dois sentidos) e um raio curto: o traçado
 * do Google passa a poucos metros da pista certa, e é isso que separa a pista principal das alças
 * de acesso vizinhas. Linhas do mesmo `grupo` são a mesma cobrança.
 */
export type PracaPedagio = {
  chave: string;
  grupo: string | null;
  nome: string;
  concessionaria: string;
  rodovia: string;
  uf: string;
  tipo: string;
  latitude: number;
  longitude: number;
  direcao: number | null;
  raio_m: number;
  tarifa_passeio: number;
  tarifa_moto: number | null;
  tarifa_eixo: number | null;
  tarifa_comercial_fixa: number | null;
  tarifa_data: string | null;
};

export type PracaNoTrajeto = {
  chave: string;
  nome: string;
  concessionaria: string;
  rodovia: string;
  uf: string;
  freeFlow: boolean;
  valor: number;
  kmNaRota: number;
  tarifaData: string | null;
};

export type Ponto = [number, number];

const R = 6371000;
const RAD = Math.PI / 180;
/** Tolerância entre o rumo da rota e o rumo cobrado pela praça. */
const TOLERANCIA_RUMO = 60;
/** Mesma praça só volta a contar depois de a rota se afastar isto (ida e volta passam duas vezes). */
const NOVA_PASSAGEM_M = 3000;
/** Pares de pórticos sem rumo conhecido (um por sentido) da mesma concessão contam uma vez. */
const PAR_SEM_RUMO_M = 2500;
/** Praças de mesmo nome e concessão coladas (principal + auxiliar na marginal) contam uma vez. */
const MESMO_NOME_M = 3000;
const CELULA = 0.05;

/** Decodifica a polyline codificada do Google em pares [lat, lng]. */
export function decodificarPolyline(encoded: string): Ponto[] {
  const pontos: Ponto[] = [];
  let i = 0;
  let lat = 0;
  let lng = 0;
  while (i < encoded.length) {
    for (const eixo of [0, 1] as const) {
      let resultado = 0;
      let desloc = 0;
      let b: number;
      do {
        b = encoded.charCodeAt(i++) - 63;
        resultado |= (b & 0x1f) << desloc;
        desloc += 5;
      } while (b >= 0x20 && i < encoded.length);
      const delta = resultado & 1 ? ~(resultado >> 1) : resultado >> 1;
      if (eixo === 0) lat += delta;
      else lng += delta;
    }
    pontos.push([lat / 1e5, lng / 1e5]);
  }
  return pontos;
}

/** Tarifa de uma praça para o veículo: comercial paga por eixo; passeio com reboque, metade por eixo extra. */
export function tarifaDoVeiculo(p: PracaPedagio, tipoVeiculo: string, eixos: number): number {
  const passeio = Number(p.tarifa_passeio) || 0;
  if (tipoVeiculo === "moto") return p.tarifa_moto != null ? Number(p.tarifa_moto) : passeio / 2;
  if (tipoVeiculo === "carro" || tipoVeiculo === "van") return passeio * Math.max(1, eixos / 2);
  if (p.tarifa_eixo != null) return Number(p.tarifa_eixo) * eixos;
  if (p.tarifa_comercial_fixa != null) return Number(p.tarifa_comercial_fixa);
  return passeio * eixos;
}

const diferencaRumo = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);
const celula = (lat: number, lng: number) => `${Math.floor(lat / CELULA)}:${Math.floor(lng / CELULA)}`;

/**
 * Praças cobradas ao percorrer o traçado, na ordem da rota. `kmInicial` soma ao km de cada
 * praça (use o km acumulado dos trechos anteriores).
 */
export function pedagiosNoTrajeto(
  pontos: Ponto[],
  pracas: PracaPedagio[],
  tipoVeiculo: string,
  eixos: number,
  kmInicial = 0,
): PracaNoTrajeto[] {
  if (pontos.length < 2 || !pracas.length) return [];
  const grade = new Map<string, number[]>();
  pracas.forEach((p, i) => {
    const k = celula(p.latitude, p.longitude);
    const lista = grade.get(k);
    if (lista) lista.push(i);
    else grade.set(k, [i]);
  });

  type Passagem = { idx: number; metros: number; dist: number };
  const passagens: Passagem[] = [];
  const ultima = new Map<string, Passagem>();
  let acumulado = 0;

  for (let s = 0; s < pontos.length - 1; s++) {
    const a = pontos[s]!;
    const b = pontos[s + 1]!;
    const cos = Math.cos(((a[0] + b[0]) / 2) * RAD);
    const bx = (b[1] - a[1]) * RAD * R * cos;
    const by = (b[0] - a[0]) * RAD * R;
    const comp = Math.hypot(bx, by);
    if (comp < 0.5) continue;
    const rumo = (Math.atan2(bx, by) / RAD + 360) % 360;
    const margem = 0.006;
    const c0 = Math.floor((Math.min(a[0], b[0]) - margem) / CELULA);
    const c1 = Math.floor((Math.max(a[0], b[0]) + margem) / CELULA);
    const d0 = Math.floor((Math.min(a[1], b[1]) - margem) / CELULA);
    const d1 = Math.floor((Math.max(a[1], b[1]) + margem) / CELULA);
    for (let ci = c0; ci <= c1; ci++) {
      for (let di = d0; di <= d1; di++) {
        const lista = grade.get(`${ci}:${di}`);
        if (!lista) continue;
        for (const idx of lista) {
          const p = pracas[idx]!;
          if (p.direcao != null && diferencaRumo(rumo, Number(p.direcao)) > TOLERANCIA_RUMO) continue;
          const px = (p.longitude - a[1]) * RAD * R * cos;
          const py = (p.latitude - a[0]) * RAD * R;
          const t = Math.max(0, Math.min(1, (px * bx + py * by) / (comp * comp)));
          const dist = Math.hypot(px - t * bx, py - t * by);
          if (dist > p.raio_m) continue;
          const metros = acumulado + t * comp;
          const grupo = p.grupo ?? p.chave;
          const ant = ultima.get(grupo);
          if (ant && metros - ant.metros < NOVA_PASSAGEM_M) {
            if (dist < ant.dist) {
              ant.dist = dist;
              ant.idx = idx;
            }
            ant.metros = metros;
            continue;
          }
          const nova = { idx, metros, dist };
          ultima.set(grupo, nova);
          passagens.push(nova);
        }
      }
    }
    acumulado += comp;
  }

  passagens.sort((x, y) => x.metros - y.metros);
  const saida: PracaNoTrajeto[] = [];
  const semRumo: { concessionaria: string; metros: number }[] = [];
  const contadas: { nome: string; metros: number }[] = [];
  for (const pa of passagens) {
    const p = pracas[pa.idx]!;
    const nomeChave = `${p.concessionaria}|${p.nome}`;
    if (p.nome && contadas.some((o) => o.nome === nomeChave && Math.abs(o.metros - pa.metros) < MESMO_NOME_M)) continue;
    contadas.push({ nome: nomeChave, metros: pa.metros });
    if (p.direcao == null && p.chave.startsWith("antt:")) {
      if (semRumo.some((o) => o.concessionaria === p.concessionaria && Math.abs(o.metros - pa.metros) < PAR_SEM_RUMO_M)) continue;
      semRumo.push({ concessionaria: p.concessionaria, metros: pa.metros });
    }
    saida.push({
      chave: p.chave,
      nome: p.nome,
      concessionaria: p.concessionaria,
      rodovia: p.rodovia,
      uf: p.uf,
      freeFlow: p.tipo === "free_flow",
      valor: Math.round(tarifaDoVeiculo(p, tipoVeiculo, eixos) * 100) / 100,
      kmNaRota: Math.round((kmInicial + pa.metros / 1000) * 10) / 10,
      tarifaData: p.tarifa_data,
    });
  }
  return saida;
}

export const somarPedagios = (lista: PracaNoTrajeto[]) =>
  Math.round(lista.reduce((s, p) => s + p.valor, 0) * 100) / 100;
