import { DAILY_WISDOM_REGISTRY, getTodayWisdom } from '@/data/daily-wisdom-engine';
import { scriptureCatalog } from '@/data/scripture-meta';
import { chapterPhoto } from '@/lib/scene-photos';
import { HeroTodayVerse } from './HeroTodayVerse';

/**
 * Server half of the home page's verse of the day (HeroTodayVerse). It gets an SSR seed verse so
 * the first HTML never flashes an empty shell; the verse page carries the meanings and study steps.
 */

const categoryOf = (id: string) => scriptureCatalog.find((s) => s.id === id)?.category ?? 'other';

/** The picture behind each daily verse, worked out here so the browser loads no picture table. */
function dailyVersePhotos(): Record<string, string | undefined> {
  const photos: Record<string, string | undefined> = {};
  for (const item of DAILY_WISDOM_REGISTRY) {
    photos[item.id] = chapterPhoto(item.scriptureId, item.chapterId, categoryOf(item.scriptureId));
  }
  return photos;
}

export function HomeHeroVerse() {
  return <HeroTodayVerse initialItem={getTodayWisdom()} photos={dailyVersePhotos()} />;
}
