import { BedDouble, BellRing, Bird, BookOpen, CloudMoon, CookingPot, Crown, Dog, DoorOpen, Droplet, Droplets, Feather, Flame, FlameKindling, Flag, Flower, Flower2, Footprints, Heart, HeartPulse, Leaf, LifeBuoy, Infinity as InfinityIcon, Moon, MoonStar, Mountain, MountainSnow, Music, Palette, PawPrint, Shell, Shield, Snowflake, Sparkles, Star, Sprout, Sun, SunMedium, Sunrise, Sunset, Swords, Target, TreeDeciduous, Trees, Umbrella, Waves, type LucideIcon } from 'lucide-react';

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
  'mauni-amavasya': Droplets, // the Magha bath at the confluence
  'ratha-saptami': SunMedium, // the sun on his seven-horsed chariot
  'ugadi-gudi-padwa': Sprout, // new leaves and neem flowers of the new year
  'vat-savitri': TreeDeciduous, // the banyan
  'ganga-dussehra': Waves, // the river come down to earth
  'nag-panchami': Shell, // the coiled serpent
  'hartalika-teej': Flower, // the flowers and leaves offered to Gauri and Shiva
  onam: Crown, // King Mahabali, who comes home
  'pitru-paksha': Droplets, // the water of tarpana
  'karwa-chauth': Moon, // the moon the fast waits for
  'chhath-puja': Sunrise, // the offering to the rising sun
  'dev-uthani-ekadashi': BellRing, // the bells that wake Vishnu
  'nirjala-ekadashi': Droplet, // the one drop of water given up
  'devshayani-ekadashi': BedDouble, // the bed on which Vishnu is laid to sleep
  'anant-chaturdashi': InfinityIcon, // ananta, the endless
  'narasimha-jayanti': PawPrint, // the lion's claw
  'tulsi-vivah': Leaf, // the tulsi leaf
  'buddha-purnima': LifeBuoy, // the eight-spoked wheel of dharma
  'sankashti-chaturthi': MoonStar, // the moonrise that ends the fast
  'pradosh-vrat': Sunset, // the hour after sunset
  'radha-ashtami': Heart, // Radha, the joy of Krishna
  'skanda-shashthi': Bird, // the peacock Murugan rides
  'vamana-jayanti': Umbrella, // the young brahmachari's umbrella
  'dattatreya-jayanti': Footprints, // the padukas worshipped at Datta shrines
  'masik-shivaratri': CloudMoon, // the dark night before the new moon
  'vaikuntha-ekadashi': DoorOpen, // the Vaikuntha gate, opened once a year
  pongal: CookingPot, // the pot of new rice that boils over
  lohri: FlameKindling, // the bonfire
  'kalabhairav-jayanti': Dog, // Bhairava's companion
  'bhishma-ashtami': Target, // the archer on his bed of arrows
  'magha-purnima': Waves, // the last bath of Magha
  'hariyali-teej': Trees, // the green of Shravana
  'narmada-jayanti': Waves, // the river
  'sheetala-ashtami': Snowflake, // the goddess who cools
  gangaur: Flower2, // the flowers and durva offered to Gauri
  'rishi-panchami': Star, // the seven sages in the night sky
  'akshaya-navami': TreeDeciduous, // the amla tree
  'ganga-saptami': Droplets, // the river released again
  'sita-navami': Sprout, // found in the furrow
  'shani-jayanti': Star, // the slow planet
  'narak-chaturdashi': Droplet, // the oil bath before dawn
  'somvati-amavasya': Leaf, // the peepal leaf
  baisakhi: Sprout, // the wheat harvest
};

export function FestivalIcon({ id, className }: { id: string; className?: string }) {
  const Icon = ICONS[id] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
