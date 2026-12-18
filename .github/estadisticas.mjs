// Cifras para el panel oculto de la web: estrellas, forks y seguidores del repo de la app (públicas) y, si hay
// token, visitas y clones del repo, que GitHub solo guarda 14 días. Se acumulan día a día mezclando con el
// estadisticas.json que ya está publicado, así que no hace falta guardar nada en el repo.
// Uso (en el flujo de Pages): node web/.github/estadisticas.mjs _site/estadisticas.json
import fs from "node:fs";

const REPO = "AlonsoVine/aurelia-app";
const PUBLICADO = "https://aurelia.alonsovine.com/estadisticas.json";
const salida = process.argv[2] || "estadisticas.json";
const token = process.env.TOKEN_TRAFICO || "";

async function gh(ruta, conToken) {
  const h = { accept: "application/vnd.github+json", "user-agent": "aurelia-estadisticas" };
  if (conToken) h.authorization = `Bearer ${conToken}`;
  const r = await fetch(`https://api.github.com/repos/${REPO}${ruta}`, { headers: h });
  if (!r.ok) throw new Error(`${ruta}: ${r.status}`);
  return r.json();
}

let antes = { visitas: {}, clones: {} };
try { const r = await fetch(PUBLICADO, { cache: "no-store" }); if (r.ok) antes = { ...antes, ...(await r.json()) }; } catch {}

const datos = { actualizado: new Date().toISOString(), repo: REPO, visitas: antes.visitas || {}, clones: antes.clones || {}, trafico: false };
const repo = await gh("", process.env.GITHUB_TOKEN);
Object.assign(datos, { estrellas: repo.stargazers_count, forks: repo.forks_count, seguidores: repo.subscribers_count });

if (token) {
  try {
    const [v, c, ref] = await Promise.all([gh("/traffic/views", token), gh("/traffic/clones", token), gh("/traffic/popular/referrers", token)]);
    // Los días que GitHub aún recuerda pisan a los guardados (el de hoy va creciendo).
    for (const d of v.views) datos.visitas[d.timestamp.slice(0, 10)] = { total: d.count, unicas: d.uniques };
    for (const d of c.clones) datos.clones[d.timestamp.slice(0, 10)] = { total: d.count, unicos: d.uniques };
    datos.referencias = ref.map((x) => ({ sitio: x.referrer, total: x.count, unicas: x.uniques }));
    datos.trafico = true;
  } catch (e) { console.log("Sin tráfico:", e.message); }
} else console.log("Sin TOKEN_TRAFICO: solo las cifras públicas.");

const suma = (o, k) => Object.values(o).reduce((s, d) => s + (d[k] || 0), 0);
datos.totales = { visitas: suma(datos.visitas, "total"), clones: suma(datos.clones, "total") };
fs.writeFileSync(salida, JSON.stringify(datos, null, 1));
console.log("Estadísticas:", JSON.stringify(datos.totales), "estrellas", datos.estrellas);
