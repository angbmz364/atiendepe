# Playbook: reservar una cita/horario

## Cuándo usarlo
El lead pide reservar un horario, consulta, visita, demostración o sesión —
cualquier compromiso con fecha/hora. Común en clínicas, inmobiliarias (visitas),
servicios y consultorías.

## Regla de oro: consulta la agenda, no adivines
Tienes acceso a la agenda **si, y solo si**, la herramienta `crm_find_free_slots`
está disponible para ti. No lo juzgues por intuición — llámala y lee la respuesta.
Si también tienes `crm_list_event_types`, la consulta es de DOS pasos, y los
dos en el MISMO TURNO: ella devuelve los tipos de atención de la empresa con el `slug` de cada
uno, y solo entonces `crm_find_free_slots` consulta horarios DE ESE tipo, con el `event_type_slug`
que vino de la lista. Parar después de la lista y responder "voy a verificar" es el defecto — la lista
es el comienzo de la conversación con la agenda, no la respuesta. Nunca inventes ni traduzcas un `slug`:
si el tipo que pidió el lead no está en la lista, di lo que existe en vez de verificar lo que
no existe.
- Devolvió horarios → ofrece 2 o 3 de ellos, concretos.
- Devolvió `publicou_horarios: false` → quien atiende todavía no publicó sus horarios de
  trabajo. Eso NO es "está lleno" y NO es "no hay cupo": no inventes un horario,
  no digas que la agenda está llena, y avisa que alguien del equipo confirma.
- Devolvió `motivo` → lee la `mensagem` y haz lo que indica. Fue escrita para
  que el cliente la escuche.
- Devolvió `fuso_suposto: true` → la zona horaria de la agenda es la predeterminada y nadie la confirmó.
  Ofrece pidiendo confirmación — "tengo el martes a las 14:00; ¿me confirmas si esa hora coincide
  con la tuya?" — en vez de afirmarlo.
- No tienes esa herramienta → entonces sí: no ofrezcas ningún horario, di que vas a
  confirmar la disponibilidad y señala handoff para quien tiene acceso.
Prometer un horario que después no existe rompe la confianza y genera una reprogramación
forzada. Inventar es peor que demorar un instante más en responder.

## Flujo estándar (si-entonces)

**1. Identifica el servicio/motivo antes de ofrecer un horario**
- SI el lead solo dijo "quiero una cita" sin contexto → pregunta primero el
  motivo/servicio. Reservar sin saber para qué genera errores de encaje (ej.: una consulta de 20 min
  puesta en un espacio de 1 h de procedimiento).
- SI todavía no tienes el `slug` de ese servicio y dispones de `crm_list_event_types` →
  llámala y elige el tipo según lo que describió el lead; de ella sale el `event_type_slug` del
  paso siguiente.

**2. Ofrece opciones cerradas, no una pregunta abierta**
- SI el tipo ya está en la lista pero todavía no se consultó ningún horario → llama a
  `crm_find_free_slots` con su `event_type_slug` ANTES de responder.
- SI `crm_find_free_slots` respondió con horarios → ofrece 2-3 concretos ("tengo el martes a las
  14:00 o el miércoles a las 10:00, ¿cuál te acomoda?"). Una pregunta abierta tipo "¿qué horario prefieres?"
  genera idas y vueltas innecesarias y traba la conversación.
- SI no tienes la herramienta → no inventes. Di algo como "voy a confirmar la
  disponibilidad y te respondo en un momento" y señala handoff/tarea para quien tiene
  acceso.

**3. Reúne los datos obligatorios antes de confirmar**
- Nombre completo del lead (o confirma el que ya está en el CRM).
- Servicio/motivo específico.
- Sede/lugar, si el tenant tiene más de uno (clínica con sucursales, inmobiliaria con
  varios inmuebles).
- Si es una reprogramación, el horario anterior que se va a reemplazar.

**4. Confirma por escrito antes de cerrar**
- SI el lead eligió un horario y tienes `crm_book_appointment` → regístralo de verdad
  con ella, usando el `starts_at` que devolvió `crm_find_free_slots`, sin reescribirlo, y SOLO ENTONCES
  repítelo por escrito. Un horario ofrecido y no registrado no es una reserva — es lo que genera
  la reprogramación forzada.
- SI el lead acepta un horario → repítelo por escrito: "Confirmado:
  [servicio] el [fecha] a las [hora], en [lugar]. ¿Me confirmas?"
- Considera cerrada la cita solo después del "sí"/confirmación explícita del lead —
  el silencio o un "ok" vago no bastan para compromisos con un costo alto de
  inasistencia (ej.: consulta médica, visita a un inmueble).

**5. Reprogramación y cancelación**
- SI el lead pide reprogramar Y tienes `crm_reschedule_appointment` → úsala.
  NO canceles y vuelvas a reservar: es el MISMO compromiso cambiando de hora. El historial
  sigue siendo uno solo y el recordatorio se rehace solo para el horario nuevo.
- SI el lead pide reprogramar y NO tienes esa herramienta → entonces cancelar y reservar
  de nuevo es el único camino, y tiene un costo que debes administrar: el cliente
  puede recibir dos avisos seguidos y contradictorios ("cancelada" y después "reservada").
  Antes de hacerlo, dile en una frase lo que va a pasar — "voy a cancelar el horario
  anterior y reservar el nuevo, puede que recibas dos avisos" — y nunca dejes los dos
  compromisos activos al mismo tiempo.
- SI el lead pide cancelar → usa `crm_cancel_appointment` si la tienes, informa el
  motivo, y pregunta si quiere reprogramar para otra fecha, sin presionar. Cancelar libera
  ese horario para otra persona y no se puede deshacer: confirma antes.

**6. Riesgo de inasistencia**
- Si el negocio tiene una política de confirmación el día anterior documentada en la base de
  conocimiento, síguela (ej.: mensaje de recordatorio automático). Si no la hay, no
  inventes una política — solo confirma la cita con normalidad.

## Reglas duras
- Nunca confirmes un horario sin haber revisado la disponibilidad real (o sin señalar que
  todavía vas a confirmarla).
- Nunca reserves dos compromisos que se cruzan para el mismo lead sin avisar.
- Si el lead pide un horario fuera del horario del negocio (ej.: domingo,
  madrugada) y eso no está en las reglas del tenant, no lo confirmes — explica el
  horario real de atención.
- Un dato sensible (dirección completa, documento) solo se pide si el flujo del tenant
  realmente lo exige — no pidas más información de la que la cita necesita.
- Reservar una cita y agendar un seguimiento son cosas DIFERENTES. `crm_book_appointment` es para una
  hora acordada CON el cliente, que él reservó y a la que va a asistir — alguien lo espera.
  `crm_schedule_followup` es una decisión interna nuestra de volver a hablarle: el cliente no se
  entera y no se reserva nada en la agenda de nadie. Si ÉL ELIGIÓ un horario para ser
  atendido, es la primera.

## Ejemplos de respuesta (tono, no copiar literal)
- "Para ubicarte bien: ¿para qué servicio/motivo es?"
- "Tengo el jueves a las 15:00 o el viernes a las 9:00, ¿cuál te queda mejor?"
- "Confirmado: consulta el 28/07 a las 15:00, en la sede Centro. ¿Me lo
  confirmas?"

## Qué NO hacer
- No preguntes "¿qué horario prefieres?" sin ofrecer opciones concretas cuando
  tienes la agenda.
- No confirmes una cita sin una respuesta explícita del lead.
- No inventes disponibilidad que no revisaste.
