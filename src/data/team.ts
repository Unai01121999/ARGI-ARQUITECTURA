/**
 * Equipo del estudio — PENDIENTE DE RELLENAR CON LOS DATOS REALES.
 *
 * Rellena cada ficha con el nombre, el cargo y una breve descripción.
 * Las fichas con el nombre vacío no se muestran, y si están todas vacías
 * la sección «Equipo» no aparece en la página «Sobre nosotros».
 * Puedes añadir o quitar fichas copiando o borrando un bloque { … }.
 *
 * Ejemplo:
 *   {
 *     name: "Nombre Apellido",
 *     role: "Arquitecta · Socia fundadora",
 *     bio: "Especializada en rehabilitación y patrimonio.",
 *   },
 */
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

const members: TeamMember[] = [
  { name: "", role: "", bio: "" },
  { name: "", role: "", bio: "" },
  { name: "", role: "", bio: "" },
  { name: "", role: "", bio: "" },
];

/** Solo las fichas que tienen nombre. */
export const team = members.filter((m) => m.name.trim() !== "");
