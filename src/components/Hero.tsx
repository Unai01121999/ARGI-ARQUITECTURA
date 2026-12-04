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

/** Hero principal a pantalla completa (portada). */
export function Hero({ image, imageAlt, eyebrow, title, subtitle, primary, secondary }: HeroProps) {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white lg:items-center">
      <div className="hero-bg absolute inset-0 -z-10">
        <Image src={image} alt={imageAlt} fill priority placeholder="blur" quality={75} sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/40 to-black/10" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/50 to-transparent" aria-hidden />

      <div className="container-site pt-36 pb-24 sm:pb-28 lg:pt-32 lg:pb-24">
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
