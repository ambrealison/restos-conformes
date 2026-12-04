// Merge research/candidates/*.json, dedupe, give each candidate its target id,
// and split them into batches for the menu-reading agents.
// Usage: node scripts/batches.mjs [batchSize]

import { readFile, writeFile, readdir, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CAND = path.join(ROOT, "research", "candidates");
const OUT = path.join(ROOT, "research", "batches");
const SIZE = Number(process.argv.find((a) => /^\d+$/.test(a)) || 12);
const SKIP_CHAINS = process.argv.includes("--skip-chains");
const PREFIX = (process.argv.find((a) => a.startsWith("--prefix=")) || "--prefix=batch").split("=")[1];

const slug = (s) =>
  String(s)
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/&/g, " et ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function arrSuffix(postcode, city) {
  if (/neuilly/i.test(city || "") || postcode === "92200") return "neuilly";
  if (/levallois/i.test(city || "") || postcode === "92300") return "levallois";
  const m = String(postcode || "").match(/^75(\d{3})$/);
  if (!m) return "paris";
  let n = parseInt(m[1], 10);
  if (n === 116) n = 16;
  return n === 1 ? "1er" : `${n}e`;
}

const files = (await readdir(CAND)).filter((f) => f.endsWith(".json")).sort();
const all = [];
for (const f of files) {
  const list = JSON.parse(await readFile(path.join(CAND, f), "utf8"));
  for (const c of list) all.push({ ...c, zone: f.replace(".json", "") });
}

// Dedupe on name + postcode, and on street address.
const seen = new Map();
const dupes = [];
for (const c of all) {
  const key = `${slug(c.name)}|${c.postcode}`;
  const addrKey = slug(c.address || "").replace(/-?paris$|-?neuilly-sur-seine$|-?levallois-perret$/, "");
  if (seen.has(key) || (addrKey && seen.has(`addr|${addrKey}`))) {
    dupes.push(`${c.name} (${c.postcode})`);
    continue;
  }
  seen.set(key, c);
  if (addrKey) seen.set(`addr|${addrKey}`, c);
}
const uniq = [...new Set(seen.values())];

// Target ids, unique.
const ids = new Set(
  existsSync(path.join(ROOT, "data", "restaurants"))
    ? (await readdir(path.join(ROOT, "data", "restaurants"))).map((f) => f.replace(".json", ""))
    : []
);
const taken = new Set();
for (const c of uniq) {
  let id = `${slug(c.name)}-${arrSuffix(c.postcode, c.city)}`;
  let i = 2;
  while (taken.has(id)) id = `${slug(c.name)}-${arrSuffix(c.postcode, c.city)}-${i++}`;
  taken.add(id);
  c.id = id;
  c.done = ids.has(id);
}

// Group chains together so one agent reads the chain's menu once.
// Ids already handed to an earlier wave of batches are not batched again.
const assigned = new Set();
if (existsSync(OUT)) {
  for (const f of (await readdir(OUT)).filter((x) => x.endsWith(".json"))) {
    for (const c of JSON.parse(await readFile(path.join(OUT, f), "utf8"))) assigned.add(c.id);
  }
}
const todo = uniq.filter((c) => !c.done && !assigned.has(c.id) && !(SKIP_CHAINS && c.chain));
const groups = new Map();
for (const c of todo) {
  const k = c.chain ? `chain|${slug(c.chain)}` : `one|${c.id}`;
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push(c);
}
const ordered = [...groups.values()].sort((a, b) => b.length - a.length);
const batches = [];
for (const g of ordered) {
  let b = batches.find((x) => x.length + g.length <= SIZE);
  if (!b) {
    b = [];
    batches.push(b);
  }
  b.push(...g);
}

await mkdir(OUT, { recursive: true });
for (let i = 0; i < batches.length; i++) {
  const name = `${PREFIX}-${String(i + 1).padStart(2, "0")}.json`;
  await writeFile(path.join(OUT, name), JSON.stringify(batches[i], null, 2));
}
await writeFile(path.join(ROOT, "research", "candidates-merged.json"), JSON.stringify(uniq, null, 2));

const byType = uniq.reduce((m, c) => ((m[c.type] = (m[c.type] || 0) + 1), m), {});
console.log(`${all.length} lignes, ${uniq.length} uniques`, byType);
console.log(`${dupes.length} doublons écartés`);
console.log(`${todo.length} à lire en ${batches.length} lots (déjà faits : ${uniq.length - todo.length})`);
console.log(batches.map((b, i) => `  lot ${i + 1}: ${b.length}`).join("\n"));
