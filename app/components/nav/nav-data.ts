import {
  BookOpen,
  Calendar,
  Clock,
  Compass,
  FileText,
  Flame,
  GraduationCap,
  HelpCircle,
  History,
  Home,
  Layers,
  MapPin,
  Moon,
  Share2,
  Sparkles,
  Star,
  Sun,
  Users,
} from 'lucide-react';
import type { Theme } from '../ThemeProvider';

export function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

export function isNavRouteActive(pathname: string | null, href: string): boolean {
  const cleanHref = href.split('#')[0] || '/';
  const base = cleanHref === '/' ? '/' : cleanHref.replace(/\/+$/, '');
  const path = !pathname || pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (base === '/') return path === '/';
  if (base === '/scriptures') {
    return (
      path === '/scriptures' ||
      (path.startsWith('/scripture/') && !path.startsWith('/scripture/bhagavadgita'))
    );
  }
  return path === base || path.startsWith(`${base}/`);
}

export const THEME_ICONS: Record<Theme, typeof Sun> = {
  sunset: Sun,
  night: Moon,
};

export const desktopPrimaryItems = [
  { label: 'Home', labelHi: 'मुख', href: '/' },
  { label: 'Library', labelHi: 'ग्रंथालय', href: '/scriptures/' },
  { label: 'Bhagavad Gita', labelHi: 'गीता', href: '/scripture/bhagavadgita/' },
  { label: 'Learn', labelHi: 'अध्ययन', href: '/learn/' },
  { label: 'Sadhana', labelHi: 'साधना', href: '/practice/' },
  { label: 'Panchang', labelHi: 'पंचांग', href: '/panchang/' },
];

export interface DiscoveryGroup {
  name: string;
  nameEn: string;
  icon: typeof Compass;
  items: Array<{
    label: string;
    labelEn: string;
    href: string;
    icon: typeof BookOpen;
  }>;
}

export const discoveryGroups: DiscoveryGroup[] = [
  {
    name: 'स्वाध्याय व मार्गदर्शन',
    nameEn: 'Study & Guidance',
    icon: Compass,
    items: [
      { label: 'अष्टावक्र गीता', labelEn: 'Ashtavakra Gita', href: '/ashtavakra/', icon: Flame },
      { label: 'शास्त्रीय जीवन-मार्गदर्शन', labelEn: 'Life questions', href: '/wisdom-for-life/', icon: Compass },
      { label: 'धर्म सहायक', labelEn: 'Ask the scriptures', href: '/ask/', icon: HelpCircle },
    ],
  },
  {
    name: 'वैदिक संदर्भ',
    nameEn: 'Vedic Reference',
    icon: Layers,
    items: [
      { label: 'वैदिक मन्त्र व शान्ति पाठ', labelEn: 'Mantras', href: '/mantras/', icon: Sparkles },
      { label: 'श्लोक संबंध जाल', labelEn: 'Verse links', href: '/network/', icon: Share2 },
      { label: 'अवधारणाएँ', labelEn: 'Concepts', href: '/concepts/', icon: FileText },
      { label: 'पात्र', labelEn: 'Characters', href: '/characters/', icon: Users },
      { label: 'स्थान व तीर्थ', labelEn: 'Sacred places', href: '/locations/', icon: MapPin },
      { label: 'कालखंड', labelEn: 'Timelines', href: '/timelines/', icon: History },
    ],
  },
  {
    name: 'पंचांग व पर्व',
    nameEn: 'Panchang & Festivals',
    icon: Calendar,
    items: [
      { label: 'वैदिक मुहूर्त निर्णय', labelEn: 'Muhurta', href: '/panchang/muhurta/', icon: Clock },
      { label: 'उत्सव ज्ञान केंद्र', labelEn: 'Festivals', href: '/festivals/', icon: Star },
      { label: 'अनुष्ठान व विधियाँ', labelEn: 'Rituals', href: '/rituals/', icon: Flame },
    ],
  },
];

export const desktopDiscoveryItems = discoveryGroups.flatMap((group) => group.items);

export const desktopPersonalItems = [
  { label: 'कथा-दर्शन', labelEn: 'Stories', href: '/story/' },
  { label: 'संग्रह', labelEn: 'Collections', href: '/collections/' },
];

export interface DrawerItem {
  id: string;
  label: string;
  labelEn: string;
  description: string;
  href: string;
  icon: typeof Home;
}

export function buildDrawerSections({
  libraryVerses,
  gitaChapters,
  gitaVerses,
  formatCount,
}: {
  libraryVerses: number;
  gitaChapters: number;
  gitaVerses: number;
  formatCount: (value: number) => string;
}): DrawerItem[] {
  return [
    {
      id: 'home',
      label: 'मुख पृष्ठ',
      labelEn: 'Home',
      description: 'आरंभ व मुख्य द्वार',
      href: '/',
      icon: Home,
    },
    {
      id: 'library',
      label: 'ग्रंथालय',
      labelEn: 'Library',
      description: `पुस्तकालय में ${formatCount(libraryVerses)} श्लोक`,
      href: '/scriptures/',
      icon: BookOpen,
    },
    {
      id: 'gita',
      label: 'श्रीमद्भगवद्गीता',
      labelEn: 'Bhagavad Gita',
      description: `${formatCount(gitaChapters)} अध्याय · ${formatCount(gitaVerses)} श्लोक`,
      href: '/scripture/bhagavadgita/',
      icon: Flame,
    },
    {
      id: 'learn',
      label: 'शास्त्र स्वाध्याय',
      labelEn: 'Learn',
      description: 'अध्ययन मार्ग, पाठ, फ्लैशकार्ड व प्रश्नोत्तरी',
      href: '/learn/',
      icon: GraduationCap,
    },
    {
      id: 'sadhana',
      label: 'दैनिक साधना',
      labelEn: 'Sadhana',
      description: '108 जप माला, ध्यान साधना, प्राणायाम व चिन्तन',
      href: '/practice/',
      icon: Sparkles,
    },
    {
      id: 'panchang',
      label: 'वैदिक पंचांग',
      labelEn: 'Panchang',
      description: 'तिथि, पक्ष, नक्षत्र, योग व ऋतु',
      href: '/panchang/',
      icon: Calendar,
    },
  ];
}
