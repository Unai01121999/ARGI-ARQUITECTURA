import type { Metadata } from "next";
import heroImg from "@/assets/img/fachada-moderna.webp";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { ServiceGrid } from "@/components/ServiceGrid";
import { CTA } from "@/components/CTA";
import { WhyArgi } from "@/components/sections/WhyArgi";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Servicios de arquitectura, rehabilitación y consultoría técnica",
  description: `Servicios de arquitectura en ${siteConfig.location.province} para particulares, comunidades de propietarios, empresas y administraciones públicas: proyectos, rehabilitación, licencias y dirección de obra.`,
  path: "/servicios",
});

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        title="Servicios de arquitectura y consultoría técnica"
        eyebrow="Servicios"
        intro={`Acompañamos a cada tipo de cliente con un servicio adaptado a su realidad. Elige tu perfil y descubre cómo podemos ayudarte en ${siteConfig.location.locality}, ${siteConfig.location.area} y el resto de ${siteConfig.location.province}.`}
        image={heroImg}
        imageAlt="Fachada contemporánea de un edificio de viviendas"
        breadcrumbs={[{ label: "Servicios", href: "/servicios" }]}
      />
      <section className="section" aria-label="Grupos de servicios">
        <div className="container-site">
          <ServiceGrid headingLevel="h2" />
        </div>
      </section>
      <WhyArgi />
      <CTA title="¿No sabes por dónde empezar?" text="Cuéntanos tu caso y te orientaremos sobre los pasos, la documentación y los plazos." />
    </>
  );
}
