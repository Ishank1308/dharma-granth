/* Compares inline व्याख्या at a 700 KB vs the current 1 MB INLINE_COMMENTARY_MAX_BYTES cap (lib/commentary-budget.ts):
   which pages would defer verses, and the estimated gzip cost of keeping them inline.
   Run: npx tsx scripts/measure-commentary-budget.ts (page gzip sizes need a built dist/). */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { readChapterCommentary, readSeededChapter } from '@/lib/read-seeded-chapters';
import { chapterParts } from '@/lib/chapter-parts';
import { budgetPageCommentary } from '@/lib/commentary-budget';
import { commentaryAmbiguities } from '@/lib/commentary-lookup';

const ROOT = process.cwd();
const DATA = join(ROOT, 'public/data/scriptures-full');
const DIST = join(ROOT, 'dist');
const KB = 1024;
const budget = (cap: number, verseBytes: number) => Math.min(cap, Math.max(256 * KB, 1300 * KB - verseBytes));

const rows: Array<{ page: string; lostKB: number; lostVerses: number; distGzKB: number; estGz1MBKB: number }> = [];
let pagesWithCommentary = 0;

for (const id of readdirSync(DATA)) {
  const dir = join(DATA, id);
  if (!statSync(dir).isDirectory()) continue;
  let chapterFiles: string[] = [];
  try { chapterFiles = readdirSync(dir).filter((f) => /^ch-\d+\.json$/.test(f)); } catch { continue; }
  for (const file of chapterFiles) {
    const ch = Number(/\d+/.exec(file)![0]);
    const commentary = readChapterCommentary<unknown>(id, ch) as Record<string, unknown> | undefined;
    if (!commentary || Object.keys(commentary).length === 0) continue;
    const seeded = readSeededChapter(id, ch);
    const verses = (seeded?.chapter.verses ?? []) as Array<{ number: number | string }>;
    if (!verses.length) continue;
    const ambiguity = commentaryAmbiguities(ch, verses.map((v) => v.number));
    const parts = chapterParts(id, ch) ?? [{ start: 0, end: verses.length }];
    parts.forEach((p, i) => {
      const pageVerses = verses.slice(p.start, p.end);
      const vb = Buffer.byteLength(JSON.stringify(pageVerses));
      const nums = pageVerses.map((v) => v.number);
      const a = budgetPageCommentary(commentary, ch, nums, ambiguity, budget(700 * KB, vb)).inline ?? {};
      const b = budgetPageCommentary(commentary, ch, nums, ambiguity, budget(1024 * KB, vb)).inline ?? {};
      if (Object.keys(b).length) pagesWithCommentary++;
      const extraKeys = Object.keys(b).filter((k) => !(k in a));
      if (!extraKeys.length) return;
      const lostBytes = extraKeys.reduce((s, k) => s + Buffer.byteLength(JSON.stringify(b[k])), 0);
      // The exported page's gzip size, if this checkout has a dist for it; plus a rough
      // estimate of what the extra 1MB-cap commentary would add gzipped (~0.35 ratio).
      const partSuffix = parts.length > 1 ? `/part/${i + 1}` : '';
      const distFile = join(DIST, 'scripture', id, 'chapter', String(ch) + partSuffix, 'index.html');
      const distGzKB = existsSync(distFile) ? gzipSync(readFileSync(distFile)).length / KB : 0;
      rows.push({
        page: `${id} ch-${ch}${parts.length > 1 ? ` part ${i + 1}` : ''}`,
        lostKB: lostBytes / KB,
        lostVerses: extraKeys.length,
        distGzKB,
        estGz1MBKB: distGzKB ? distGzKB + lostBytes * 0.35 / KB : 0,
      });
    });
  }
}

rows.sort((x, y) => y.lostKB - x.lostKB);
console.log(`pages with inline commentary: ${pagesWithCommentary}`);
console.log(`pages where the 700 KB cap would defer verses the 1 MB cap inlines: ${rows.length}`);
for (const r of rows.slice(0, 30)) {
  console.log(
    `${r.page.padEnd(44)} loses ${r.lostVerses.toString().padStart(3)} verses ` +
    `(${r.lostKB.toFixed(0)} KB)` +
    (r.distGzKB ? ` · page gz ${r.distGzKB.toFixed(0)} KB → ~${r.estGz1MBKB.toFixed(0)} KB` : ''),
  );
}
