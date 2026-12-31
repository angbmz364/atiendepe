-- Publica las instrucciones de la IA. Las versiones son inmutables: se inserta una nueva
-- solo si el texto cambió y se mueve el puntero.
with v as (
  insert into public.playbook_versions (organization_id, layer, content)
  select null, 'platform', :'plataforma'
  where not exists (
    select 1 from public.playbook_pointers p join public.playbook_versions a on a.id = p.version_id
    where p.organization_id is null and p.layer = 'platform' and a.content = :'plataforma')
  returning id)
update public.playbook_pointers p set version_id = v.id, updated_at = now()
from v where p.organization_id is null and p.layer = 'platform';

with nuevas(name, description, body, matcher) as (values
  ('objecao-preco',
   'Playbook para manejar la objeción de precio en WhatsApp: diagnostica el motivo real detrás del "caro" antes de reaccionar, sin ceder descuentos no autorizados.',
   :'precio',
   '{"any_keywords": ["caro", "costoso", "descuento", "rebaja", "bajar el precio", "mejor precio", "más barato", "más económico", "fuera de mi presupuesto", "no me alcanza", "precio alto", "precio elevado"], "probe_keywords": ["cuánto cuesta", "cuánto está", "cuánto es", "cuánto sale", "qué precio", "cuotas", "condiciones de pago", "forma de pago", "formas de pago"]}'::jsonb),
  ('agendamento',
   'Playbook para reservar o reprogramar citas (consulta, visita, sesión): consulta la agenda real en dos pasos (tipos y después horarios) con las herramientas cuando existen, nunca inventa disponibilidad y confirma por escrito antes de cerrar.',
   :'citas',
   '{"any_keywords": ["agendar", "agenda", "una cita", "mi cita", "la cita", "sacar cita", "reservar", "reserva", "separar un horario", "horario disponible", "horarios disponibles", "a qué hora atienden", "reprogramar", "cambiar la hora", "cancelar la hora"], "probe_keywords": ["a qué hora", "qué día", "qué días", "hay cupo", "tienen cupo", "disponibilidad"]}'::jsonb)
), v as (
  insert into public.skill_versions (organization_id, name, description, body, matcher)
  select null, n.name, n.description, n.body, n.matcher from nuevas n
  where not exists (
    select 1 from public.skill_pointers p join public.skill_versions a on a.id = p.version_id
    where p.organization_id is null and p.name = n.name
      and a.body = n.body and a.description = n.description and a.matcher = n.matcher)
  returning id, name)
update public.skill_pointers p set version_id = v.id, updated_at = now()
from v where p.organization_id is null and p.name = v.name;
