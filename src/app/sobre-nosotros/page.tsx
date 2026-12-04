import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, HardHat, Leaf, MessageCircle, Ruler, ShieldCheck } from "lucide-react";
import heroImg from "@/assets/img/estudio-oficina.webp";
import planosAzul from "@/assets/img/planos-azul.webp";
import equipo from "@/assets/img/equipo-reunion.webp";
import obra from "@/assets/img/obra-visita.webp";
import planos from "@/assets/img/planos.webp";
import { siteConfig } from "@/config/site";
import { team } from "@/data/team";
import { services } from "@/data/services";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CTA } from "@/components/CTA";
import { ServiceIcon } from "@/components/ServiceIcon";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `Sobre nosotros: estudio de arquitectura en ${siteConfig.location.locality}`,
  description: `Conoce a ${siteConfig.fullName}: un equipo de arquitectura y consultoría técnica en ${siteConfig.location.locality} (${siteConfig.location.province}) con experiencia en rehabilitación, obra y asistencia técnica.`,
  path: "/sobre-nosotros",
});

const years = new Date().getFullYear() - siteConfig.foundedYear;

const stats = [
  { value: `${years}`, label: "años de trayectoria" },
  { value: "4", label: "perfiles de cliente" },
  { value: "360°", label: "del estudio previo a la obra" },
  { value: "1", label: "interlocutor por proyecto" },
];

const values = [
  { Icon: ShieldCheck, title: "Rigor", text: "Cada decisión se apoya en datos, normativa y experiencia. Preferimos una solución realista a una promesa difícil de cumplir." },
  { Icon: MessageCircle, title: "Transparencia", text: "Explicamos con claridad costes, plazos y alternativas para que puedas decidir con información." },
  { Icon: Leaf, title: "Sostenibilidad", text: "Rehabilitar, aprovechar lo existente y mejorar la eficiencia es la forma más responsable de construir." },
  { Icon: Compass, title: "Compromiso con el lugar", text: "Conocemos el territorio, su arquitectura y su forma de construir. Y nos implicamos en él." },
];

const method = [
  { title: "Escuchamos", text: "Una primera conversación para entender qué necesitas, tus prioridades y tu presupuesto." },
  { title: "Analizamos", text: "Visitamos el inmueble o la parcela, estudiamos la normativa y valoramos la viabilidad." },
  { title: "Proyectamos", text: "Desarrollamos la propuesta contigo y redactamos la documentación técnica necesaria." },
  { title: "Tramitamos", text: "Gestionamos licencias, permisos y, en su caso, ayudas y subvenciones." },
  { title: "Dirigimos la obra", text: "Controlamos la ejecución, la calidad y el coste hasta el último detalle." },
  { title: "Entregamos", text: "Documentación final, certificados y acompañamiento después de la obra." },
];

