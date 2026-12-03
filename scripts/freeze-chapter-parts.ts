/**
 * Freezes where split chapters break into parts (see lib/chapter-parts.ts).
 *
 * Adds every chapter that the size rule splits today and that is not yet in
 * data/chapter-part-starts.json. Existing entries are never changed: editing
 * one moves verses between part URLs that search engines have indexed.
 *
 * Reads the published shards, so run it after `npm run shard:scriptures`.
 *
 *   npm run freeze:parts            write new entries
 *   npm run freeze:parts -- --check list unfrozen split chapters, change nothing
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { getAllScriptures } from '@/data/scriptures';
import { readSeededChapterNumbers } from '@/lib/read-seeded-chapters';
import { computedChapterParts, frozenPartStarts } from '@/lib/chapter-parts';

const FILE = resolve(process.cwd(), 'data/chapter-part-starts.json');
const check = process.argv.includes('--check');

const frozen = frozenPartStarts();
const added: Record<string, string[]> = {};
for (const meta of getAllScriptures()) {
  for (const n of readSeededChapterNumbers(meta.id)) {
    const key = `${meta.id}/${n}`;
    if (frozen[key]) continue;
    const parts = computedChapterParts(meta.id, n);
    if (parts) added[key] = parts.map((p) => p.first);
  }
}

const keys = Object.keys(added);
if (!keys.length) {
  console.log(`freeze:parts: all ${Object.keys(frozen).length} split chapters are frozen.`);
  process.exit(0);
}
if (check) {
  console.warn(
    `freeze:parts: ${keys.length} split chapter(s) are not frozen, so their part URLs can move: ${keys.join(', ')}. ` +
      'Run `npm run freeze:parts` and commit data/chapter-part-starts.json.',
  );
  process.exit(0);
}

const all = { ...frozen, ...added };
const lines = Object.entries(all).map(([key, starts]) => `  ${JSON.stringify(key)}: ${JSON.stringify(starts)}`);
writeFileSync(FILE, `{\n${lines.join(',\n')}\n}\n`);
console.log(`freeze:parts: froze ${keys.length} chapter(s): ${keys.join(', ')}`);
