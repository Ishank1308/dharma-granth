import { DAILY_WISDOM_REGISTRY, getTodayWisdom } from '@/data/daily-wisdom-engine';
import { scriptureCatalog } from '@/data/scripture-meta';
import { scriptureVibe, vibeAttrs } from '@/lib/scripture-vibes';
import { chapterPhoto } from '@/lib/scene-photos';
import { TodayVerseCard, type TodayVerseVibes } from './TodayVerseCard';
import { HeroTodayVerse } from './HeroTodayVerse';

/**
 * Server halves of the home page's verse of the day. The hero shows the verse itself
 * (HeroTodayVerse); just below it, the study card (TodayVerseCard in study mode) carries its
 * meanings, word chips and three contemplation steps. Both get an SSR seed verse so the first
 * HTML never flashes an empty shell, and both follow the same choice once the page loads.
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

export function HomeTodayVerse() {
  const vibes: TodayVerseVibes = {};
  for (const id of new Set(DAILY_WISDOM_REGISTRY.map((item) => item.scriptureId))) {
    vibes[id] = vibeAttrs(scriptureVibe(id, categoryOf(id)));
  }
  return <TodayVerseCard vibes={vibes} initialItem={getTodayWisdom()} study />;
}
