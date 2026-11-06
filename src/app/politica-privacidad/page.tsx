import type { Metadata } from "next";
import { fullAddress, siteConfig } from "@/config/site";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Política de privacidad",
  description: `Información sobre el tratamiento de datos personales en el sitio web de ${siteConfig.fullName}.`,
  path: "/politica-privacidad",
});

export default function Privacidad() {
  return (
    <LegalPage title="Política de privacidad" path="/politica-privacidad" updated="noviembre de 2026">
      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>{siteConfig.legalName} · NIF/CIF {siteConfig.taxId}</li>
        <li>{fullAddress}</li>
        <li>
          Contacto: <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
        </li>
      </ul>
      <h2>2. Datos que tratamos</h2>
      <p>
        A través del formulario de contacto recogemos: nombre y apellidos, correo electrónico, teléfono (opcional), tipo de servicio, asunto
        y el contenido del mensaje.
      </p>
      <h2>3. Finalidad</h2>
      <p>Atender tu consulta o solicitud de presupuesto y, en su caso, mantener la relación precontractual o contractual derivada.</p>
      <h2>4. Legitimación</h2>
      <p>
        El consentimiento que otorgas al enviar el formulario (art. 6.1.a RGPD) y, si se formaliza un encargo, la ejecución de un contrato
        (art. 6.1.b RGPD).
      </p>
      <h2>5. Conservación</h2>
      <p>
        Conservaremos los datos el tiempo necesario para responder a tu consulta y, después, durante los plazos legalmente exigibles. Si no
        se formaliza ningún encargo, se eliminarán en un plazo máximo de 12 meses.
      </p>
      <h2>6. Destinatarios</h2>
      <p>
        No se cederán datos a terceros salvo obligación legal. Para el envío de los mensajes del formulario utilizamos un proveedor de correo
        electrónico que actúa como encargado del tratamiento: [completar con el proveedor elegido y su ubicación].
      </p>
      <h2>7. Derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a{" "}
        <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>. También puedes presentar una reclamación ante la
        Agencia Española de Protección de Datos (www.aepd.es) o la Autoridad Vasca de Protección de Datos.
      </p>
      <h2>8. WhatsApp</h2>
      <p>
        Si decides contactarnos por WhatsApp, la comunicación se realiza a través de los servicios de WhatsApp LLC / Meta, sujetos a su
        propia política de privacidad.
      </p>
    </LegalPage>
  );
}
