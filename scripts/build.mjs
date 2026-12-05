// Assemble data/restaurants/*.json into docs/data.json for the static site.
// - validates each file against the brief's schema (warnings only)
// - geocodes missing coordinates with api-adresse.data.gouv.fr (cached)
// - computes dish counts, real average prices and the inclusion flag
// Usage: node scripts/build.mjs [--no-geocode]

import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, "data", "restaurants");
const CACHE_FILE = path.join(ROOT, "data", "geocode-cache.json");
const OUT_DIR = path.join(ROOT, "docs");
const NO_GEOCODE = process.argv.includes("--no-geocode");

const STATUSES = ["ok", "check", "adapt", "no"];
const TYPES = ["vegan", "vegetarien", "classique"];
const COURSES = ["entrée", "plat", "accompagnement", "dessert", "brunch", "formule", "autre"];
const MAIN_COURSES = new Set(["plat", "brunch", "formule"]);

const warnings = [];
const warn = (id, msg) => warnings.push(`${id}: ${msg}`);

function arrondissement(postcode, city) {
  if ((city && /neuilly/i.test(city)) || postcode === "92200") return { key: "neuilly", label: "Neuilly", order: 21 };
  if ((city && /levallois/i.test(city)) || postcode === "92300") return { key: "levallois", label: "Levallois", order: 22 };
  const m = String(postcode || "").match(/^75(\d{3})$/);
  if (!m) return { key: "autre", label: "Autre", order: 99 };
  let n = parseInt(m[1], 10);
  if (n === 116) n = 16;
  if (n < 1 || n > 20) return { key: "autre", label: "Autre", order: 99 };
  return { key: String(n), label: n === 1 ? "1er" : `${n}e`, order: n };
}

function round2(x) {
  return Math.round(x * 100) / 100;
}

function avg(nums) {
  const v = nums.filter((n) => typeof n === "number" && isFinite(n) && n > 0);
  if (!v.length) return null;
  return round2(v.reduce((a, b) => a + b, 0) / v.length);
}

async function loadCache() {
  if (!existsSync(CACHE_FILE)) return {};
  return JSON.parse(await readFile(CACHE_FILE, "utf8"));
}

// The Base Adresse files the north of the 16th under 75116, so try both codes there.
async function geocode(address, postcode) {
  if (postcode === "75016") {
    const tries = await Promise.all(["75016", "75116"].map((pc) => geocodeOnce(address.replace("75016", pc), pc)));
    return tries.filter(Boolean).sort((a, b) => b.score - a.score)[0] || null;
  }
  return geocodeOnce(address, postcode);
}

