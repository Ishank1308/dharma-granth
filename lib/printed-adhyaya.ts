/**
 * The printed adhyaya when a chapter's title is only "Adhyaya N" and N is not its place in the library
 * (the Agni, Vamana and Markandeya texts skip or merge a few adhyayas, so page 231 holds Adhyaya 232).
 * Kept apart from lib/chapter-names.ts so client components can use it without the names data.
 */
export function printedAdhyaya(title: string | undefined, chapterId: number): number | undefined {
  const n = Number(title?.trim().match(/^Adhyaya\s+(\d+)$/i)?.[1]);
  return Number.isFinite(n) && n > 0 && n !== chapterId ? n : undefined;
}
