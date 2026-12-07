import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, legalNav, mainNav, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-[0.92rem] leading-relaxed">
            Estudio de arquitectura y consultoría técnica en {siteConfig.location.locality}. Proyectamos, rehabilitamos y
            transformamos edificios y espacios para particulares, comunidades, empresas y administraciones.
          </p>
          <div className="mt-7">
            <SocialLinks tone="light" />
          </div>
        </div>

        <FooterCol title="Navegación" className="lg:col-span-2">
          {mainNav.map((i) => (
            <FooterLink key={i.href} href={i.href}>
              {i.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Servicios" className="lg:col-span-3">
          {services.map((s) => (
            <FooterLink key={s.slug} href={`/servicios/${s.slug}`}>
              {s.name}
            </FooterLink>
          ))}
        </FooterCol>

        <div className="lg:col-span-3">
          <h2 className="mb-5 font-sans text-[0.72rem] font-semibold tracking-[0.18em] text-white uppercase">Contacto</h2>
          <address className="space-y-4 text-[0.92rem] not-italic">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-[18px] shrink-0 text-logo" aria-hidden />
              <span>{fullAddress}</span>
            </p>
            <p>
              <a href={`tel:${siteConfig.contact.phoneHref}`} className="flex gap-3 transition-colors hover:text-white">
                <Phone className="mt-0.5 size-[18px] shrink-0 text-logo" aria-hidden />
                {siteConfig.contact.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex gap-3 break-words transition-colors hover:text-white">
                <Mail className="mt-0.5 size-[18px] shrink-0 text-logo" aria-hidden />
                <span className="min-w-0">
                  {siteConfig.contact.email.split("@")[0]}@<wbr />
                  {siteConfig.contact.email.split("@")[1]}
                </span>
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-4 py-6 text-[0.8rem] sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <p>
              © {year} {siteConfig.legalName.replace(/\.$/, "")}. Todos los derechos reservados.
            </p>
            <p>
              Web diseñada y desarrollada por{" "}
              <a
                href="https://www.sarebidea.com"
                target="_blank"
                rel="noopener"
                className="font-semibold text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                SAREBIDEA
              </a>
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="mb-5 font-sans text-[0.72rem] font-semibold tracking-[0.18em] text-white uppercase">{title}</h2>
      <ul className="space-y-3 text-[0.92rem]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