async function geocodeOnce(address, postcode) {
  const url = new URL("https://api-adresse.data.gouv.fr/search/");
  url.searchParams.set("q", address);
  url.searchParams.set("limit", "1");
  if (postcode) url.searchParams.set("postcode", postcode);
  const res = await fetch(url, { headers: { "User-Agent": "restos-conformes-build" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const f = json.features?.[0];
  if (!f) return null;
  const [lng, lat] = f.geometry.coordinates;
  return { lat, lng, score: f.properties.score, label: f.properties.label };
}

function normalise(r, file) {
  const id = r.id || path.basename(file, ".json");
  if (!r.name) warn(id, "name manquant");
  if (!TYPES.includes(r.type)) warn(id, `type inconnu: ${r.type}`);
  if (!r.address) warn(id, "adresse manquante");

  const arr = arrondissement(r.postcode, r.city);
  const sections = r.menu?.sections || [];
  const counts = { ok: 0, check: 0, adapt: 0, no: 0 };
  const mains = { ok: 0, check: 0, adapt: 0, no: 0 };
  const allPrices = [];
  const mainPrices = [];
  const okMainPrices = [];
  let hasMainCourse = false;

  for (const s of sections) {
    if (!COURSES.includes(s.course)) warn(id, `course inconnue « ${s.course} » (section ${s.name})`);
    if (MAIN_COURSES.has(s.course)) hasMainCourse = true;
  }

  for (const s of sections) {
    const isMain = hasMainCourse
      ? MAIN_COURSES.has(s.course)
      : !["dessert", "accompagnement", "entrée"].includes(s.course);
    for (const it of s.items || []) {
      if (!STATUSES.includes(it.status)) {
        warn(id, `statut inconnu « ${it.status} » pour ${it.name}`);
        it.status = "check";
      }
      if (it.status !== "ok" && !it.reason) warn(id, `raison manquante pour ${it.name}`);
      if (typeof it.price === "string") {
        const p = parseFloat(it.price.replace(",", "."));
        it.price = isFinite(p) ? p : null;
      }
      counts[it.status]++;
      if (typeof it.price === "number") allPrices.push(it.price);
      if (isMain) {
        mains[it.status]++;
        if (typeof it.price === "number") {
          mainPrices.push(it.price);
          if (it.status === "ok" || it.status === "adapt") okMainPrices.push(it.price);
        }
      }
    }
  }

  const qualifies = mains.ok + mains.adapt > 0;
  const ratings = (r.ratings || []).filter((x) => typeof x.score === "number" && x.scale);
  const norm = ratings.map((x) => (x.score / x.scale) * 5);
  const ratingAvg = norm.length ? round2(norm.reduce((a, b) => a + b, 0) / norm.length) : null;

  const links = { ...(r.links || {}) };
  if (!links.google_maps) {
    links.google_maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${r.name} ${r.address || ""}`
    )}`;
  }

  return {
    id,
    name: r.name,
    type: r.type,
    chain: r.chain || null,
    cuisine: r.cuisine || [],
    address: r.address,
    postcode: r.postcode,
    city: r.city || "Paris",
    arr,
    lat: r.lat ?? null,
    lng: r.lng ?? null,
    summary: r.summary || null,
    verdict: r.verdict || null,
    tags: r.tags || [],
    price_level: r.price_level || null,
    hours: r.hours || null,
    ratings,
    rating_avg: ratingAvg,
    links,
    menu: r.menu
      ? {
          source: r.menu.source || null,
          source_kind: r.menu.source_kind || null,
          as_of: r.menu.as_of || null,
          complete: r.menu.complete !== false,
          sections,
        }
      : null,
    counts,
    mains,
    qualifies,
    price: {
      avg_all: avg(allPrices),
      avg_main: avg(mainPrices),
      avg_ok_main: avg(okMainPrices),
      n_main: mainPrices.length,
    },
    researched: r.researched || null,
  };
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const files = existsSync(DATA_DIR)
    ? (await readdir(DATA_DIR)).filter((f) => f.endsWith(".json")).sort()
    : [];
  const cache = await loadCache();
  const out = [];
  const seen = new Set();

  for (const f of files) {
    let raw;
    try {
      raw = JSON.parse(await readFile(path.join(DATA_DIR, f), "utf8"));
    } catch (e) {
      warn(f, `JSON illisible: ${e.message}`);
      continue;
    }
    const r = normalise(raw, f);
    if (seen.has(r.id)) {
      warn(r.id, "id en double, ignoré");
      continue;
    }
    seen.add(r.id);

    if ((r.lat == null || r.lng == null) && r.address) {
      const key = r.address.trim().toLowerCase();
      if (!cache[key] && !NO_GEOCODE) {
        try {
          cache[key] = await geocode(r.address, r.postcode);
          await new Promise((res) => setTimeout(res, 60));
        } catch (e) {
          warn(r.id, `géocodage impossible: ${e.message}`);
        }
      }
      const g = cache[key];
      if (g) {
        r.lat = g.lat;
        r.lng = g.lng;
        if (g.score < 0.6) warn(r.id, `géocodage peu sûr (${g.score.toFixed(2)}): ${g.label}`);
      } else {
        warn(r.id, "pas de coordonnées");
      }
    }
    out.push(r);
  }

  out.sort((a, b) => a.name.localeCompare(b.name, "fr"));
  await writeFile(CACHE_FILE, JSON.stringify(cache, null, 1));

  const rules = JSON.parse(await readFile(path.join(ROOT, "data", "rules.json"), "utf8"));
  const payload = {
    generated: new Date().toISOString(),
    rules,
    count: out.length,
    restaurants: out,
  };
  await writeFile(path.join(OUT_DIR, "data.json"), JSON.stringify(payload));

  // Cache-busting: new version tag on the page's own assets at each build.
  const indexPath = path.join(OUT_DIR, "index.html");
  const stamp = Date.now().toString(36);
  const html = await readFile(indexPath, "utf8");
  await writeFile(indexPath, html.replace(/(styles\.css|app\.js|config\.js)\?v=[\w-]+/g, `$1?v=${stamp}`));

  const q = out.filter((r) => r.qualifies).length;
  console.log(`${out.length} restaurants (${q} avec un plat principal conforme ou adaptable)`);
  if (warnings.length) {
    console.log(`\n${warnings.length} avertissement(s):`);
    for (const w of warnings) console.log(`  - ${w}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
