import type { StaticImageData } from "next/image";
import madera1 from "@/assets/img/vivienda-madera-1.webp";
import madera2 from "@/assets/img/vivienda-madera-2.webp";
import madera3 from "@/assets/img/vivienda-madera-3.webp";
import rest1 from "@/assets/img/restaurante-1.webp";
import rest2 from "@/assets/img/restaurante-2.webp";
import rest3 from "@/assets/img/restaurante-3.webp";
import est1 from "@/assets/img/estructura-1.webp";
import est2 from "@/assets/img/estructura-2.webp";
import est3 from "@/assets/img/estructura-3.webp";
import bib1 from "@/assets/img/biblioteca-1.webp";
import bib2 from "@/assets/img/biblioteca-2.webp";
import bib3 from "@/assets/img/biblioteca-3.webp";
import fach1 from "@/assets/img/fachada-1.webp";
import fach2 from "@/assets/img/fachada-2.webp";
import fach3 from "@/assets/img/fachada-3.webp";
import piso1 from "@/assets/img/piso-1.webp";
import piso2 from "@/assets/img/piso-2.webp";
import piso3 from "@/assets/img/piso-3.webp";
import piso4 from "@/assets/img/piso-4.webp";
import ofi1 from "@/assets/img/oficinas-1.webp";
import ofi2 from "@/assets/img/oficinas-2.webp";
import ofi3 from "@/assets/img/oficinas-3.webp";
import nueva1 from "@/assets/img/obra-nueva-1.webp";
import nueva2 from "@/assets/img/obra-nueva-2.webp";
import nueva3 from "@/assets/img/obra-nueva-3.webp";
import acc1 from "@/assets/img/accesibilidad-1.webp";
import acc2 from "@/assets/img/accesibilidad-2.webp";
import acc3 from "@/assets/img/accesibilidad-3.webp";

/**
 * Proyectos. Para añadir uno nuevo: importa sus imágenes (src/assets/img),
 * añade un objeto al array y listo. La página, el sitemap y los filtros
 * se generan automáticamente.
 *
 * NOTA: las fotografías son provisionales (Unsplash). Sustitúyelas por
 * las fotografías reales de cada obra.
 */

export const projectCategories = {
  rehabilitacion: "Rehabilitación",
  reforma: "Reforma interior",
  "obra-nueva": "Obra nueva",
  estructuras: "Obra y patologías",
  locales: "Locales y empresas",
  equipamiento: "Equipamiento público",
} as const;

export type ProjectCategory = keyof typeof projectCategories;

