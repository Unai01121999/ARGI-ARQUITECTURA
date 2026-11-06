import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceCard({ service, index = 0, headingLevel = "h3", className = "" }: { service: Service; index?: number; headingLevel?: "h2" | "h3"; className?: string }) {
  const H = headingLevel;
  return (
    <article
      data-reveal
      style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
      className={`group relative flex flex-col overflow-hidden rounded-[4px] border border-line bg-white transition-all duration-500 ease-soft hover:-translate-y-1 hover:border-transparent hover:shadow-[0_28px_60px_-28px_rgba(29,48,54,0.35)] ${className}`}
    >
      <div className="img-zoom relative aspect-[4/3] overflow-hidden bg-mist">
        <Image
          src={service.cardImage}
          alt={service.cardImageAlt}
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute bottom-0 left-4 flex size-14 translate-y-0 items-center justify-center bg-brand text-white transition-colors duration-300 group-hover:bg-brand-dark">
          <ServiceIcon icon={service.icon} className="size-6" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 pt-7">
        <H className="text-[1.2rem] font-semibold">
          <Link href={`/servicios/${service.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {service.name}
          </Link>
        </H>
        <p className="mt-2 text-[0.9rem] leading-relaxed">{service.cardSummary}</p>
        <ul className="mt-4 space-y-1.5 text-[0.85rem] text-body">
          {service.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2">
              <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-brand-light" aria-hidden />
              {h}
            </li>
          ))}
        </ul>
        <span className="mt-auto flex items-center justify-between pt-6 text-sm font-semibold text-brand">
          <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">Más información</span>
          <ArrowRight className="size-5 transition-transform duration-300 ease-soft group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </article>
  );
}
