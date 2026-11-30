DROP POLICY IF EXISTS "pecas insert" ON public.pecas;
CREATE POLICY "pecas insert"
ON public.pecas
FOR INSERT
TO authenticated
WITH CHECK (
  private.is_staff(auth.uid())
  OR motorista_id = private.current_motorista_id()
);

DROP POLICY IF EXISTS "pecas update" ON public.pecas;
CREATE POLICY "pecas update"
ON public.pecas
FOR UPDATE
TO authenticated
USING (
  private.is_staff(auth.uid())
  OR (motorista_id = private.current_motorista_id() AND fechamento_id IS NULL AND fatura_id IS NULL)
)
WITH CHECK (
  private.is_staff(auth.uid())
  OR (motorista_id = private.current_motorista_id() AND fechamento_id IS NULL AND fatura_id IS NULL)
);

DROP POLICY IF EXISTS "pecas delete" ON public.pecas;
CREATE POLICY "pecas delete"
ON public.pecas
FOR DELETE
TO authenticated
USING (
  (private.is_staff(auth.uid()) AND fechamento_id IS NULL)
  OR (motorista_id = private.current_motorista_id() AND fechamento_id IS NULL AND fatura_id IS NULL)
);

DROP POLICY IF EXISTS "fechamentos_motorista_select" ON public.fechamentos;
CREATE POLICY "fechamentos_motorista_select"
ON public.fechamentos
FOR SELECT
TO authenticated
USING (
  tipo = 'motorista'
  AND motorista_id = private.current_motorista_id()
);

DROP POLICY IF EXISTS "fechamento_viagens_motorista_select" ON public.fechamento_viagens;
CREATE POLICY "fechamento_viagens_motorista_select"
ON public.fechamento_viagens
FOR SELECT
TO authenticated
USING (
  tipo = 'motorista'
  AND EXISTS (
    SELECT 1
    FROM public.fechamentos f
    WHERE f.id = fechamento_viagens.fechamento_id
      AND f.tipo = 'motorista'
      AND f.motorista_id = private.current_motorista_id()
  )
);

DROP POLICY IF EXISTS "fechamento_descontos_motorista_select" ON public.fechamento_descontos;
CREATE POLICY "fechamento_descontos_motorista_select"
ON public.fechamento_descontos
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.fechamentos f
    WHERE f.id = fechamento_descontos.fechamento_id
      AND f.tipo = 'motorista'
      AND f.motorista_id = private.current_motorista_id()
  )
);