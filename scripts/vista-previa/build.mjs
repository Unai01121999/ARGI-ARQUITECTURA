/**
 * Genera /vista-previa: una copia estática de la web que se abre con doble
 * clic en vista-previa/index.html, sin instalar nada ni arrancar servidores.
 *
 *   npm run vista-previa
 *
 * Qué hace: copia el proyecto a una carpeta temporal, lo compila como sitio
 * estático (output: "export"), quita el JavaScript de Next.js, convierte las
 * rutas en relativas y añade un pequeño script (enhance.js) para el menú, el
 * desplegable, los filtros de proyectos y las animaciones.
 * El formulario y el mapa solo funcionan en la web publicada.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const dest = path.join(root, "vista-previa");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "argi-vista-"));

const skip = new Set(["node_modules", ".next", ".git", "vista-previa", "out"]);
fs.cpSync(root, tmp, { recursive: true, filter: (src) => !skip.has(path.basename(src)) || path.dirname(src) !== root });
fs.cpSync(path.join(root, "node_modules"), path.join(tmp, "node_modules"), { recursive: true, verbatimSymlinks: true });

// Ajustes solo para la copia estática
for (const f of ["src/app/api", "src/app/robots.ts", "src/app/sitemap.ts", "src/app/manifest.ts"]) fs.rmSync(path.join(tmp, f), { recursive: true, force: true });
const cfgPath = path.join(tmp, "next.config.ts");
let cfg = fs.readFileSync(cfgPath, "utf8");
cfg = cfg.replace("  poweredByHeader: false,", '  output: "export",\n  trailingSlash: true,\n  poweredByHeader: false,');
cfg = cfg.replace("  images: {", "  images: {\n    unoptimized: true,");
cfg = cfg.replace(/\n  async headers\(\)[\s\S]*?\n  \},\n/, "\n");
fs.writeFileSync(cfgPath, cfg);

console.log("Compilando versión estática…");
execSync("npx next build", { cwd: tmp, stdio: "inherit" });

const out = path.join(tmp, "out");
for (const f of ["_not-found", "404", "404.html"]) fs.rmSync(path.join(out, f), { recursive: true, force: true });
fs.renameSync(path.join(out, "_next"), path.join(out, "assets"));

// Proyecto → categoría, para los filtros
const pj = fs.readFileSync(path.join(root, "src/data/projects.ts"), "utf8");
const labels = {};
for (const m of pj.matchAll(/^\s+"?([a-z-]+)"?: "([^"]+)",$/gm)) labels[m[1]] = m[2];
const cat = {};
for (const m of pj.matchAll(/slug: "([^"]+)",[\s\S]*?category: "([^"]+)"/g)) cat[m[1]] = labels[m[2]];
const enhance = fs.readFileSync(path.join(here, "enhance.js"), "utf8");

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(out)) {
  if (f.endsWith(".txt") || (f.includes(`${path.sep}assets${path.sep}`) && f.endsWith(".js"))) {
    fs.unlinkSync(f);
    continue;
  }
  if (f.endsWith(".css")) {
    fs.writeFileSync(f, fs.readFileSync(f, "utf8").replaceAll("_next/", "assets/"));
    continue;
  }
  if (!f.endsWith(".html")) continue;
  const depth = path.relative(out, f).split(path.sep).length - 1;
  const pre = "../".repeat(depth) || "./";
  const fix = (u) => {
    if (!u.startsWith("/") || u.startsWith("//")) return u;
    let [p, hash = ""] = u.split("#");
    p = p.split("?")[0].replace(/^\/_next\//, "/assets/");
    hash = hash ? `#${hash}` : "";
    if (p.startsWith("/assets/") || /\.[a-z0-9]{2,5}$/i.test(p)) return pre + p.slice(1) + hash;
    if (p === "/") return `${pre}index.html${hash}`;
    return `${pre + p.slice(1).replace(/\/?$/, "/")}index.html${hash}`;
  };
  let h = fs.readFileSync(f, "utf8");
  h = h.replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "");
  h = h.replace(/<link\b[^>]*rel="(?:preload|modulepreload)"[^>]*>/g, "");
  h = h.replace(/\b(href|src)="([^"]*)"/g, (m, a, u) => `${a}="${fix(u)}"`);
  h = h.replace(/\b(srcset|imageSrcSet)="([^"]*)"/gi, (m, a, v) => `${a}="${v.split(",").map((s) => { const [u, ...r] = s.trim().split(/\s+/); return [fix(u), ...r].join(" "); }).join(", ")}"`);
  h = h.replace(/url\((['"]?)(\/[^)'"]*)\1\)/g, (m, q, u) => `url(${q}${fix(u)}${q})`);
  h = h.replace("<head>", '<head><script>document.documentElement.classList.add("js")</script>');
  h = h.replace("</body>", `<script>window.__CAT=${JSON.stringify(cat)};${enhance}</script></body>`);
  fs.writeFileSync(f, h);
}

fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(out, dest, { recursive: true });
fs.rmSync(tmp, { recursive: true, force: true });
console.log("Listo: abre vista-previa/index.html en el navegador.");
