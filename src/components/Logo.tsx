import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import logoColor from "@/assets/img/logo-argi.png";
import logoBlanco from "@/assets/img/logo-argi-blanco.png";

/**
 * Logotipo de ARGI (PNG con fondo transparente).
 * - tone="dark": versión a color, para fondos claros.
 * - tone="light": versión blanca, para fondos oscuros o sobre fotos.
 * Las dos versiones se superponen y se funden al cambiar de tono.
 */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  const img = "h-full w-auto transition-opacity duration-300";
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.fullName} — Inicio`}
      className={`relative inline-block h-11 shrink-0 sm:h-12 ${className}`}
    >
      <Image src={logoColor} alt="" priority sizes="140px" className={`${img} ${light ? "opacity-0" : "opacity-100"}`} />
      <Image
        src={logoBlanco}
        alt=""
        priority
        sizes="140px"
        className={`absolute inset-0 ${img} ${light ? "opacity-100" : "opacity-0"}`}
      />
    </Link>
  );
}
