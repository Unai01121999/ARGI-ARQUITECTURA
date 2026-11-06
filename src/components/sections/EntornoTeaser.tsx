import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import montana from "@/assets/img/entorno-montana.webp";
import futbol from "@/assets/img/entorno-futbol.webp";
import paisaje from "@/assets/img/entorno-paisaje.webp";

const images = [
  { src: montana, alt: "Montañeros recorriendo un sendero de montaña" },
  { src: futbol, alt: "Jugador de fútbol con el balón sobre el césped" },
  { src: paisaje, alt: "Paisaje de montaña y bosque del entorno" },
];

export function EntornoTeaser() {
  return (
    <section className="section" aria-labelledby="entorno">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div data-reveal className="lg:col-span-4">
          <p className="eyebrow">ARGI / Entorno</p>
          <h2 id="entorno" className="h-section mt-4">
            Arquitectura también en nuestro entorno.
          </h2>
          <p className="mt-5 leading-relaxed">
            Apoyamos iniciativas deportivas, culturales y sociales de nuestro entorno. Porque la arquitectura también forma parte de
            la vida de las personas y de los lugares donde vivimos.
          </p>
          <Link href="/entorno" className="btn btn-outline mt-8">
            Conocer más <ArrowRight />
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:col-span-8">
          {images.map((img, i) => (
            <li
              key={img.alt}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
              className={`img-zoom relative aspect-[4/5] overflow-hidden rounded-[3px] bg-mist ${i === 2 ? "col-span-2 aspect-[16/9] sm:col-span-1 sm:aspect-[4/5]" : ""}`}
            >
              <Image src={img.src} alt={img.alt} fill placeholder="blur" sizes="(min-width: 1024px) 260px, (min-width: 640px) 33vw, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
