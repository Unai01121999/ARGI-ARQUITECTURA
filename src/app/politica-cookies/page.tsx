import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Política de cookies",
  description: `Información sobre el uso de cookies en el sitio web de ${siteConfig.fullName}.`,
  path: "/politica-cookies",
});

export default function Cookies() {
  return (
    <LegalPage title="Política de cookies" path="/politica-cookies" updated="noviembre de 2026">
      <h2>1. ¿Qué son las cookies?</h2>
      <p>
        Las cookies son pequeños archivos que los sitios web guardan en tu dispositivo para recordar información sobre tu visita.
      </p>
      <h2>2. Cookies que utiliza este sitio</h2>
      <p>
        Este sitio web <strong>no utiliza cookies propias de análisis, publicidad ni seguimiento</strong>. Tampoco incorpora herramientas
        de analítica de terceros en su configuración actual.
      </p>
      <h2>3. Contenidos de terceros</h2>
      <p>
        El mapa de la página de contacto se carga desde Google Maps <strong>únicamente cuando pulsas el botón «Cargar mapa»</strong>. A
        partir de ese momento, Google puede instalar sus propias cookies conforme a su política de privacidad (policies.google.com).
      </p>
      <p>
        Los enlaces a redes sociales y WhatsApp te llevan a servicios externos, que aplican sus propias políticas de cookies.
      </p>
      <h2>4. Cómo gestionar las cookies</h2>
      <p>
        Puedes permitir, bloquear o eliminar las cookies desde la configuración de tu navegador. Si en el futuro se incorporan herramientas
        de analítica, esta política se actualizará y se solicitará tu consentimiento previo.
      </p>
      <h2>5. Contacto</h2>
      <p>
        Para cualquier duda, escríbenos a <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
      </p>
    </LegalPage>
  );
}
