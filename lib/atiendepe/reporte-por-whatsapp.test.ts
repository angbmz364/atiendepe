import { describe, expect, it, vi } from "vitest";

import { enviarReportePorWhatsApp, textoDelResumen, type DepsDelReporte } from "./reporte-por-whatsapp";

const conteudo = {
  contadores: { novas: { total: 3 }, com_entrada: { total: 7 } },
  aguardando: [{}],
  funil: { ganhos: [{ valor_cents: 2500, moeda: "PEN" }, { valor_cents: null, moeda: null }], perdidos: [] },
} as never;

function deps(cfg: object | null, liberado = true) {
  const envia = vi.fn(async () => ({ externalId: "x" }));
  return {
    envia,
    deps: {
      db: {
        carregaConfig: async () => cfg,
        carregaCanal: async () => ({}),
        destinoEhDaPropriaOrganizacao: async () => false,
      },
      transporte: { configurado: async () => true, resolveDestino: async () => "51999999999@c.us", envia },
      pacing: { decide: async () => ({ liberado }), registraEnvio: async () => {} },
      clock: () => new Date("2026-12-31T21:00:00Z"),
    } as unknown as DepsDelReporte,
  };
}

const activo = { ligado: true, channel_session_id: "c1", telefone_destino: "51999999999", grupo_destino: null };

describe("reporte diario por WhatsApp", () => {
  it("resume ventas cerradas con su monto", () => {
    const texto = textoDelResumen(conteudo, "2026-12-31", "https://ejemplo/r");
    expect(texto).toContain("31/12/2026");
    expect(texto).toMatch(/Ventas cerradas: 2 \(S\/\s?25\.00\)/);
    expect(texto).toContain("Esperando a una persona: 1");
  });

  it("envía al número del aviso de agendamiento", async () => {
    const t = deps(activo);
    await expect(enviarReportePorWhatsApp(t.deps, "org", "hola")).resolves.toBe("enviado");
    expect(t.envia).toHaveBeenCalledOnce();
  });

  it("no envía si el aviso está apagado o sin configurar", async () => {
    for (const cfg of [null, { ...activo, ligado: false }, { ...activo, telefone_destino: null }]) {
      const t = deps(cfg);
      await expect(enviarReportePorWhatsApp(t.deps, "org", "hola")).resolves.toBe("sin_configuracion");
      expect(t.envia).not.toHaveBeenCalled();
    }
  });

  it("respeta el ritmo de envío del número", async () => {
    const t = deps(activo, false);
    await expect(enviarReportePorWhatsApp(t.deps, "org", "hola")).resolves.toBe("ritmo");
    expect(t.envia).not.toHaveBeenCalled();
  });
});
