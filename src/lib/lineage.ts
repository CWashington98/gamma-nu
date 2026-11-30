import raw from "../data/lineage.json";

export type Brother = { n: number | null; name: string | null };
export type Line = {
  id: string;
  season: string;
  year: number;
  name: string | null;
  charter?: boolean;
  brothers: Brother[];
  dp: string[];
  adp: string[];
};

export const lines = raw as Line[];

/** "Kenneth R. Griffin, Jr." -> "kenneth griffin". Lets a DP's name find the line he crossed with. */
export function nameKey(name: string): string {
  const parts = name
    .toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .replace(/[^a-z\s'-]/g, " ")
    .split(/\s+/)
    .filter((p) => p && !["jr", "sr", "ii", "iii", "iv"].includes(p) && p.length > 1);
  if (parts.length === 0) return "";
  return `${parts[0]} ${parts[parts.length - 1]}`;
}

const crossedWith = new Map<string, Line>();
for (const line of lines) {
  for (const b of line.brothers) {
    if (!b.name) continue;
    const key = nameKey(b.name);
    if (key && !crossedWith.has(key)) crossedWith.set(key, line);
  }
}

/** The line a brother belongs to, if his name appears in the lineage. */
export function lineOf(name: string, exclude?: string): Line | undefined {
  const found = crossedWith.get(nameKey(name));
  return found && found.id !== exclude ? found : undefined;
}

export function label(line: Line): string {
  return `${line.season} ${line.year}`;
}

export function decadeOf(line: Line): string {
  return `${Math.floor(line.year / 10) * 10}s`;
}

export function byDecade(): { decade: string; lines: Line[] }[] {
  const groups = new Map<string, Line[]>();
  for (const line of lines) {
    const d = decadeOf(line);
    if (!groups.has(d)) groups.set(d, []);
    groups.get(d)!.push(line);
  }
  return [...groups].map(([decade, lines]) => ({ decade, lines }));
}

export const brotherCount = lines.reduce((sum, l) => sum + l.brothers.filter((b) => b.name).length, 0);

/** Every recorded name, newest line first. Used for the wall of names on the home page. */
export const allNames = lines.flatMap((l) => l.brothers.map((b) => b.name).filter((n): n is string => !!n));

export function searchText(line: Line): string {
  return [label(line), line.name ?? "", ...line.brothers.map((b) => b.name ?? ""), ...line.dp, ...line.adp]
    .join(" ")
    .toLowerCase();
}
