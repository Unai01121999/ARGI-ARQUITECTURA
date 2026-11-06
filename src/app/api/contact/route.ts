import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { clean, escapeHtml, LIMITS, serviceOptions, validateContact } from "@/lib/contact";

/**
 * Endpoint del formulario de contacto.
 *
 * Protección: comprobación de origen, límite de tamaño, campo trampa,
 * tiempo mínimo de cumplimentación, limitación de peticiones por IP y
 * validación/saneamiento de todos los campos en el servidor.
 *
 * Envío: Resend (https://resend.com) mediante las variables RESEND_API_KEY,
 * CONTACT_TO_EMAIL y CONTACT_FROM_EMAIL. Si no están configuradas, el
 * endpoint responde 503 y el formulario lo comunica al usuario:
 * NUNCA se simula un envío correcto.
 */

const MAX_BODY = 16 * 1024;
const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Limitador en memoria (por instancia). En despliegues serverless con
// muchas instancias, sustituir por un almacén compartido (p. ej. Upstash Redis).
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const bad = (message: string, status = 400, extra: Record<string, unknown> = {}) => NextResponse.json({ ok: false, message, ...extra }, { status });

export async function POST(req: Request) {
  if (!sameOrigin(req)) return bad("Origen no permitido.", 403);
  if (!req.headers.get("content-type")?.includes("application/json")) return bad("Formato no válido.", 415);

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
  if (rateLimited(ip)) return bad("Has enviado varias consultas en poco tiempo. Espera unos minutos e inténtalo de nuevo.", 429);

  const raw = await req.text();
  if (raw.length > MAX_BODY) return bad("El mensaje es demasiado largo.", 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return bad("Formato no válido.");
  }

  // Anti-spam: campo trampa y tiempo mínimo
  const startedAt = Number(body.startedAt);
  if (clean(body.website, 200) !== "" || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return bad("No hemos podido procesar el formulario. Revísalo e inténtalo de nuevo.");
  }

  const data = {
    name: clean(body.name, LIMITS.name),
    email: clean(body.email, LIMITS.email).toLowerCase(),
    phone: clean(body.phone, LIMITS.phone),
    service: clean(body.service, 40),
    subject: clean(body.subject, LIMITS.subject).replace(/[\r\n]+/g, " "),
    message: clean(body.message, LIMITS.message),
    privacy: body.privacy === true,
  };
  const origin = clean(body.origin, 60);

  const errors = validateContact(data);
  if (Object.keys(errors).length) return bad("Revisa los campos marcados.", 422, { errors });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return bad("El servicio de envío de correo aún no está configurado.", 503, { reason: "not_configured" });
  }

  const serviceLabel = serviceOptions.find((o) => o.value === data.service)?.label ?? data.service;
  const rows: [string, string][] = [
    ["Nombre", data.name],
    ["Correo", data.email],
    ["Teléfono", data.phone || "—"],
    ["Servicio", serviceLabel],
    ["Asunto", data.subject],
    ["Página", origin || "—"],
  ];
  const html = `
    <div style="font-family:Arial,sans-serif;color:#1D3036;max-width:640px">
      <h2 style="color:#006B45;margin:0 0 16px">Nueva consulta desde la web</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#555B59;width:110px"><b>${k}</b></td><td style="padding:6px 0">${escapeHtml(v)}</td></tr>`).join("")}
      </table>
      <p style="margin:20px 0 6px;color:#555B59"><b>Mensaje</b></p>
      <div style="white-space:pre-wrap;background:#F4F5F4;padding:16px;border-radius:4px">${escapeHtml(data.message)}</div>
    </div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMensaje:\n${data.message}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: data.email,
        subject: `[Web ${siteConfig.name}] ${data.subject}`,
        html,
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error("[contact] Error del proveedor de correo:", res.status, await res.text().catch(() => ""));
      return bad("No hemos podido enviar tu mensaje en este momento. Inténtalo más tarde o contáctanos por teléfono.", 502);
    }
  } catch (err) {
    console.error("[contact] Fallo de red con el proveedor de correo:", err);
    return bad("No hemos podido enviar tu mensaje en este momento. Inténtalo más tarde o contáctanos por teléfono.", 502);
  }

  return NextResponse.json({ ok: true });
}
