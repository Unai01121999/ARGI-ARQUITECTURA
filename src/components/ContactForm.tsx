"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, CircleCheck, LoaderCircle, TriangleAlert } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import { LIMITS, serviceOptions, validateContact, type ContactErrors } from "@/lib/contact";

type Status = "idle" | "sending" | "success" | "error" | "unavailable";

interface Props {
  defaultService?: string;
  messagePlaceholder?: string;
  /** Identificador de la página de origen (se incluye en el correo). */
  origin?: string;
  compact?: boolean;
}

const empty = { name: "", email: "", phone: "", service: "", subject: "", message: "", privacy: false };

export function ContactForm({ defaultService = "", messagePlaceholder, origin = "contacto", compact = false }: Props) {
  const uid = useId();
  const [values, setValues] = useState({ ...empty, service: defaultService });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [website, setWebsite] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    // Preselección del servicio desde la URL (?servicio=particulares)
    if (!defaultService) {
      const s = new URLSearchParams(window.location.search).get("servicio");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura inicial de la URL tras la hidratación
      if (s && serviceOptions.some((o) => o.value === s)) setValues((v) => ({ ...v, service: s }));
    }
  }, [defaultService]);

  const id = (f: string) => `${uid}-${f}`;

  const update = (field: keyof typeof empty, value: string | boolean) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field] || errors[field]) {
      const e = validateContact(next);
      setErrors((prev) => ({ ...prev, [field]: e[field] }));
    }
  };

  const blur = (field: keyof typeof empty) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const e = validateContact(values);
    setErrors((prev) => ({ ...prev, [field]: e[field] }));
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const trimmed = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };
    const e = validateContact(trimmed);
    setErrors(e);
    setTouched({ name: true, email: true, phone: true, service: true, subject: true, message: true, privacy: true });
    const firstError = Object.keys(e)[0];
    if (firstError) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(firstError))}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...trimmed, website, startedAt: startedAt.current, origin }),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string; errors?: ContactErrors };
      if (res.ok) {
        setStatus("success");
        setValues({ ...empty, service: defaultService });
        setTouched({});
      } else if (res.status === 503) {
        setStatus("unavailable");
        setServerMessage(data.message ?? "");
      } else {
        if (data.errors) setErrors(data.errors);
        setStatus("error");
        setServerMessage(data.message ?? "No hemos podido enviar tu mensaje. Inténtalo de nuevo en unos minutos.");
      }
    } catch {
      setStatus("error");
      setServerMessage("No hay conexión con el servidor. Comprueba tu conexión a internet e inténtalo de nuevo.");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[4px] border border-brand/20 bg-brand-50 p-8 text-center outline-none sm:p-12">
        <CircleCheck className="mx-auto size-12 text-brand" aria-hidden />
        <h3 className="mt-5 text-2xl font-medium">Gracias, hemos recibido tu mensaje</h3>
        <p className="mx-auto mt-3 max-w-md">
          Te responderemos lo antes posible, normalmente en uno o dos días laborables. Si tu consulta es urgente, puedes llamarnos al{" "}
          <a href={`tel:${siteConfig.contact.phoneHref}`} className="font-semibold text-brand">
            {siteConfig.contact.phone}
          </a>
          .
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline mt-8">
          Enviar otra consulta
        </button>
      </div>
    );
  }

  const invalid = (f: keyof ContactErrors) => Boolean(touched[f] && errors[f]);
  const errorText = (f: keyof ContactErrors) =>
    invalid(f) ? (
      <p id={id(`${f}-error`)} className="field-error">
        {errors[f]}
      </p>
    ) : null;
  const aria = (f: keyof ContactErrors) => ({
    id: id(f),
    "aria-invalid": invalid(f),
    "aria-describedby": invalid(f) ? id(`${f}-error`) : undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative" aria-describedby={id("required-note")}>
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor={id("name")} className="field-label">
            Nombre y apellidos <Req />
          </label>
          <input
            {...aria("name")}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.name}
            required
            className="field-input"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => blur("name")}
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor={id("email")} className="field-label">
            Correo electrónico <Req />
          </label>
          <input
            {...aria("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            required
            className="field-input"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            onBlur={() => blur("email")}
          />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor={id("phone")} className="field-label">
            Teléfono <span className="font-normal text-body/70">(opcional)</span>
          </label>
          <input
            {...aria("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={LIMITS.phone}
            className="field-input"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            onBlur={() => blur("phone")}
          />
          {errorText("phone")}
        </div>
        <div>
          <label htmlFor={id("service")} className="field-label">
            Tipo de servicio <Req />
          </label>
          <select
            {...aria("service")}
            name="service"
            required
            className="field-input appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23006B45' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            onBlur={() => blur("service")}
          >
            <option value="" disabled>
              Selecciona una opción
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errorText("service")}
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label htmlFor={id("subject")} className="field-label">
            Asunto <Req />
          </label>
          <input
            {...aria("subject")}
            name="subject"
            type="text"
            maxLength={LIMITS.subject}
            required
            className="field-input"
            value={values.subject}
            onChange={(e) => update("subject", e.target.value)}
            onBlur={() => blur("subject")}
          />
          {errorText("subject")}
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label htmlFor={id("message")} className="field-label">
            Mensaje <Req />
          </label>
          <textarea
            {...aria("message")}
            name="message"
            rows={compact ? 5 : 6}
            maxLength={LIMITS.message}
            required
            placeholder={messagePlaceholder ?? "Cuéntanos brevemente tu proyecto, la localidad y, si los tienes, los plazos."}
            className="field-input min-h-36 resize-y leading-relaxed"
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() => blur("message")}
          />
          <div className="flex justify-between gap-4">
            {errorText("message") ?? <span />}
            <span className="mt-1.5 text-[0.72rem] text-body/60">
              {values.message.length}/{LIMITS.message}
            </span>
          </div>
        </div>

        {/* Campo trampa anti-spam: invisible para personas */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={id("website")}>No rellenes este campo</label>
          <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>

        <div className={compact ? "" : "sm:col-span-2"}>
          <div className="flex items-start gap-3">
            <input
              {...aria("privacy")}
              name="privacy"
              type="checkbox"
              required
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand"
              checked={values.privacy}
              onChange={(e) => update("privacy", e.target.checked)}
              onBlur={() => blur("privacy")}
            />
            <label htmlFor={id("privacy")} className="cursor-pointer text-[0.85rem] leading-relaxed">
              He leído y acepto la{" "}
              <Link href="/politica-privacidad" className="font-medium text-brand underline underline-offset-2" target="_blank">
                política de privacidad
              </Link>
              . Los datos se utilizarán únicamente para responder a esta consulta. <Req />
            </label>
          </div>
          {errorText("privacy")}
        </div>
      </div>

      {(status === "error" || status === "unavailable") && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-6 flex gap-3 rounded-[4px] border border-amber-300 bg-amber-50 p-5 text-[0.9rem] text-ink outline-none">
          <TriangleAlert className="mt-0.5 size-5 shrink-0 text-amber-600" aria-hidden />
          <div>
            {status === "unavailable" ? (
              <>
                <p className="font-semibold">El envío online todavía no está disponible.</p>
                <p className="mt-1">
                  {serverMessage || "Tu mensaje no se ha enviado."} Mientras tanto, puedes contactarnos por{" "}
                  <a className="font-semibold text-brand underline" href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(values.message)}`}>
                    correo electrónico
                  </a>
                  , por{" "}
                  <a className="font-semibold text-brand underline" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>{" "}
                  o llamando al{" "}
                  <a className="font-semibold text-brand underline" href={`tel:${siteConfig.contact.phoneHref}`}>
                    {siteConfig.contact.phone}
                  </a>
                  .
                </p>
              </>
            ) : (
              <p>{serverMessage}</p>
            )}
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id={id("required-note")} className="text-[0.78rem] text-body/80">
          <Req /> Campos obligatorios
        </p>
        <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">
          {status === "sending" ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden /> Enviando…
            </>
          ) : (
            <>
              Enviar consulta <ArrowRight />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Req() {
  return (
    <span className="text-brand" aria-hidden>
      *
    </span>
  );
}
