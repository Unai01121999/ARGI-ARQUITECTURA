import type { Metadata } from "next";
import heroImg from "@/assets/img/entorno-ermita.webp";
import montana from "@/assets/img/entorno-montana.webp";
import futbol from "@/assets/img/entorno-futbol.webp";
import futbolNoche from "@/assets/img/entorno-futbol-noche.webp";
import bosque from "@/assets/img/entorno-bosque.webp";
import biblioteca from "@/assets/img/biblioteca-3.webp";
import { Leaf, Mountain, Trophy, BookOpen } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Gallery } from "@/components/Gallery";
import { CTA } from "@/components/CTA";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ARGI / Entorno: compromiso con nuestro territorio",
  description: `Iniciativas deportivas, culturales y sociales que ${siteConfig.fullName} apoya en ${siteConfig.location.locality} y ${siteConfig.location.area}.`,
  path: "/entorno",
});

const lines = [
  { Icon: Trophy, title: "Deporte base", text: "Colaboramos con clubes locales que fomentan el deporte entre niños, niñas y jóvenes." },
  { Icon: Mountain, title: "Montaña y naturaleza", text: "Apoyamos pruebas y actividades que ponen en valor los paisajes y senderos de la comarca." },
  { Icon: BookOpen, title: "Cultura y patrimonio", text: "Participamos en iniciativas de divulgación sobre la arquitectura y el patrimonio construido." },
  { Icon: Leaf, title: "Sostenibilidad", text: "Promovemos la rehabilitación y la eficiencia como forma responsable de cuidar el territorio." },
];

const gallery = [
  { src: montana, alt: "Montañeros en un sendero con vistas a las cumbres" },
  { src: futbol, alt: "Balón de fútbol sobre el césped durante un partido" },
  { src: bosque, alt: "Bosque y río del entorno natural" },
  { src: futbolNoche, alt: "Partido de fútbol nocturno con iluminación" },
  { src: biblioteca, alt: "Bosque con musgo en el entorno natural de la comarca" },
];

export default function EntornoPage() {
  return (
    <>
      <PageHero
        title="Arquitectura también en nuestro entorno"
        eyebrow="ARGI / Entorno"
        intro="La arquitectura forma parte de la vida de las personas y de los lugares donde vivimos. Por eso nos implicamos en las iniciativas que hacen comunidad."
        image={heroImg}
        imageAlt="Ermita de piedra en lo alto de un monte, con valles, bosques y montañas al fondo"
        breadcrumbs={[{ label: "Entorno", href: "/entorno" }]}
      />
      <section className="section" aria-labelledby="compromiso">
        <div className="container-site">
          <SectionHeading
            id="compromiso"
            eyebrow="Nuestro compromiso"
            title="Devolver al territorio parte de lo que nos da"
            intro={
              <p>
                Desde {siteConfig.location.locality} trabajamos para toda {siteConfig.location.area} y {siteConfig.location.province}. Apoyar a
                clubes, asociaciones y actividades locales es nuestra manera de contribuir a un entorno vivo.
              </p>
            }
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {lines.map(({ Icon, title, text }, i) => (
              <li key={title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }} className="rounded-[4px] border border-line p-8">
                <Icon className="size-8 text-logo" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="pb-20 sm:pb-24 lg:pb-32" aria-labelledby="galeria-entorno">
        <div className="container-site">
          <h2 id="galeria-entorno" className="eyebrow mb-6">
            Galería de actividades
          </h2>
          <Gallery images={gallery} />
        </div>
      </section>
      <CTA
        title="¿Organizas una iniciativa en la comarca?"
        text="Si tu club, asociación o proyecto busca colaboración, nos encantará conocerlo."
        primary={{ label: "Escríbenos", href: "/contacto?servicio=otro#formulario" }}
      />
    </>
  );
}
