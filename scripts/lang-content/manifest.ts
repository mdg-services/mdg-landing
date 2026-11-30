/**
 * Lists every guide page of the three collections (MDG guides, Petrol pump
 * guide, Khata Kavach pages) with what the translation work needs to know:
 * type, topic, the real searches it answers, the day its English page goes
 * live, and its size in English words.
 *
 *   node scripts/lang-content/run.mjs manifest      writes docs/languages/content-manifest.json
 */
import { readFileSync, writeFileSync } from "node:fs";
import { COLLECTIONS } from "../../src/guides/collections.ts";
import { parseContent } from "../../src/guides/content.ts";

const root = process.cwd();
const words = (x: string) => (x.replace(/<[^>]+>/g, " ").replace(/\{\{[^}]*\}\}/g, " ").match(/[\p{L}\p{M}\p{N}]+/gu) || []).length;

const out: Record<string, unknown[]> = {};
for (const key of ["mdg", "pump", "kk"] as const) {
  const col = COLLECTIONS[key];
  const dir = key === "mdg" ? "guide" : key === "pump" ? "pump-guide" : "kk-guide";
  const days = new Map<string, number>();
  for (const r of col.releases) if (r.lang === "en") days.set(r.page.id, r.day);
  out[key] = col.pages.map((p) => {
    const raw = readFileSync(`${root}/${dir}/content/en/${p.id}.md`, "utf8");
    const c = parseContent(raw, p.id);
    const total = words(c.body) + (c.faq || []).reduce((n, f) => n + words(f.q) + words(f.a), 0);
    const day = days.get(p.id) ?? 0;
    return {
      id: p.id,
      collection: key,
      dir,
      type: p.type,
      pillar: p.pillar,
      path: p.path,
      wave: p.wave,
      hasHindi: p.hi,
      queries: p.queries,
      enDay: day,
      enDate: day ? col.dateOfDay(day) : null,
      enWords: total,
      files: raw.length,
    };
  });
}
writeFileSync(`${root}/docs/languages/content-manifest.json`, JSON.stringify(out, null, 1));
for (const k of Object.keys(out)) console.log(k, (out[k] as unknown[]).length);