export default function SobreNosotrosPage() {
  return (
    <>
      <PageHero
        title="Arquitectura con compromiso, experiencia y personas"
        eyebrow="Sobre nosotros"
        intro={`Somos un estudio de arquitectura y consultoría técnica con sede en ${siteConfig.location.locality}. Trabajamos cerca de nuestros clientes y del territorio, con la misma exigencia en una reforma que en un equipamiento público.`}
        image={heroImg}
        imageAlt="Equipo del estudio trabajando en una reunión de proyecto"
        breadcrumbs={[{ label: "Sobre nosotros", href: "/sobre-nosotros" }]}
      />

      {/* Presentación */}
      <section className="section" aria-labelledby="presentacion">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading layout="stack" id="presentacion" eyebrow="El estudio" title="Un equipo técnico cercano, implicado en todo el proceso" />
            <div data-reveal className="mt-8 space-y-5 leading-relaxed">
              <p>
                {siteConfig.name} nace en {siteConfig.foundedYear} con una idea sencilla: ofrecer un servicio de arquitectura completo, riguroso y
                cercano, en el que el cliente sepa en todo momento quién lleva su proyecto y en qué punto se encuentra.
              </p>
              <p>
                Desde entonces hemos trabajado en viviendas, edificios residenciales, locales, naves y equipamientos públicos, con una
                especial dedicación a la rehabilitación: recuperar, adaptar y mejorar los edificios existentes es una parte esencial de
                nuestro trabajo y de nuestra forma de entender la arquitectura.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div data-reveal className="img-zoom relative col-span-2 aspect-[16/10] overflow-hidden rounded-[4px] bg-mist">
              <Image src={equipo} alt="Reunión de trabajo del equipo técnico" fill placeholder="blur" sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
            </div>
            <div data-reveal className="img-zoom relative aspect-square overflow-hidden rounded-[4px] bg-mist">
              <Image src={planosAzul} alt="Detalle de planos técnicos de un proyecto" fill placeholder="blur" sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
            </div>
            <div data-reveal style={{ ["--reveal-delay" as string]: "100ms" }} className="img-zoom relative aspect-square overflow-hidden rounded-[4px] bg-mist">
              <Image src={obra} alt="Visita técnica a una obra en ejecución" fill placeholder="blur" sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Cifras */}
      <section className="bg-brand text-white" aria-label="El estudio en cifras">
        <ul className="container-site grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4 lg:py-16">
          {stats.map((s, i) => (
            <li key={s.label} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }} className="border-white/20 px-2 lg:border-l lg:px-8 lg:first:border-l-0">
              <p className="font-display text-[2.6rem] leading-none font-medium sm:text-5xl">{s.value}</p>
              <p className="mt-3 text-sm text-white/75">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Historia y filosofía */}
      <section className="section" aria-labelledby="trayectoria">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <p className="eyebrow">Historia y trayectoria</p>
            <h2 id="trayectoria" className="h-section mt-4">
              Crecer sin perder la cercanía
            </h2>
            <ol className="mt-10 space-y-8 border-l border-line pl-8">
              {[
                {
                  year: 2015,
                  title: "Fundación de Argi Arquitectura",
                  text: "Rubén Vadillo Ochoa inicia su proyecto profesional independiente en Balmaseda, dando origen a Argi Arquitectura.",
                },
                {
                  year: 2017,
                  title: "Crecimiento del equipo",
                  text: "El estudio amplía su equipo profesional y consolida su actividad, apostando por la sostenibilidad y la colaboración en proyectos de arquitectura.",
                },
                {
                  year: 2019,
                  title: "Nueva sede y expansión",
                  text: "Inauguración de las nuevas oficinas en el Paseo de la Magdalena, 17, en Balmaseda, y ampliación de su actividad en proyectos de arquitectura y obra pública.",
                },
                {
                  year: 2026,
                  title: "Argi Arquitectura y Consultoría",
                  text: "Nueva etapa como estudio multidisciplinar, ofreciendo servicios integrales de arquitectura, rehabilitación y consultoría a particulares, comunidades, empresas y administraciones públicas.",
                },
              ].map((h) => (
                <li key={h.year} className="relative">
                  <span className="absolute top-1.5 -left-[37px] size-[10px] rounded-full border-2 border-white bg-brand ring-1 ring-brand" aria-hidden />
                  <p className="font-display text-lg font-semibold text-logo">{h.year}</p>
                  <h3 className="mt-1 text-lg font-semibold">{h.title}</h3>
                  <p className="mt-1.5 leading-relaxed">{h.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal className="lg:pt-2">
            <p className="eyebrow">Filosofía de trabajo</p>
            <h2 className="h-section mt-4">Arquitectura útil, bien construida y pensada para durar</h2>
            <div className="mt-8 space-y-5 leading-relaxed">
              <p>
                Entendemos la arquitectura como un servicio. Nuestro trabajo consiste en resolver necesidades concretas con soluciones
                técnicamente sólidas, económicamente viables y respetuosas con el entorno.
              </p>
              <p>
                Por eso dedicamos tiempo al principio: escuchar, analizar y explicar. Un proyecto bien planteado evita problemas durante
                la obra y garantiza que el resultado responde a lo que necesitabas.
              </p>
            </div>
            <div className="img-zoom relative mt-10 aspect-[16/10] overflow-hidden rounded-[4px] bg-mist">
              <Image src={planos} alt="Mesa de trabajo con planos y herramientas de dibujo" fill placeholder="blur" sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="section bg-mist" aria-labelledby="valores">
        <div className="container-site">
          <SectionHeading id="valores" eyebrow="Valores" title="Lo que guía cada proyecto" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ Icon, title, text }, i) => (
              <li key={title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }} className="rounded-[4px] bg-white p-8 transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgba(29,48,54,0.4)]">
                <Icon className="size-8 text-logo" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Equipo: se muestra cuando hay fichas rellenas en src/data/team.ts */}
      {team.length > 0 && (
        <section className="section" aria-labelledby="equipo">
        <div className="container-site">
          <SectionHeading
            id="equipo"
            eyebrow="Equipo profesional"
            title="Las personas detrás de cada proyecto"
            intro={<p>Arquitectos, arquitectos técnicos e ingenieros que trabajan de forma coordinada para ofrecer un servicio integral.</p>}
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={m.name} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }} className="group border-t-2 border-brand pt-7">
                <span className="flex size-16 items-center justify-center rounded-full bg-brand-50 font-display text-xl font-semibold text-logo transition-colors duration-300 group-hover:bg-brand group-hover:text-white" aria-hidden>
                  {m.name.trim().split(/\s+/).slice(0, 2).map((n) => n[0]).join("")}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{m.name}</h3>
                <p className="mt-1 text-sm font-medium text-logo">{m.role}</p>
                <p className="mt-3 text-[0.9rem] leading-relaxed">{m.bio}</p>
              </li>
            ))}
          </ul>
        </div>
        </section>
      )}

      {/* Metodología */}
      <section className="section bg-ink text-white/75" aria-labelledby="metodologia">
        <div className="container-site">
          <SectionHeading tone="light" id="metodologia" eyebrow="Metodología" title="Cómo trabajamos, paso a paso" intro={<p>Un proceso ordenado y transparente, con un mismo interlocutor de principio a fin.</p>} />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[4px] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {method.map((m, i) => (
              <li key={m.title} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 90}ms` }} className="bg-ink p-8 lg:p-10">
                <span className="font-display text-4xl font-light text-logo">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-xl font-medium text-white">{m.title}</h3>
                <p className="mt-2 leading-relaxed">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Experiencia y especialización */}
      <section className="section" aria-labelledby="especializacion">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading layout="stack" id="especializacion" eyebrow="Experiencia y especialización" title="Conocimiento técnico aplicado a cada cliente" />
            <ul className="mt-8 space-y-3">
              {[
                { Icon: Ruler, t: "Proyecto básico y de ejecución" },
                { Icon: HardHat, t: "Dirección de obra y coordinación de seguridad" },
                { Icon: ShieldCheck, t: "ITE, patologías e informes periciales" },
                { Icon: Leaf, t: "Eficiencia energética y certificación" },
              ].map(({ Icon, t }) => (
                <li key={t} className="flex items-center gap-3 font-medium text-ink">
                  <Icon className="size-5 text-logo" strokeWidth={1.6} aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className="group flex h-full flex-col rounded-[4px] border border-line p-7 transition-all duration-300 hover:border-brand hover:shadow-[0_20px_40px_-30px_rgba(0,107,69,0.6)]">
                  <ServiceIcon icon={s.icon} className="size-7 text-logo" />
                  <h3 className="mt-5 text-lg font-semibold group-hover:text-logo">{s.name}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed">{s.cardSummary}</p>
                  <ArrowRight className="mt-auto size-5 self-end pt-0 text-logo transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA title="¿Hablamos de tu proyecto?" text="Cuéntanos qué necesitas y te diremos cómo podemos ayudarte, sin compromiso." />
    </>
  );
}
