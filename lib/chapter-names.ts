import names from '@/data/chapter-names.json';

/**
 * Names for chapters titled only by number ("Adhyaya 232"), taken from the text's own colophons and headings
 * by scripts/derive-chapter-names.mjs. Server and build only: do not import from a 'use client' file.
 */
const CHAPTER_NAMES = names as Record<string, Record<string, string>>;

export function derivedChapterName(scriptureId: string, chapterId: number): string | undefined {
  return CHAPTER_NAMES[scriptureId]?.[String(chapterId)];
}

export { printedAdhyaya } from '@/lib/printed-adhyaya';
