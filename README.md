# ARGI Arquitectura + Consultoría — Web corporativa

Web profesional para un estudio de arquitectura, rehabilitación y consultoría técnica.
Construida con **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lucide React**.

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # y rellena los valores
npm run dev                   # http://localhost:3000
npm run build && npm start    # producción
npm run lint
```

Requisitos: Node.js 20.9 o superior.

## Estructura

```
src/
├─ app/                     Páginas (App Router)
│  ├─ page.tsx              Inicio
│  ├─ servicios/            Índice + [slug] (una página por grupo de servicios)
│  ├─ proyectos/            Galería con filtros + [slug] (ficha de proyecto)
│  ├─ sobre-nosotros/       Estudio, historia, valores, equipo, metodología
│  ├─ entorno/              Compromiso con el entorno
│  ├─ contacto/             Datos, formulario y Google Maps
│  ├─ aviso-legal/ politica-privacidad/ politica-cookies/
│  ├─ api/contact/route.ts  Endpoint del formulario (validación + envío)
│  ├─ sitemap.ts robots.ts manifest.ts icon.svg not-found.tsx
├─ components/              Header, Footer, Hero, PageHero, ServiceCard, ServiceGrid,
│                           ProjectCard, ProjectsExplorer, Gallery, CTA, ContactForm,
│                           ContactAside, WhatsAppButton, GoogleMap, Breadcrumbs, Faq…
├─ config/site.ts           ⚙️ DATOS CENTRALIZADOS (nombre, dirección, teléfono, redes…)
├─ data/                    Contenido: services.ts, projects.ts, team.ts
├─ lib/                     seo.ts (metadatos y Schema.org), contact.ts (validación)
├─ assets/img/              Fotografías (WebP) — provisionales
└─ fonts/                   Inter y Outfit (autoalojadas, licencia OFL)
```

## Qué debes personalizar antes de publicar

| Qué | Dónde |
|---|---|
| Nombre, razón social, CIF, dirección, teléfono, email, horario, coordenadas | `src/config/site.ts` |
| Redes sociales (deja `""` para ocultar una red) | `src/config/site.ts` → `social` |
| Número de WhatsApp | `NEXT_PUBLIC_WHATSAPP_NUMBER` (o `site.ts`) |
| URL definitiva del dominio | `NEXT_PUBLIC_SITE_URL` |
| Servicios y sus textos | `src/data/services.ts` |
| Proyectos **(los actuales son de ejemplo)** | `src/data/projects.ts` |
| Equipo **(vacío: rellenar con los datos reales)** | `src/data/team.ts` |
| Textos legales (marcados con `[completar]`) | `src/app/aviso-legal`, `politica-privacidad`, `politica-cookies` |
| Fotografías | `src/assets/img/` |

> ⚠️ Los datos de contacto, el teléfono `+34 946 000 000`, el WhatsApp `34600000000`, el CIF, el
> equipo y los proyectos son **marcadores de ejemplo**. Sustitúyelos por los reales.

### Añadir un proyecto
1. Copia sus fotos (JPG/WebP) a `src/assets/img/`.
2. Impórtalas al principio de `src/data/projects.ts` y añade un objeto al array `projects`.
3. Listo: se generan su página, su entrada en el sitemap y su presencia en los filtros.
   Marca `featured: true` para que aparezca en la portada.

### Añadir un servicio
Añade un objeto al array `services` de `src/data/services.ts` (y su icono en
`components/ServiceIcon.tsx` si es nuevo). Se crean automáticamente la página, el menú,
el pie, el sitemap y la opción en el formulario.

## Integraciones

### Formulario de contacto
- Validación en cliente (mensajes personalizados) **y** en servidor (`src/app/api/contact/route.ts`).
- Antispam: campo trampa, tiempo mínimo de cumplimentación, límite de 5 envíos/10 min por IP,
  comprobación de origen y límite de tamaño. Todo el contenido se sanea y se escapa.
- Envío mediante [Resend](https://resend.com). Configura en el hosting:
  - `RESEND_API_KEY` — clave de API (privada).
  - `CONTACT_TO_EMAIL` — destinatario(s), separados por comas.
  - `CONTACT_FROM_EMAIL` — remitente con dominio verificado en Resend.
- **Sin estas variables el formulario no simula el envío**: responde `503` y el usuario ve un
  aviso con alternativas (email, WhatsApp, teléfono).
- Para usar otro proveedor (SMTP, SendGrid, Brevo…) basta con sustituir la llamada `fetch`
  del endpoint.

### Google Maps
- El mapa se carga **solo cuando el usuario pulsa «Cargar mapa»** (mejor rendimiento y sin
  cookies de terceros por defecto).
- Opcional: `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` para usar la *Maps Embed API* oficial.
  Restringe la clave por *HTTP referrer* a tu dominio en Google Cloud Console.
- Sin clave se usa el embed público de Google Maps a partir de `maps.query` de `site.ts`.

### WhatsApp
Botón flotante en todas las páginas con el mensaje inicial
«Hola, me gustaría obtener información sobre vuestros servicios.» (configurable en `site.ts`).

## SEO
- `title` y `meta description` únicos por página, `canonical`, Open Graph y Twitter Cards.
- Jerarquía H1→H2→H3 (un único H1 por página), `alt` en todas las imágenes.
- `sitemap.xml` y `robots.txt` generados automáticamente.
- Schema.org: `ProfessionalService` (SEO local con dirección, geo, horario y área de servicio),
  `WebSite`, `Service` + `OfferCatalog`, `FAQPage`, `BreadcrumbList`, `CreativeWork`, `CollectionPage`.
- Migas de pan en todas las páginas interiores.
- Tras publicar: alta en Google Search Console, envío del sitemap y creación/verificación de la
  ficha de Google Business Profile con los mismos datos (NAP) de `site.ts`.

## Rendimiento
- Todas las páginas se prerenderizan como HTML estático (SSG).
- `next/image`: AVIF/WebP, tamaños responsive, *lazy loading* y *placeholder* difuminado
  (evita CLS). Solo el hero se carga con prioridad.
- Fuentes autoalojadas con `next/font/local` (sin peticiones a terceros, `font-display: swap`).
- Sin librerías de animación: CSS + un único `IntersectionObserver`. Se respeta
  `prefers-reduced-motion`.

## Seguridad y SSL
Ver [`docs/SEGURIDAD.md`](docs/SEGURIDAD.md) y [`docs/DESPLIEGUE.md`](docs/DESPLIEGUE.md).

## Créditos de imágenes
Las fotografías incluidas son **provisionales** y proceden de [Unsplash](https://unsplash.com)
(licencia Unsplash: uso comercial libre, sin atribución obligatoria). Se recomienda sustituirlas
por fotografías reales de las obras del estudio. Los identificadores originales están listados
en `docs/IMAGENES.md`.
