import type { Metadata } from "next";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { fullAddress, siteConfig, whatsappHref } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { GoogleMap } from "@/components/GoogleMap";
import { SocialLinks } from "@/components/SocialLinks";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { pageMetadata } from "@/lib/seo";
import heroImg from "@/assets/img/planos-azul.webp";

export const metadata: Metadata = pageMetadata({
  title: `Contacto: arquitectos en ${siteConfig.location.locality} (${siteConfig.location.province})`,
  description: `Contacta con ${siteConfig.fullName} en ${siteConfig.location.locality}. Teléfono, correo, WhatsApp y formulario para solicitar información o presupuesto de tu proyecto.`,
  path: "/contacto",
});

const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;

const cards = [
  { Icon: Phone, label: "Teléfono", value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phoneHref}`, action: "Llamar" },
  { Icon: Mail, label: "Correo electrónico", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, action: "Escribir un correo" },
  { Icon: WhatsAppIcon, label: "WhatsApp", value: "Escríbenos un mensaje", href: whatsappHref(), action: "Abrir WhatsApp", external: true },
  { Icon: MapPin, label: "Estudio", value: fullAddress, href: directions, action: "Cómo llegar", external: true },
];

export default function ContactoPage() {
  return (
    <>
      <PageHero
        size="sm"
        title="Hablemos de tu proyecto"
        eyebrow="Contacto"
        intro="Cuéntanos qué necesitas. Te responderemos lo antes posible para concertar una primera conversación, sin compromiso."
        image={heroImg}
        imageAlt="Planos técnicos de un proyecto de arquitectura"
        breadcrumbs={[{ label: "Contacto", href: "/contacto" }]}
      />

      {/* 1 · Datos de contacto */}
      <section className="section pb-14 sm:pb-16 lg:pb-20" aria-labelledby="datos">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Datos de contacto</p>
            <h2 id="datos" className="h-section">
              Llámanos, escríbenos o visítanos
            </h2>
            <p className="lead mt-5">Para reuniones en el estudio te recomendamos concertar cita previamente.</p>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map(({ Icon, label, value, href, action, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col rounded-[4px] border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-logo/40 hover:shadow-[0_24px_50px_-30px_rgba(29,48,54,0.35)] xl:p-7"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-brand-50 text-logo transition-colors duration-300 group-hover:bg-logo group-hover:text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="mt-6 text-[0.72rem] font-semibold tracking-[0.14em] text-body/80 uppercase">{label}</span>
                  <span className="mt-1.5 font-display text-[1.05rem] leading-snug font-medium break-words text-ink">
                    {/* En los correos, permite partir la línea justo después de la @ */}
                    {value.includes("@") ? (
                      <>
                        {value.split("@")[0]}@<wbr />
                        {value.split("@")[1]}
                      </>
                    ) : (
                      value
                    )}
                  </span>
                  <span className="mt-auto pt-5 text-sm font-semibold text-logo">{action} →</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2 · Horario y mapa */}
      <section className="bg-mist py-14 sm:py-16 lg:py-20" aria-labelledby="ubicacion">
        <div className="container-site grid gap-6 lg:grid-cols-12">
          <div className="rounded-[4px] bg-white p-7 sm:p-9 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-brand-50 text-logo">
                <Clock className="size-5" aria-hidden />
              </span>
              <h2 className="text-xl font-medium">Horario de atención</h2>
            </div>
            <dl className="mt-7 divide-y divide-line border-y border-line">
              {siteConfig.contact.weekly.map(({ day, time }) => (
                <div key={day} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="font-medium text-ink">{day}</dt>
                  <dd className={`text-right text-[0.95rem] tabular-nums ${time === "Cerrado" ? "text-body/70" : "text-ink"}`}>{time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-body/80">{siteConfig.contact.hoursNote}</p>
          </div>

          <div className="flex flex-col lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id="ubicacion" className="text-xl font-medium">
                  Cómo llegar
                </h2>
                <p className="mt-1 text-[0.95rem]">{fullAddress}</p>
              </div>
              <a href={directions} target="_blank" rel="noopener noreferrer" className="link-arrow">
                Ver ruta en Google Maps <Navigation />
              </a>
            </div>
            <GoogleMap className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:flex-1" />
          </div>
        </div>
      </section>

      {/* 3 · Formulario */}
      <section id="formulario" className="section" aria-labelledby="form-title">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="eyebrow mb-4">Formulario</p>
              <h2 id="form-title" className="h-section">
                Envíanos tu consulta
              </h2>
              <p className="lead mx-auto mt-5 max-w-xl">Completa el formulario y te contestaremos normalmente en uno o dos días laborables.</p>
            </div>
            <div className="mt-10 rounded-[4px] border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(29,48,54,0.35)] sm:p-10">
              <ContactForm origin="contacto" />
            </div>
            <div className="mt-12 flex flex-col items-center gap-4">
              <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-body/80 uppercase">Síguenos</p>
              <SocialLinks />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
