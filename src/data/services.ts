import type { StaticImageData } from "next/image";
import particulares from "@/assets/img/particulares.webp";
import comunidades from "@/assets/img/comunidades.webp";
import empresas from "@/assets/img/empresas.webp";
import administraciones from "@/assets/img/administraciones.webp";
import pisoHero from "@/assets/img/piso-3.webp";
import fachadaHero from "@/assets/img/fachada-2.webp";
import oficinasHero from "@/assets/img/oficinas-1.webp";
import bibliotecaHero from "@/assets/img/biblioteca-2.webp";

/**
 * Grupos de servicios. Para añadir uno nuevo basta con añadir un objeto
 * a este array: se generan automáticamente su página, su entrada en el
 * menú, el sitemap y las opciones del formulario.
 */

export type ServiceIcon = "home" | "users" | "factory" | "landmark";

export interface ServiceItem {
  title: string;
  description: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  /** Nombre corto (tarjetas, menú). */
  name: string;
  /** H1 de la página, redactado para SEO. */
  heading: string;
  seoTitle: string;
  metaDescription: string;
  icon: ServiceIcon;
  cardImage: StaticImageData;
  cardImageAlt: string;
  heroImage: StaticImageData;
  heroImageAlt: string;
  /** Resumen para la tarjeta de la portada. */
  cardSummary: string;
  /** Lista breve para la tarjeta. */
  highlights: string[];
  intro: string;
  /** Bloque descriptivo detallado. */
  description: { title: string; paragraphs: string[] };
  services: ServiceItem[];
  advantages: ServiceItem[];
  faqs: Faq[];
  form: { title: string; text: string; messagePlaceholder: string };
}

