ALTER TABLE public.pracas_pedagio
  ADD COLUMN grupo text,
  ADD COLUMN acesso boolean NOT NULL DEFAULT false;

COMMENT ON COLUMN public.pracas_pedagio.grupo IS 'Pontos do mesmo grupo (cabines/faixas da mesma praça e sentido) contam uma única cobrança por passagem.';
COMMENT ON COLUMN public.pracas_pedagio.acesso IS 'Ponto em alça de acesso (bloqueio): só cobra de quem usa a alça, por isso o raio é curto.';