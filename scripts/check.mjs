// Check restaurant files against the brief, without writing anything.
// Usage: node scripts/check.mjs data/restaurants/a.json data/restaurants/b.json ...

import { readFile } from "node:fs/promises";
import path from "node:path";

const TYPES = ["vegan", "vegetarien", "classique"];
const STATUSES = ["ok", "check", "adapt", "no"];
const COURSES = ["entrée", "plat", "accompagnement", "dessert", "brunch", "formule", "autre"];
const PRICE = ["€", "€€", "€€€", "€€€€", null];
const REQUIRED = ["id", "name", "type", "cuisine", "address", "postcode", "city", "summary", "tags", "price_level", "ratings", "links", "menu", "verdict", "researched"];

let bad = 0;
for (const f of process.argv.slice(2)) {
  const errs = [];
  let r;
  try {
    r = JSON.parse(await readFile(f, "utf8"));
  } catch (e) {
    console.log(`✗ ${f}: JSON illisible (${e.message})`);
    bad++;
    continue;
  }
  const raw = await readFile(f, "utf8");
  if (raw.includes("—")) errs.push("contient un tiret cadratin");
  for (const k of REQUIRED) if (!(k in r)) errs.push(`champ manquant: ${k}`);
  if (r.id && path.basename(f, ".json") !== r.id) errs.push(`id « ${r.id} » différent du nom de fichier`);
  if (!TYPES.includes(r.type)) errs.push(`type invalide: ${r.type}`);
  if (!PRICE.includes(r.price_level ?? null)) errs.push(`price_level invalide: ${r.price_level}`);
  if (!/^(75\d{3}|92200|92300)$/.test(String(r.postcode))) errs.push(`postcode invalide: ${r.postcode}`);
  for (const x of r.ratings || []) {
    if (typeof x.score !== "number" || typeof x.scale !== "number") errs.push(`note sans score/échelle: ${x.platform}`);
    if (x.score > x.scale) errs.push(`note > échelle: ${x.platform}`);
  }
  if (r.menu) {
    if (!Array.isArray(r.menu.sections) || !r.menu.sections.length) errs.push("menu sans sections");
    let n = 0;
    for (const s of r.menu.sections || []) {
      if (!COURSES.includes(s.course)) errs.push(`course invalide « ${s.course} » (${s.name})`);
      for (const it of s.items || []) {
        n++;
        if (!it.name) errs.push(`plat sans nom dans ${s.name}`);
        if (!STATUSES.includes(it.status)) errs.push(`statut invalide « ${it.status} » (${it.name})`);
        if (it.status !== "ok" && !it.reason) errs.push(`raison manquante (${it.name})`);
        if (it.reason && it.reason.length > 100) errs.push(`raison trop longue (${it.name})`);
        if (it.price != null && typeof it.price !== "number") errs.push(`prix non numérique (${it.name})`);
      }
    }
    if (!n) errs.push("menu sans plats");
    if (!r.menu.source) errs.push("menu.source manquant");
  }
  if (errs.length) {
    bad++;
    console.log(`✗ ${f}\n   - ${errs.join("\n   - ")}`);
  } else {
    console.log(`✓ ${f}`);
  }
}
process.exit(bad ? 1 : 0);