export const services: Service[] = [
  {
    slug: "particulares",
    name: "Particulares",
    heading: "Arquitectos para tu vivienda: reforma, rehabilitación y obra nueva",
    seoTitle: "Arquitectos para particulares: reformas y viviendas en Bizkaia",
    metaDescription:
      "Proyectos de reforma integral, rehabilitación, obra nueva y cambio de uso de viviendas en Balmaseda y Bizkaia. Te acompañamos desde la idea hasta la entrega de llaves.",
    icon: "home",
    cardImage: particulares,
    cardImageAlt: "Salón de vivienda reformada con vigas de madera y grandes ventanales",
    heroImage: pisoHero,
    heroImageAlt: "Interior luminoso de una vivienda tras una reforma integral",
    cardSummary: "Tu casa, pensada contigo: desde una reforma hasta una vivienda nueva.",
    highlights: ["Vivienda", "Reforma", "Rehabilitación", "Obra nueva", "Cambio de uso", "Informes y asesoramiento"],
    intro:
      "Reformar o construir una vivienda es una de las decisiones más importantes que vas a tomar. Te ayudamos a convertir lo que imaginas en un proyecto viable, con un presupuesto claro y una obra bien controlada.",
    description: {
      title: "Un proyecto a tu medida, sin sorpresas por el camino",
      paragraphs: [
        "Empezamos escuchando: cómo vives, qué te sobra, qué te falta y qué presupuesto manejas. Con esa información visitamos la vivienda o la parcela, estudiamos la normativa urbanística que le afecta y te proponemos soluciones realistas antes de dibujar el primer plano definitivo.",
        "Redactamos el proyecto básico y de ejecución, tramitamos las licencias con el ayuntamiento y te ayudamos a comparar presupuestos de constructoras. Durante la obra, la dirección facultativa vela por que lo construido coincida con lo proyectado, en calidad, plazo y coste.",
        "Trabajamos tanto en viviendas unifamiliares como en pisos, caseríos y edificaciones tradicionales, donde la rehabilitación exige conocer bien los materiales y sistemas constructivos originales.",
      ],
    },
    services: [
      { title: "Reforma integral de vivienda", description: "Redistribución, instalaciones nuevas, aislamiento y acabados, con licencia y dirección de obra." },
      { title: "Rehabilitación de caseríos y casas tradicionales", description: "Recuperamos estructuras de piedra y madera adaptándolas al confort y la eficiencia actuales." },
      { title: "Vivienda unifamiliar de obra nueva", description: "Desde el estudio de la parcela hasta el certificado final de obra." },
      { title: "Cambio de uso de local a vivienda", description: "Estudio de viabilidad urbanística, proyecto y tramitación de la licencia correspondiente." },
      { title: "Ampliaciones y legalizaciones", description: "Ampliación de superficie, cerramientos y regularización de obras ya ejecutadas." },
      { title: "Informes, tasaciones y certificados", description: "Certificados de eficiencia energética, informes de estado y peritaciones." },
    ],
    advantages: [
      { title: "Presupuesto claro desde el inicio", description: "Te damos una estimación del coste de obra en las primeras fases para tomar decisiones con información." },
      { title: "Un único interlocutor", description: "Hablas siempre con el arquitecto que lleva tu proyecto, de la primera visita a la entrega." },
      { title: "Tramitación incluida", description: "Nos encargamos de licencias, comunicaciones previas y documentación ante el ayuntamiento." },
      { title: "Control de obra real", description: "Visitamos la obra con regularidad y te informamos de cada decisión relevante." },
    ],
    faqs: [
      {
        question: "¿Necesito un arquitecto para reformar mi vivienda?",
        answer:
          "Depende del alcance. Las obras que afectan a la estructura, la distribución, la fachada o el uso requieren proyecto técnico y dirección facultativa. Para reformas menores puede bastar una comunicación previa, y aun así un técnico te ayuda a evitar errores y sobrecostes. Te lo aclaramos en la primera consulta.",
      },
      {
        question: "¿Cuánto tiempo se tarda en obtener la licencia de obra?",
        answer:
          "Varía según el ayuntamiento y el tipo de obra. Una reforma con comunicación previa puede resolverse en pocas semanas; una obra mayor o una vivienda nueva suele requerir entre dos y seis meses. Preparamos la documentación completa para evitar requerimientos que alarguen el plazo.",
      },
      {
        question: "¿Cómo se calculan vuestros honorarios?",
        answer:
          "Los honorarios dependen de la superficie, la complejidad y las fases que contrates (proyecto, dirección de obra, coordinación de seguridad…). Tras la primera visita te enviamos una propuesta cerrada y detallada, sin compromiso.",
      },
      {
        question: "¿Podéis ayudarme a elegir la empresa constructora?",
        answer:
          "Sí. Preparamos un documento de mediciones para que varias constructoras presupuesten lo mismo y te ayudamos a comparar las ofertas de forma objetiva.",
      },
    ],
    form: {
      title: "Cuéntanos qué quieres hacer en tu vivienda",
      text: "Indica de forma breve qué tipo de intervención tienes en mente y la localidad. Te responderemos para concertar una primera conversación.",
      messagePlaceholder: "Ej.: Quiero reformar un piso de 90 m² en Balmaseda y cambiar la distribución de la cocina…",
    },
  },
  {
    slug: "comunidades",
    name: "Comunidades de propietarios",
    heading: "Rehabilitación de edificios para comunidades de propietarios",
    seoTitle: "Rehabilitación de edificios, ITE y accesibilidad para comunidades",
    metaDescription:
      "Inspección Técnica de Edificios (ITE), rehabilitación de fachadas y cubiertas, instalación de ascensores y mejora de la accesibilidad para comunidades de propietarios en Bizkaia.",
    icon: "users",
    cardImage: comunidades,
    cardImageAlt: "Fachada de edificio residencial con balcones",
    heroImage: fachadaHero,
    heroImageAlt: "Edificio de viviendas con fachada rehabilitada",
    cardSummary: "Edificios más seguros, accesibles y eficientes, con la comunidad bien informada.",
    highlights: ["Rehabilitación de edificios", "Fachadas y cubiertas", "Accesibilidad", "Ascensores", "ITE", "Patologías", "Dirección de obra"],
    intro:
      "Mantener un edificio en buen estado es una responsabilidad compartida. Asesoramos a comunidades y administradores de fincas para planificar las obras necesarias, explicarlas con claridad en junta y ejecutarlas con las máximas garantías.",
    description: {
      title: "De la inspección a la obra terminada, con la comunidad informada",
      paragraphs: [
        "Todo empieza con un buen diagnóstico. Realizamos la Inspección Técnica del Edificio (ITE) y los informes de evaluación del edificio, identificando las deficiencias y priorizándolas según su urgencia y coste.",
        "A partir de ahí redactamos el proyecto de rehabilitación: fachadas, cubiertas, aislamiento térmico, eliminación de barreras arquitectónicas o instalación de ascensor. Preparamos documentación comprensible para presentar en junta y estudiamos con vosotros las ayudas públicas a la rehabilitación disponibles en cada momento.",
        "Durante la obra coordinamos a la constructora, controlamos la calidad y las certificaciones mensuales y mantenemos informada a la comunidad, minimizando las molestias a los vecinos.",
      ],
    },
    services: [
      { title: "Inspección Técnica de Edificios (ITE)", description: "Inspección, informe y seguimiento de las deficiencias detectadas." },
      { title: "Rehabilitación de fachadas", description: "Reparación, impermeabilización y mejora del aislamiento con sistemas SATE o fachada ventilada." },
      { title: "Renovación de cubiertas", description: "Reparación de filtraciones, sustitución de cubrición y aislamiento bajo cubierta." },
      { title: "Accesibilidad e instalación de ascensores", description: "Estudios de viabilidad, ascensores en hueco de escalera o exteriores y rampas." },
      { title: "Diagnóstico de patologías", description: "Humedades, grietas, fisuras y daños estructurales: causa, alcance y solución." },
      { title: "Gestión de ayudas a la rehabilitación", description: "Asesoramiento y documentación técnica para solicitar subvenciones." },
    ],
    advantages: [
      { title: "Explicaciones claras en junta", description: "Presentamos las propuestas con lenguaje comprensible y alternativas valoradas." },
      { title: "Priorización de inversiones", description: "Te ayudamos a planificar las obras por fases para repartir el esfuerzo económico." },
      { title: "Ayudas y subvenciones", description: "Preparamos la documentación técnica necesaria para optar a ayudas públicas." },
      { title: "Coordinación con el administrador", description: "Trabajamos de la mano del administrador de fincas durante todo el proceso." },
    ],
    faqs: [
      {
        question: "¿Cada cuánto tiempo hay que pasar la ITE?",
        answer:
          "En el País Vasco la inspección es obligatoria para edificios residenciales colectivos a partir de cierta antigüedad y debe repetirse periódicamente. Revisamos la situación concreta de vuestro edificio y os indicamos los plazos aplicables.",
      },
      {
        question: "¿Es posible instalar un ascensor en un edificio sin espacio?",
        answer:
          "En muchos casos sí: en el hueco de la escalera, en el patio o adosado a la fachada. Realizamos un estudio de viabilidad con las distintas alternativas, su coste aproximado y su encaje normativo antes de que la comunidad tome una decisión.",
      },
      {
        question: "¿Hay ayudas para rehabilitar la fachada o mejorar el aislamiento?",
        answer:
          "Existen programas públicos de ayudas a la rehabilitación y a la eficiencia energética que se convocan periódicamente. Os informamos de las convocatorias vigentes y preparamos la documentación técnica necesaria.",
      },
      {
        question: "¿Los vecinos pueden seguir viviendo en el edificio durante la obra?",
        answer:
          "Sí, en la gran mayoría de obras de fachada, cubierta o accesibilidad. Planificamos las fases y los accesos para reducir las molestias y mantener la seguridad.",
      },
    ],
    form: {
      title: "Solicita una propuesta para vuestra comunidad",
      text: "Indícanos la dirección del edificio, el número de viviendas y qué necesitáis (ITE, fachada, ascensor…). Si eres administrador de fincas, también puedes escribirnos.",
      messagePlaceholder: "Ej.: Edificio de 12 viviendas con humedades en fachada. Queremos valorar la rehabilitación y la instalación de ascensor…",
    },
  },
  {
    slug: "empresas",
    name: "Empresas y promotores",
    heading: "Arquitectura y consultoría técnica para empresas y promotores",
    seoTitle: "Arquitectura para empresas: locales, licencias de actividad y naves",
    metaDescription:
      "Proyectos de implantación y reforma de locales, licencias de actividad, edificación industrial, promociones residenciales y gestión de proyectos para empresas y promotores.",
    icon: "factory",
    cardImage: empresas,
    cardImageAlt: "Interior de restaurante con estructura de madera reformado",
    heroImage: oficinasHero,
    heroImageAlt: "Oficinas diáfanas con grandes ventanales",
    cardSummary: "Espacios que funcionan para tu negocio, con plazos y licencias bajo control.",
    highlights: ["Arquitectura", "Implantación y reforma de negocios", "Licencias de actividad", "Edificación industrial", "Consultoría técnica", "Gestión de proyectos"],
    intro:
      "Para una empresa, cada semana de retraso en la apertura de un local o en la puesta en marcha de una nave tiene un coste. Combinamos diseño, conocimiento normativo y gestión para que tu proyecto avance con seguridad y en plazo.",
    description: {
      title: "Proyectos alineados con los objetivos de tu negocio",
      paragraphs: [
        "Antes de firmar un alquiler o comprar un inmueble, analizamos su viabilidad: usos permitidos, condiciones de accesibilidad, protección contra incendios, instalaciones necesarias y coste estimado de adecuación. Así evitas sorpresas una vez tomada la decisión.",
        "Redactamos los proyectos de actividad y de obra, tramitamos las licencias y coordinamos a ingenierías, instaladores y constructora. Para promotores, acompañamos el proceso completo: estudio de la parcela, anteproyecto, proyecto, dirección de obra y documentación final para la venta.",
        "Nuestra experiencia en hostelería, comercio, oficinas y edificación industrial nos permite anticipar los requisitos técnicos de cada sector.",
      ],
    },
    services: [
      { title: "Implantación y reforma de locales", description: "Comercio, hostelería, oficinas y servicios: diseño, proyecto y dirección de obra." },
      { title: "Licencias de actividad y apertura", description: "Proyectos de actividad, comunicaciones previas y legalización de actividades existentes." },
      { title: "Edificación industrial", description: "Naves, ampliaciones y adecuación de instalaciones industriales y logísticas." },
      { title: "Promociones residenciales", description: "Estudios de viabilidad, proyecto y dirección de obra para promotores." },
      { title: "Due diligence técnica", description: "Análisis del estado y la situación urbanística de inmuebles antes de su compra." },
      { title: "Project management", description: "Planificación, control de costes y coordinación de todos los agentes del proyecto." },
    ],
    advantages: [
      { title: "Plazos realistas y controlados", description: "Planificamos las tramitaciones y la obra para cumplir la fecha de apertura." },
      { title: "Conocimiento normativo", description: "Accesibilidad, incendios, actividades clasificadas: lo resolvemos desde el proyecto." },
      { title: "Estudios de viabilidad previos", description: "Te ayudamos a decidir antes de comprometer una inversión." },
      { title: "Coordinación integral", description: "Un único equipo coordina ingenierías, instaladores y constructora." },
    ],
    faqs: [
      {
        question: "¿Qué necesito para abrir un local comercial o de hostelería?",
        answer:
          "Normalmente un proyecto técnico de actividad y obra, y la correspondiente licencia o comunicación previa ante el ayuntamiento. Los requisitos dependen de la actividad, el aforo y las instalaciones. Te indicamos qué aplica a tu caso antes de empezar.",
      },
      {
        question: "¿Podéis revisar un local antes de que lo alquile?",
        answer:
          "Sí, y es lo más recomendable. Una visita técnica y un breve informe de viabilidad te permiten negociar las condiciones o descartar un local que no puede albergar tu actividad.",
      },
      {
        question: "¿Trabajáis con promotores fuera de Bizkaia?",
        answer:
          "Nuestra actividad se centra en Bizkaia y su entorno, pero valoramos encargos en otras zonas cuando el proyecto lo permite. Cuéntanos tu caso.",
      },
      {
        question: "¿Os encargáis también de la coordinación de seguridad y salud?",
        answer:
          "Sí. Podemos asumir la coordinación de seguridad y salud en fase de proyecto y de ejecución, o coordinarnos con el técnico que designe la empresa.",
      },
    ],
    form: {
      title: "Hablemos de tu proyecto empresarial",
      text: "Cuéntanos qué actividad quieres implantar o qué proyecto tienes en marcha, la ubicación y los plazos con los que trabajas.",
      messagePlaceholder: "Ej.: Queremos abrir un restaurante en un local de 150 m² en el casco histórico y necesitamos la licencia de actividad…",
    },
  },
  {
    slug: "administraciones",
    name: "Administraciones públicas",
    heading: "Arquitectura y asistencia técnica para administraciones públicas",
    seoTitle: "Arquitectura para administraciones públicas y equipamientos",
    metaDescription:
      "Redacción de proyectos de equipamientos y espacio público, rehabilitación de edificios municipales, accesibilidad, urbanismo y asistencia técnica a ayuntamientos y entidades públicas.",
    icon: "landmark",
    cardImage: administraciones,
    cardImageAlt: "Edificio público de ladrillo con jardín",
    heroImage: bibliotecaHero,
    heroImageAlt: "Interior de biblioteca pública con estanterías de madera",
    cardSummary: "Equipamientos y espacios públicos al servicio de las personas.",
    highlights: ["Edificios y equipamientos públicos", "Rehabilitación", "Espacio público", "Accesibilidad", "Urbanismo", "Asistencia y consultoría técnica"],
    intro:
      "Colaboramos con ayuntamientos y entidades públicas en la redacción de proyectos y en la asistencia técnica que requiere la gestión diaria del patrimonio edificado y del espacio público.",
    description: {
      title: "Rigor técnico y administrativo en cada licitación",
      paragraphs: [
        "Conocemos los requisitos de la contratación pública: pliegos, plazos, documentación y presupuestos ajustados a precios de mercado. Redactamos proyectos completos y coherentes que facilitan la licitación de la obra y reducen los modificados durante su ejecución.",
        "Trabajamos en equipamientos culturales, deportivos, educativos y administrativos, en la rehabilitación de edificios municipales y en la urbanización y mejora del espacio público, con especial atención a la accesibilidad universal y la eficiencia energética.",
        "Además, ofrecemos asistencia técnica a ayuntamientos que necesitan apoyo puntual o continuado: informes urbanísticos, valoraciones, supervisión de proyectos y dirección de obras municipales.",
      ],
    },
    services: [
      { title: "Proyectos de equipamientos públicos", description: "Edificios culturales, deportivos, educativos, sociales y administrativos." },
      { title: "Rehabilitación de edificios municipales", description: "Adecuación funcional, eficiencia energética y conservación del patrimonio." },
      { title: "Urbanización y espacio público", description: "Plazas, calles, parques y entornos urbanos más amables y accesibles." },
      { title: "Planes y proyectos de accesibilidad", description: "Diagnóstico y eliminación de barreras en edificios y espacios públicos." },
      { title: "Urbanismo y planeamiento", description: "Estudios de detalle, modificaciones puntuales e informes urbanísticos." },
      { title: "Asistencia técnica municipal", description: "Informes, supervisión de proyectos, valoraciones y direcciones de obra." },
    ],
    advantages: [
      { title: "Experiencia en contratación pública", description: "Documentación ajustada a pliegos y a la normativa de contratos del sector público." },
      { title: "Proyectos que se pueden licitar", description: "Mediciones y presupuestos rigurosos que reducen modificados e incidencias." },
      { title: "Accesibilidad y sostenibilidad", description: "Criterios de diseño universal y eficiencia energética desde el inicio." },
      { title: "Cercanía al territorio", description: "Conocemos el contexto, el patrimonio y la normativa de Enkarterri y Bizkaia." },
    ],
    faqs: [
      {
        question: "¿Participáis en licitaciones públicas?",
        answer:
          "Sí. Concurrimos a licitaciones de redacción de proyectos, direcciones de obra y asistencias técnicas, y también atendemos contratos menores cuando la entidad lo requiere.",
      },
      {
        question: "¿Ofrecéis asistencia técnica continuada a ayuntamientos?",
        answer:
          "Sí. Podemos actuar como apoyo técnico de forma puntual o mediante contratos de asistencia de mayor duración, adaptándonos a la organización de cada entidad.",
      },
      {
        question: "¿Trabajáis en edificios protegidos o con valor patrimonial?",
        answer:
          "Sí. La rehabilitación de edificios con valor histórico exige un análisis previo detallado y soluciones compatibles con el inmueble. Coordinamos, cuando es necesario, con los servicios de patrimonio competentes.",
      },
    ],
    form: {
      title: "Contacta con nuestro equipo técnico",
      text: "Indícanos la entidad, el tipo de encargo (proyecto, asistencia técnica, dirección de obra…) y, si existe, la referencia del expediente.",
      messagePlaceholder: "Ej.: Ayuntamiento interesado en un proyecto de mejora de la accesibilidad en el edificio consistorial…",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
