import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getProject, projectCategories, projects } from "@/data/projects";
import { getService } from "@/data/services";
import { PageHero } from "@/components/PageHero";
import { Gallery } from "@/components/Gallery";
import { ProjectCard } from "@/components/ProjectCard";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.title} en ${p.location.split(",")[0]}`,
    description: `${p.summary} ${projectCategories[p.category]} · ${p.location}.`,
    path: `/proyectos/${p.slug}`,
    type: "article",
    image: { src: p.cover.src.src, width: p.cover.src.width, height: p.cover.src.height, alt: p.cover.alt },
  });
}

export default async function ProjectPage({ params }: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const service = getService(project.service);
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const others = projects.filter((p) => p.slug !== project.slug);
  const close = others.filter((p) => p.category === project.category || p.service === project.service);
  const related = [...close, ...others.filter((p) => !close.includes(p))].slice(0, 3);

  const facts = [
    { label: "Tipo de intervención", value: project.intervention },
    { label: "Localización", value: project.location },
    { label: "Cliente", value: project.client },
    { label: "Año", value: String(project.year) },
    ...(project.surface ? [{ label: "Superficie", value: project.surface }] : []),
    { label: "Estado", value: project.status },
  ];

  return (
    <>
      <PageHero
        title={project.title}
        eyebrow={projectCategories[project.category]}
        intro={project.summary}
        image={project.cover.src}
        imageAlt={project.cover.alt}
        breadcrumbs={[
          { label: "Proyectos", href: "/proyectos" },
          { label: project.title, href: `/proyectos/${project.slug}` },
        ]}
      />

      <section className="section" aria-labelledby="sobre-proyecto">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">El proyecto</p>
            <h2 id="sobre-proyecto" className="h-section mt-4">
              {project.intervention}
            </h2>
            <div data-reveal className="mt-8 space-y-5 text-[1.02rem] leading-relaxed">
              {project.description.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
            <h3 className="mt-12 text-xl font-semibold">Características del proyecto</h3>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-[3px] bg-mist px-4 py-3.5 text-[0.92rem]">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5" aria-label="Ficha técnica">
            <div className="rounded-[4px] border border-line p-7 sm:p-9 lg:sticky lg:top-28">
              <h2 className="text-[0.72rem] font-semibold tracking-[0.18em] text-brand uppercase">Ficha técnica</h2>
              <dl className="mt-6 divide-y divide-line">
                {facts.map((f) => (
                  <div key={f.label} className="flex justify-between gap-6 py-3.5 text-[0.92rem]">
                    <dt className="text-body">{f.label}</dt>
                    <dd className="text-right font-medium text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <Link href={`/contacto?servicio=${project.service}#formulario`} className="btn btn-primary mt-8 w-full">
                Quiero un proyecto similar <ArrowRight />
              </Link>
              {service && (
                <Link href={`/servicios/${service.slug}`} className="link-arrow mt-5 w-full justify-center">
                  Servicios para {service.name.toLowerCase()} <ArrowRight aria-hidden />
                </Link>
              )}
            </div>
          </aside>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-32" aria-labelledby="galeria">
        <div className="container-site">
          <h2 id="galeria" className="eyebrow mb-6">
            Galería fotográfica
          </h2>
          <Gallery images={project.gallery} />
        </div>
      </section>

      <nav aria-label="Otros proyectos" className="border-y border-line">
        <div className="container-site grid sm:grid-cols-2">
          <Link href={`/proyectos/${prev.slug}`} className="group flex items-center gap-4 py-8 transition-colors hover:text-brand sm:border-r sm:border-line sm:pr-8">
            <ArrowLeft className="size-5 shrink-0 text-brand transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
            <span>
              <span className="block text-[0.72rem] font-semibold tracking-[0.14em] text-body/80 uppercase">Anterior</span>
              <span className="font-display text-lg font-medium text-ink group-hover:text-brand">{prev.title}</span>
            </span>
          </Link>
          <Link href={`/proyectos/${next.slug}`} className="group flex items-center justify-end gap-4 border-t border-line py-8 text-right transition-colors sm:border-t-0 sm:pl-8">
            <span>
              <span className="block text-[0.72rem] font-semibold tracking-[0.14em] text-body/80 uppercase">Siguiente</span>
              <span className="font-display text-lg font-medium text-ink group-hover:text-brand">{next.title}</span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </nav>

      {related.length > 0 && (
        <section className="section" aria-labelledby="relacionados">
          <div className="container-site">
            <h2 id="relacionados" className="h-section">
              Proyectos relacionados
            </h2>
            <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <li key={p.slug} className="relative">
                  <ProjectCard project={p} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTA title="¿Tienes un proyecto parecido?" text="Cuéntanos qué necesitas y estudiaremos contigo la mejor solución para tu caso." />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          url: absoluteUrl(`/proyectos/${project.slug}`),
          image: project.gallery.map((g) => absoluteUrl(g.src.src)),
          dateCreated: String(project.year),
          locationCreated: { "@type": "Place", name: project.location },
          creator: { "@id": absoluteUrl("/#estudio") },
          inLanguage: "es-ES",
          publisher: { "@type": "Organization", name: siteConfig.fullName },
        }}
      />
    </>
  );
}