export interface ProjectImage {
  src: StaticImageData;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Servicio (grupo de cliente) con el que se relaciona. */
  service: "particulares" | "comunidades" | "empresas" | "administraciones";
  location: string;
  year: number;
  summary: string;
  description: string[];
  intervention: string;
  client: string;
  surface?: string;
  status: string;
  features: string[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "rehabilitacion-vivienda-unifamiliar-balmaseda",
    title: "Rehabilitación de vivienda unifamiliar",
    category: "rehabilitacion",
    service: "particulares",
    location: "Balmaseda, Bizkaia",
    year: 2024,
    summary: "Ampliación y rehabilitación energética de una vivienda con fachada de madera y grandes huecos al jardín.",
    description: [
      "La vivienda, de los años setenta, presentaba una envolvente sin aislamiento y una distribución compartimentada que daba la espalda al jardín. El encargo consistía en mejorar el confort y abrir la casa hacia el exterior sin aumentar en exceso la superficie construida.",
      "El proyecto reorganiza la planta baja en un único espacio de día, incorpora un volumen revestido de madera que alberga la cocina y sustituye las carpinterías por grandes vidrios de altas prestaciones. La envolvente se aísla por el exterior, eliminando puentes térmicos.",
      "El resultado es una vivienda más luminosa y eficiente, que reduce de forma notable su demanda de calefacción y se relaciona de forma natural con el jardín.",
    ],
    intervention: "Rehabilitación energética y ampliación",
    client: "Particular",
    surface: "210 m²",
    status: "Finalizado",
    features: [
      "Aislamiento térmico por el exterior",
      "Carpinterías de altas prestaciones con triple vidrio",
      "Revestimiento de madera tratada",
      "Aerotermia y suelo radiante",
      "Redistribución de la planta baja",
    ],
    cover: { src: madera1, alt: "Vivienda unifamiliar rehabilitada con volumen de madera y grandes ventanales" },
    gallery: [
      { src: madera1, alt: "Vista general de la vivienda rehabilitada" },
      { src: madera2, alt: "Fachada principal con revestimiento de madera" },
      { src: madera3, alt: "Detalle del volumen de madera al anochecer" },
    ],
    featured: true,
  },
  {
    slug: "restaurante-casco-historico",
    title: "Restaurante en casco histórico",
    category: "locales",
    service: "empresas",
    location: "Balmaseda, Bizkaia",
    year: 2023,
    summary: "Reforma de un local en planta baja de un edificio histórico para su uso como restaurante.",
    description: [
      "El local ocupaba la planta baja de un edificio del casco histórico, con muros de mampostería y una estructura de madera en mal estado. El reto era compatibilizar la recuperación de los elementos originales con las exigencias de una actividad de hostelería.",
      "Se consolidó la estructura existente, se recuperaron los muros de piedra vista y se diseñó una nueva distribución que separa claramente la zona de clientes de la cocina y los almacenes. Las instalaciones de ventilación, extracción y protección contra incendios se integraron discretamente.",
      "El proyecto incluyó la licencia de actividad y la coordinación con el promotor para cumplir la fecha de apertura prevista.",
    ],
    intervention: "Reforma de local y licencia de actividad",
    client: "Empresa de hostelería",
    surface: "185 m²",
    status: "Finalizado",
    features: [
      "Consolidación de estructura de madera",
      "Recuperación de muros de mampostería",
      "Proyecto de actividad y licencia de apertura",
      "Instalaciones de extracción y climatización",
      "Accesibilidad para clientes",
    ],
    cover: { src: rest1, alt: "Interior del restaurante con estructura de madera y luz natural" },
    gallery: [
      { src: rest1, alt: "Comedor principal del restaurante" },
      { src: rest2, alt: "Vista cenital de la sala" },
      { src: rest3, alt: "Mesa preparada en el comedor" },
    ],
    featured: true,
  },
  {
    slug: "refuerzo-estructural-edificio-residencial",
    title: "Refuerzo estructural de edificio",
    category: "estructuras",
    service: "comunidades",
    location: "Enkarterri, Bizkaia",
    year: 2023,
    summary: "Diagnóstico y refuerzo de la estructura de un edificio residencial con daños en forjados.",
    description: [
      "La comunidad detectó deformaciones en varios forjados y fisuras en tabiques. Tras una inspección detallada y la realización de catas, se identificó la causa: el deterioro de varias vigas de madera por humedad prolongada.",
      "Se redactó un proyecto de refuerzo que combinaba la sustitución de las piezas más dañadas por perfiles metálicos y el refuerzo del resto, resolviendo además el origen de la humedad.",
      "La obra se planificó por fases para que los vecinos pudieran seguir utilizando sus viviendas durante la mayor parte de la intervención.",
    ],
    intervention: "Diagnóstico de patologías y refuerzo estructural",
    client: "Comunidad de propietarios",
    status: "Finalizado",
    features: [
      "Inspección y catas en forjados",
      "Cálculo estructural del refuerzo",
      "Sustitución parcial por perfilería metálica",
      "Tratamiento de humedades",
      "Ejecución por fases con edificio habitado",
    ],
    cover: { src: est1, alt: "Estructura de edificio durante los trabajos de refuerzo" },
    gallery: [
      { src: est1, alt: "Estructura durante la intervención" },
      { src: est2, alt: "Vista de la obra durante los trabajos" },
      { src: est3, alt: "Trabajos de armado en obra" },
    ],
    featured: true,
  },
  {
    slug: "biblioteca-municipal",
    title: "Rehabilitación de biblioteca municipal",
    category: "equipamiento",
    service: "administraciones",
    location: "Enkarterri, Bizkaia",
    year: 2022,
    summary: "Adecuación funcional, accesibilidad y mejora energética de un edificio público destinado a biblioteca.",
    description: [
      "El ayuntamiento necesitaba actualizar su biblioteca para adaptarla a los nuevos usos: zonas de estudio, espacios infantiles y salas polivalentes, sin perder el carácter del edificio.",
      "El proyecto reorganiza los espacios, incorpora un ascensor y aseos accesibles, mejora la iluminación natural y renueva por completo las instalaciones, con criterios de eficiencia energética.",
      "La documentación se elaboró para su licitación pública, con mediciones detalladas que facilitaron una ejecución sin modificados relevantes.",
    ],
    intervention: "Rehabilitación de equipamiento público",
    client: "Ayuntamiento",
    surface: "640 m²",
    status: "Finalizado",
    features: [
      "Proyecto para licitación pública",
      "Accesibilidad universal y ascensor",
      "Renovación integral de instalaciones",
      "Mobiliario y estanterías a medida",
      "Mejora de la iluminación natural",
    ],
    cover: { src: bib2, alt: "Sala de lectura de la biblioteca con estanterías de madera" },
    gallery: [
      { src: bib2, alt: "Sala de lectura principal" },
      { src: bib1, alt: "Estanterías curvas de la biblioteca" },
      { src: bib3, alt: "Entorno natural arbolado próximo al edificio" },
    ],
    featured: true,
  },
  {
    slug: "rehabilitacion-fachada-edificio-viviendas",
    title: "Rehabilitación de fachada y cubierta",
    category: "rehabilitacion",
    service: "comunidades",
    location: "Sodupe, Bizkaia",
    year: 2024,
    summary: "Rehabilitación energética de la envolvente de un edificio de 24 viviendas.",
    description: [
      "El edificio presentaba filtraciones en cubierta, desprendimientos puntuales en fachada y un elevado consumo energético. La comunidad optó por una intervención integral de la envolvente.",
      "Se proyectó un sistema de aislamiento térmico por el exterior, la renovación completa de la cubierta y la sustitución de las barandillas de los balcones. Se gestionó la documentación técnica para optar a ayudas a la rehabilitación energética.",
      "La obra mejoró la calificación energética del edificio y renovó por completo su imagen exterior.",
    ],
    intervention: "Rehabilitación energética de la envolvente",
    client: "Comunidad de propietarios",
    status: "Finalizado",
    features: [
      "Sistema SATE en fachadas",
      "Renovación de cubierta con aislamiento",
      "Sustitución de barandillas",
      "Gestión técnica de ayudas",
      "Mejora de la calificación energética",
    ],
    cover: { src: fach2, alt: "Edificio de viviendas con fachada rehabilitada" },
    gallery: [
      { src: fach2, alt: "Fachada tras la rehabilitación" },
      { src: fach1, alt: "Vista en altura del edificio" },
      { src: fach3, alt: "Detalle de la nueva fachada" },
    ],
  },
  {
    slug: "reforma-integral-piso",
    title: "Reforma integral de piso",
    category: "reforma",
    service: "particulares",
    location: "Bilbao, Bizkaia",
    year: 2024,
    summary: "Redistribución completa de una vivienda para ganar luz, amplitud y almacenaje.",
    description: [
      "Un piso de los años sesenta con pasillos largos y estancias oscuras. Los propietarios buscaban una vivienda abierta, luminosa y fácil de mantener.",
      "Se eliminaron tabiques para crear un espacio de día continuo, se integró la cocina en el salón y se diseñaron armarios a medida. Se renovaron todas las instalaciones y se mejoró el aislamiento acústico respecto a las viviendas colindantes.",
    ],
    intervention: "Reforma integral de vivienda",
    client: "Particular",
    surface: "95 m²",
    status: "Finalizado",
    features: [
      "Nueva distribución abierta",
      "Cocina integrada en el salón",
      "Carpintería y armarios a medida",
      "Renovación de instalaciones",
      "Mejora del aislamiento acústico",
    ],
    cover: { src: piso3, alt: "Salón luminoso de piso reformado" },
    gallery: [
      { src: piso3, alt: "Salón tras la reforma" },
      { src: piso1, alt: "Zona de estar con escalera" },
      { src: piso2, alt: "Espacio de día con revestimiento de madera" },
      { src: piso4, alt: "Cocina reformada" },
    ],
  },
  {
    slug: "oficinas-empresa-tecnologica",
    title: "Oficinas para empresa tecnológica",
    category: "locales",
    service: "empresas",
    location: "Bizkaia",
    year: 2022,
    summary: "Implantación de oficinas diáfanas en una antigua nave, con salas de reunión y zonas comunes.",
    description: [
      "La empresa necesitaba trasladar su sede a un espacio más amplio y flexible. Se eligió una antigua nave con una estructura de gran luz y buenas condiciones de iluminación natural.",
      "El proyecto mantiene el carácter industrial del espacio y lo organiza mediante cerramientos de vidrio que separan las salas de reunión sin perder transparencia. Se resolvieron la acústica, la climatización y la licencia de actividad.",
    ],
    intervention: "Implantación de oficinas",
    client: "Empresa privada",
    surface: "520 m²",
    status: "Finalizado",
    features: [
      "Espacios de trabajo flexibles",
      "Salas de reunión acristaladas",
      "Acondicionamiento acústico",
      "Climatización eficiente",
      "Licencia de actividad",
    ],
    cover: { src: ofi1, alt: "Oficina diáfana con grandes ventanales" },
    gallery: [
      { src: ofi1, alt: "Zona de trabajo con mesa de reuniones" },
      { src: ofi2, alt: "Pasillo y office de las oficinas" },
      { src: ofi3, alt: "Puesto de trabajo junto a la ventana" },
    ],
  },
  {
    slug: "vivienda-unifamiliar-obra-nueva",
    title: "Vivienda unifamiliar de obra nueva",
    category: "obra-nueva",
    service: "particulares",
    location: "Zalla, Bizkaia",
    year: 2023,
    summary: "Vivienda de volúmenes sencillos orientada al sur, con alta eficiencia energética.",
    description: [
      "La parcela, en ladera, ofrecía buenas vistas hacia el valle. El proyecto se adapta a la topografía con dos volúmenes que se escalonan y abren sus huecos principales al sur.",
      "Se diseñó una envolvente muy aislada y estanca, con ventilación mecánica con recuperación de calor y aerotermia, para lograr una vivienda de consumo casi nulo.",
    ],
    intervention: "Proyecto y dirección de obra de vivienda nueva",
    client: "Particular",
    surface: "180 m²",
    status: "Finalizado",
    features: [
      "Adaptación a la topografía",
      "Edificio de consumo de energía casi nulo",
      "Ventilación con recuperación de calor",
      "Aerotermia",
      "Proyecto, licencia y dirección de obra",
    ],
    cover: { src: nueva1, alt: "Vivienda unifamiliar blanca de líneas contemporáneas" },
    gallery: [
      { src: nueva1, alt: "Vista exterior de la vivienda" },
      { src: nueva2, alt: "Vivienda iluminada al anochecer" },
      { src: nueva3, alt: "Espacio exterior junto a la vivienda" },
    ],
  },
  {
    slug: "accesibilidad-ascensor-comunidad",
    title: "Accesibilidad e instalación de ascensor",
    category: "rehabilitacion",
    service: "comunidades",
    location: "Güeñes, Bizkaia",
    year: 2022,
    summary: "Instalación de ascensor en hueco de escalera y eliminación de barreras en el portal.",
    description: [
      "Un edificio de cinco alturas sin ascensor en el que varios vecinos tenían dificultades para acceder a sus viviendas. El estudio de alternativas permitió encajar el ascensor en el hueco de la escalera existente.",
      "Se reformó el portal para eliminar los escalones de acceso y se adaptó la escalera para cumplir las condiciones de evacuación. La obra se ejecutó con el edificio habitado.",
    ],
    intervention: "Mejora de la accesibilidad",
    client: "Comunidad de propietarios",
    status: "Finalizado",
    features: [
      "Estudio de alternativas de ubicación",
      "Ascensor en hueco de escalera",
      "Portal accesible sin escalones",
      "Adecuación de la evacuación",
      "Obra con edificio habitado",
    ],
    cover: { src: acc2, alt: "Fachada de edificio residencial contemporáneo" },
    gallery: [
      { src: acc2, alt: "Edificio residencial tras la intervención" },
      { src: acc1, alt: "Escalera interior renovada" },
      { src: acc3, alt: "Escalera de madera y espacio de acceso" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);

export function projectsByService(service: Project["service"]) {
  return projects.filter((p) => p.service === service);
}
