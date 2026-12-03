import { BookOpen, Feather, Flame, Flower2, Infinity as InfinityIcon, Moon, MoonStar, Mountain, Music, Palette, Shield, Sparkles, Sun, Sunrise, Swords, type LucideIcon } from 'lucide-react';

/**
 * A drawn icon for each festival, in place of the emoji in data/festivals.ts. Emoji are drawn by
 * the reader's phone or computer, so the same festival looked different on Windows, Android and
 * iPhone and never matched the line icons on every other page. The emoji stay in the data for
 * share text, where they belong.
 */
const ICONS: Record<string, LucideIcon> = {
  diwali: Flame, // the diya
  holi: Palette, // colours
  navaratri: Flower2, // flowers offered to the Devī
  janmashtami: Feather, // the peacock feather
  shivaratri: MoonStar, // the crescent on Śiva's head
  'ganesh-chaturthi': Sparkles,
  ramnavami: Sun, // born at noon, of the solar line
  'gita-jayanti': BookOpen,
  'guru-purnima': Moon, // the full moon of Āṣāḍha
  'makar-sankranti': Sunrise, // the sun turning north
  'vasant-panchami': Music, // Sarasvatī's vīṇā
  'hanuman-jayanti': Mountain, // the mountain of herbs he carried
  'akshaya-tritiya': InfinityIcon, // akṣaya, what never wanes
  'raksha-bandhan': Shield, // rakṣā, protection
  dussehra: Swords, // the weapons taken down from the śamī tree
};

export function FestivalIcon({ id, className }: { id: string; className?: string }) {
  const Icon = ICONS[id] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
