import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { readSeededChapter } from '@/lib/read-seeded-chapters';

/**
 * Splitting giant chapters into pages (build time only).
 *
 * A handful of chapters (Mahabharata parvas, Shiva Purana samhitas) run to
 * thousands of verses and several MB. As one page they are unusable on a
 * phone and too big to inline, so their text was invisible to crawlers.
 * They are served in parts instead: part 1 at the chapter URL, the rest at
 * `/chapter/{n}/part/{p}/`, each carrying its verses in the HTML.
 *
 * Parts follow the chapter's own sections (the "12" in verse 12.45), adding
 * whole sections until a part holds about PART_MAX_BYTES of verse data; a
 * section larger than that on its own is split by verse count.
 *
 * Once a chapter is split, its split points are frozen in
 * data/chapter-part-starts.json (the first verse of each part). The published
 * verse data changes size whenever the clean-up rules in
 * scripts/shard-scriptures-full.ts change, and recomputing the split each
 * build moved verses between parts and dropped part URLs that search engines
 * had indexed (Shiva Purana 11 went from 47 parts to 16). With the starts
 * frozen, /part/7/ always begins at the same verse. `npm run freeze:parts`
 * adds newly split chapters to the file and never changes existing entries.
 */

/**
 * Chapters whose verse data is larger than this are split into parts. Just
 * above PART_MAX_BYTES, so no page carries much more than one part's worth
 * (at 1 MB, chapters just under the line made 2.5 MB pages).
 */
export const INLINE_CHAPTER_MAX_BYTES = 450 * 1024;
/**
 * Short verses render far heavier than their JSON (each carries the same card markup), so a chapter of
 * more than this many verses is split even when its data is small (Sama Veda's Uttarārcika: 404 KB of
 * data, 1,223 mantras, a 1.5 MB page).
 */
export const INLINE_CHAPTER_MAX_VERSES = 1000;
/**
 * Target verse data per part. A recent 655 KB chapter now produces five parts;
 * its largest part is 2.3 MB raw but 430 KB gzipped because the semantic HTML
 * is also serialized for hydration. The export guard checks both raw safety
 * and compressed transfer size.
 */
const PART_MAX_BYTES = 150 * 1024;

export interface ChapterPart {
  /** 1-based part number. */
  part: number;
  /** Index range into the chapter's verses: [start, end). */
  start: number;
  end: number;
  /** Verse numbers at either end, for labels and hash redirects. */
  first: string;
  last: string;
}

type Verse = { number: number | string };

const cache = new Map<string, ChapterPart[] | null>();

const FROZEN_STARTS_FILE = resolve(process.cwd(), 'data/chapter-part-starts.json');
let frozenStarts: Record<string, string[]> | null = null;

/** Frozen first-verse numbers per split chapter, keyed "scripture/chapter". */
export function frozenPartStarts(): Record<string, string[]> {
  if (!frozenStarts) {
    frozenStarts = existsSync(FROZEN_STARTS_FILE)
      ? (JSON.parse(readFileSync(FROZEN_STARTS_FILE, 'utf8')) as Record<string, string[]>)
      : {};
  }
  return frozenStarts;
}

/** "12.45" → [12, 45]; orders verse numbers the way ChapterPartRedirect does. */
function verseKey(n: number | string): number[] {
  return String(n).split(/[.-]/).map((x) => Number.parseInt(x, 10) || 0);
}
function compareVerse(a: number | string, b: number | string): number {
  const x = verseKey(a);
  const y = verseKey(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] ?? -1) - (y[i] ?? -1);
    if (d !== 0) return d;
  }
  return 0;
}

/**
 * Index ranges for a frozen split. Each start is the verse with that number, or, if that verse was
 * removed, the next verse after it. A part left with no verses fails the build rather than silently
 * renumbering the parts after it.
 */
function frozenRanges(key: string, verses: Verse[], starts: string[]): Array<{ start: number; end: number }> {
  const indices = [0];
  for (const first of starts.slice(1)) {
    const from = indices[indices.length - 1] + 1;
    let at = verses.findIndex((v, i) => i >= from && String(v.number) === first);
    if (at < 0) at = verses.findIndex((v, i) => i >= from && compareVerse(v.number, first) >= 0);
    if (at < 0) {
      throw new Error(
        `data/chapter-part-starts.json: ${key} has a part starting at verse ${first}, but no verse from there on is left. ` +
          'Merge that part into the one before it by hand; removing an entry renumbers every later part URL.',
      );
    }
    indices.push(at);
  }
  return indices.map((start, i) => ({ start, end: indices[i + 1] ?? verses.length }));
}

