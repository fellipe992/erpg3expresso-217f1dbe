# Peças, descontos e fechamentos no app do motorista

## O que o motorista passa a ter
- **Minhas peças**: lança peças que comprou/usou (data, veículo dele, descrição, quantidade, valor, fornecedor, nota fiscal) e vê a lista das suas peças, com selo "Em aberto" ou "Descontada no fechamento nº X".
- **Meus descontos**: lista do que vai ser ou já foi descontado dele — peças, abastecimentos do veículo agregado e adiantamentos — com total em aberto do período.
- **Meus fechamentos**: lista dos fechamentos gerados para ele (período, viagens, valor bruto, descontos, líquido, status e vencimento), com detalhe de cada um.
- Itens novos no menu do motorista: Minhas peças, Meus descontos, Meus fechamentos.

## O que o motorista NÃO vê
- Valores cobrados do cliente, faturas de cliente, contas a receber, rentabilidade, faturas de fornecedor.
- Fechamentos de outros motoristas e fechamentos do tipo cliente.
- Nos fechamentos, apenas o valor pago a ele (frete/pedágio/adicionais do motorista), nunca o valor do cliente.

## Regras de proteção
- Motorista só lança peça para si mesmo e para o veículo dele; não edita nem apaga peça já incluída em fechamento ou fatura.
- Pode corrigir/apagar uma peça própria somente enquanto ela estiver em aberto.
- A equipe continua com acesso total como hoje; nenhum valor, vencimento ou vínculo existente é alterado.

## Detalhes técnicos
- Migração de permissões (RLS):
  - `pecas`: INSERT permitido também quando `motorista_id = private.current_motorista_id()`; UPDATE/DELETE do motorista só com `fechamento_id IS NULL AND fatura_id IS NULL`.
  - `fechamentos`: SELECT extra para motorista em `tipo = 'motorista' AND motorista_id = current_motorista_id()`.
  - `fechamento_viagens`: SELECT extra via fechamento acima e `tipo = 'motorista'`.
  - `fechamento_descontos`: SELECT extra via fechamento do próprio motorista.
  - Abastecimentos e adiantamentos já permitem leitura própria; sem mudança.
- A conta a pagar da empresa criada pelo gatilho da peça segue igual (gatilho é security definer).
- `src/components/lancamentos/lancamentos-motorista.tsx`: no modo motorista, fixar motorista/veículo do usuário, esconder painel de fatura de fornecedor e colunas financeiras da empresa.
- Nova tela `/app/meus-descontos` (lista unificada usando `buscarDescontosPendentes` + itens já vinculados) e `/app/meus-fechamentos` (consulta só colunas do motorista).
- `app-sidebar.tsx`: grupo do motorista com os três itens; liberar `/app/pecas` para motorista.
- Teste pequeno do cálculo do total em aberto/líquido exibido ao motorista.
