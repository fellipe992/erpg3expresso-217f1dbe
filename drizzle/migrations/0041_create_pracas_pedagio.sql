CREATE TABLE public.pracas_pedagio (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chave text NOT NULL UNIQUE,
  nome text NOT NULL,
  concessionaria text NOT NULL DEFAULT '',
  rodovia text NOT NULL DEFAULT '',
  uf text NOT NULL DEFAULT '',
  municipio text NOT NULL DEFAULT '',
  km numeric,
  tipo text NOT NULL DEFAULT 'praca',
  latitude double precision NOT NULL,
  longitude double precision NOT NULL,
  direcao numeric,
  raio_m integer NOT NULL DEFAULT 150,
  tarifa_passeio numeric NOT NULL,
  tarifa_moto numeric,
  tarifa_eixo numeric,
  tarifa_comercial_fixa numeric,
  tarifa_passeio_fds numeric,
  tarifa_moto_fds numeric,
  tarifa_eixo_fds numeric,
  tarifa_comercial_fixa_fds numeric,
  tarifa_data date,
  regulador text,
  fonte text NOT NULL DEFAULT '',
  fonte_url text,
  ativo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.pracas_pedagio IS 'Praças de pedágio e pórticos free flow do Brasil (OpenStreetMap + tabelas oficiais ANTT). direcao = rumo do tráfego cobrado em graus (nulo = cobra nos dois sentidos).';

CREATE INDEX pracas_pedagio_ativo_chave_idx ON public.pracas_pedagio (ativo, chave);

GRANT SELECT ON public.pracas_pedagio TO authenticated;
GRANT ALL ON public.pracas_pedagio TO service_role;

ALTER TABLE public.pracas_pedagio ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuarios logados leem pracas de pedagio"
  ON public.pracas_pedagio FOR SELECT TO authenticated USING (true);

CREATE TRIGGER pracas_pedagio_updated_at
  BEFORE UPDATE ON public.pracas_pedagio
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();