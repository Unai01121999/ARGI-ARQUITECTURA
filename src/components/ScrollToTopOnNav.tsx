"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * Garantiza que, al pulsar un enlace interno (menú, submenú, pie, tarjetas…),
 * la página de destino se muestre desde arriba, en su hero.
 *
 * - Enlaces con #ancla: se respetan (van a la sección indicada).
 * - Atrás/Adelante del navegador: no se tocan (se conserva la posición).
 * - Enlace a la misma página: sube suavemente hasta el principio.
 */
export function ScrollToTopOnNav() {
  const pathname = usePathname();
  const pending = useRef(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.hash) return;
      if (url.pathname === window.location.pathname) {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        return;
      }
      pending.current = true;
    };
    // Fase de captura: se registra antes de que Next.js gestione el clic.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useLayoutEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
