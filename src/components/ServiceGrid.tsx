import { services } from "@/data/services";
import { ServiceCard } from "./ServiceCard";

/** Tarjetas de servicios: carrusel deslizable en móvil, cuadrícula en tablet/escritorio. */
export function ServiceGrid({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
      {services.map((s, i) => (
        <ServiceCard key={s.slug} service={s} index={i} headingLevel={headingLevel} className="w-[84%] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none" />
      ))}
    </div>
  );
}
