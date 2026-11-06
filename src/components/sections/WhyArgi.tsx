import { DraftingCompass, Settings, Users } from "lucide-react";
import { SectionHeading } from "../SectionHeading";

const pillars = [
  {
    Icon: DraftingCompass,
    title: "Especialización técnica",
    text: "Experiencia aplicada a cada tipo de proyecto. Soluciones rigurosas, realistas y adaptadas a cada necesidad.",
  },
  {
    Icon: Settings,
    title: "Gestión integral",
    text: "Coordinamos las distintas fases y agentes del proyecto, desde los primeros estudios hasta la ejecución de la obra.",
  },
  {
    Icon: Users,
    title: "Cercanía",
    text: "Un trato directo y continuado. Sabes quién lleva tu proyecto y con quién tienes que hablar.",
  },
];

export function WhyArgi() {
  return (
    <section className="section bg-mist" aria-labelledby="por-que-argi">
      <div className="container-site">
        <SectionHeading
          id="por-que-argi"
          eyebrow="Por qué ARGI"
          title={
            <>
              Especialización técnica, <br className="hidden sm:block" />
              gestión y cercanía.
            </>
          }
          intro={
            <p>
              Un estudio de arquitectura y consultoría que se implica en todo el proceso, con{" "}
              <strong className="font-semibold text-ink">un trato directo y una experiencia contrastada</strong> en todo tipo de proyectos.
            </p>
          }
        />
        <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-14">
          {pillars.map(({ Icon, title, text }, i) => (
            <li key={title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 110}ms` }} className="group">
              <span className="flex size-14 items-center justify-center rounded-full border border-brand/20 bg-white text-brand transition-all duration-500 ease-soft group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                <Icon className="size-7" strokeWidth={1.4} aria-hidden />
              </span>
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
