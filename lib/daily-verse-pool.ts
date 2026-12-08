import { wisdomTopics } from '@/data/wisdom-for-life';
import type { DailyVerse } from '@/lib/daily-verse';

let pool: DailyVerse[] | undefined;

/** The curated verses, each once (a verse used by two topics is listed under the first). */
export function dailyVersePool(): DailyVerse[] {
  if (pool) return pool;
  const seen = new Set<string>();
  const out: DailyVerse[] = [];
  for (const topic of wisdomTopics) {
    for (const v of topic.verses) {
      const key = `${v.scriptureId}|${v.referenceDisplay}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({
        id: v.id,
        reference: v.referenceDisplay,
        referenceHi: v.referenceDisplayHi,
        sanskrit: v.sanskritDevanagari.trim(),
        hindi: v.literalTranslationHi.trim(),
        english: v.literalTranslationEn.trim(),
        topic: topic.titleEn,
        href: v.readerHref,
      });
    }
  }
  pool = out;
  return out;
}
