import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ctaImage from "@/assets/img/arquitectura-blanca.webp";
import { whatsappHref } from "@/config/site";
import { WhatsAppIcon } from "./BrandIcons";

interface CTAProps {
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
  showWhatsApp?: boolean;
}

export function CTA({
  title = "¿Tienes un proyecto en mente?",
  text = "Cuéntanos qué necesitas. Te ayudaremos a encontrar la mejor solución.",
  primary = { label: "Contactar con nosotros", href: "/contacto#formulario" },
  showWhatsApp = true,
}: CTAProps) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark text-white" aria-labelledby="cta-title">
      <Image src={ctaImage} alt="" fill sizes="100vw" quality={60} className="-z-10 object-cover opacity-20 mix-blend-luminosity" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-brand/70" aria-hidden />
      <div className="container-site py-20 sm:py-24 lg:py-28">
        <div data-reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-white/70">Hablemos</p>
            <h2 id="cta-title" className="h-section mt-4 text-white">
              {title}
            </h2>
            <p className="lead mt-5 text-white/80">{text}</p>
          </div>
          <div className="flex flex-col gap-3 xs:flex-row lg:shrink-0">
            <Link href={primary.href} className="btn btn-light">
              {primary.label} <ArrowRight />
            </Link>
            {showWhatsApp && (
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                <WhatsAppIcon className="size-5" /> WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
