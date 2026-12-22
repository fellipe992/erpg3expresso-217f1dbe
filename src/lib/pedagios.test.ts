import { describe, expect, it } from "vitest";
import { decodificarPolyline, pedagiosNoTrajeto, somarPedagios, tarifaDoVeiculo, type PracaPedagio, type Ponto } from "./pedagios";

const praca = (o: Partial<PracaPedagio>): PracaPedagio => ({
  chave: "osm:1", grupo: null, nome: "TESTE", concessionaria: "CONC", rodovia: "BR-116", uf: "SP", tipo: "praca",
  latitude: -23, longitude: -46, direcao: null, raio_m: 150, tarifa_passeio: 10, tarifa_moto: 5,
  tarifa_eixo: 10, tarifa_comercial_fixa: null, tarifa_data: null, ...o,
});
// Rota reta rumo ao norte passando por (-23, -46).
const norte: Ponto[] = [[-23.2, -46], [-23.1, -46], [-22.9, -46], [-22.8, -46]];
const sul = [...norte].reverse();

describe("tarifa por veículo", () => {
  it("carreta de 6 eixos paga 6 vezes a tarifa por eixo", () => {
    expect(tarifaDoVeiculo(praca({ tarifa_eixo: 13.7 }), "carreta", 6)).toBeCloseTo(82.2);
  });
  it("carro paga a tarifa de passeio e moto a de moto", () => {
    expect(tarifaDoVeiculo(praca({}), "carro", 2)).toBe(10);
    expect(tarifaDoVeiculo(praca({}), "moto", 2)).toBe(5);
    expect(tarifaDoVeiculo(praca({ tarifa_moto: 0 }), "moto", 2)).toBe(0);
  });
  it("praça com valor comercial fixo não multiplica por eixo", () => {
    expect(tarifaDoVeiculo(praca({ tarifa_eixo: null, tarifa_comercial_fixa: 30 }), "caminhao", 3)).toBe(30);
  });
});

describe("praças no trajeto", () => {
  it("cobra a praça que está no caminho e ignora a que está longe", () => {
    const r = pedagiosNoTrajeto(norte, [praca({}), praca({ chave: "osm:2", nome: "LONGE", longitude: -46.01 })], "carreta", 6);
    expect(r.map((p) => p.chave)).toEqual(["osm:1"]);
    expect(somarPedagios(r)).toBe(60);
  });
  it("praça de sentido único só cobra de quem vai naquele sentido", () => {
    const soNorte = [praca({ direcao: 0 })];
    expect(pedagiosNoTrajeto(norte, soNorte, "carro", 2)).toHaveLength(1);
    expect(pedagiosNoTrajeto(sul, soNorte, "carro", 2)).toHaveLength(0);
  });
  it("ida e volta pela mesma praça cobra duas vezes", () => {
    const idaVolta: Ponto[] = [...norte, [-22.8, -46.001], ...sul];
    expect(pedagiosNoTrajeto(idaVolta, [praca({})], "carro", 2)).toHaveLength(2);
  });
  it("par de pórticos sem rumo conhecido da mesma concessão conta uma vez", () => {
    const par = [praca({ chave: "antt:go:a", nome: "A" }), praca({ chave: "antt:go:b", nome: "B", latitude: -22.999 })];
    expect(pedagiosNoTrajeto(norte, par, "carro", 2)).toHaveLength(1);
  });
  it("cabines da mesma praça (mesmo grupo) contam uma cobrança só", () => {
    const cabines = [praca({ grupo: "g1", nome: "A" }), praca({ chave: "osm:2", grupo: "g1", nome: "B", longitude: -46.0002 })];
    expect(pedagiosNoTrajeto(norte, cabines, "carro", 2)).toHaveLength(1);
  });
  it("alça de acesso ao lado da pista não cobra de quem segue reto", () => {
    // Cabine da alça a ~20 m da pista principal, com raio curto de acesso.
    const alca = [praca({ chave: "osm:9", nome: "BLOQUEIO", longitude: -46.0002, raio_m: 8 })];
    expect(pedagiosNoTrajeto(norte, alca, "carro", 2)).toHaveLength(0);
  });
  it("praça auxiliar de mesmo nome logo adiante não cobra de novo", () => {
    const duas = [praca({}), praca({ chave: "osm:2", latitude: -22.985 })];
    expect(pedagiosNoTrajeto(norte, duas, "carro", 2)).toHaveLength(1);
  });
  it("decodifica a polyline do Google", () => {
    expect(decodificarPolyline("_p~iF~ps|U_ulLnnqC_mqNvxq`@")).toEqual([[38.5, -120.2], [40.7, -120.95], [43.252, -126.453]]);
  });
});
