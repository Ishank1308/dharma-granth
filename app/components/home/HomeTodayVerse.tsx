import { getTodayWisdom } from '@/data/daily-wisdom-engine';
import { HeroTodayVerse } from './HeroTodayVerse';

/**
 * Server half of the home page's verse of the day (HeroTodayVerse). It gets an SSR seed verse so
 * the first HTML never flashes an empty shell; the verse page carries the meanings and study steps.
 */
export function HomeHeroVerse() {
  return <HeroTodayVerse initialItem={getTodayWisdom()} />;
}
