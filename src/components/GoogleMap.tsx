"use client";

import { useState } from "react";
import { MapPin, ExternalLink } from "lucide-react";
import { fullAddress, siteConfig } from "@/config/site";

/**
 * Mapa de Google Maps con carga bajo demanda (facade):
 * - No carga recursos de Google ni cookies de terceros hasta que el usuario lo pide.
 * - Con NEXT_PUBLIC_GOOGLE_MAPS_API_KEY usa la Maps Embed API oficial.
 * - Sin clave, usa el embed público de Google Maps a partir de la dirección.
 */
export function GoogleMap({ className = "" }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const q = encodeURIComponent(siteConfig.maps.query || fullAddress);
  const src = siteConfig.maps.apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${siteConfig.maps.apiKey}&q=${q}&language=es&region=ES`
    : `https://www.google.com/maps?q=${q}&hl=es&z=15&output=embed`;
  const external = `https://www.google.com/maps/search/?api=1&query=${q}`;

  return (
    <div className={`relative overflow-hidden rounded-[4px] border border-line bg-mist ${className}`}>
      {loaded ? (
        <iframe
          title={`Mapa: ubicación de ${siteConfig.fullName}`}
          src={src}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div
            aria-hidden
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="relative flex flex-col items-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/30">
              <MapPin className="size-6" aria-hidden />
            </span>
            <p className="mt-4 font-display text-lg font-medium text-ink">{siteConfig.fullName}</p>
            <p className="mt-1 text-sm">{fullAddress}</p>
            <div className="mt-6 flex flex-col gap-2 xs:flex-row">
              <button type="button" onClick={() => setLoaded(true)} className="btn btn-primary min-h-11">
                Cargar mapa
              </button>
              <a href={external} target="_blank" rel="noopener noreferrer" className="btn btn-outline min-h-11">
                Abrir en Google Maps <ExternalLink />
              </a>
            </div>
            <p className="mt-4 max-w-xs text-[0.72rem] text-body/80">
              Al cargar el mapa, Google puede instalar cookies. Más información en nuestra{" "}
              <a href="/politica-cookies" className="underline underline-offset-2">
                política de cookies
              </a>
              .
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
