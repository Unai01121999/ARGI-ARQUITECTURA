import type { Metadata } from "next";
import Link from "next/link";
import { fullAddress, siteConfig } from "@/config/site";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Aviso legal", description: `Aviso legal del sitio web de ${siteConfig.fullName}.`, path: "/aviso-legal" });

export default function AvisoLegal() {
  return (
    <LegalPage title="Aviso legal" path="/aviso-legal" updated="noviembre de 2026">
      <h2>1. Datos identificativos</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de
        que este sitio web es titularidad de:
      </p>
      <ul>
        <li>Titular: {siteConfig.legalName}</li>
        <li>NIF/CIF: {siteConfig.taxId}</li>
        <li>Domicilio: {fullAddress}</li>
        <li>Teléfono: {siteConfig.contact.phone}</li>
        <li>Correo electrónico: {siteConfig.contact.email}</li>
        <li>Datos registrales y colegiación profesional: [completar]</li>
      </ul>
      <h2>2. Objeto</h2>
      <p>
        El sitio web tiene como finalidad informar sobre los servicios de arquitectura y consultoría técnica que presta el titular y
        facilitar el contacto con los usuarios interesados.
      </p>
      <h2>3. Condiciones de uso</h2>
      <p>
        El acceso al sitio web es gratuito y atribuye la condición de usuario, que acepta estas condiciones. El usuario se compromete a
        hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas o contrarias a la buena fe.
      </p>
      <h2>4. Propiedad intelectual e industrial</h2>
      <p>
        Los contenidos del sitio (textos, fotografías, planos, diseños, logotipos y código) son propiedad del titular o de terceros que han
        autorizado su uso. Queda prohibida su reproducción, distribución o transformación sin autorización expresa.
      </p>
      <h2>5. Responsabilidad</h2>
      <p>
        El titular no se hace responsable de los daños derivados de interrupciones del servicio, errores en los contenidos o del uso de la
        información publicada, que tiene carácter orientativo y no sustituye al asesoramiento técnico personalizado.
      </p>
      <h2>6. Enlaces externos</h2>
      <p>El sitio puede incluir enlaces a sitios de terceros sobre cuyo contenido el titular no tiene control ni asume responsabilidad.</p>
      <h2>7. Protección de datos y cookies</h2>
      <p>
        El tratamiento de datos personales se describe en la <Link href="/politica-privacidad">política de privacidad</Link> y el uso de
        cookies en la <Link href="/politica-cookies">política de cookies</Link>.
      </p>
      <h2>8. Legislación aplicable</h2>
      <p>Estas condiciones se rigen por la legislación española.</p>
    </LegalPage>
  );
}
