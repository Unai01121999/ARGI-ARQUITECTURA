import type { Metadata } from "next";
import heroImg from "@/assets/img/obra-nueva-2.webp";
import { absoluteUrl, siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { PageHero } from "@/components/PageHero";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Proyectos de arquitectura y rehabilitación",
  description: `Selección de proyectos de ${siteConfig.fullName}: rehabilitación de edificios, reformas integrales, obra nueva, locales y equipamientos públicos en ${siteConfig.location.province}.`,
  path: "/proyectos",
});

export default function ProyectosPage() {
  return (
    <>
      <PageHero
        title="Proyectos"
        eyebrow="Soluciones reales para necesidades reales"
        intro="Una selección de trabajos de rehabilitación, reforma, obra nueva y asistencia técnica. Cada proyecto parte de una necesidad concreta y de un lugar con su propia historia."
        image={heroImg}
        imageAlt="Vivienda contemporánea iluminada al anochecer"
        breadcrumbs={[{ label: "Proyectos", href: "/proyectos" }]}
      />
      <section className="section pt-14 sm:pt-16 lg:pt-20" aria-label="Listado de proyectos">
        <div className="container-site">
          <ProjectsExplorer projects={projects} />
        </div>
      </section>
      <CTA title="¿Quieres que tu proyecto sea el siguiente?" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Proyectos",
          url: absoluteUrl("/proyectos"),
          hasPart: projects.map((p) => ({ "@type": "CreativeWork", name: p.title, url: absoluteUrl(`/proyectos/${p.slug}`) })),
        }}
      />
    </>
  );
}
