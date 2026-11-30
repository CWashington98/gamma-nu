// Flags lineage entries that need a human to confirm. Log anything new in LINEAGE-QUESTIONS.md.
// Usage: npm run lineage:check
import { readFile } from "node:fs/promises";

const lines = JSON.parse(await readFile(new URL("../src/data/lineage.json", import.meta.url), "utf8"));

const SUFFIXES = new Set(["jr", "sr", "ii", "iii", "iv"]);
const key = (name) => {
  const parts = name
    .toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .replace(/[^a-z\s'-]/g, " ")
    .split(/\s+/)
    .filter((p) => p.length > 1 && !SUFFIXES.has(p));
  return parts.length ? `${parts[0]} ${parts.at(-1)}` : "";
};
const label = (l) => `${l.season} ${l.year}${l.name ? ` (${l.name})` : ""}`;

const brothers = new Map();
for (const l of lines) for (const b of l.brothers) if (b.name) brothers.set(key(b.name), l);

const issues = [];
for (const l of lines) {
  for (const role of ["dp", "adp"]) {
    for (const name of l[role]) {
      if (!brothers.has(key(name))) {
        const lastName = key(name).split(" ")[1];
        const similar = [...brothers.keys()].filter((k) => k.split(" ")[1] === lastName);
        const hint = similar.length ? ` Similar: ${similar.join(", ")}.` : "";
        issues.push(`${label(l)}: ${role.toUpperCase()} "${name}" doesn't match any brother.${hint}`);
      }
    }
  }
  const numbers = l.brothers.map((b) => b.n).filter((n) => n !== null);
  numbers.forEach((n, i) => {
    if (n !== i + 1 && !issues.some((x) => x.startsWith(label(l)) && x.includes("numbering"))) {
      issues.push(`${label(l)}: numbering skips (${numbers.join(", ")}).`);
    }
  });
  for (const b of l.brothers) {
    if (!b.name) issues.push(`${label(l)}: #${b.n} has no name on record.`);
    else if (b.name.trim().split(/\s+/).length < 2) issues.push(`${label(l)}: #${b.n} "${b.name}" has only one name.`);
  }
  if (!l.name) issues.push(`${label(l)}: no line name on record.`);
}

console.log(issues.length ? issues.join("\n") : "No lineage issues found.");
console.log(`\n${issues.length} item(s). Log new ones in LINEAGE-QUESTIONS.md.`);
