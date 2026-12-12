'use client';

import { Fragment, useCallback, useDeferredValue, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Link from '@/app/components/SiteLink';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion';
import { SPRINGS } from '@/app/components/motion/primitives';
import {
  ArrowRight,
  AtSign,
  BookMarked,
  BookOpen,
  Clock,
  Compass,
  FileText,
  Flame,
  HelpCircle,
  Mic,
  Quote,
  RotateCcw,
  ScrollText,
  Search,
  Sparkles,
  Sun,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import {
  SEARCH_GROUPS,
  coreScriptureHint,
  isChapterIndexLoaded,
  isCoreIndexLoaded,
  isVerseIndexLoaded,
  loadChapterIndex,
  loadCoreIndex,
  loadSearchShard,
  loadVerseIndex,
  type ChapterIndex,
  type SearchResultGroup,
  type SearchResultItem,
} from '@/lib/search';
import type { CoreIndexFile, SearchShardFile } from '@/lib/search-core';
import { searchWithIntent } from '@/lib/search-intent';
import type { VerseIndexFile } from '@/lib/search-verse-index';
import { getSearchThemes } from '@/lib/search-themes';
import { findHighlights } from '@/lib/search-highlight';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { reviewStatusForHref } from '@/lib/review-badges';
import { EDITORIAL_DRAFT_LABEL, STUDY_TRANSLATION_SHORT } from '@/lib/editorial-terminology';
import { REVIEW_RECORDS } from '@/data/review-records';
import { useTheme } from '@/app/components/ThemeProvider';
import { triggerPranaToast } from '@/lib/prana-capsule-store';
import { executeSearchWithWorker } from '@/lib/workers/search-worker-client';
import { useConnectivity } from '@/lib/useConnectivity';
import { usePerformanceMode } from '@/lib/performance-mode';
import { parseDirectCitation } from '@/lib/search-citation';

export interface DirectVerseShortcut {
  scriptureId: string;
  scriptureTitle: string;
  scriptureTitleHi: string;
  chapter: number;
  verse: number;
  href: string;
}

export function parseVerseShortcut(rawQuery: string): DirectVerseShortcut | null {
  const q = rawQuery.trim();
  if (!q) return null;

  const normalizeDevanagariDigits = (str: string) =>
    str.replace(/[०-९]/g, (d) => String('०१२३४५६७८९'.indexOf(d)));

  const clean = normalizeDevanagariDigits(q.toLowerCase()).trim();

  // Check canonical citation parser first so all scriptures validate exact chapter/verse bounds.
  const direct = parseDirectCitation(q);
  if (direct) {
    const nums = direct.title.match(/\d+/g);
    if (nums && nums.length >= 2) {
      const chapter = parseInt(nums[nums.length - 2], 10);
      const verse = parseInt(nums[nums.length - 1], 10);
      return {
        scriptureId: direct.scriptureId,
        scriptureTitle: direct.title.replace(/\s+\d+(?:\.\d+)*$/, ''),
        scriptureTitleHi: direct.subtitle.split('·')[0].trim(),
        chapter,
        verse,
        href: direct.href,
      };
    }
  }

  // Fallback for bare "2.47" or "chapter 2 verse 47" (without a non-Gita scripture prefix).
  const bareMatch =
    clean.length <= 120
      ? clean.match(
          /^(?:(?:gita|bg|bhagavad\s*gita|bhagavadgita|गीता|भगवद्गीता|श्रीमद्भगवद्गीता)\s*)?(?:(?:chapter|ch|अध्याय)\s*)?(\d{1,2})(?:[\s.:/-]+(?:(?:verse|v|श्लोक)[\s.:/-]*)?|(?:verse|v|श्लोक)[\s.:/-]*)(\d{1,2})$/i,
        )
      : null;
  if (bareMatch) {
    const chapter = parseInt(bareMatch[1], 10);
    const verse = parseInt(bareMatch[2], 10);
    const gitaDirect = parseDirectCitation(`gita ${chapter}.${verse}`);
    if (gitaDirect) {
      return {
        scriptureId: 'bhagavadgita',
        scriptureTitle: 'Bhagavad Gita',
        scriptureTitleHi: 'श्रीमद्भगवद्गीता',
        chapter,
        verse,
        href: gitaDirect.href,
      };
    }
  }

  return null;
}
import {
  getTypeaheadSuggestion,
  getTypeaheadSuggestions,
  getTrilingualEquivalent,
  type TypeaheadMatch,
} from '@/lib/search-typeahead';

export type { SearchResultItem } from '@/lib/search';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  /** Prefills the search box when the dialog opens (e.g. from the home hero). */
  initialQuery?: string;
  anchor?: HTMLButtonElement;
}

const RECENT_KEY = 'dharma-search-recent-v2';
const NO_RECENT: string[] = [];
const MAX_RECENT = 8;
const RESULT_LIMIT = 40;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

/* ── Index loading ───────────────────────────────────────────────────────
   Both indexes are fetched the first time search opens and shared across
   opens. A failed fetch is forgotten so the next open (or "Try again") retries. */

type LoadState = 'idle' | 'loading' | 'ready' | 'error';

let chapterIndexRequest: Promise<void> | null = null;
let verseIndexRequest: Promise<void> | null = null;

function ensureChapterIndex(): Promise<void> {
  if (isChapterIndexLoaded()) return Promise.resolve();
  if (!chapterIndexRequest) {
    chapterIndexRequest = fetch(`${BASE_PATH}/chapter-index.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`chapter index: HTTP ${res.status}`);
        return res.json() as Promise<ChapterIndex>;
      })
      .then(loadChapterIndex)
      .catch((err) => {
        chapterIndexRequest = null;
        // Search still works without chapter titles, so this is not surfaced.
        console.warn('[search] chapter index unavailable:', err);
      });
  }
  return chapterIndexRequest;
}

let coreIndexRequest: Promise<void> | null = null;

function ensureCoreIndex(): Promise<void> {
  if (isCoreIndexLoaded()) return Promise.resolve();
  if (!coreIndexRequest) {
    coreIndexRequest = fetch(`${BASE_PATH}/search/core-index.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`core index: HTTP ${res.status}`);
        return res.json() as Promise<CoreIndexFile>;
      })
      .then(loadCoreIndex)
      .catch((err) => {
        coreIndexRequest = null;
        console.warn('[search] core index unavailable:', err);
      });
  }
  return coreIndexRequest;
}

