/**
 * AtiendePeru: envía por WhatsApp el resumen del reporte diario.
 *
 * Usa el número y la conexión configurados en el aviso de agendamiento (si está
 * apagado, no se envía nada) y respeta el ritmo de envío del número.
 * No reintenta: el reporte completo queda siempre en la pantalla.
 */
import { destinosDe, type AvisoDeAgendamentoDeps } from "@/lib/agenda/aviso-de-agendamento";
import type { OperacaoDoDia } from "@/lib/operacao/tipos";

type Negocios = OperacaoDoDia["funil"]["ganhos"];

/** "S/ 1,234.50"; suma por moneda y omite los negocios sin valor registrado. */
function montos(negocios: Negocios): string {
  const porMoneda = new Map<string, number>();
  for (const n of negocios) {
    if (n.valor_cents == null) continue;
    const moneda = n.moeda ?? "PEN";
    porMoneda.set(moneda, (porMoneda.get(moneda) ?? 0) + n.valor_cents);
  }
  return [...porMoneda]
    .map(([moneda, cents]) => new Intl.NumberFormat("es-PE", { style: "currency", currency: moneda }).format(cents / 100))
    .join(" + ");
}

export function textoDelResumen(c: OperacaoDoDia, dia: string, enlace: string): string {
  const [anio, mes, d] = dia.split("-");
  const total = montos(c.funil.ganhos);
  return [
    `*Reporte del día ${d}/${mes}/${anio}*`,
    "",
    `Conversaciones nuevas: ${c.contadores.novas.total}`,
    `Clientes que escribieron: ${c.contadores.com_entrada.total}`,
    `Esperando a una persona: ${c.aguardando.length}`,
    `Ventas cerradas: ${c.funil.ganhos.length}${total ? ` (${total})` : ""}`,
    `Ventas perdidas: ${c.funil.perdidos.length}`,
    "",
    `Detalle: ${enlace}`,
  ].join("\n");
}

export type DepsDelReporte = Pick<AvisoDeAgendamentoDeps, "transporte" | "pacing" | "clock"> & {
  db: Pick<AvisoDeAgendamentoDeps["db"], "carregaConfig" | "carregaCanal" | "destinoEhDaPropriaOrganizacao">;
};

export async function enviarReportePorWhatsApp(
  deps: DepsDelReporte,
  orgId: string,
  texto: string,
): Promise<"enviado" | "sin_configuracion" | "sin_canal" | "ritmo" | "destino_invalido"> {
  const cfg = await deps.db.carregaConfig(orgId);
  const destinos = cfg ? destinosDe(cfg) : [];
  if (!cfg?.ligado || !cfg.channel_session_id || destinos.length === 0) return "sin_configuracion";

  const canal = await deps.db.carregaCanal(orgId, cfg.channel_session_id);
  if (!canal || !(await deps.transporte.configurado(orgId, canal))) return "sin_canal";

  let resultado: "enviado" | "ritmo" | "destino_invalido" = "destino_invalido";
  for (const { destino } of destinos) {
    if (await deps.db.destinoEhDaPropriaOrganizacao(orgId, destino)) continue;
    const agora = deps.clock();
    if (!(await deps.pacing.decide(orgId, cfg.channel_session_id, agora)).liberado) return "ritmo";
    const to = await deps.transporte.resolveDestino(orgId, canal, destino);
    if (!to) continue;
    await deps.transporte.envia(orgId, canal, to, texto);
    await deps.pacing.registraEnvio(orgId, cfg.channel_session_id, agora);
    resultado = "enviado";
  }
  return resultado;
}
