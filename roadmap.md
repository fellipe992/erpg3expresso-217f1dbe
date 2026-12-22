# Roadmap

## Pedágio pela base própria (planejador de viagens)
- [x] Base nacional de praças e pórticos free flow (1.069 pontos, 939 cobranças, 16 estados) com tarifa de passeio, moto e por eixo.
- [x] Planejador cruza o traçado com as praças por sentido e cobra caminhão por eixo; Google fica só como reserva.
- [x] Lista "Pedágios no trajeto" no planejador; conferido em rotas reais (SP, MG, BA, RJ, MT, RS).
- [ ] Atualização das tarifas: hoje é manual (pedir para recarregar a base); avaliar atualização mensal automática.

## Economia de consultas e banco
- [x] Lançamentos vencidos: tarefa diária às 00:05 de Brasília (03:05 UTC).
- [x] Alertas: tarefa de hora em hora apenas das 06:00 às 22:00 de Brasília.
- [x] Alertas externos: atualização automática a cada 60 segundos.
- [x] Monitoramento: posições atualizadas a cada 30 segundos; GPS e SOS preservados.
- [x] Typecheck, build e registros das tarefas conferidos após os ajustes.

## Microfone no app (Treinador)
- [x] Plugin nativo `G3Permissions` (pedir microfone ao Android e abrir os ajustes do app) + registro na `MainActivity`.
- [x] Tela do Treinador pede a permissão nativa antes de gravar e explica o motivo quando falha, com botão "Ajustes".
- [x] Seis testes das mensagens de erro do microfone passaram; typecheck limpo.
- [ ] APK nova instalada no celular: confirmar que "Falar contexto" abre a janela do Android e transcreve.

## Alertas externos por cliente
- [x] Vincular cada chat Telegram a um cliente ou à equipe interna.
- [x] Bloquear envios de outros clientes ou de alertas sem viagem identificada antes de enviar texto ou fotos.
- [x] Cinco testes do filtro passaram; seleção salva e relida na tela autenticada, sem rolagem horizontal no celular, usando chat de teste inativo removido ao final.

## Concluído (relatórios e filtros por período de operação)
- Competência operacional no banco (migration 0008): `viagem_dia_operacao`, `viagem_total_motorista`, gatilhos de abastecimento/manutenção/despesa com a data do fato.
- Conta a pagar avulsa do motorista gerada pela viagem apurada; fechamento consolida (cancela avulsos) e o cancelamento devolve os avulsos.
- Contas a pagar/receber: filtro de período por vencimento (padrão), pagamento/recebimento, faturamento (período das viagens) e data do lançamento.
- Campo "Quinzena de referência" no lançamento (preenche a competência).
- Rentabilidade/relatórios: competência = viagem > fechamento > competência digitada > emissão; caixa apenas com pagamento realizado.

## Roteirizador: rotas agrupadas por região
- [x] Novo motor: rotas montadas por economia de km e depois ajustadas para não misturar regiões.
- [x] Jornada diária respeitada na montagem (hora extra só para encaixar sobras quando a frota acaba).
- [x] Testes com os pontos da roteirização salva: Santos e Campinas separados, Alphaville com Campinas, Zona Norte sem o extremo sul, Fiorino até 4 notas.
- [x] Modo cotação sem disponibilidade usa só os tipos com máximo de notas (ex.: só Fiorino).
- [x] Rotas distantes (Santos/Campinas) levam só as entregas do caminho; reorganização de bairros inteiros entre rotas cheias.
- [ ] Usuário clicar em "Roteirizar" na roteirização salva e conferir no mapa.

## Em aberto
- Validar na tela as quinzenas 16–31/08 e 01–15/09 do cliente principal (receita/custo/margem iguais em relatórios, rentabilidade e dashboard).

## Concluído (rentabilidade líquida por quinzena)
- O valor líquido da fatura do cliente é rateado entre as viagens, mantendo motorista e placa corretos.
- O fechamento bruto do motorista permanece como custo; a viagem avulsa só é usada quando não existe fatura ativa.

## Concluído (consistência financeiro × rentabilidade)
- Atalho de atrasados mostra pendentes vencidos e lançamentos com status atrasado; pagamentos atualizam imediatamente os relatórios.
- Valores de fechamento na rentabilidade são identificados como custo/valor do motorista, sem sugerir pagamento realizado.
- Lançamentos avulsos de viagens já consolidadas são ignorados no BI, e novos pagamentos/fechamentos duplicados ficam bloqueados.
- OS 288: duplicidade avulsa cancelada com justificativa, preservando o fechamento #26 e o histórico.

## Concluído (PDF do planejador de viagens)
- O mapa do PDF usa o traçado calculado da viagem, evitando cidades homônimas em outros países.
- O PDF inclui o quadro de margem, receita por km, custo por km e lucro por km do planejador.
