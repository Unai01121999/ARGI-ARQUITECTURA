/**
 * Validación compartida (cliente y servidor) del formulario de contacto.
 * El servidor vuelve a validar SIEMPRE: la validación del navegador es solo
 * una ayuda para el usuario.
 */
import { services } from "@/data/services";

export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: "otro", label: "Otro / no lo tengo claro" },
] as const;

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  message: string;
  privacy: boolean;
  /** Campo trampa: debe llegar vacío. */
  website: string;
  /** Momento (ms) en que se mostró el formulario. */
  startedAt: number;
  /** Página desde la que se envía. */
  origin: string;
}

export type ContactErrors = Partial<Record<"name" | "email" | "phone" | "service" | "subject" | "message" | "privacy", string>>;

export const LIMITS = { name: 120, email: 160, phone: 30, subject: 150, message: 4000 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{9,20}$/;

/** Elimina caracteres de control y espacios sobrantes. */
export function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

export function validateContact(data: Omit<ContactPayload, "website" | "startedAt" | "origin">): ContactErrors {
  const errors: ContactErrors = {};
  if (data.name.length < 2) errors.name = "Indícanos tu nombre y apellidos.";
  if (!data.email) errors.email = "Necesitamos un correo electrónico para responderte.";
  else if (!EMAIL_RE.test(data.email)) errors.email = "Revisa el correo electrónico: parece que no es válido (ej.: nombre@dominio.com).";
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = "Revisa el teléfono: usa solo números, espacios o el prefijo +34.";
  if (!serviceOptions.some((o) => o.value === data.service)) errors.service = "Selecciona el tipo de servicio que necesitas.";
  if (data.subject.length < 3) errors.subject = "Escribe un asunto breve para tu consulta.";
  if (data.message.length < 20) errors.message = "Cuéntanos un poco más (al menos 20 caracteres) para poder ayudarte.";
  if (!data.privacy) errors.privacy = "Debes aceptar la política de privacidad para enviar el formulario.";
  return errors;
}

export function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
