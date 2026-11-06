/**
 * Equipo del estudio. CONTENIDO DE EJEMPLO: sustituye nombres, cargos y
 * descripciones por los reales. Si añades fotografía, incorpórala aquí.
 */
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export const team: TeamMember[] = [
  {
    name: "Ane Etxebarria",
    role: "Arquitecta · Socia fundadora",
    bio: "Especializada en rehabilitación y patrimonio. Dirige los proyectos de edificación residencial y equipamientos.",
  },
  {
    name: "Iker Garay",
    role: "Arquitecto · Socio",
    bio: "Responsable de proyectos para empresas, licencias de actividad y coordinación de obra.",
  },
  {
    name: "Leire Ibarra",
    role: "Arquitecta técnica",
    bio: "Inspecciones técnicas, diagnóstico de patologías, mediciones y control económico de obra.",
  },
  {
    name: "Mikel Urrutia",
    role: "Ingeniero de edificación",
    bio: "Instalaciones, eficiencia energética y certificación. Coordinación de seguridad y salud.",
  },
];
