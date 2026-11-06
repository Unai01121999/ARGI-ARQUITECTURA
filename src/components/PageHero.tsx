import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

interface PageHeroProps {
  title: string;
  eyebrow?: string;
  intro?: ReactNode;
  image?: StaticImageData;
  imageAlt?: string;
  breadcrumbs: Crumb[];
  children?: ReactNode;
  size?: "md" | "sm";
}

/** Cabecera de páginas interiores: foto con capa oscura (o fondo verde) + migas de pan. */
export function PageHero({ title, eyebrow, intro, image, imageAlt = "", breadcrumbs, children, size = "md" }: PageHeroProps) {
  const height = size === "md" ? "min-h-[460px] sm:min-h-[520px] lg:min-h-[600px]" : "min-h-[340px] sm:min-h-[380px]";
  return (
    <section className={`relative isolate flex items-end overflow-hidden bg-brand-dark text-white ${height}`}>
      {image && (
        <>
          <div className="hero-bg absolute inset-0 -z-10">
            <Image src={image} alt={imageAlt} fill priority placeholder="blur" quality={75} sizes="100vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/45 to-black/30" aria-hidden />
        </>
      )}
      {!image && (
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      )}
      <div className="container-site pt-32 pb-12 sm:pb-16 lg:pb-20">
        <div className="hero-enter max-w-3xl">
          <Breadcrumbs items={breadcrumbs} />
          {eyebrow && <p className="eyebrow mt-8 text-white/75">{eyebrow}</p>}
          <h1 className={`${eyebrow ? "mt-4" : "mt-8"} text-white ${size === "md" ? "h-display font-medium" : "h-section font-medium"}`}>{title}</h1>
          {intro && <div className="lead mt-5 max-w-2xl text-white/85">{intro}</div>}
          {children}
        </div>
      </div>
    </section>
  );
}