/** The split computed from verse sizes, for chapters not yet in data/chapter-part-starts.json. */
export function computedChapterParts(scriptureId: string, chapterId: number): ChapterPart[] | null {
  return splitBySize(scriptureId, chapterId);
}

function section(number: number | string): string {
  return String(number).split('.')[0];
}

function verseBytes(verse: unknown): number {
  return Buffer.byteLength(JSON.stringify(verse));
}

function toParts(verses: Verse[], ranges: Array<{ start: number; end: number }>): ChapterPart[] {
  return ranges.map((range, i) => ({
    part: i + 1,
    start: range.start,
    end: range.end,
    first: String(verses[range.start].number),
    last: String(verses[range.end - 1].number),
  }));
}

/** The chapter's parts, or null when it fits on one page. */
export function chapterParts(scriptureId: string, chapterId: number): ChapterPart[] | null {
  const cacheKey = `${scriptureId}:${chapterId}`;
  const cached = cache.get(cacheKey);
  if (cached !== undefined) return cached;

  const key = `${scriptureId}/${chapterId}`;
  const starts = frozenPartStarts()[key];
  let parts: ChapterPart[] | null;
  if (starts && starts.length > 1) {
    const verses = (readSeededChapter(scriptureId, chapterId)?.chapter.verses ?? []) as Verse[];
    parts = verses.length ? toParts(verses, frozenRanges(key, verses, starts)) : null;
  } else {
    parts = splitBySize(scriptureId, chapterId);
  }
  cache.set(cacheKey, parts);
  return parts;
}

function splitBySize(scriptureId: string, chapterId: number): ChapterPart[] | null {
  const seeded = readSeededChapter(scriptureId, chapterId);
  const verses = (seeded?.chapter.verses ?? []) as Verse[];
  const sizes = verses.map(verseBytes);
  const total = sizes.reduce((sum, n) => sum + n, 0);
  if (verses.length === 0 || (total <= INLINE_CHAPTER_MAX_BYTES && verses.length <= INLINE_CHAPTER_MAX_VERSES)) {
    return null;
  }

  // Group consecutive verses by section, then pack sections into parts.
  const groups: Array<{ start: number; end: number; bytes: number }> = [];
  for (let i = 0; i < verses.length; i++) {
    const last = groups[groups.length - 1];
    if (last && section(verses[last.end - 1].number) === section(verses[i].number)) {
      last.end = i + 1;
      last.bytes += sizes[i];
    } else {
      groups.push({ start: i, end: i + 1, bytes: sizes[i] });
    }
  }

  const ranges: Array<{ start: number; end: number }> = [];
  let current: { start: number; end: number; bytes: number } | null = null;
  const flush = () => {
    if (current) ranges.push({ start: current.start, end: current.end });
    current = null;
  };
  for (const group of groups) {
    if (group.bytes > PART_MAX_BYTES) {
      // An oversized section gets parts of its own, split by size.
      flush();
      let chunk = { start: group.start, end: group.start, bytes: 0 };
      for (let i = group.start; i < group.end; i++) {
        if (chunk.end > chunk.start && chunk.bytes + sizes[i] > PART_MAX_BYTES) {
          ranges.push({ start: chunk.start, end: chunk.end });
          chunk = { start: i, end: i, bytes: 0 };
        }
        chunk.end = i + 1;
        chunk.bytes += sizes[i];
      }
      ranges.push({ start: chunk.start, end: chunk.end });
      continue;
    }
    if (current && current.bytes + group.bytes > PART_MAX_BYTES) flush();
    if (!current) current = { start: group.start, end: group.end, bytes: group.bytes };
    else {
      current.end = group.end;
      current.bytes += group.bytes;
    }
  }
  flush();

  return toParts(verses, ranges);
}

export function chapterPartHref(scriptureId: string, chapterId: number, part: number): string {
  const base = `/scripture/${scriptureId}/chapter/${chapterId}`;
  return part <= 1 ? base : `${base}/part/${part}`;
}
