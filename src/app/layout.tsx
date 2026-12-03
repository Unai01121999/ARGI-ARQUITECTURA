import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { organizationJsonLd } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { RevealObserver } from "@/components/RevealObserver";
import { ScrollToTopOnNav } from "@/components/ScrollToTopOnNav";
import { JsonLd } from "@/components/JsonLd";

const inter = localFont({
  src: "../fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  preload: true,
});

const outfit = localFont({
  src: "../fonts/outfit.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.fullName} | Estudio de arquitectura en ${siteConfig.location.locality}, ${siteConfig.location.province}`,
    template: `%s | ${siteConfig.name} Arquitectura`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.fullName,
  authors: [{ name: siteConfig.fullName }],
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { locale: siteConfig.locale, siteName: siteConfig.fullName, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#004B35",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body>
        {/* Activa las animaciones de aparición solo si hay JavaScript (sin parpadeos). */}
        <script dangerouslySetInnerHTML={{ __html:
              "var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('reveal-ready'))d.classList.remove('js')},2500)" }} />
        <ScrollToTopOnNav />
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <WhatsAppButton />
        <RevealObserver />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
