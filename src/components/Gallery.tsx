"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export interface GalleryImage {
  src: StaticImageData;
  alt: string;
}

/**
 * Galería en mosaico con visor a pantalla completa.
 * Accesible con teclado (flechas, Escape) y gestos táctiles (deslizar).
 */
export function Gallery({ images, layout = "mosaic" }: { images: GalleryImage[]; layout?: "mosaic" | "grid" }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const go = useCallback((dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + images.length) % images.length)), [images.length]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) {
      d.close();
      lastTrigger.current?.focus();
    }
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, go]);

  const useMosaic = layout === "mosaic" && images.length <= 5;
  const gridClass =
    useMosaic
      ? "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2 lg:h-[560px]"
      : "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3";

  return (
    <>
      <ul className={gridClass}>
        {images.map((img, i) => {
          const big = useMosaic && i === 0;
          return (
            <li
              key={`${img.alt}-${i}`}
              className={useMosaic ? mosaicCell(i, images.length) : ""}
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setIndex(i);
                }}
                className={`group img-zoom relative block w-full overflow-hidden rounded-[3px] bg-mist ${
                  useMosaic ? "aspect-[4/3] lg:aspect-auto lg:h-full" : "aspect-[4/3]"
                }`}
                aria-label={`Ampliar imagen: ${img.alt}`}
              >
                <Image src={img.src} alt={img.alt} fill placeholder="blur" sizes={big ? "(min-width: 1024px) 620px, 100vw" : "(min-width: 1024px) 400px, 50vw"} className="object-cover" />
                <span className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="size-4" aria-hidden />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label="Visor de imágenes"
        className="m-0 h-full max-h-none w-full max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
      >
        {index !== null && (
          <div
            className="relative flex h-full w-full items-center justify-center"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div className="relative h-[78vh] w-[92vw] max-w-6xl">
              <Image src={images[index].src} alt={images[index].alt} fill sizes="92vw" quality={85} className="object-contain" />
            </div>
            <p className="absolute inset-x-0 bottom-5 px-16 text-center text-sm text-white/80" aria-live="polite">
              {images[index].alt} · {index + 1} / {images.length}
            </p>
            <button type="button" onClick={close} className="absolute top-4 right-4 flex size-12 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20" aria-label="Cerrar visor">
              <X className="size-6" />
            </button>
            {images.length > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} className="absolute left-2 flex size-12 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 sm:left-5" aria-label="Imagen anterior">
                  <ChevronLeft className="size-6" />
                </button>
                <button type="button" onClick={() => go(1)} className="absolute right-2 flex size-12 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 sm:right-5" aria-label="Imagen siguiente">
                  <ChevronRight className="size-6" />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}

/** Reparte la imagen principal (2×2) y las secundarias en una rejilla de 4 columnas y 2 filas. */
function mosaicCell(i: number, total: number) {
  if (i === 0) return "col-span-2 lg:row-span-2";
  const smalls = total - 1;
  const classes: string[] = [];
  if (smalls === 1) return "col-span-2 lg:row-span-2";
  if (smalls === 2) classes.push("lg:col-span-2");
  if (smalls === 3 && i === 1) classes.push("lg:col-span-2");
  // En móvil, si el número de secundarias es impar, la última ocupa todo el ancho.
  if (smalls % 2 === 1 && i === total - 1) classes.push("col-span-2 lg:col-span-1");
  return classes.join(" ");
}