function ensureVerseIndex(): Promise<void> {
  if (isVerseIndexLoaded()) return Promise.resolve();
  if (!verseIndexRequest) {
    verseIndexRequest = fetch(`${BASE_PATH}/search-index/verses.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`verse index: HTTP ${res.status}`);
        return res.json() as Promise<VerseIndexFile>;
      })
      .then(async (first) => {
        if (!first.parts?.length) return first;
        const rest = await Promise.all(
          first.parts.map((partPath) =>
            fetch(`${BASE_PATH}${partPath}`).then((res) => {
              if (!res.ok) throw new Error(`verse index part ${partPath}: HTTP ${res.status}`);
              return res.json() as Promise<VerseIndexFile>;
            }),
          ),
        );
        return first.rows.length ? [first, ...rest] : rest;
      })
      .then(loadVerseIndex)
      .catch((err) => {
        verseIndexRequest = null;
        throw err;
      });
  }
  return verseIndexRequest;
}

/**
 * Fire-and-forget index warmup for search-button hover/focus (SiteNav).
 * Opening the modal starts the same fetches; warming only moves them earlier.
 * Safe to call repeatedly: each index fetches at most once (see ensure* above).
 */
export function warmSearchIndexes(): void {
  void ensureChapterIndex();
  void ensureCoreIndex();
  void ensureVerseIndex().catch(() => {});
}

/* ── Suggestions ─────────────────────────────────────────────────────── */

const SUGGESTED_SEARCHES = [
  { label: 'कर्मण्येवाधिकारस्ते', query: 'कर्मण्येवाधिकारस्ते' },
  { label: 'karmanye vadhikaraste', query: 'karmanye vadhikaraste' },
  { label: 'Bhagavad Gita 2.47', query: 'Bhagavad Gita 2.47' },
  { label: 'Gita chapter 2 verse 47', query: 'Gita chapter 2 verse 47' },
  { label: 'fear · भय', query: 'fear' },
  { label: 'verses about anger', query: 'verses about anger' },
  { label: 'Tat Tvam Asi', query: 'Tat Tvam Asi' },
  { label: 'meaning of life', query: 'meaning of life' },
];

export interface SacredActionItem {
  id: string;
  command: string;
  slash: string;
  title: string;
  shortTitle: string;
  titleHi: string;
  subtitle: string;
  icon: string;
  run: (onClose: () => void, router: ReturnType<typeof useRouter>, cycleTheme?: () => void) => void;
}

export interface ScriptureScopeItem {
  id: string;
  token: string;
  aliases: string[];
  shard: string;
  titleEn: string;
  titleHi: string;
  subtitle: string;
  badge: string;
  href: string;
  sampleQueries: string[];
  matchHref: (href: string) => boolean;
}

const UPANISHAD_SLUGS = [
  'ishavasya',
  'kena',
  'katha',
  'prashna',
  'mundaka',
  'mandukya',
  'taittiriya',
  'aitareya',
  'chandogya',
  'brihadaranyaka',
  'shvetashvatara',
  'kaushitaki',
  'maitri',
  'mahanarayana',
  'mahaupanishad',
  'kaivalya',
  'amritabindu',
  'tejobindu',
  'jabala',
  'niralamba',
  'muktika',
];

export const SCRIPTURE_SCOPES: ScriptureScopeItem[] = [
  {
    id: 'gita',
    token: '@gita',
    aliases: ['gita', 'bg', 'bhagavadgita', 'गीता'],
    shard: 'bhagavadgita',
    titleEn: 'Bhagavad Gita',
    titleHi: 'श्रीमद्भगवद्गीता',
    subtitle: '18 Chapters · 701 Verses',
    badge: '📖',
    href: '/scripture/bhagavadgita/',
    sampleQueries: ['@gita 2.47', '@gita कर्म', '@gita स्थितप्रज्ञ', '@gita भय'],
    matchHref: (href) => href.includes('/scripture/bhagavadgita/'),
  },
  {
    id: 'ashtavakra',
    token: '@ashtavakra',
    aliases: ['ashtavakra', 'अष्टावक्र'],
    shard: 'ashtavakra',
    titleEn: 'Ashtavakra Gita',
    titleHi: 'अष्टावक्र गीता',
    subtitle: '20 Chapters · Pure Advaita Sakshi',
    badge: '🪷',
    href: '/ashtavakra/',
    sampleQueries: ['@ashtavakra 1.3', '@ashtavakra साक्षी', '@ashtavakra मुक्ति'],
    matchHref: (href) => href.startsWith('/ashtavakra/'),
  },
  {
    id: 'upanishads',
    token: '@upanishads',
    aliases: ['upanishads', 'upanishad', 'उपनिषद्', 'katha', 'isha', 'ishavasya', 'mundaka', 'mandukya'],
    shard: 'katha',
    titleEn: 'Principal Upanishads',
    titleHi: 'प्रमुख उपनिषद्',
    subtitle: 'Isha, Katha, Mundaka, Mandukya & Chandogya',
    badge: '🔥',
    href: '/scriptures/',
    sampleQueries: ['@upanishads आत्मा', '@upanishads ॐ', '@upanishads नचिकेता'],
    matchHref: (href) => UPANISHAD_SLUGS.some((slug) => href.includes(`/scripture/${slug}/`)),
  },
  {
    id: 'ramcharitmanas',
    token: '@manas',
    aliases: ['manas', 'ramcharitmanas', 'ramayana', 'मानस', 'रामायण'],
    shard: 'ramcharitmanas',
    titleEn: 'Shri Ramcharitmanas',
    titleHi: 'श्रीरामचरितमानस',
    subtitle: '7 Kandas · Bhakti & Maryada',
    badge: '🏹',
    href: '/scripture/ramcharitmanas/',
    sampleQueries: ['@manas भक्ति', '@manas धर्म', '@manas हनुमान'],
    matchHref: (href) => href.includes('/scripture/ramcharitmanas/') || href.includes('/scripture/ramayana/'),
  },
  {
    id: 'rigveda',
    token: '@rigveda',
    aliases: ['rigveda', 'veda', 'ऋग्वेद', 'वेद'],
    shard: 'rigveda',
    titleEn: 'Rigveda Samhita',
    titleHi: 'ऋग्वेद संहिता',
    subtitle: 'Vedic Suktas & Hymns',
    badge: '☀️',
    href: '/scripture/rigveda/',
    sampleQueries: ['@rigveda अग्नि', '@rigveda गायत्री', '@rigveda सत्य'],
    matchHref: (href) => href.includes('/scripture/rigveda/'),
  },
  {
    id: 'yoga',
    token: '@yoga',
    aliases: ['yoga', 'patanjali', 'yogasutra', 'योगसूत्र'],
    shard: 'yogasutra',
    titleEn: 'Patanjali Yoga Sutras',
    titleHi: 'पातञ्जल योगसूत्र',
    subtitle: 'Samadhi, Sadhana, Vibhuti & Kaivalya',
    badge: '🧘',
    href: '/scripture/yogasutra/',
    sampleQueries: ['@yoga चित्तवृत्ति', '@yoga अभ्यास', '@yoga समाधि'],
    matchHref: (href) => href.includes('/scripture/yogasutra/'),
  },
];

function parseScriptureScope(rawQuery: string): {
  activeScope: ScriptureScopeItem | null;
  mentionMenuQuery: string | null;
  scopedSearchQuery: string;
} {
  const trimmedStart = rawQuery.trimStart();
  if (!trimmedStart.startsWith('@')) {
    return { activeScope: null, mentionMenuQuery: null, scopedSearchQuery: rawQuery };
  }
  const match = trimmedStart.match(/^@([^\s]*)(?:\s+([\s\S]*))?$/);
  if (!match) {
    return { activeScope: null, mentionMenuQuery: '', scopedSearchQuery: '' };
  }
  const tokenPart = match[1].toLowerCase();
  const rest = (match[2] ?? '').trim();
  const hasTrailingSpace = /^@[^\s]+\s/.test(trimmedStart);

  const exactScope = SCRIPTURE_SCOPES.find((s) => s.aliases.includes(tokenPart));
  if (exactScope && (hasTrailingSpace || rest.length > 0)) {
    return { activeScope: exactScope, mentionMenuQuery: null, scopedSearchQuery: rest };
  }
  return { activeScope: null, mentionMenuQuery: tokenPart, scopedSearchQuery: '' };
}

export const SACRED_ACTIONS: SacredActionItem[] = [
  {
    id: 'gita',
    command: '> gita',
    slash: '/gita',
    title: 'Open Bhagavad Gita (श्रीमद्भगवद्गीता)',
    shortTitle: 'Bhagavad Gita',
    titleHi: 'श्रीमद्भगवद्गीता खोलें',
    subtitle: '18 Chapters · 701 Verses with Hindi & English',
    icon: '📖',
    run: (onClose, router) => {
      router.push('/scripture/bhagavadgita/');
      onClose();
    },
  },
  {
    id: 'panchang',
    command: '> panchang',
    slash: '/panchang',
    title: 'Open Today\'s Vedic Panchang (पंचांग)',
    shortTitle: 'Today\'s Panchang',
    titleHi: 'आज का वैदिक पंचांग खोलें',
    subtitle: 'Tithi, Vara, Nakshatra, Yoga, Karana & Shubh Muhurta',
    icon: '📅',
    run: (onClose, router) => {
      router.push('/panchang/');
      onClose();
    },
  },
  {
    id: 'sadhana',
    command: '> sadhana',
    slash: '/sadhana',
    title: 'Open Daily Sadhana (दैनिक साधना)',
    shortTitle: 'Daily Sadhana',
    titleHi: 'दैनिक साधना खोलें',
    subtitle: '108 Japa Counter, Meditation Timer & Breath Pacer',
    icon: '✨',
    run: (onClose, router) => {
      router.push('/practice/');
      onClose();
    },
  },
  {
    id: 'learn',
    command: '> learn',
    slash: '/learn',
    title: 'Open Scripture Study Hub (शास्त्र स्वाध्याय)',
    shortTitle: 'Study Hub',
    titleHi: 'शास्त्र स्वाध्याय एवं अध्ययन मार्ग खोलें',
    subtitle: 'Guided Pathways, Flashcards, Mind Maps & Timelines',
    icon: '🎓',
    run: (onClose, router) => {
      router.push('/learn/');
      onClose();
    },
  },
  {
    id: 'ask',
    command: '> ask',
    slash: '/ask',
    title: 'Ask the Scriptures (धर्म सहायक)',
    shortTitle: 'Ask Dharma',
    titleHi: 'धर्म सहायक — जीवन के प्रश्न पूछें',
    subtitle: '50 Curated Life Questions Grounded in Canonical Verses',
    icon: '🪔',
    run: (onClose, router) => {
      router.push('/ask/');
      onClose();
    },
  },
  {
    id: 'meditation',
    command: '> meditation',
    slash: '/meditation',
    title: 'Start 10-Minute Meditation Timer',
    shortTitle: '10-Min Meditation',
    titleHi: '10 मिनट ध्यान साधना प्रारंभ करें',
    subtitle: 'Timed Silent Meditation with Diya & Wake-Lock',
    icon: '🧘',
    run: (onClose, router) => {
      router.push('/practice/#meditation');
      triggerPranaToast({ message: 'ध्यान साधना प्रारंभ · 10-Minute Meditation Timer', icon: '🧘' });
      onClose();
    },
  },
  {
    id: 'theme',
    command: '> theme',
    slash: '/theme',
    title: 'Switch Theme: Sunset (Light) / Night (Dark)',
    shortTitle: 'Switch Theme',
    titleHi: 'पठन शैली बदलें · दिव्य सन्ध्या / रात्रि',
    subtitle: 'Toggle between luminous Sunset and Ratri Dark mode',
    icon: '🌓',
    run: (onClose, _r, cycleTheme) => {
      if (cycleTheme) cycleTheme();
      triggerPranaToast({ message: 'थीम परिवर्तित · Theme updated', icon: '🌓' });
      onClose();
    },
  },
  {
    id: 'resume',
    command: '> resume',
    slash: '/resume',
    title: 'Resume Last Read Verse',
    shortTitle: 'Resume Reading',
    titleHi: 'अंतिम पठित श्लोक से पुनः प्रारंभ करें',
    subtitle: 'Jump directly to your last bookmark',
    icon: '🔖',
    run: (onClose, router) => {
      try {
        const raw = localStorage.getItem('dharma_parayana_progress');
        if (raw) {
          const p = JSON.parse(raw);
          if (p.scriptureSlug && p.chapterNumber) {
            router.push(`/scripture/${p.scriptureSlug}/chapter/${p.chapterNumber}/#verse-${p.verseNumber || 1}`);
            triggerPranaToast({ message: `श्लोक ${p.verseNumber || 1} से पढ़ना जारी · Resuming reading`, icon: '📖' });
            onClose();
            return;
          }
        }
      } catch {}
      router.push('/scripture/bhagavadgita/chapter/2/#verse-47');
      triggerPranaToast({ message: 'गीता 2.47 से प्रारंभ · Resumed reading', icon: '📖' });
      onClose();
    },
  },
];

/* ── Presentation helpers ────────────────────────────────────────────── */

function groupIcon(group: SearchResultGroup) {
  const cls = 'h-4 w-4 shrink-0';
  switch (group) {
    case 'verse':
      return <Quote className={`${cls} text-amber-500`} aria-hidden="true" />;
    case 'scripture':
      return <BookOpen className={`${cls} text-orange-500`} aria-hidden="true" />;
    case 'chapter':
      return <BookMarked className={`${cls} text-yellow-600 dark:text-yellow-400`} aria-hidden="true" />;
    case 'concept':
      return <Flame className={`${cls} text-rose-500`} aria-hidden="true" />;
    case 'topic':
      return <Compass className={`${cls} text-emerald-600 dark:text-emerald-400`} aria-hidden="true" />;
    case 'commentary':
      return <ScrollText className={`${cls} text-indigo-500 dark:text-indigo-400`} aria-hidden="true" />;
    case 'learning':
      return <Sparkles className={`${cls} text-purple-500 dark:text-purple-400`} aria-hidden="true" />;
    case 'practice':
      return <Sun className={`${cls} text-amber-500`} aria-hidden="true" />;
    default:
      return <FileText className={`${cls} text-tint`} aria-hidden="true" />;
  }
}

function reasonClass(reason: string) {
  if (reason.startsWith('Exact reference')) return 'text-emerald-800 dark:text-emerald-300';
  if (reason.includes('typo') || reason.startsWith('Showing results')) return 'text-sky-800 dark:text-sky-300';
  if (reason.startsWith('Cited in') || reason.startsWith('Matches “')) return 'text-rose-800 dark:text-rose-300';
  return 'text-label-secondary';
}

