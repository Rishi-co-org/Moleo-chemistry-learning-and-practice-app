import Fuse from "fuse.js";
import { getBiteForSkill } from "./content/bites";
import type { NoteBlock } from "./content/types";

export type SearchDoc = {
  skillId: string;
  title: string;
  subtitle: string;
  unitNumber: number;
  unitTitle: string;
  unitColor: string;
  body: string;
};

export type SearchHit = SearchDoc & {
  snippet: string;
};

function flattenBlock(b: NoteBlock): string {
  switch (b.kind) {
    case "h":
    case "p":
      return b.text;
    case "bullets":
    case "exam":
      return b.items.join(" · ");
    case "formula":
      return [b.text, b.note ?? ""].filter(Boolean).join(" — ");
    case "qa":
      return `${b.q} ${b.a}`;
    case "example":
      return `${b.title}: ${b.body}`;
    case "table":
      return [b.caption ?? "", b.headers.join(" "), ...b.rows.map((r) => r.join(" "))].join(" ");
    case "compare":
      return `${b.title} ${b.left.title} ${b.left.items.join(" ")} ${b.right.title} ${b.right.items.join(" ")}`;
  }
}

let cachedFuse: Fuse<SearchDoc> | null = null;
let cachedDocs: SearchDoc[] = [];

async function ensureIndex(): Promise<{ fuse: Fuse<SearchDoc>; docs: SearchDoc[] }> {
  if (cachedFuse) return { fuse: cachedFuse, docs: cachedDocs };
  const { UNITS } = await import("./content");
  const docs: SearchDoc[] = [];
  for (const unit of UNITS) {
    for (const skill of unit.skills) {
      const notesText = skill.notes.map(flattenBlock).join(" | ");
      const flagsText = unit.examFlags.join(" | ");
      const bite = getBiteForSkill(skill.id);
      const biteText = bite ? `${bite.title} ${bite.hook} ${bite.body}` : "";
      docs.push({
        skillId: skill.id,
        title: skill.title,
        subtitle: skill.subtitle,
        unitNumber: unit.number,
        unitTitle: unit.title,
        unitColor: unit.color,
        body: `${flagsText} | ${biteText} | ${notesText}`,
      });
    }
  }
  cachedDocs = docs;
  cachedFuse = new Fuse(docs, {
    keys: [
      { name: "title", weight: 3 },
      { name: "subtitle", weight: 1.8 },
      { name: "unitTitle", weight: 1.3 },
      { name: "body", weight: 1 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });
  return { fuse: cachedFuse, docs };
}

function makeSnippet(doc: SearchDoc, query: string): string {
  const q = query.trim().toLowerCase();
  if (!q) return doc.subtitle;
  const idx = doc.body.toLowerCase().indexOf(q);
  if (idx === -1) return doc.subtitle;
  const start = Math.max(0, idx - 32);
  const end = Math.min(doc.body.length, idx + q.length + 68);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < doc.body.length ? "…" : "";
  return `${prefix}${doc.body.slice(start, end).replace(/\$|\\ce\{|\}/g, "")}${suffix}`;
}

export async function searchNotes(query: string): Promise<SearchHit[]> {
  const { fuse, docs } = await ensureIndex();
  const q = query.trim();
  if (!q) {
    return docs.slice(0, 8).map((d) => ({ ...d, snippet: d.subtitle }));
  }
  return fuse
    .search(q, { limit: 12 })
    .map((res) => ({ ...res.item, snippet: makeSnippet(res.item, q) }));
}
