import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, siteConfig, whatsappHref } from "@/config/site";
import { WhatsAppIcon } from "./BrandIcons";

/** Bloque de datos de contacto reutilizable (páginas de servicio y contacto). */
export function ContactAside({ showHours = true }: { showHours?: boolean }) {
  const items = [
    { Icon: Phone, label: "Teléfono", value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phoneHref}` },
    { Icon: Mail, label: "Correo electrónico", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
    { Icon: WhatsAppIcon, label: "WhatsApp", value: "Escríbenos un mensaje", href: whatsappHref(), external: true },
    { Icon: MapPin, label: "Estudio", value: fullAddress },
  ];
  return (
    <div>
      <ul className="space-y-6">
        {items.map(({ Icon, label, value, href, external }) => (
          <li key={label} className="flex gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
              <Icon className="size-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-body/80 uppercase">{label}</p>
              {href ? (
                <a
                  href={href}
                  className="mt-0.5 block font-medium break-words text-ink transition-colors hover:text-brand"
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {value}
                </a>
              ) : (
                <p className="mt-0.5 font-medium text-ink">{value}</p>
              )}
            </div>
          </li>
        ))}
        {showHours && (
          <li className="flex gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
              <Clock className="size-5" aria-hidden />
            </span>
            <div>
              <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-body/80 uppercase">Horario de atención</p>
              <dl className="mt-0.5 space-y-0.5 text-[0.92rem]">
                {siteConfig.contact.hours.map((h) => (
                  <div key={h.days}>
                    <dt className="inline font-medium text-ink">{h.days}: </dt>
                    <dd className="inline">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        )}
      </ul>
    </div>
  );
}