/** Highlights the matching words. Whole words only, so Devanagari conjuncts and vowel signs are never split. */
function Highlighted({ text, query }: { text: string; query: string }): ReactNode {
  const spans = findHighlights(text, query);
  if (spans.length === 0) return text;
  const out: ReactNode[] = [];
  let at = 0;
  spans.forEach(([start, end], i) => {
    if (start > at) out.push(<Fragment key={`t${i}`}>{text.slice(at, start)}</Fragment>);
    out.push(
      <mark key={`m${i}`} className="rounded-[3px] bg-amber-400/25 text-inherit font-medium dark:bg-amber-400/30">
        {text.slice(start, end)}
      </mark>,
    );
    at = end;
  });
  if (at < text.length) out.push(<Fragment key="tail">{text.slice(at)}</Fragment>);
  return out;
}

const isDevanagariText = (s: string) => /[ऀ-ॿ]/.test(s);

/** Type that suits the script of the matched text; Devanagari gets generous leading and no tracking. */
function matchedTextStyle(item: SearchResultItem): { lang: string; className: string } {
  const text = item.matchingText || item.title;
  const field = item.matchedField;
  if (field === 'roman') return { lang: 'sa-Latn', className: 'font-serif text-body italic leading-relaxed text-label-primary' };
  if (field === 'english') return { lang: 'en', className: 'font-serif text-body leading-relaxed text-label-primary' };
  if (field === 'hindi' || (field === 'explanation' && isDevanagariText(text))) {
    return { lang: 'hi', className: 'font-devanagari text-[1.0625rem] leading-[1.9] text-label-primary' };
  }
  if (isDevanagariText(text)) return { lang: 'sa', className: 'font-devanagari text-lg font-semibold leading-[1.85] text-label-primary' };
  return { lang: 'en', className: 'text-body font-semibold leading-relaxed text-label-primary' };
}

const TOPIC_TINTS = [
  'border-rose-500/25 bg-rose-500/5 hover:border-rose-500/40 hover:bg-rose-500/10',
  'border-teal-500/25 bg-teal-500/5 hover:border-teal-500/40 hover:bg-teal-500/10',
  'border-amber-500/25 bg-amber-500/5 hover:border-amber-500/40 hover:bg-amber-500/10',
  'border-indigo-500/25 bg-indigo-500/5 hover:border-indigo-500/40 hover:bg-indigo-500/10',
  'border-emerald-500/25 bg-emerald-500/5 hover:border-emerald-500/40 hover:bg-emerald-500/10',
  'border-sky-500/25 bg-sky-500/5 hover:border-sky-500/40 hover:bg-sky-500/10',
];

