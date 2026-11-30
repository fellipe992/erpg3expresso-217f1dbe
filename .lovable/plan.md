# Peças e descontos em Custos, fechamentos no Perfil do motorista

## O que o motorista passa a ter
- **Em Custos** (onde já lança Abastecimento): dois novos atalhos, **Peça** e **Desconto**, no mesmo estilo do abastecimento.
  - Peça: data, veículo dele, descrição, quantidade, valor, fornecedor e nota fiscal.
  - Desconto: consulta do que será descontado dele (peças, abastecimentos do veículo agregado e adiantamentos), com selo "Em aberto" ou "Descontado no fechamento".
- **No Perfil**: seção **Fechamentos**, com os fechamentos gerados para ele, organizados pela data de pagamento (vencimento) de cada fechamento: período, viagens, valor bruto, descontos, líquido e status.
- Nenhum item novo no menu.

## O que o motorista NÃO vê
- Valores cobrados do cliente, contas a receber, faturas de cliente ou de fornecedor, rentabilidade.
- Fechamentos de outros motoristas ou de clientes; no fechamento, só o valor pago a ele.

## Regras de proteção
- Motorista só lança peça para si e para o veículo dele; corrige/apaga apenas enquanto a peça estiver em aberto (fora de fechamento e de fatura).
- A equipe continua com acesso total; nenhum valor, vencimento ou vínculo existente é alterado.

## Detalhes técnicos
- Migração de permissões (RLS):
  - `pecas`: INSERT também quando `motorista_id = private.current_motorista_id()`; UPDATE/DELETE do motorista só com `fechamento_id IS NULL AND fatura_id IS NULL`.
  - `fechamentos`: SELECT para motorista em `tipo = 'motorista' AND motorista_id = current_motorista_id()`.
  - `fechamento_viagens` e `fechamento_descontos`: SELECT quando ligados a esse fechamento (e `tipo = 'motorista'` nas viagens).
- `custos.tsx`: atalhos Peça (`/app/pecas`) e Desconto (`/app/descontos`) liberados ao motorista.
- `lancamentos-motorista.tsx` no modo motorista: motorista/veículo fixos, sem painel de fatura de fornecedor; desconto em modo consulta unificada.
- Perfil: novo card de fechamentos ordenado por `vencimento`, lendo só colunas do motorista.
- Teste pequeno do total em aberto e do líquido exibidos ao motorista.
