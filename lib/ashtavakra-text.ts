/**
 * Small Ashtavakra helpers that browser components use. Kept apart from lib/ashtavakra.ts,
 * which imports all twenty chapters: a client component importing from there shipped the
 * whole book (about 670 KB gzip) to every Ashtavakra page.
 */
import { toAsciiDigits } from '@/lib/verse-format';

/** Keeps a danda or verse-number marker on the same line as the word before it. */
export const keepDanda = (t: string) =>
  toAsciiDigits(t).replace(/ ॥ ([0-9]+) ॥/g, ' ॥ $1 ॥').replace(/ (॥|।)/g, ' $1');

/** "2.14" to { chapter: 2, verse: 14 }. */
export function parseVerseId(id: string): { chapter: number; verse: number } | null {
  const m = /^(\d+)\.(\d+)$/.exec(id);
  return m ? { chapter: +m[1], verse: +m[2] } : null;
}

export const verseHref = (id: string) => {
  const p = parseVerseId(id);
  return p ? `/ashtavakra/${p.chapter}/${p.verse}/` : '/ashtavakra/';
};
