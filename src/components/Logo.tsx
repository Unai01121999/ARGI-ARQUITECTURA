import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const main = tone === "light" ? "text-white" : "text-brand";
  const sub = tone === "light" ? "text-white/75" : "text-body";
  return (
    <Link href="/" aria-label={`${siteConfig.fullName} — Inicio`} className={`group inline-flex flex-col leading-none ${className}`}>
      <span className={`font-display text-[1.95rem] font-bold tracking-[-0.03em] transition-colors duration-300 ${main}`}>
        {siteConfig.name}
      </span>
      <span className={`mt-1 text-[0.62rem] font-medium tracking-[0.06em] transition-colors duration-300 ${sub}`}>
        {siteConfig.tagline}
      </span>
    </Link>
  );
}
