import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import planos from "@/assets/img/planos.webp";
import { siteConfig } from "@/config/site";

export function AboutSplit() {
  return (
    <section className="grid bg-brand-dark lg:grid-cols-2" aria-labelledby="el-estudio">
      <div className="relative flex items-center bg-brand px-5 py-20 text-white sm:px-8 lg:px-0 lg:py-28">
        <div data-reveal className="w-full lg:ml-auto lg:max-w-[620px] lg:pr-16 lg:pl-10">
          <p className="eyebrow text-white/70">El estudio</p>
          <h2 id="el-estudio" className="h-section mt-4 text-white">
            Arquitectura con compromiso, experiencia y personas.
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-white/85">
            {siteConfig.name} es un estudio de arquitectura y consultoría técnica con sede en {siteConfig.location.locality}, con una
            amplia experiencia en rehabilitación, obra, gestión de proyectos y asistencia técnica a particulares, comunidades,
            empresas y administraciones públicas.
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-white/85">
            Creemos en una arquitectura útil y bien construida, que responda a las necesidades reales de quien la habita.
          </p>
          <Link href="/sobre-nosotros" className="btn btn-outline-light mt-10">
            Conoce nuestro estudio <ArrowRight />
          </Link>
        </div>
      </div>
      <div className="img-zoom relative min-h-[340px] overflow-hidden sm:min-h-[440px]">
        <Image
          src={planos}
          alt="Arquitecto revisando planos de un proyecto sobre la mesa de trabajo"
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[center_75%]"
        />
      </div>
    </section>
  );
}
