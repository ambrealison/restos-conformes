// Flag "adapt" dishes that break the strict rule (one small removal, nothing left to check).
// Usage: node scripts/lint-adapt.mjs [files...]  (default: all restaurant files)
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const dir = "data/restaurants";
const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : (await readdir(dir)).filter((f) => f.endsWith(".json")).map((f) => path.join(dir, f));

let flagged = 0, total = 0;
for (const f of files) {
  const r = JSON.parse(await readFile(f, "utf8"));
  for (const s of r.menu?.sections || []) {
    for (const it of s.items || []) {
      if (it.status !== "adapt") continue;
      total++;
      const why = it.reason || "";
      const problems = [];
      if (!/^sans\b/i.test(why.trim())) problems.push("ne commence pas par « Sans »");
      const bare = why.replace(/\([^)]*\)/g, ""); // details in parentheses are not extra removals
      if (/\bni\b|,| et |;/i.test(bare)) problems.push("plusieurs retraits ou ajout");
      if (/vérifier|\?|demander/i.test(why)) problems.push("reste incertain");
      if (problems.length) {
        flagged++;
        console.log(`${r.id} | ${s.course} | ${it.name} | ${why} | ${problems.join(", ")}`);
      }
    }
  }
}
console.log(`\n${flagged} plats adaptables à revoir sur ${total}`);
