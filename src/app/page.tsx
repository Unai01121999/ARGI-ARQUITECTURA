import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/img/hero-casa-madera.webp";
import { siteConfig, absoluteUrl } from "@/config/site";
import { featuredProjects } from "@/data/projects";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ProjectCard } from "@/components/ProjectCard";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { WhyArgi } from "@/components/sections/WhyArgi";
import { AboutSplit } from "@/components/sections/AboutSplit";
import { EntornoTeaser } from "@/components/sections/EntornoTeaser";
import { ValueStrip } from "@/components/sections/ValueStrip";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${siteConfig.fullName} | Estudio de arquitectura en ${siteConfig.location.locality}, ${siteConfig.location.province}`,
    description: siteConfig.description,
    path: "/",
  }),
  title: { absolute: `${siteConfig.fullName} | Estudio de arquitectura en ${siteConfig.location.locality}, ${siteConfig.location.province}` },
};

export default function HomePage() {
  const showcase = featuredProjects[0];
  return (
    <>
      <Hero
        image={hero}
        imageAlt="Vivienda contemporánea de madera y vidrio integrada entre árboles"
        eyebrow="Arquitectura + Consultoría"
        title="Proyectamos, rehabilitamos y transformamos edificios y espacios."
        subtitle="Soluciones arquitectónicas y técnicas adaptadas a las necesidades de cada cliente."
        primary={{ label: "Ver proyectos", href: "/proyectos" }}
        secondary={{ label: "Solicitar información", href: "/contacto#formulario" }}
        caption={{ title: showcase.title, subtitle: showcase.location, href: `/proyectos/${showcase.slug}` }}
      />

      {/* Servicios */}
      <section className="section" aria-labelledby="ayuda">
        <div className="container-site">
          <SectionHeading
            id="ayuda"
            eyebrow="¿En qué podemos ayudarte?"
            title={
              <>
                Cuéntanos quién eres <br className="hidden sm:block" />y qué necesitas.
              </>
            }
            intro={
              <p>
                Cada cliente tiene necesidades diferentes. Te llevamos directamente a la información que te interesa.
              </p>
            }
          />
          <div className="mt-12 lg:mt-16">
            <ServiceGrid />
            <p className="mt-3 text-center text-[0.75rem] text-body/70 sm:hidden" aria-hidden>
              Desliza para ver más →
            </p>
          </div>
        </div>
      </section>

      <WhyArgi />

      {/* Proyectos destacados */}
      <section className="section" aria-labelledby="proyectos-destacados">
        <div className="container-site">
          <SectionHeading
            id="proyectos-destacados"
            eyebrow="Proyectos destacados"
            title={
              <>
                Soluciones reales para <br className="hidden sm:block" />
                necesidades reales.
              </>
            }
            action={
              <Link href="/proyectos" className="link-arrow">
                Ver todos los proyectos <ArrowRight aria-hidden />
              </Link>
            }
          />
          <ul className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {featuredProjects.slice(0, 4).map((p, i) => (
              <li key={p.slug} className="relative">
                <ProjectCard project={p} index={i} />
              </li>
            ))}
          </ul>
          <div className="mt-14 text-center">
            <Link href="/proyectos" className="btn btn-outline">
              Ver todos los proyectos <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <AboutSplit />
      <EntornoTeaser />
      <ValueStrip />
      <CTA />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteConfig.fullName,
          url: absoluteUrl("/"),
          inLanguage: "es-ES",
          publisher: { "@id": absoluteUrl("/#estudio") },
        }}
      />
    </>
  );
}
