import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getService, services } from "@/data/services";
import { projectsByService } from "@/data/projects";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { Faq } from "@/components/Faq";
import { ContactForm } from "@/components/ContactForm";
import { ContactAside } from "@/components/ContactAside";
import { ServiceIcon } from "@/components/ServiceIcon";
import { JsonLd } from "@/components/JsonLd";
import { CTA } from "@/components/CTA";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({
    title: s.seoTitle,
    description: s.metaDescription,
    path: `/servicios/${s.slug}`,
    image: { src: s.heroImage.src, width: s.heroImage.width, height: s.heroImage.height, alt: s.heroImageAlt },
  });
}

export default async function ServicePage({ params }: PageProps<"/servicios/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = projectsByService(service.slug as Parameters<typeof projectsByService>[0]);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        title={service.heading}
        eyebrow={service.name}
        intro={service.intro}
        image={service.heroImage}
        imageAlt={service.heroImageAlt}
        breadcrumbs={[
          { label: "Servicios", href: "/servicios" },
          { label: service.name, href: `/servicios/${service.slug}` },
        ]}
      >
        <div className="mt-9 flex flex-col gap-3 xs:flex-row">
          <a href="#presupuesto" className="btn btn-primary">
            Solicitar presupuesto <ArrowRight />
          </a>
          <a href="#servicios-incluidos" className="btn btn-outline-light">
            Ver servicios
          </a>
        </div>
      </PageHero>

      {/* Descripción */}
      <section className="section" aria-labelledby="descripcion">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="lg:col-span-5">
            <span className="flex size-14 items-center justify-center bg-brand text-white">
              <ServiceIcon icon={service.icon} className="size-6" />
            </span>
            <h2 id="descripcion" className="h-section mt-8">
              {service.description.title}
            </h2>
          </div>
          <div data-reveal className="space-y-5 text-[1.02rem] leading-relaxed lg:col-span-7 lg:pt-2">
            {service.description.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Servicios específicos */}
      <section id="servicios-incluidos" className="section bg-mist" aria-labelledby="servicios-titulo">
        <div className="container-site">
          <SectionHeading
            id="servicios-titulo"
            eyebrow="Qué hacemos"
            title={`Servicios para ${service.name.toLowerCase()}`}
            intro={<p>Puedes contratar el servicio completo o solo las fases que necesites.</p>}
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {service.services.map((item, i) => (
              <li key={item.title} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 80}ms` }} className="group bg-white p-7 transition-colors duration-300 hover:bg-brand-50/60 lg:p-9">
                <span className="font-display text-sm font-semibold text-brand-light">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-[1.15rem] font-semibold">{item.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ventajas */}
      <section className="section" aria-labelledby="ventajas">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div data-reveal className="img-zoom relative aspect-[4/3] overflow-hidden rounded-[4px] bg-mist lg:aspect-[5/6]">
            <Image src={service.cardImage} alt={service.cardImageAlt} fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading layout="stack" id="ventajas" eyebrow={`Por qué elegir ${siteConfig.name}`} title="Ventajas de trabajar con nuestro estudio" />
            <ul className="mt-10 space-y-7">
              {service.advantages.map((a, i) => (
                <li key={a.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }} className="flex gap-5">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <Check className="size-4" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[1.08rem] font-semibold">{a.title}</h3>
                    <p className="mt-1 leading-relaxed">{a.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Proyectos relacionados */}
      {related.length > 0 && (
        <section className="section border-t border-line" aria-labelledby="relacionados">
          <div className="container-site">
            <SectionHeading
              id="relacionados"
              eyebrow="Proyectos relacionados"
              title="Algunos trabajos realizados"
              action={
                <Link href="/proyectos" className="link-arrow">
                  Ver todos los proyectos <ArrowRight aria-hidden />
                </Link>
              }
            />
            <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((p, i) => (
                <li key={p.slug} className="relative">
                  <ProjectCard project={p} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section bg-mist" aria-labelledby="faq">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading layout="stack" id="faq" eyebrow="Preguntas frecuentes" title="Resolvemos tus dudas" intro={<p className="text-base">¿No encuentras la respuesta? Escríbenos y te contestamos sin compromiso.</p>} />
          </div>
          <div data-reveal className="lg:col-span-8">
            <Faq items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Presupuesto */}
      <section id="presupuesto" className="section scroll-mt-16" aria-labelledby="presupuesto-titulo">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">Solicitar presupuesto</p>
            <h2 id="presupuesto-titulo" className="h-section mt-4">
              {service.form.title}
            </h2>
            <p className="mt-5 leading-relaxed">{service.form.text}</p>
            <div className="mt-10 border-t border-line pt-10">
              <ContactAside showHours={false} />
            </div>
          </div>
          <div className="rounded-[4px] border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(29,48,54,0.35)] sm:p-10 lg:col-span-8">
            <ContactForm defaultService={service.slug} messagePlaceholder={service.form.messagePlaceholder} origin={`servicio:${service.slug}`} />
          </div>
        </div>
      </section>

      {/* Otros servicios */}
      <section className="border-t border-line bg-white py-14" aria-labelledby="otros">
        <div className="container-site">
          <h2 id="otros" className="eyebrow">
            Otros servicios
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/servicios/${o.slug}`} className="group flex min-h-16 items-center justify-between gap-4 rounded-[4px] border border-line px-5 py-4 transition-all duration-300 hover:border-brand hover:bg-brand-50/50">
                  <span className="flex items-center gap-3 font-medium text-ink">
                    <ServiceIcon icon={o.icon} className="size-5 text-brand" />
                    {o.name}
                  </span>
                  <ArrowRight className="size-4 text-brand transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA title="¿Prefieres hablarlo directamente?" text="Llámanos o escríbenos por WhatsApp y te atenderá el equipo técnico." primary={{ label: "Ver datos de contacto", href: "/contacto" }} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.heading,
          serviceType: service.name,
          description: service.metaDescription,
          url: absoluteUrl(`/servicios/${service.slug}`),
          provider: { "@id": absoluteUrl("/#estudio") },
          areaServed: { "@type": "AdministrativeArea", name: siteConfig.location.province },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `Servicios para ${service.name.toLowerCase()}`,
            itemListElement: service.services.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i.title, description: i.description } })),
          },
        }}
      />
    </>
  );
}