/** Minimal Web Speech API shape — lib.dom does not yet ship SpeechRecognition. */
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult:
    | ((e: { results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void)
    | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

/* ── Component ───────────────────────────────────────────────────────── */

/** The search field's hint in each site language: a verse, a concept and a life question. */
const PLACEHOLDERS = {
  english: 'Try Gita 2.47, karma, or how to handle anger',
  hindi: 'जैसे गीता 2.47, कर्म, या क्रोध कैसे संभालें',
  bilingual: 'Gita 2.47 · कर्म · how to handle anger',
} as const;

export function GlobalSearchModal({ isOpen, onClose, initialQuery = '', anchor }: Props) {
  const router = useRouter();
  const { cycleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const { isLiteMode } = usePerformanceMode();
  const reduce = prefersReducedMotion || isLiteMode;
  const listboxId = useId();
  const statusId = useId();

  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<SearchResultGroup | null>(null);
  // -1 means no listbox result selected yet; ArrowDown chooses the first.
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const isOnline = useConnectivity();
  const [chaptersReady, setChaptersReady] = useState(isChapterIndexLoaded);
  const [coreReady, setCoreReady] = useState(isCoreIndexLoaded);
  const [shardToken, setShardToken] = useState('');
  const [verseState, setVerseState] = useState<LoadState>(isVerseIndexLoaded() ? 'ready' : 'idle');
  const [recentRaw, setRecent] = useLocalStorage<string[]>(RECENT_KEY, NO_RECENT);
  const recent = Array.isArray(recentRaw) ? recentRaw.filter((r) => typeof r === 'string') : NO_RECENT;

  const inputRef = useRef<HTMLInputElement>(null);
  // The hint in the field speaks the reader's language (html[data-ui-lang], set before first paint).
  const [placeholder, setPlaceholder] = useState<string>(PLACEHOLDERS.bilingual);
  useEffect(() => {
    if (!isOpen) return;
    const lang = document.documentElement.getAttribute('data-ui-lang');
    setPlaceholder(lang === 'english' ? PLACEHOLDERS.english : lang === 'hindi' || lang === 'sanskrit' ? PLACEHOLDERS.hindi : PLACEHOLDERS.bilingual);
  }, [isOpen]);
  const windowRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  // Mobile sheet dismissal: only the grab handle starts a drag (dragListener stays off),
  // so the results list keeps scrolling without fighting the gesture.
  const sheetDragControls = useDragControls();

  // Voice input (Web Speech API): the mic button only renders where supported.
  const [speechSupported, setSpeechSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<{ stop: () => void; abort: () => void } | null>(null);
  // The @ button stashes typed text here while the scope menu is open, so picking
  // a scripture re-attaches it instead of destroying the search-in-progress.
  const scopeStashRef = useRef('');
  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
    setSpeechSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
  }, []);
  useEffect(() => {
    if (isOpen) return;
    recognitionRef.current?.abort();
    recognitionRef.current = null;
    setListening(false);
    scopeStashRef.current = '';
  }, [isOpen]);
  useEffect(() => () => recognitionRef.current?.abort(), []);

  // Typing stays responsive: results follow a deferred copy of the query.
  const deferredQuery = useDeferredValue(query);
  const trimmed = deferredQuery.trim();
  const isStale = query !== deferredQuery;

  // Parse @scripture scope and / or > quick commands (Antigravity Canvas UX)
  const scopeInfo = useMemo(() => parseScriptureScope(query), [query]);
  const deferredScopeInfo = useMemo(() => parseScriptureScope(deferredQuery), [deferredQuery]);
  const activeScope = scopeInfo.activeScope;
  const isMentionQuery = scopeInfo.mentionMenuQuery !== null;
  const matchingScopes = useMemo(() => {
    if (!isMentionQuery) return [];
    const q = (scopeInfo.mentionMenuQuery ?? '').toLowerCase();
    if (!q) return SCRIPTURE_SCOPES;
    return SCRIPTURE_SCOPES.filter(
      (s) =>
        s.token.toLowerCase().includes(q) ||
        s.aliases.some((al) => al.toLowerCase().includes(q)) ||
        s.titleEn.toLowerCase().includes(q) ||
        s.titleHi.includes(q),
    );
  }, [isMentionQuery, scopeInfo.mentionMenuQuery]);

  const effectiveLiveQuery = activeScope ? scopeInfo.scopedSearchQuery : query;
  const effectiveTrimmed = deferredScopeInfo.activeScope
    ? deferredScopeInfo.scopedSearchQuery.trim()
    : trimmed;

  // Real-time typeahead, direct citation, trilingual vocabulary and quick-pick predictions
  const typeaheadSuggestion = useMemo(
    () => (isMentionQuery ? null : getTypeaheadSuggestion(effectiveLiveQuery)),
    [effectiveLiveQuery, isMentionQuery],
  );
  const quickPickSuggestions = useMemo(
    () => (isMentionQuery ? [] : getTypeaheadSuggestions(effectiveLiveQuery, 4)),
    [effectiveLiveQuery, isMentionQuery],
  );
  const trilingualHint = useMemo(
    () => (isMentionQuery ? null : getTrilingualEquivalent(effectiveLiveQuery)),
    [effectiveLiveQuery, isMentionQuery],
  );
  const verseShortcut = useMemo(
    () =>
      parseVerseShortcut(
        activeScope ? `${activeScope.id} ${scopeInfo.scopedSearchQuery}` : query,
      ),
    [activeScope, scopeInfo.scopedSearchQuery, query],
  );

  const isActionQuery = trimmed.startsWith('>') || trimmed.startsWith('/');
  const actionFilter = isActionQuery ? trimmed.slice(1).trim().toLowerCase() : '';
  const matchingActions = useMemo(() => {
    if (!isActionQuery) return [];
    if (!actionFilter) return SACRED_ACTIONS;
    return SACRED_ACTIONS.filter(
      (a) =>
        a.command.toLowerCase().includes(actionFilter) ||
        a.slash.toLowerCase().includes(actionFilter) ||
        a.title.toLowerCase().includes(actionFilter) ||
        a.titleHi.toLowerCase().includes(actionFilter)
    );
  }, [isActionQuery, actionFilter]);

  useEffect(() => {
    if (!isOpen || chaptersReady) return;
    let cancelled = false;
    ensureChapterIndex().then(() => {
      if (!cancelled && isChapterIndexLoaded()) setChaptersReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, chaptersReady]);

  useEffect(() => {
    if (!isOpen || coreReady) return;
    let cancelled = false;
    ensureCoreIndex().then(() => {
      if (!cancelled && isCoreIndexLoaded()) setCoreReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, coreReady]);

  const scriptureHint = deferredScopeInfo.activeScope?.shard || coreScriptureHint(effectiveTrimmed);
  useEffect(() => {
    if (!coreReady || !scriptureHint || scriptureHint === shardToken) return;
    let cancelled = false;
    fetch(`${BASE_PATH}/search/shards/${scriptureHint}.json`)
      .then((res) => (res.ok ? (res.json() as Promise<SearchShardFile>) : null))
      .then((data) => {
        if (cancelled || !data) return;
        loadSearchShard(data);
        setShardToken(scriptureHint);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [coreReady, scriptureHint, shardToken]);

  // Verse text: loaded when the dialog opens, retried when "Try again" resets the state to idle.
  // No cancel-on-cleanup here: setting 'loading' re-runs this effect, and a cleanup flag would
  // swallow the 'ready' that follows, leaving search stuck on "Loading verse text…".
  useEffect(() => {
    if (!isOpen || verseState !== 'idle') return;
    setVerseState('loading');
    ensureVerseIndex()
      .then(() => setVerseState('ready'))
      .catch((err) => {
        console.warn('[search] verse index unavailable:', err);
        setVerseState('error');
      });
  }, [isOpen, verseState]);

  // Keep the sheet above the keyboard when it resizes only the visual viewport.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const viewport = window.visualViewport;
    if (!isOpen || !dialog || !viewport) return;
    const fitViewport = () => {
      dialog.style.setProperty('--search-viewport-height', `${viewport.height}px`);
      dialog.style.setProperty('--search-viewport-top', `${viewport.offsetTop}px`);
    };
    fitViewport();
    viewport.addEventListener('resize', fitViewport);
    viewport.addEventListener('scroll', fitViewport);
    return () => {
      viewport.removeEventListener('resize', fitViewport);
      viewport.removeEventListener('scroll', fitViewport);
    };
  }, [isOpen]);

  // Animate from the hero field on desktop and from the bottom on phones.
  useLayoutEffect(() => {
    const panel = windowRef.current;
    if (!isOpen || !panel || reduce || typeof panel.animate !== 'function') return;

    const isSheet = window.matchMedia('(width < 40rem)').matches;
    const target = panel.getBoundingClientRect();
    const origin = anchor?.isConnected ? anchor.getBoundingClientRect() : null;
    const fromHero = !isSheet && origin && origin.width > 0 && origin.height > 0 && target.width > 0
      && origin.top >= 0 && origin.bottom <= window.innerHeight;
    const start = fromHero
      ? {
          transform: `translate(${origin.left - target.left}px, ${origin.top - target.top}px) scaleX(${origin.width / target.width})`,
          clipPath: `inset(0 0 calc(100% - ${origin.height}px) 0 round 16px)`,
          opacity: 0.8,
        }
      : { transform: isSheet ? 'translateY(36px)' : 'translateY(-12px)', opacity: 0 };
    const end = fromHero
      ? { transform: 'none', clipPath: 'inset(0 round 28px)', opacity: 1 }
      : { transform: 'none', opacity: 1 };
    const animation = panel.animate([start, end], {
      duration: fromHero ? 300 : 220,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    });
    return () => animation.cancel();
  }, [isOpen, reduce, anchor]);

  // Capture the opener before moving focus into the dialog and return focus cleanly on dismiss.
  useEffect(() => {
    if (!isOpen) return;
    const active = document.activeElement instanceof HTMLElement && document.activeElement !== document.body
      ? document.activeElement
      : null;
    const opener = anchor ?? active;
    return () => {
      if (opener && opener !== document.body && opener.isConnected) {
        requestAnimationFrame(() => opener.focus({ preventScroll: true }));
      }
    };
  }, [isOpen, anchor]);

  // Reset and focus on open.
  useEffect(() => {
    if (!isOpen) return;
    setQuery(initialQuery);
    setSelectedGroup(null);
    setSelectedIndex(-1);
    inputRef.current?.focus({ preventScroll: true });
    const t = setTimeout(() => {
      const input = inputRef.current;
      if (!input) return;
      input.focus({ preventScroll: true });
      input.setSelectionRange(input.value.length, input.value.length);
    }, 40);
    return () => clearTimeout(t);
  }, [isOpen, initialQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const verseReady = verseState === 'ready';
  const result = useMemo(() => {
    if (!effectiveTrimmed || isActionQuery || isMentionQuery) return null;
    const activeDeferredScope = deferredScopeInfo.activeScope;
    const raw = searchWithIntent(effectiveTrimmed, {
      group: activeDeferredScope ? null : selectedGroup,
      limit: activeDeferredScope ? RESULT_LIMIT * 3 : RESULT_LIMIT,
    });
    if (!activeDeferredScope) return raw;
    const scopedItems = raw.results.filter((r) => activeDeferredScope.matchHref(r.href));
    const groupCounts: Partial<Record<SearchResultGroup, number>> = {};
    for (const item of scopedItems) {
      groupCounts[item.group] = (groupCounts[item.group] ?? 0) + 1;
    }
    const filteredByGroup = selectedGroup
      ? scopedItems.filter((r) => r.group === selectedGroup)
      : scopedItems;
    return {
      ...raw,
      results: filteredByGroup.slice(0, RESULT_LIMIT),
      totalMatches: scopedItems.length,
      groupCounts,
    };
    // The indexes arrive after the dialog opens; searching again when they do fills in verses and chapters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveTrimmed, isActionQuery, isMentionQuery, deferredScopeInfo.activeScope, selectedGroup, chaptersReady, verseReady, coreReady, shardToken]);

  // Results in the order they are shown (by group), so the arrow keys follow what the eye sees.
  const display = useMemo(() => {
    if (!result) return [] as SearchResultItem[];
    return SEARCH_GROUPS.flatMap((g) => result.results.filter((r) => r.group === g.id));
  }, [result]);

  const activeListMeta = useMemo(() => {
    if (isMentionQuery && matchingScopes.length > 0) {
      return {
        mode: 'mention' as const,
        listboxId: `${listboxId}-mentions`,
        optionPrefix: 'search-mention-',
        length: matchingScopes.length,
      };
    }
    if (isActionQuery && matchingActions.length > 0) {
      return {
        mode: 'action' as const,
        listboxId: `${listboxId}-actions`,
        optionPrefix: 'search-action-',
        length: matchingActions.length,
      };
    }
    if (!isMentionQuery && !isActionQuery && display.length > 0) {
      return {
        mode: 'results' as const,
        listboxId,
        optionPrefix: 'search-item-',
        length: display.length,
      };
    }
    return null;
  }, [isMentionQuery, matchingScopes.length, isActionQuery, matchingActions.length, display.length, listboxId]);

  useEffect(() => {
    setSelectedIndex(-1);
  }, [display, query]);

  useEffect(() => {
    if (!isOpen || !activeListMeta || selectedIndex < 0) return;
    document.getElementById(`${activeListMeta.optionPrefix}${selectedIndex}`)?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex, isOpen, activeListMeta]);

  const remember = useCallback(
    (text: string) => {
      const clean = text.trim();
      if (!clean) return;
      setRecent((prev) => [clean, ...(Array.isArray(prev) ? prev : []).filter((r) => r !== clean)].slice(0, MAX_RECENT));
    },
    [setRecent],
  );

  const runSearch = (text: string) => {
    setQuery(text);
    setSelectedIndex(-1);
    remember(text);
    inputRef.current?.focus();
  };

  const openFromKeyboard = (item: SearchResultItem) => {
    remember(query);
    onClose();
    router.push(item.href);
  };

  useLayoutEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229 || e.defaultPrevented) return;
      // Escape must close the dialog even before its animated panel ref is ready.
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const win = windowRef.current;
      if (!win) return;
      const focusable = Array.from(
        win.querySelectorAll<HTMLElement>(
          'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const outside = !win.contains(active);
      if (e.shiftKey && (active === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const applyScopeSelection = (scope: ScriptureScopeItem) => {
    const stash = scopeStashRef.current;
    scopeStashRef.current = '';
    setQuery(stash ? `${scope.token} ${stash}` : `${scope.token} `);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  // The @ button is the tappable path into scoping for touch users who never see
  // the keyboard hints: text already typed is stashed and re-attached on selection.
  const openScopeMenu = () => {
    if (activeScope) {
      inputRef.current?.focus();
      return;
    }
    if (!query.trimStart().startsWith('@')) {
      scopeStashRef.current = scopeInfo.scopedSearchQuery.trim() || query.trim();
      setQuery('@');
    }
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  const toggleVoiceInput = () => {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return;
    recognitionRef.current?.abort();
    const rec = new Ctor();
    const lang = document.documentElement.getAttribute('data-ui-lang');
    rec.lang = lang === 'hindi' || lang === 'sanskrit' ? 'hi-IN' : 'en-IN';
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (e) => {
      let transcript = '';
      for (let i = 0; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript;
      }
      const text = transcript.trim();
      if (!text) return;
      setQuery(activeScope ? `${activeScope.token} ${text}` : text);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    rec.start();
    setListening(true);
    inputRef.current?.focus();
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Enter and arrows while a Hindi/Devanagari IME is composing pick a candidate; they must not navigate.
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;

    // Tab advances focus per WAI-ARIA unless completing an @scripture mention.
    if (e.key === 'Tab' && isMentionQuery && matchingScopes.length > 0 && !e.shiftKey) {
      e.preventDefault();
      const chosen = matchingScopes[selectedIndex >= 0 ? selectedIndex % matchingScopes.length : 0];
      if (chosen) applyScopeSelection(chosen);
      return;
    }

    // Right Arrow accepts a completion.
    if (
      e.key === 'ArrowRight' &&
      inputRef.current?.selectionStart === query.length &&
      typeaheadSuggestion?.completion &&
      typeaheadSuggestion.completion !== effectiveLiveQuery
    ) {
      e.preventDefault();
      setQuery(
        activeScope
          ? `${activeScope.token} ${typeaheadSuggestion.completion}`
          : typeaheadSuggestion.completion,
      );
      return;
    }

    if (e.key === 'ArrowDown') {
      if (isMentionQuery && matchingScopes.length > 0) {
        e.preventDefault();
        setSelectedIndex((i) => (i + 1) % matchingScopes.length);
        return;
      }
      if (isActionQuery && matchingActions.length > 0) {
        e.preventDefault();
        setSelectedIndex((i) => (i + 1) % matchingActions.length);
        return;
      }
      if (display.length > 0) {
        e.preventDefault();
        setSelectedIndex((i) => (i + 1) % display.length);
      }
    } else if (e.key === 'ArrowUp') {
      if (isMentionQuery && matchingScopes.length > 0) {
        e.preventDefault();
        setSelectedIndex((i) => (i < 0 ? matchingScopes.length - 1 : (i - 1 + matchingScopes.length) % matchingScopes.length));
        return;
      }
      if (isActionQuery && matchingActions.length > 0) {
        e.preventDefault();
        setSelectedIndex((i) => i < 0 ? matchingActions.length - 1 : (i - 1 + matchingActions.length) % matchingActions.length);
        return;
      }
      if (display.length > 0) {
        e.preventDefault();
        setSelectedIndex((i) => i < 0 ? display.length - 1 : (i - 1 + display.length) % display.length);
      }
    } else if (e.key === 'Home' && display.length > 0 && e.ctrlKey) {
      e.preventDefault();
      setSelectedIndex(0);
    } else if (e.key === 'End' && display.length > 0 && e.ctrlKey) {
      e.preventDefault();
      setSelectedIndex(display.length - 1);
    } else if (e.key === 'Enter') {
      if (isMentionQuery && matchingScopes.length > 0) {
        e.preventDefault();
        const chosen = matchingScopes[selectedIndex >= 0 ? selectedIndex % matchingScopes.length : 0];
        if (chosen) applyScopeSelection(chosen);
        return;
      }
      if (isActionQuery && matchingActions.length > 0) {
        e.preventDefault();
        const action = matchingActions[selectedIndex >= 0 ? selectedIndex % matchingActions.length : 0] || matchingActions[0];
        action.run(onClose, router, cycleTheme);
        return;
      }
      if (verseShortcut) {
        e.preventDefault();
        remember(query);
        onClose();
        router.push(verseShortcut.href);
        return;
      }
      if (activeScope && !effectiveTrimmed) {
        e.preventDefault();
        onClose();
        router.push(activeScope.href);
        return;
      }
      // An explicitly arrow-selected result takes priority over a predictive jump.
      if (typeaheadSuggestion?.directHref && selectedIndex < 0) {
        e.preventDefault();
        remember(query);
        onClose();
        router.push(typeaheadSuggestion.directHref);
        return;
      }
      if (display[selectedIndex] || (display.length > 0 && selectedIndex < 0)) {
        e.preventDefault();
        openFromKeyboard(display[selectedIndex] || display[0]);
      } else if (effectiveTrimmed) {
        remember(query);
      }
    }
  };

  const studyTopics = useMemo(
    () =>
      getSearchThemes()
        .slice(0, 6)
        .map((t, i) => ({ name: t.name, nameHi: t.nameHi, blurb: t.topic.shortDescEn, tint: TOPIC_TINTS[i % TOPIC_TINTS.length] })),
    [],
  );

  const counts = result?.groupCounts ?? {};
  // Counts are computed before group filtering; keep facets when a filter has zero hits.
  const allCategoryMatches = Object.values(counts).reduce((n, c) => n + (c ?? 0), 0);
  const shownGroups = SEARCH_GROUPS.filter((g) => (counts[g.id] ?? 0) > 0);
  const suggestion = result?.suggestion && result.suggestion.toLowerCase() !== trimmed.toLowerCase() ? result.suggestion : null;
  const verseLoading = verseState === 'loading' || verseState === 'idle';
  // Nothing found yet, but the verse text (the largest index, so the last to arrive) is still
  // on its way: say so rather than "No results".
  const waitingForIndex = !!result && result.totalMatches === 0 && verseLoading && isOnline !== false && !(selectedGroup && allCategoryMatches > 0);

  // What a screen reader hears; it follows the deferred query, so it does not chatter on every keystroke.
  const announcement = !trimmed
    ? 'Search is ready. Type to search scriptures, verses, topics and practices.'
    : isStale || waitingForIndex
      ? 'Searching…'
      : result && result.totalMatches > 0
        ? `${result.totalMatches} result${result.totalMatches === 1 ? '' : 's'} for ${trimmed}. ${shownGroups
            .map((g) => `${counts[g.id]} ${g.label}`)
            .join(', ')}.${verseLoading ? ' Verse text is still loading.' : ''}`
        : `No results for ${trimmed}.${suggestion ? ` Did you mean ${suggestion}?` : ''}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          key="global-search"
          ref={dialogRef}
          className="fluid-search-dialog fixed inset-0 z-50 flex items-end justify-center sm:items-start sm:p-6 md:p-12"
          role="dialog"
          aria-modal="true"
          aria-label="Global Search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.18 }}
            className="fluid-search-scrim fixed inset-0 bg-black/45 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.15 }}
            ref={windowRef}
            drag="y"
            dragListener={false}
            dragControls={sheetDragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.45 }}
            dragMomentum={false}
            onDragEnd={(_e, info) => {
              if (info.offset.y > 96 || info.velocity.y > 480) onClose();
            }}
            className="fluid-search-panel liquid-glass relative z-10 flex max-h-[88dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-panel shadow-2xl sm:rounded-panel"
          >
            {/* Mobile grab handle: pull down to dismiss the sheet */}
            <div
              aria-hidden="true"
              onPointerDown={(e) => sheetDragControls.start(e)}
              className="flex min-h-[24px] shrink-0 cursor-grab touch-none items-start justify-center pt-2 active:cursor-grabbing sm:hidden"
            >
              <span className="h-1 w-10 rounded-full bg-label-tertiary/40" />
            </div>

            {/* Search box */}
            <div className="relative flex items-center border-b border-separator px-4 py-3 sm:px-6">
              <Search className={`mr-3.5 h-5 w-5 shrink-0 ${isStale ? 'animate-pulse text-amber-500' : 'text-tint'}`} aria-hidden="true" />
              
              <div className="relative flex min-h-[44px] min-w-0 flex-1 items-center">
                {/* Ghost text overlay for real-time typeahead */}
                {typeaheadSuggestion?.suffix ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center overflow-hidden text-base font-normal sm:text-title-2 select-none"
                  >
                    <span className="invisible whitespace-pre">{query}</span>
                    <span className="text-label-tertiary/60 whitespace-pre">{typeaheadSuggestion.suffix}</span>
                    <span className="ml-2.5 hidden sm:inline-flex items-center gap-1 rounded border border-separator/80 bg-fill-quaternary px-1.5 py-0.5 text-[10px] font-mono font-medium text-label-secondary shadow-2xs">
                      →
                    </span>
                  </div>
                ) : null}

                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKeyDown}
                  placeholder={placeholder}
                  aria-label="Search scriptures, verses, topics and practices"
                  aria-describedby={statusId}
                  className="relative z-1 min-h-[44px] w-full bg-transparent text-base font-normal text-label-primary outline-none placeholder:text-label-tertiary sm:text-title-2"
                  role="combobox"
                  aria-expanded={activeListMeta !== null}
                  aria-autocomplete="list"
                  aria-controls={activeListMeta?.listboxId}
                  aria-activedescendant={
                    activeListMeta && selectedIndex >= 0
                      ? `${activeListMeta.optionPrefix}${selectedIndex}`
                      : undefined
                  }
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  enterKeyHint="search"
                />
              </div>
              <div className="ml-2 flex shrink-0 items-center gap-2">
                {isOnline === false && (
                  <span className="inline-flex items-center gap-1 rounded-pill border border-amber-600/30 bg-amber-500/10 px-2.5 py-0.5 text-caption font-medium text-amber-900 dark:text-amber-200">
                    <WifiOff className="h-3 w-3" aria-hidden="true" />
                    <span className="hidden sm:inline">Offline</span>
                  </span>
                )}
                {!activeScope && (
                  <button
                    type="button"
                    onClick={openScopeMenu}
                    className="focus-ring flex h-11 w-11 items-center justify-center rounded-control text-label-tertiary hover:bg-fill-quaternary hover:text-tint transition"
                    aria-label="Scope by scripture / शास्त्र-सीमा चुनें"
                    title="Scope by scripture (@)"
                  >
                    <AtSign className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                {speechSupported && (
                  <button
                    type="button"
                    onClick={toggleVoiceInput}
                    aria-pressed={listening}
                    className={`focus-ring flex h-11 w-11 items-center justify-center rounded-control transition ${
                      listening
                        ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 animate-pulse'
                        : 'text-label-tertiary hover:bg-fill-quaternary hover:text-tint'
                    }`}
                    aria-label={listening ? 'Stop voice input / सुनना बन्द करें' : 'Voice search / बोलकर खोजें'}
                    title={listening ? 'Stop voice input' : 'Voice search'}
                  >
                    <Mic className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                {query ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        inputRef.current?.focus();
                      }}
                      className="focus-ring flex h-11 w-11 items-center justify-center rounded-control text-label-tertiary hover:bg-fill-quaternary hover:text-label-primary transition"
                      aria-label="Clear search"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="focus-ring inline-flex min-h-[44px] items-center rounded-control px-2.5 text-footnote font-semibold text-tint hover:bg-fill-quaternary transition sm:hidden"
                      aria-label="Close search"
                    >
                      बन्द करें
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={onClose}
                      className="focus-ring inline-flex min-h-[44px] items-center rounded-control px-2.5 text-footnote font-semibold text-tint hover:bg-fill-quaternary transition sm:hidden"
                      aria-label="Close search"
                    >
                      बन्द करें
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="focus-ring hidden min-h-[32px] rounded-control border border-separator bg-fill-quaternary px-2 text-caption font-mono font-medium text-label-secondary hover:text-label-primary hover:bg-fill-tertiary transition sm:inline-block"
                      aria-label="Close search"
                    >
                      ESC
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Filters: which group of results to show */}
            {result && allCategoryMatches > 0 && (
              <div role="group" aria-label="Show results from" className="scroll-fade-x flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-separator bg-surface-canvas/60 py-2 pl-4 text-footnote">
                <button
                  type="button"
                  aria-pressed={selectedGroup === null}
                  onClick={() => setSelectedGroup(null)}
                  className={`focus-ring inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-pill px-3.5 text-footnote font-semibold transition ${
                    selectedGroup === null
                      ? 'bg-tint text-on-tint shadow-xs'
                      : 'border border-separator bg-surface-raised text-label-secondary hover:bg-fill-quaternary hover:text-label-primary'
                  }`}
                >
                  All ({allCategoryMatches})
                </button>
                {shownGroups.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={selectedGroup === g.id}
                    onClick={() => setSelectedGroup((prev) => (prev === g.id ? null : g.id))}
                    className={`focus-ring inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-pill px-3.5 text-footnote font-semibold transition ${
                      selectedGroup === g.id
                        ? 'bg-tint text-on-tint shadow-xs'
                        : 'border border-separator bg-surface-raised text-label-secondary hover:bg-fill-quaternary hover:text-label-primary'
                    }`}
                  >
                    {groupIcon(g.id)}
                    <span>
                      <span lang="hi" className="font-devanagari">{g.hindiLabel}</span> · {g.label}
                    </span>
                    <span className="font-mono text-caption opacity-80">{counts[g.id]}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Notices: offline, loading, load failure, did-you-mean */}
            {isOnline === false && (
              <div role="status" className="flex items-start gap-2 border-b border-amber-600/20 bg-amber-500/10 px-4 py-2.5 text-footnote text-amber-950 dark:text-amber-100">
                <WifiOff className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>
                  <strong className="font-semibold">You are offline.</strong>{' '}
                  {verseReady
                    ? 'Search still works: verse text has already been downloaded.'
                    : 'Titles, topics and references still work, but verse text could not be loaded. It will load when you reconnect.'}
                </p>
              </div>
            )}
            {isOnline && verseState === 'error' && (
              <div role="alert" className="flex items-center justify-between gap-3 border-b border-rose-600/20 bg-rose-500/10 px-4 py-2.5 text-footnote text-rose-950 dark:text-rose-100">
                <p>Sorry, the verse text didn’t load, so for now results show titles, topics and references only.</p>
                <button
                  type="button"
                  onClick={() => setVerseState('idle')}
                  className="focus-ring inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-pill bg-rose-600 px-3.5 text-footnote font-semibold text-white hover:bg-rose-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Try again
                </button>
              </div>
            )}
            {suggestion && (
              <div className="flex items-center justify-between gap-3 border-b border-separator bg-tint-fill px-4 py-2.5 text-footnote text-label-primary">
                <p className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-tint" aria-hidden="true" />
                  <span>
                    Did you mean <strong className="font-semibold underline underline-offset-2">{suggestion}</strong>?
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => runSearch(suggestion)}
                  className="focus-ring min-h-[44px] shrink-0 rounded-pill bg-tint px-3.5 text-footnote font-semibold text-on-tint hover:opacity-90"
                >
                  Search this instead
                </button>
              </div>
            )}
            {result?.intentNote && (
              <p role="status" className="border-b border-separator bg-tint-fill px-4 py-2 text-footnote text-label-primary">
                {result.intentNote}
              </p>
            )}
            {!suggestion && result?.isTypoCorrected && result.totalMatches > 0 && (
              <p role="status" className="border-b border-separator bg-surface-canvas/60 px-4 py-2 text-footnote text-label-secondary">
                No exact match, so these are the closest to your spelling.
              </p>
            )}

            {/* Screen-reader announcements */}
            <div id={statusId} role="status" aria-live="polite" className="sr-only">
              {announcement}
            </div>

            {/* Trilingual Alignment Vocabulary Hint */}
            {trilingualHint && (
              <div className="flex items-center gap-2 border-b border-separator/60 bg-tint-fill/25 px-4 py-2 sm:px-6 text-footnote text-label-secondary">
                <span className="font-semibold text-label-primary font-devanagari text-subhead">{trilingualHint.devanagari}</span>
                <span className="text-label-tertiary">·</span>
                <span className="italic font-serif text-label-secondary">{trilingualHint.iast}</span>
                <span className="text-label-tertiary hidden sm:inline">—</span>
                <span className="text-label-tertiary truncate hidden sm:inline">{trilingualHint.english}</span>
                {trilingualHint.meaning && (
                  <span className="ml-auto hidden md:inline text-[11px] text-label-tertiary italic truncate max-w-xs">
                    {trilingualHint.meaning}
                  </span>
                )}
              </div>
            )}

            {/* Pinned Direct Verse Shortcut Banner */}
            {verseShortcut && (
              <div className="border-b border-saffron-500/40 bg-gradient-to-r from-saffron-500/20 via-amber-500/10 to-transparent px-4 py-3 sm:px-6">
                <button
                  type="button"
                  onClick={() => {
                    remember(query);
                    onClose();
                    router.push(verseShortcut.href);
                  }}
                  className="group flex min-h-[48px] w-full items-center justify-between gap-3 text-left focus:outline-none cursor-pointer active:scale-[0.99] transition-transform"
                  aria-label={`Direct Verse Navigation to ${verseShortcut.scriptureTitle} Chapter ${verseShortcut.chapter} Verse ${verseShortcut.verse}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron-700 text-white shadow-sm font-bold text-sm">
                      {verseShortcut.chapter}.{verseShortcut.verse}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-saffron-800 dark:text-saffron-300">
                        <span data-bi="en" className="uppercase tracking-wider">Direct Verse Jump</span>
                        <span data-bi="sep" aria-hidden="true">·</span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">त्वरित श्लोक दर्शन</span>
                      </div>
                      <p className="truncate text-sm sm:text-base font-bold text-label-primary group-hover:text-saffron-700 dark:group-hover:text-saffron-300 transition">
                        {verseShortcut.scriptureTitleHi} · अध्याय {verseShortcut.chapter}, श्लोक {verseShortcut.verse}
                      </p>
                      <p className="truncate text-xs text-label-secondary">
                        {verseShortcut.scriptureTitle} · Chapter {verseShortcut.chapter}, Verse {verseShortcut.verse}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-xs font-semibold text-saffron-700 dark:text-saffron-300">
                    <span className="hidden sm:inline">श्लोक खोलें</span>
                    <kbd className="rounded-lg border border-saffron-500/50 bg-saffron-500/15 px-2.5 py-1 font-mono text-xs shadow-xs text-saffron-800 dark:text-saffron-200">
                      Enter ↵
                    </kbd>
                  </div>
                </button>
              </div>
            )}

            {/* Direct Jump Hero Banner */}
            {typeaheadSuggestion?.directHref && typeaheadSuggestion.directHref !== verseShortcut?.href && (
              <div className="border-b border-separator/80 bg-gradient-to-r from-saffron-500/15 via-amber-500/8 to-transparent px-4 py-2.5 sm:px-6">
                <button
                  type="button"
                  onClick={() => {
                    remember(query);
                    onClose();
                    router.push(typeaheadSuggestion.directHref!);
                  }}
                  className="group flex min-h-[44px] w-full items-center justify-between gap-3 text-left focus:outline-none cursor-pointer active:scale-[0.99] transition-transform"
                  aria-label={`Instant Jump to ${typeaheadSuggestion.label}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-saffron-500/20 text-base shadow-2xs">
                      {typeaheadSuggestion.badge || '⚡'}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-saffron-800 dark:text-saffron-300">
                          <span data-bi="en" className="uppercase tracking-wider">Instant Jump</span>
                          <span data-bi="sep" aria-hidden="true">·</span>
                          <span lang="hi" data-bi="hi" className="font-devanagari">त्वरित प्रवेश</span>
                        </span>
                        <span className="rounded-full bg-saffron-100 dark:bg-saffron-900/50 px-2 py-0.5 text-[10px] font-semibold text-saffron-800 dark:text-saffron-300">
                          {typeaheadSuggestion.category}
                        </span>
                      </div>
                      <p className="truncate text-xs sm:text-sm font-semibold text-label-primary group-hover:text-saffron-700 dark:group-hover:text-saffron-300 transition">
                        {typeaheadSuggestion.label}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-saffron-700 dark:text-saffron-400">
                    <span className="hidden sm:inline">सीधे पढ़ें</span>
                    <kbd className="rounded border border-saffron-500/40 bg-saffron-500/10 px-2 py-1 font-mono text-[11px] shadow-2xs">
                      Enter ↵
                    </kbd>
                  </div>
                </button>
              </div>
            )}

            {/* Quick-Pick Suggestions Horizontal Pill Row */}
            {quickPickSuggestions.length > 1 && !isActionQuery && (
              <div className="flex shrink-0 items-center gap-2 overflow-x-auto no-scrollbar border-b border-separator/60 bg-surface-canvas/60 px-4 py-2 sm:px-6">
                <span className="text-[11px] font-medium text-label-tertiary shrink-0 mr-0.5">सुझाव · Quick:</span>
                {quickPickSuggestions.map((item, idx) => (
                  <button
                    key={`${item.directHref || item.completion}-${idx}`}
                    type="button"
                    onClick={() => {
                      if (item.directHref) {
                        remember(query);
                        onClose();
                        router.push(item.directHref);
                      } else {
                        setQuery(item.completion);
                      }
                    }}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-chip border border-separator/80 bg-surface-raised px-3 py-1.5 text-caption font-medium text-label-secondary hover:border-tint hover:text-label-primary active:scale-[0.97] transition-all cursor-pointer shadow-2xs"
                  >
                    <span className="text-xs">{item.badge || '✨'}</span>
                    <span className="max-w-[160px] truncate">{item.label}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Active @scripture Scope Pill Bar */}
            {activeScope && (
              <div className="flex items-center justify-between gap-2 border-b border-separator/80 bg-tint-fill/35 px-4 py-2 sm:px-6 text-footnote">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-sm" aria-hidden="true">{activeScope.badge}</span>
                  <span className="font-mono text-caption font-bold text-tint">{activeScope.token}</span>
                  <span className="truncate font-medium text-label-primary">
                    <span lang="hi" className="font-devanagari">{activeScope.titleHi}</span> · {activeScope.titleEn}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuery(scopeInfo.scopedSearchQuery);
                    inputRef.current?.focus();
                  }}
                  className="focus-ring inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-pill border border-separator bg-surface-raised px-3 text-caption font-semibold text-label-secondary hover:text-label-primary"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  <span>Clear scope</span>
                </button>
              </div>
            )}

            {/* Body */}
            <div
              role="region"
              aria-label="Search results and suggestions"
              tabIndex={0}
              className="focus-ring min-h-0 flex-1 overflow-y-auto p-3 sm:p-5"
            >
              {isMentionQuery ? (
                <div className="space-y-3 py-1">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="flex items-center gap-1.5 text-footnote font-semibold text-tint">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        <span data-bi="en">Scope Search by Scripture (@)</span>
                        <span data-bi="sep"> · </span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">शास्त्र-सीमा चुनें</span>
                      </span>
                    </h3>
                    <span className="text-caption font-mono text-label-tertiary">↑↓ · Tab / Enter</span>
                  </div>
                  {matchingScopes.length === 0 ? (
                    <p className="p-4 text-center text-subhead text-label-secondary">
                      No scripture scope matches &ldquo;@{scopeInfo.mentionMenuQuery}&rdquo;. Try <code className="text-tint">@gita</code>, <code className="text-tint">@ashtavakra</code>, or <code className="text-tint">@upanishads</code>.
                    </p>
                  ) : (
                    <ul id={`${listboxId}-mentions`} role="listbox" aria-label="Scope search by scripture" className="grid gap-2 sm:grid-cols-2">
                      {matchingScopes.map((scope, idx) => {
                        const highlighted = selectedIndex >= 0 && idx === selectedIndex % matchingScopes.length;
                        return (
                          <li key={scope.id} role="presentation">
                            <button
                              id={`search-mention-${idx}`}
                              type="button"
                              role="option"
                              aria-selected={highlighted}
                              onClick={() => applyScopeSelection(scope)}
                              onMouseMove={() => {
                                if (selectedIndex !== idx) setSelectedIndex(idx);
                              }}
                              className={`focus-ring w-full min-h-[44px] text-left p-3 rounded-card border transition flex items-center justify-between gap-3 ${
                                highlighted
                                  ? 'border-tint/60 bg-tint-fill ring-1 ring-tint/30'
                                  : 'border-separator bg-surface-raised hover:bg-fill-quaternary'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-fill-tertiary text-xl">
                                  {scope.badge}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-subhead font-semibold text-label-primary">
                                    <span lang="hi" className="font-devanagari">{scope.titleHi}</span> · {scope.titleEn}
                                  </p>
                                  <p className="truncate text-caption text-label-secondary">{scope.subtitle}</p>
                                </div>
                              </div>
                              <span className="shrink-0 rounded-control border border-separator bg-fill-quaternary px-2 py-1 font-mono text-caption font-semibold text-tint">
                                {scope.token}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ) : isActionQuery ? (
                <div className="space-y-3 py-1">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="flex items-center gap-1.5 text-footnote font-semibold text-tint">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span><span data-bi="en">Sacred Commands (/ or &gt;)</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">पवित्र क्रियाएँ</span></span>
                    </h3>
                    <span className="text-caption font-mono text-label-tertiary">Use ↑↓ and Enter</span>
                  </div>
                  {matchingActions.length === 0 ? (
                    <p className="p-4 text-center text-subhead text-label-secondary">
                      No commands match &ldquo;{actionFilter}&rdquo; yet. Try <code className="text-tint">/gita</code>, <code className="text-tint">/panchang</code>, <code className="text-tint">/sadhana</code>, or <code className="text-tint">/meditation</code>.
                    </p>
                  ) : (
                    <ul id={`${listboxId}-actions`} role="listbox" aria-label="Sacred commands" className="grid gap-2">
                      {matchingActions.map((action, idx) => {
                        const highlighted = selectedIndex >= 0 && idx === selectedIndex % matchingActions.length;
                        return (
                        <li key={action.id} role="presentation">
                          <button
                            id={`search-action-${idx}`}
                            type="button"
                            role="option"
                            aria-selected={highlighted}
                            onClick={() => action.run(onClose, router, cycleTheme)}
                            onMouseMove={() => {
                              if (selectedIndex !== idx) setSelectedIndex(idx);
                            }}
                            className={`focus-ring w-full min-h-[44px] text-left p-3.5 rounded-card border transition flex items-center justify-between gap-3 ${
                              highlighted
                                ? 'border-tint/60 bg-tint-fill ring-1 ring-tint/30'
                                : 'border-separator bg-surface-raised hover:bg-fill-quaternary'
                            }`}
                          >
                            <div className="flex min-w-0 flex-1 items-center gap-3">
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-fill-tertiary text-2xl">
                                {action.icon}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-subhead font-semibold text-label-primary">{action.title}</p>
                                <p className="truncate text-caption text-label-secondary">{action.titleHi} · {action.subtitle}</p>
                              </div>
                            </div>
                            <span className="shrink-0 rounded-control border border-separator bg-fill-quaternary px-2 py-1 font-mono text-caption font-semibold text-tint">
                              {action.slash}
                            </span>
                          </button>
                        </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ) : activeScope && !effectiveTrimmed ? (
                <div className="space-y-4 py-2">
                  <div className="rounded-card border border-separator bg-surface-raised p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-caption font-mono font-bold text-tint">{activeScope.token} · Active Scripture Scope</p>
                      <h3 className="text-title-3 font-semibold text-label-primary">
                        <span data-bi="en">{activeScope.titleEn}</span>
                        <span data-bi="sep" aria-hidden="true"> · </span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">{activeScope.titleHi}</span>
                      </h3>
                      <p className="text-footnote text-label-secondary">
                        Type any verse number, Sanskrit word, or Hindi/English theme to search solely within {activeScope.titleEn}.
                      </p>
                    </div>
                    <Link
                      href={activeScope.href}
                      onClick={onClose}
                      className="apple-pill shrink-0 min-h-[44px] px-4"
                    >
                      <span>Open {activeScope.titleEn}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="space-y-2 px-1">
                    <p className="text-caption font-semibold text-label-secondary">Try scoped queries:</p>
                    <div className="flex flex-wrap gap-2">
                      {activeScope.sampleQueries.map((sq) => (
                        <button
                          key={sq}
                          type="button"
                          onClick={() => runSearch(sq)}
                          className="focus-ring inline-flex min-h-[44px] items-center rounded-pill border border-separator bg-surface-raised px-3.5 text-footnote font-medium text-label-primary hover:border-tint/40 hover:bg-fill-quaternary transition"
                        >
                          {sq}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : !trimmed ? (
                <div className="space-y-6 py-1">
                  {/* Sacred Quick Actions row */}
                  <section aria-label="Sacred Quick Actions">
                    <div className="mb-2 flex items-center justify-between px-1">
                      <h3 className="flex items-center gap-1.5 text-footnote font-semibold text-tint">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span data-bi="en">Quick Commands</span>
                        <span data-bi="sep" aria-hidden="true">·</span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">पवित्र क्रियाएँ</span>
                        <code className="rounded border border-separator bg-fill-quaternary px-1.5 py-0.5 font-mono text-[11px] text-label-secondary">/</code>
                      </h3>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {SACRED_ACTIONS.slice(0, 8).map((a) => (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => a.run(onClose, router, cycleTheme)}
                          title={a.title}
                          className="focus-ring flex min-h-[44px] items-center gap-2 p-2 rounded-card border border-separator bg-surface-raised hover:bg-fill-quaternary hover:border-tint/40 active:scale-[0.97] text-left transition sm:gap-2.5 sm:p-2.5"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-control bg-fill-tertiary text-base">
                            {a.icon}
                          </span>
                          <span className="truncate text-caption font-medium text-label-primary sm:text-footnote">{a.shortTitle}</span>
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* @ Scripture Scope Quick-Picks */}
                  <section aria-label="Scope by Scripture">
                    <div className="mb-2 flex items-center justify-between px-1">
                      <h3 className="flex items-center gap-1.5 text-footnote font-semibold text-label-secondary">
                        <Compass className="h-3.5 w-3.5 text-tint" aria-hidden="true" />
                        <span data-bi="en">Scope by Scripture</span>
                        <span data-bi="sep" aria-hidden="true">·</span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">शास्त्र-सीमा</span>
                        <code className="rounded border border-separator bg-fill-quaternary px-1.5 py-0.5 font-mono text-[11px] text-label-secondary">@</code>
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {SCRIPTURE_SCOPES.map((scope) => (
                        <button
                          key={scope.id}
                          type="button"
                          onClick={() => applyScopeSelection(scope)}
                          className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border border-separator bg-surface-raised px-3.5 text-footnote font-medium text-label-primary hover:border-tint/40 hover:bg-fill-quaternary transition"
                        >
                          <span aria-hidden="true">{scope.badge}</span>
                          <span className="font-mono text-caption text-tint">{scope.token}</span>
                          <span lang="hi" className="font-devanagari text-caption text-label-secondary">{scope.titleHi}</span>
                        </button>
                      ))}
                    </div>
                  </section>

                  {recent.length > 0 && (
                    <section aria-labelledby={`${listboxId}-recent`}>
                      <div className="mb-2 flex items-center justify-between px-1">
                        <h3 id={`${listboxId}-recent`} className="flex items-center gap-1.5 text-footnote font-semibold text-label-secondary">
                          <Clock className="h-3.5 w-3.5 text-tint" aria-hidden="true" />
                          <span data-bi="en">Recent searches</span>
                          <span data-bi="sep" aria-hidden="true">·</span>
                          <span lang="hi" data-bi="hi" className="font-devanagari">हाल की खोज</span>
                        </h3>
                        <button
                          type="button"
                          onClick={() => setRecent([])}
                          className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-pill px-3 text-caption font-medium text-label-tertiary hover:text-rose-600 hover:bg-fill-quaternary transition"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Clear history
                        </button>
                      </div>
                      <ul className="flex flex-wrap gap-2">
                        {recent.map((item) => (
                          <li key={item}>
                            <button
                              type="button"
                              onClick={() => runSearch(item)}
                              className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border border-separator bg-surface-raised px-3.5 text-footnote text-label-primary hover:border-tint/40 hover:bg-fill-quaternary transition"
                            >
                              <Clock className="h-3.5 w-3.5 text-label-tertiary" aria-hidden="true" />
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  <section aria-labelledby={`${listboxId}-suggested`}>
                    <h3 id={`${listboxId}-suggested`} className="mb-2 flex items-center gap-1.5 px-1 text-footnote font-semibold text-label-secondary">
                      <Sparkles className="h-3.5 w-3.5 text-tint" aria-hidden="true" />
                      <span data-bi="en">Try searching</span>
                      <span data-bi="sep" aria-hidden="true">·</span>
                      <span lang="hi" data-bi="hi" className="font-devanagari">सुझाई खोज</span>
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {SUGGESTED_SEARCHES.map((s) => (
                        <li key={s.query}>
                          <button
                            type="button"
                            onClick={() => runSearch(s.query)}
                            className="focus-ring inline-flex min-h-[44px] items-center rounded-pill border border-separator bg-surface-raised px-3.5 text-footnote font-medium text-label-primary hover:border-tint/40 hover:bg-fill-quaternary active:scale-[0.97] transition"
                          >
                            {s.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section aria-labelledby={`${listboxId}-topics`}>
                    <h3 id={`${listboxId}-topics`} className="mb-2 flex items-center gap-1.5 px-1 text-footnote font-semibold text-label-secondary">
                      <Flame className="h-3.5 w-3.5 text-tint" aria-hidden="true" />
                      <span data-bi="en">Study topics</span>
                      <span data-bi="sep" aria-hidden="true">·</span>
                      <span lang="hi" data-bi="hi" className="font-devanagari">अध्ययन विषय</span>
                    </h3>
                    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {studyTopics.map((t) => (
                        <li key={t.name}>
                          <button
                            type="button"
                            onClick={() => runSearch(t.name)}
                            className={`focus-ring flex min-h-[64px] w-full flex-col items-start rounded-card border p-3 text-left transition hover:shadow-sm ${t.tint}`}
                          >
                            <span className="text-subhead font-semibold text-label-primary">
                              {t.name} <span lang="hi" className="font-devanagari text-caption font-normal text-label-secondary">· {t.nameHi}</span>
                            </span>
                            <span className="mt-0.5 line-clamp-2 text-caption text-label-secondary">{t.blurb}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              ) : null}

              {effectiveTrimmed && result && result.totalMatches > 0 && verseLoading && isOnline && (
                <div role="status" className="mb-3 flex items-center gap-2 rounded-card border border-separator bg-surface-raised/70 px-3 py-2 text-footnote text-label-secondary">
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-tint border-t-transparent" aria-hidden="true" />
                  Loading verse text… verse results will appear in a moment.
                </div>
              )}

              {effectiveTrimmed && waitingForIndex && (
                <div className="flex flex-col items-center gap-3 px-3 py-12 text-center text-subhead text-label-secondary">
                  <span className="h-6 w-6 animate-spin rounded-full border-2 border-tint border-t-transparent" aria-hidden="true" />
                  <p>
                    <span lang="hi" className="font-devanagari">खोज रहे हैं…</span> · Searching the verses…
                  </p>
                </div>
              )}

              {effectiveTrimmed && result && result.totalMatches === 0 && !waitingForIndex && (
                <div className="px-3 py-10 text-center">
                  {selectedGroup && allCategoryMatches > 0 && (
                    <div role="status" className="mx-auto mb-5 max-w-lg rounded-card border border-tint/25 bg-tint-fill p-4 text-footnote text-label-primary">
                      <p><strong>No matches in this category.</strong> {allCategoryMatches} matching items are available elsewhere.</p>
                      <button type="button" onClick={() => setSelectedGroup(null)} className="focus-ring mt-2 inline-flex min-h-[44px] items-center rounded-pill border border-tint/40 bg-surface-raised px-4 font-semibold text-tint hover:bg-fill-quaternary">
                        Show all results
                      </button>
                    </div>
                  )}
                  <HelpCircle className="mx-auto mb-3 h-10 w-10 text-label-tertiary" aria-hidden="true" />
                  <h3 className="text-title-3 font-semibold text-label-primary">
                    <span data-bi="en">{selectedGroup ? 'Nothing in this category' : 'Nothing found'} for “{effectiveTrimmed}”</span>
                    <span data-bi="sep" aria-hidden="true"> · </span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">कोई परिणाम नहीं मिला</span>
                  </h3>
                  <ul className="mx-auto mt-3 max-w-md space-y-1 text-left text-footnote text-label-secondary">
                    <li>• You could try part of the verse in Devanagari or Roman letters (“karmanye vadhikaraste”).</li>
                    <li>• Try a reference such as “Gita 2.47” or “@gita कर्म”.</li>
                    <li>• Try one idea: “fear”, “anger”, “meaning of life”, “भय”.</li>
                  </ul>
                  <ul className="mx-auto mt-5 flex max-w-lg flex-wrap justify-center gap-2">
                    {SUGGESTED_SEARCHES.slice(0, 5).map((s) => (
                      <li key={s.query}>
                        <button
                          type="button"
                          onClick={() => runSearch(s.query)}
                          className="focus-ring inline-flex min-h-[44px] items-center rounded-pill border border-separator bg-surface-raised px-3.5 text-footnote font-medium text-label-primary hover:border-tint/40 hover:bg-fill-quaternary transition"
                        >
                          {s.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link
                      href={`/scriptures/?q=${encodeURIComponent(effectiveTrimmed)}`}
                      onClick={onClose}
                      className="apple-pill min-h-[44px] px-5"
                    >
                      Browse the library <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/wisdom-for-life/"
                      onClick={onClose}
                      className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border border-separator bg-surface-raised px-5 text-subhead font-medium text-label-primary hover:bg-fill-quaternary transition"
                    >
                      Wisdom for Life topics
                    </Link>
                  </div>
                </div>
              )}

              {effectiveTrimmed && result && result.totalMatches > 0 && (
                <div id={listboxId} role="listbox" aria-label="Search results" className="space-y-6">
                  {SEARCH_GROUPS.map((group) => {
                    const items = display.filter((r) => r.group === group.id);
                    if (items.length === 0) return null;
                    const headingId = `${listboxId}-${group.id}`;
                    return (
                      <div key={group.id} role="group" aria-label={`${group.hindiLabel}. ${group.label}`} className="space-y-1.5">
                        <div aria-hidden="true" className="flex items-center justify-between border-b border-separator px-1 pb-1.5">
                          <h3 id={headingId} className="flex items-center gap-2 text-footnote font-semibold text-label-secondary">
                            {groupIcon(group.id)}
                            <span data-bi="en">{group.label}</span>
                            <span data-bi="sep" aria-hidden="true">·</span>
                            <span lang="hi" data-bi="hi" className="font-devanagari">{group.hindiLabel}</span>
                          </h3>
                          <span className="font-mono text-caption text-label-tertiary">{items.length}</span>
                        </div>

                        {items.map((item) => {
                          const index = display.indexOf(item);
                          const selected = index === selectedIndex;
                          const style = matchedTextStyle(item);
                          const matched = item.matchingText || item.title;
                          const showSubtitle = item.subtitle && item.subtitle !== item.reference && item.subtitle !== matched;
                          const reviewStatus = reviewStatusForHref(item.href, REVIEW_RECORDS);
                          return (
                            <Link
                              key={item.id}
                              id={`search-item-${index}`}
                              href={item.href}
                              role="option"
                              aria-selected={selected}
                              aria-label={`${item.reference ?? item.title}. ${item.matchReason}. ${item.languageLabel}. ${reviewStatus}.`}
                              tabIndex={-1}
                              onClick={() => {
                                remember(query);
                                onClose();
                              }}
                              onMouseMove={() => {
                                if (!selected) setSelectedIndex(index);
                              }}
                              className={`search-result-in group relative isolate block rounded-card border px-3.5 py-2.5 transition-colors sm:px-4 sm:py-3 ${
                                selected
                                  ? 'border-tint/60 bg-tint-fill ring-1 ring-tint/30'
                                  : 'border-separator bg-surface-raised hover:border-tint/40 hover:bg-fill-quaternary'
                              }`}
                              style={{ animationDelay: `${Math.min(index, 8) * 25}ms` }}
                            >
                              {/* One highlight layer shared by every result, so the selection glides between them. */}
                              {selected && (
                                <motion.span
                                  layoutId="search-selection"
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 -z-10 rounded-card bg-tint-fill shadow-xs ring-1 ring-tint/40"
                                  transition={reduce ? { duration: 0 } : SPRINGS.settle}
                                />
                              )}
                              {/* The reference and the matched text lead; why it matched, its language and its
                                  review state follow as one quiet line, so a phone shows several results at once. */}
                              <div className="mb-1 flex items-center justify-between gap-2">
                                <span className="font-mono text-caption font-bold text-tint">
                                  {item.reference ?? item.groupLabel}
                                </span>
                                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-tint opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 group-aria-selected:opacity-100" aria-hidden="true" />
                              </div>

                              <p lang={style.lang} className={`line-clamp-2 whitespace-pre-line ${style.className}`}>
                                <Highlighted text={matched} query={effectiveTrimmed} />
                              </p>
                              {showSubtitle && <p className="mt-0.5 text-caption text-label-secondary">{item.subtitle}</p>}

                              {item.translationExcerpt && item.translationExcerpt !== matched && (
                                <p className="mt-1 line-clamp-2 text-footnote leading-relaxed text-label-secondary">
                                  <span className="sr-only">Translation: </span>
                                  <span lang={isDevanagariText(item.translationExcerpt) ? 'hi' : 'en'} className={isDevanagariText(item.translationExcerpt) ? 'font-devanagari leading-[1.8]' : ''}>
                                    <Highlighted text={item.translationExcerpt} query={effectiveTrimmed} />
                                  </span>
                                  {item.translationIsAi && (
                                    <span className="ml-2 rounded-pill border border-violet-500/30 bg-violet-500/10 px-1.5 py-px text-[10px] font-semibold text-violet-900 dark:text-violet-200" title={STUDY_TRANSLATION_SHORT.detail}>{STUDY_TRANSLATION_SHORT.en}</span>
                                  )}
                                </p>
                              )}

                              {item.group === 'verse' && item.commentaryExcerpt && item.matchedField === 'explanation' && (
                                <p className="mt-1 line-clamp-2 text-footnote leading-relaxed text-label-secondary">
                                  <span className="mr-1 font-semibold">Explanation:</span>
                                  <Highlighted text={item.commentaryExcerpt} query={effectiveTrimmed} />
                                  {item.aiDrafted && (
                                    <span className="ml-2 rounded-pill border border-violet-500/30 bg-violet-500/10 px-1.5 py-px text-[10px] font-semibold text-violet-900 dark:text-violet-200" title={EDITORIAL_DRAFT_LABEL.detail}>{EDITORIAL_DRAFT_LABEL.en}</span>
                                  )}
                                </p>
                              )}

                              <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-caption text-label-tertiary">
                                <span className={`font-medium ${reasonClass(item.matchReason)}`}>{item.matchReason}</span>
                                <span aria-hidden="true">·</span>
                                <span>{item.languageLabel}</span>
                                <span aria-hidden="true">·</span>
                                <span className={reviewStatus.startsWith('Reviewed') ? 'font-medium text-emerald-800 dark:text-emerald-300' : undefined}>{reviewStatus}</span>
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer: keys and count */}
            <div className="flex items-center justify-between border-t border-separator bg-surface-canvas/60 px-4 py-2.5 text-caption text-label-tertiary">
              <div className="hidden items-center gap-3.5 sm:flex">
                <span className="flex items-center gap-1"><kbd className="rounded-control border border-separator bg-surface-raised px-1.5 py-0.5 font-mono text-[10px] text-label-secondary shadow-xs">↑↓</kbd> Navigate</span>
                <span className="flex items-center gap-1"><kbd className="rounded-control border border-separator bg-surface-raised px-1.5 py-0.5 font-mono text-[10px] text-label-secondary shadow-xs">↵</kbd> Open</span>
                <span className="flex items-center gap-1"><kbd className="rounded-control border border-separator bg-surface-raised px-1.5 py-0.5 font-mono text-[10px] text-label-secondary shadow-xs">/</kbd> Commands</span>
                <span className="flex items-center gap-1"><kbd className="rounded-control border border-separator bg-surface-raised px-1.5 py-0.5 font-mono text-[10px] text-label-secondary shadow-xs">@</kbd> Scripture</span>
                <span className="flex items-center gap-1"><kbd className="rounded-control border border-separator bg-surface-raised px-1.5 py-0.5 font-mono text-[10px] text-label-secondary shadow-xs">Esc</kbd> Close</span>
              </div>
              <span className="ml-auto font-medium text-label-secondary">
                {waitingForIndex ? 'Searching…' : result ? `${result.totalMatches} result${result.totalMatches === 1 ? '' : 's'}${result.totalMatches > RESULT_LIMIT ? ` · top ${RESULT_LIMIT}` : ''}` : 'Dharma Granth search'}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
