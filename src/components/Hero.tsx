import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  image: StaticImageData;
  imageAlt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}

/**
 * Hero principal de la portada. La foto se ve siempre completa:
 * - Desde 1024 px la sección toma la proporción de la imagen y el texto va encima.
 * - En móvil y tablet la foto va arriba a ancho completo y el texto debajo.
 */
export function Hero({ image, imageAlt, eyebrow, title, subtitle, primary, secondary }: HeroProps) {
  const ratio = { "--hero-ar": `${image.width} / ${image.height}` } as React.CSSProperties;
  return (
    <section style={ratio} className="relative isolate overflow-hidden bg-ink text-white lg:flex lg:aspect-(--hero-ar) lg:items-center">
      <div className="hero-bg relative aspect-(--hero-ar) w-full lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
        <Image src={image} alt={imageAlt} fill priority placeholder="blur" quality={75} sizes="100vw" className="object-cover" />
        {/* Móvil: oscurece la parte alta para que se lean el logo y el menú */}
        <span className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-black/60 to-transparent lg:hidden" aria-hidden />
      </div>
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-black/70 via-black/40 to-black/10 lg:block" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-1/2 bg-gradient-to-t from-black/50 to-transparent lg:block" aria-hidden />

      <div className="container-site pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-28 lg:pb-16">
        <div className="hero-enter max-w-3xl">
          <p className="eyebrow mb-6 text-white/80">{eyebrow}</p>
          <h1 className="h-display font-medium text-white">{title}</h1>
          <p className="lead mt-6 max-w-xl text-white/85">{subtitle}</p>
          <div className="mt-10 flex flex-col gap-3 xs:flex-row">
            <Link href={primary.href} className="btn btn-primary">
              {primary.label} <ArrowRight />
            </Link>
            {secondary && (
              <Link href={secondary.href} className="btn btn-outline-light">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
