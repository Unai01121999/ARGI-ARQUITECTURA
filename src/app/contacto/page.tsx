import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { ContactAside } from "@/components/ContactAside";
import { GoogleMap } from "@/components/GoogleMap";
import { SocialLinks } from "@/components/SocialLinks";
import { pageMetadata } from "@/lib/seo";
import heroImg from "@/assets/img/planos-azul.webp";

export const metadata: Metadata = pageMetadata({
  title: `Contacto: arquitectos en ${siteConfig.location.locality} (${siteConfig.location.province})`,
  description: `Contacta con ${siteConfig.fullName} en ${siteConfig.location.locality}. Teléfono, correo, WhatsApp y formulario para solicitar información o presupuesto de tu proyecto.`,
  path: "/contacto",
});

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

      <section className="section" aria-label="Datos y formulario de contacto">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="h-section text-[1.8rem]">Datos de contacto</h2>
            <p className="mt-4 leading-relaxed">
              Puedes llamarnos, escribirnos o visitarnos en el estudio. Para reuniones presenciales, te recomendamos concertar cita.
            </p>
            <div className="mt-10">
              <ContactAside />
            </div>
            <div className="mt-10 border-t border-line pt-8">
              <p className="mb-4 text-[0.72rem] font-semibold tracking-[0.14em] text-body/80 uppercase">Síguenos</p>
              <SocialLinks />
            </div>
          </div>
          <div id="formulario" className="scroll-mt-28 lg:col-span-8">
            <div className="rounded-[4px] border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(29,48,54,0.35)] sm:p-10">
              <h2 className="text-2xl font-medium sm:text-[1.75rem]">Envíanos tu consulta</h2>
              <p className="mt-2 mb-8 text-[0.95rem]">Completa el formulario y te contestaremos normalmente en uno o dos días laborables.</p>
              <ContactForm origin="contacto" />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-32" aria-labelledby="ubicacion">
        <div className="container-site">
          <h2 id="ubicacion" className="eyebrow mb-6">
            Cómo llegar
          </h2>
          <GoogleMap className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/8]" />
        </div>
      </section>
    </>
  );
}
