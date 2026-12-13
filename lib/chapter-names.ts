import names from '@/data/chapter-names.json';

/**
 * Names for chapters titled only by number ("Adhyaya 232"), taken from the text's own colophons and headings
 * by scripts/derive-chapter-names.mjs. Server and build only: do not import from a 'use client' file.
 */
const CHAPTER_NAMES = names as Record<string, Record<string, string>>;

export function derivedChapterName(scriptureId: string, chapterId: number): string | undefined {
  return CHAPTER_NAMES[scriptureId]?.[String(chapterId)];
}

/**
 * The printed adhyaya when a chapter's title is only "Adhyaya N" and N is not its place in the library
 * (the Agni, Vamana and Markandeya texts skip or merge a few adhyayas, so page 231 holds Adhyaya 232).
 */
export function printedAdhyaya(title: string | undefined, chapterId: number): number | undefined {
  const n = Number(title?.trim().match(/^Adhyaya\s+(\d+)$/i)?.[1]);
  return Number.isFinite(n) && n > 0 && n !== chapterId ? n : undefined;
}
