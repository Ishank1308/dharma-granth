import { BookOpen, Feather, Flame, FlameKindling, Flag, Flower2, HeartPulse, Infinity as InfinityIcon, Moon, MoonStar, Mountain, MountainSnow, Music, Palette, Shield, Sparkles, Sun, Sunrise, Swords, Waves, type LucideIcon } from 'lucide-react';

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
  'sharad-purnima': Moon, // the brightest full moon of the year
  dhanteras: HeartPulse, // Dhanvantari, who rose with the nectar of health
  'govardhan-puja': MountainSnow, // the hill Krishna lifted
  'bhai-dooj': Waves, // Yamuna, who fed her brother Yama
  'kartik-purnima': FlameKindling, // the lamps of Tripurotsava
  'rath-yatra': Flag, // the chariot banners of Puri
};

export function FestivalIcon({ id, className }: { id: string; className?: string }) {
  const Icon = ICONS[id] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
