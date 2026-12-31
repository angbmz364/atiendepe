-- Español y soles (PEN). Idempotente: solo cambia lo que sigue con el valor original en
-- portugués, así no pisa nombres elegidos desde el panel. Los slugs no se tocan.

-- Funciones que crean el embudo y los tipos de cita de cada empresa nueva
do $x$
declare
  f record; d text; n text; r record;
begin
  for f in select p.oid from pg_proc p join pg_namespace s on s.oid = p.pronamespace
           where s.nspname = 'public'
             and p.proname in ('fn_seed_default_pipeline_for_org', 'fn_semear_tipos_de_agendamento')
  loop
    d := pg_get_functiondef(f.oid); n := d;
    for r in select * from (values
      ('''Carrinho abandonado''', '''Carrito abandonado'''),
      ('''Aguardando pagamento''', '''Esperando pago'''),
      ('''Pago''', '''Pagado'''),
      ('''Em separação''', '''En preparación'''),
      ('''Entregue''', '''Entregado'''),
      ('''Pós-venda''', '''Posventa'''),
      ('''Reunião''', '''Reunión'''),
      ('''Atendimento''', '''Atención''')
    ) as t(pt, es) loop
      n := replace(n, r.pt, r.es);
    end loop;
    if n <> d then execute n; end if;
  end loop;
end $x$;

update public.crm_stages s set name = t.es
from (values
  ('carrinho_abandonado', 'Carrinho abandonado', 'Carrito abandonado'),
  ('aguardando_pagamento', 'Aguardando pagamento', 'Esperando pago'),
  ('pago', 'Pago', 'Pagado'),
  ('em_separacao', 'Em separação', 'En preparación'),
  ('entregue', 'Entregue', 'Entregado'),
  ('pos_venda', 'Pós-venda', 'Posventa')
) as t(slug, pt, es)
where s.slug = t.slug and s.name = t.pt;

update public.calendar_event_types e set name = t.es
from (values ('reuniao', 'Reunião', 'Reunión'), ('atendimento', 'Atendimento', 'Atención')) as t(slug, pt, es)
where e.slug = t.slug and e.name = t.pt;

-- La razón social de relleno del instalador pasa a ser el nombre comercial.
-- El slug 'minha-empresa' se conserva: el instalador lo usa para encontrar la empresa.
update public.organizations set legal_name = display_name
where legal_name = 'Minha Empresa' and display_name <> 'Minha Empresa';

update public.organizations set currency = 'PEN' where slug = 'minha-empresa' and currency = 'BRL';
alter table public.organizations alter column locale set default 'es';
alter table public.organizations alter column currency set default 'PEN';
