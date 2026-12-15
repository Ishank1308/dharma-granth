'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from '@/app/components/SiteLink';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PageHeader } from '@/app/components/apple/PageHeader';
import { PageCover } from '@/app/components/PagePhoto';
import { useAccessibleModal } from '@/lib/useAccessibleModal';
import { PujaMode } from '@/app/components/puja/PujaMode';
import { PujaModeButton } from '@/app/components/puja/PujaModeLauncher';
import { rituals, type Ritual } from '@/data/rituals';
import {
  X,
  BookOpen,
  Sparkles,
  MapPin,
  Lightbulb,
  HandHeart,
  AlertTriangle,
  ListChecks,
  Search,
  Share2,
  Check,
  Copy,
  RotateCcw,
} from 'lucide-react';

type RitualCategory = 'all' | 'daily' | 'temple' | 'homa' | 'sacred-forms';

const CATEGORY_MAP: Record<string, Exclude<RitualCategory, 'all'>> = {
  puja: 'daily',
  arati: 'daily',
  prasada: 'daily',
  darshana: 'temple',
  abhisheka: 'temple',
  parikrama: 'temple',
  'temple-architecture': 'temple',
  'murti-puja': 'temple',
  homa: 'homa',
  samskara: 'homa',
  mantra: 'sacred-forms',
  mudra: 'sacred-forms',
  yantra: 'sacred-forms',
};

const CATEGORIES: Array<{ id: RitualCategory; labelHi: string; labelEn: string }> = [
  { id: 'all', labelHi: 'सभी अनुष्ठान', labelEn: 'All' },
  { id: 'daily', labelHi: 'दैनिक पूजा', labelEn: 'Daily Puja' },
  { id: 'temple', labelHi: 'मन्दिर व दर्शन', labelEn: 'Temple & Darshan' },
  { id: 'homa', labelHi: 'हवन व संस्कार', labelEn: 'Homa & Samskara' },
  { id: 'sacred-forms', labelHi: 'मन्त्र, मुद्रा व यन्त्र', labelEn: 'Sacred Forms' },
];

export default function RitualsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // Puja mode opens over the page, not inside the detail dialog, so the two dialogs never
  // compete for Escape and focus. Closing it brings the ritual's detail back.
  // It opens only after the dialog has finished closing, so the dialog's scroll lock and focus
  // return are undone before Puja mode takes its own.
  const [pujaId, setPujaId] = useState<string | null>(null);
  const pendingPuja = useRef<string | null>(null);
  const [category, setCategory] = useState<RitualCategory>('all');
  const [query, setQuery] = useState('');
  const [progressByRitual, setProgressByRitual] = useState<Record<string, number>>({});

  // Sync per-ritual checklist progress whenever the modal opens/closes or another tab updates storage.
  useEffect(() => {
    const readProgress = () => {
      const next: Record<string, number> = {};
      try {
        for (const r of rituals) {
          if (!r.steps?.length) continue;
          const raw = window.localStorage.getItem(`dharma.ritual.checklist.${r.id}`);
          if (!raw) continue;
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            const count = parsed.filter((n): n is number => typeof n === 'number').length;
            if (count > 0) next[r.id] = Math.min(count, r.steps.length);
          }
        }
      } catch {
        // Ignore storage restrictions
      }
      setProgressByRitual(next);
    };

    readProgress();
    window.addEventListener('storage', readProgress);
    return () => window.removeEventListener('storage', readProgress);
  }, [selectedId]);

  // Support shareable ?ritual=<id> or #<id> links on client mount without breaking static export
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromQuery = params.get('ritual');
      const fromHash = window.location.hash.replace(/^#/, '');
      const candidate = fromQuery || fromHash;
      if (candidate && rituals.some((r) => r.id === candidate)) {
        setSelectedId(candidate);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSelectRitual = (id: string | null) => {
    setSelectedId(id);
    try {
      const url = new URL(window.location.href);
      if (id) url.searchParams.set('ritual', id);
      else url.searchParams.delete('ritual');
      window.history.replaceState(null, '', url.toString());
    } catch {
      // ignore
    }
  };

  const filteredRituals = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rituals.filter((r) => {
      if (category !== 'all') {
        const cat = CATEGORY_MAP[r.id] ?? 'daily';
        if (cat !== category) return false;
      }
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.sanskrit.toLowerCase().includes(q) ||
        r.transliteration.toLowerCase().includes(q) ||
        r.shortDesc.toLowerCase().includes(q) ||
        r.meaning.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  // Per-category totals for the chip count badges (independent of the search query).
  const categoryCounts = useMemo(() => {
    const counts: Record<RitualCategory, number> = { all: rituals.length, daily: 0, temple: 0, homa: 0, 'sacred-forms': 0 };
    for (const r of rituals) counts[CATEGORY_MAP[r.id] ?? 'daily'] += 1;
    return counts;
  }, []);
  const reduceMotion = useReducedMotion();

  const selected = rituals.find((r) => r.id === selectedId) ?? null;
  const pujaRitual = rituals.find((r) => r.id === pujaId) ?? null;

  return (
    <main className="min-h-screen bg-dharma-bg text-dharma-text">
      <PageHeader
        eyebrow="Āgama & Saṃskāra"
        eyebrowHi="आगम एवं संस्कार"
        title="Temple & Ritual Explainer"
        cover={<PageCover photo="deity-ganesha" />}
        titleHi="मंदिर एवं अनुष्ठान विवरण"
        width="wide"
        lead={
          <>
            <span lang="hi" className="font-devanagari block">
              {rituals.length} प्रमुख वैदिक व मन्दिर अनुष्ठानों का सरल शास्त्रीय परिचय — पूजा, आरती, अभिषेक, दर्शन, होम, संस्कार, मन्त्र, मुद्रा, यन्त्र और परिक्रमा का अर्थ, प्रतीकवाद तथा व्यावहारिक शिष्टाचार।
            </span>
            <span className="mt-1.5 block text-subhead">
              Clear explanations of {rituals.length} core Hindu temple and household practices — their scriptural roots, symbolism, regional diversity, etiquette, and initiation guidance.
            </span>
          </>
        }
      />

      {/* Featured Upakarma Deep-Dive Guide */}
      <section className="mx-auto max-w-wide px-gutter pt-4 pb-6">
        <Link
          href="/rituals/upakarma/"
          className="focus-ring apple-card group block rounded-card border border-saffron-500/35 bg-gradient-to-r from-amber-500/10 via-saffron-500/5 to-dharma-card p-5 sm:p-6 shadow-xs hover:border-saffron-500 transition-all"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-saffron-500/15 text-saffron-800 dark:text-saffron-300 font-semibold text-xs">
                <span data-bi="en">Featured Vedic Manual</span>
                <span data-bi="sep" aria-hidden="true">·</span>
                <span lang="hi" data-bi="hi" className="font-devanagari">विशेष वैदिक दर्शिका</span>
              </span>
              <h2 className="text-title-3 font-serif font-bold text-dharma-text group-hover:text-dharma-saffron transition">
                <span data-bi="en">Upakarma Guide</span>
                <span data-bi="sep" aria-hidden="true"> (</span>
                <span lang="hi" data-bi="hi" className="font-devanagari">श्रावणी उपाकर्म एवं यज्ञोपवीत संस्कार विधान</span>
                <span data-bi="sep" aria-hidden="true">)</span>
              </h2>
              <p lang="hi" className="font-devanagari text-xs sm:text-sm text-dharma-muted max-w-2xl leading-relaxed">
                कामोऽकार्षीत् प्रायश्चित्त जप (108 आवर्तन), ब्रह्म-यज्ञ, नूतन जनेऊ धारण-विसर्जन मन्त्र और 9 तन्तुओं का रहस्य।
              </p>
            </div>
            <div className="shrink-0 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-saffron-500/30 bg-saffron-500/10 pl-4 pr-1.5 py-1.5 text-xs font-bold text-saffron-800 dark:text-saffron-300 transition-colors duration-standard ease-standard group-hover:border-saffron-600 group-hover:bg-saffron-700 group-hover:text-white">
              <span lang="hi">सम्पूर्ण विधान देखें</span>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-saffron-500/15 transition-transform duration-standard ease-standard group-hover:translate-x-0.5 group-hover:bg-white/20"
              >
                &rarr;
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* Search & Category Filter Bar */}
      <section aria-label="अनुष्ठान खोज व श्रेणी" className="mx-auto max-w-wide px-gutter pb-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="अनुष्ठान श्रेणियाँ (Ritual categories)"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.id)}
                  className={`focus-ring relative isolate inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-fast ease-standard ${
                    active
                      ? 'border-saffron-700 text-white'
                      : 'glass-pill text-dharma-muted hover:border-saffron-400 hover:text-dharma-text'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ritual-category-pill"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-saffron-700 shadow-xs"
                      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span data-bi="en">{cat.labelEn}</span>
                  <span data-bi="sep" aria-hidden="true" className="opacity-60">·</span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">{cat.labelHi}</span>
                  <span
                    aria-hidden="true"
                    className={`ml-0.5 inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-caption-2 font-bold tabular-nums leading-none transition-colors duration-fast ${
                      active ? 'bg-white/20 text-white' : 'bg-dharma-bg text-dharma-muted'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dharma-muted" aria-hidden="true" />
            <input
              id="rituals-search"
              name="rituals-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="पूजा, आरती, हवन खोजें…"
              aria-label="अनुष्ठान खोजें (Search rituals)"
              className="glass-pill focus-ring min-h-[44px] w-full rounded-full border border-dharma-border bg-dharma-card pl-10 pr-12 py-2 text-sm text-dharma-text placeholder:text-dharma-muted"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="खोज साफ़ करें"
                className="focus-ring absolute right-1 top-1/2 -translate-y-1/2 flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-dharma-muted hover:text-dharma-text"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <p aria-live="polite" className="mt-3 flex items-center gap-2 text-xs text-dharma-muted">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-dharma-saffron" />
          <span lang="hi" className="font-devanagari">
            <span className="font-semibold tabular-nums text-dharma-text">{filteredRituals.length}</span> अनुष्ठान दिख रहे हैं
            {query.trim() ? <> · “{query.trim()}”</> : null}
          </span>
        </p>
      </section>

      {/* Ritual Grid */}
      <section className="mx-auto max-w-wide px-gutter pb-20">
        {filteredRituals.length === 0 ? (
          <div className="glass-card rounded-card border p-8 text-center">
            <p lang="hi" className="font-devanagari text-base font-semibold text-dharma-text">
              इस खोज से मेल खाता कोई अनुष्ठान नहीं मिला।
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="focus-ring mt-3 inline-flex min-h-[44px] items-center rounded-full border border-dharma-border bg-dharma-bg px-4 py-2 text-xs font-semibold text-dharma-saffron hover:underline"
            >
              <span lang="hi" className="font-devanagari">सभी {rituals.length} अनुष्ठान दिखाएँ</span>
            </button>
          </div>
        ) : (
          <div className="reveal-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRituals.map((ritual) => (
              <button
                type="button"
                key={ritual.id}
                onClick={() => handleSelectRitual(ritual.id)}
                className="focus-ring apple-card group relative isolate flex flex-col justify-between overflow-hidden rounded-card border border-dharma-border bg-dharma-card p-6 text-left hover:-translate-y-0.5 hover:border-saffron-500/50 hover:shadow-raised transition-all duration-standard ease-standard motion-reduce:hover:translate-y-0"
              >
                {/* Soft corner glow that blooms on hover (Dribbble-style ambient tint) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-16 -top-16 -z-10 h-40 w-40 rounded-full bg-gradient-to-br ${ritual.gradient} opacity-0 blur-3xl transition-opacity duration-base ease-standard group-hover:opacity-25`}
                />
                <div>
                  <div className={`absolute top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r ${ritual.gradient} transition-[height] duration-standard group-hover:h-1.5`} />
                  <div className="flex items-start gap-4 mb-3">
                    <div
                      className={`w-13 h-13 min-w-[52px] min-h-[52px] rounded-2xl bg-gradient-to-br ${ritual.gradient} flex items-center justify-center text-2xl shrink-0 shadow-xs ring-1 ring-inset ring-white/25 transition-transform duration-standard ease-standard group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transform-none`}
                      aria-hidden="true"
                    >
                      {ritual.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-serif font-bold text-dharma-text group-hover:text-dharma-saffron transition">
                        {ritual.name}
                      </h3>
                      <p lang="hi" className="font-devanagari text-sm text-saffron-700 dark:text-saffron-300 font-semibold">
                        {ritual.sanskrit}
                      </p>
                    </div>
                  </div>
                  <p lang="hi" className="font-devanagari text-sm text-dharma-muted leading-relaxed mb-4">
                    {ritual.shortDesc}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-dharma-border/60">
                  {ritual.steps && ritual.steps.length > 0 && !ritual.requiresInitiation && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <div className="inline-flex items-center gap-1.5 text-xs text-saffron-800 dark:text-saffron-200 bg-saffron-500/10 border border-saffron-500/30 rounded-lg px-2.5 py-1">
                        <ListChecks className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span lang="hi" className="font-devanagari font-semibold">पूजा मोड · {ritual.steps.length} चरण</span>
                      </div>
                      {(progressByRitual[ritual.id] ?? 0) > 0 && (
                        <div className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/35 rounded-lg px-2 py-1 tabular-nums">
                          <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span lang="hi" className="font-devanagari">
                            {progressByRitual[ritual.id]} / {ritual.steps.length} पूर्ण
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                  {ritual.requiresInitiation && (
                    <div className="inline-flex items-center gap-1.5 text-xs text-amber-800 dark:text-amber-200 bg-amber-500/10 border border-amber-500/30 rounded-lg px-2.5 py-1">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                      <span lang="hi" className="font-devanagari font-semibold">दीक्षा/निर्देशन आवश्यक</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-xs">
                    <span className="italic text-dharma-muted">{ritual.transliteration}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-saffron-700 dark:text-saffron-300">
                      <span lang="hi" className="font-devanagari">विवरण देखें</span>
                      <span
                        aria-hidden="true"
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-saffron-500/30 transition-all duration-standard ease-standard group-hover:translate-x-0.5 group-hover:border-saffron-700 group-hover:bg-saffron-700 group-hover:text-white"
                      >
                        &rarr;
                      </span>
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Accessible Detail Modal */}
      <AnimatePresence
        onExitComplete={() => {
          if (pendingPuja.current) {
            setPujaId(pendingPuja.current);
            pendingPuja.current = null;
          }
        }}
      >
        {selected && (
          <RitualDetail
            ritual={selected}
            onClose={() => handleSelectRitual(null)}
            onStartPuja={() => {
              pendingPuja.current = selected.id;
              setSelectedId(null);
            }}
          />
        )}
      </AnimatePresence>

      {pujaRitual?.steps && pujaRitual.steps.length > 0 && (
        <PujaMode
          title={pujaRitual.sanskrit}
          titleEn={pujaRitual.name}
          steps={pujaRitual.steps}
          storageKey={`ritual:${pujaRitual.id}`}
          onClose={() => {
            setPujaId(null);
            setSelectedId(pujaRitual.id);
          }}
        />
      )}
    </main>
  );
}

function RitualDetail({ ritual, onClose, onStartPuja }: { ritual: Ritual; onClose: () => void; onStartPuja: () => void }) {
  const reduce = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedSteps, setCopiedSteps] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const copiedTimerRef = useRef<number | null>(null);
  const stepsCopyTimerRef = useRef<number | null>(null);
  const checklistKey = `dharma.ritual.checklist.${ritual.id}`;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(checklistKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCheckedSteps(parsed.filter((n): n is number => typeof n === 'number'));
        }
      } else {
        setCheckedSteps([]);
      }
    } catch {
      setCheckedSteps([]);
    }
  }, [checklistKey]);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) window.clearTimeout(copiedTimerRef.current);
      if (stepsCopyTimerRef.current !== null) window.clearTimeout(stepsCopyTimerRef.current);
    };
  }, []);

  const dialogRef = useRef<HTMLDivElement>(null);
  useAccessibleModal(true, dialogRef, onClose, closeBtnRef);

  // Reading progress for the scrollable body — a thin bar under the coloured header.
  const [progress, setProgress] = useState(0);
  const handleBodyScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    setProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
  };

  const handleCopyLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('ritual', ritual.id);
      await navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      if (copiedTimerRef.current !== null) window.clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // ignore
    }
  };

  const toggleStepDone = (idx: number) => {
    setCheckedSteps((prev) => {
      const next = prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx].sort((a, b) => a - b);
      try {
        window.localStorage.setItem(checklistKey, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const resetChecklist = () => {
    setCheckedSteps([]);
    try {
      window.localStorage.removeItem(checklistKey);
    } catch {
      // ignore
    }
  };

  const handleCopySteps = async () => {
    if (!ritual.steps?.length) return;
    const text = [
      `${ritual.name} · ${ritual.sanskrit}`,
      '',
      ...ritual.steps.map((step, i) => `${i + 1}. ${step}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSteps(true);
      if (stepsCopyTimerRef.current !== null) window.clearTimeout(stepsCopyTimerRef.current);
      stepsCopyTimerRef.current = window.setTimeout(() => setCopiedSteps(false), 2000);
    } catch {
      // ignore
    }
  };

  const jumpToSection = (sectionId: string) => {
    const target = dialogRef.current?.querySelector<HTMLElement>(`#${sectionId}`);
    target?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const jumpLinks = [
    { id: 'ritual-sec-meaning', hi: 'अर्थ' },
    { id: 'ritual-sec-basis', hi: 'शास्त्रीय आधार' },
    { id: 'ritual-sec-symbolism', hi: 'प्रतीकवाद' },
    { id: 'ritual-sec-regional', hi: 'क्षेत्रीय विविधता' },
    { id: 'ritual-sec-etiquette', hi: 'शिष्टाचार' },
    ...(ritual.steps && ritual.steps.length > 0 ? [{ id: 'ritual-sec-steps', hi: 'विधि चरण' }] : []),
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-5 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 32 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 32 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ritual-dialog-title"
        tabIndex={-1}
        className="bg-dharma-bg text-dharma-text rounded-t-3xl sm:rounded-3xl shadow-2xl border border-dharma-border max-w-3xl w-full max-h-[92dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden pb-[env(safe-area-inset-bottom)] sm:pb-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className={`relative shrink-0 bg-gradient-to-br ${ritual.gradient} text-white px-5 pt-3 pb-5 sm:pt-5 sm:px-6`}>
          {/* Bottom-sheet grabber (visual only) on phones */}
          <div aria-hidden="true" className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/50 sm:hidden" />
          {/* Reading progress */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-black/15">
            <div className="h-full origin-left bg-white/85" style={{ transform: `scaleX(${progress})` }} />
          </div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-4 min-w-0">
              <div className="text-4xl sm:text-5xl shrink-0" aria-hidden="true">
                {ritual.icon}
              </div>
              <div className="min-w-0">
                <h2 id="ritual-dialog-title" className="text-xl sm:text-2xl font-serif font-bold">
                  {ritual.name}
                </h2>
                <p lang="hi" className="font-devanagari text-base sm:text-lg opacity-95">
                  {ritual.sanskrit}
                </p>
                <p className="text-xs sm:text-sm opacity-90 italic mt-0.5">{ritual.transliteration}</p>
              </div>
            </div>

            <div className="relative flex items-center gap-1.5 shrink-0">
              <AnimatePresence>
                {copiedLink && (
                  <motion.span
                    role="status"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-full bg-black/35 px-2.5 py-1 font-devanagari text-xs font-semibold text-white backdrop-blur-sm"
                    lang="hi"
                  >
                    लिंक कॉपी हो गया
                  </motion.span>
                )}
              </AnimatePresence>
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="अनुष्ठान लिंक कॉपी करें (Copy link)"
                title="लिंक कॉपी करें"
                className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-black/20 text-white hover:bg-black/30 transition"
              >
                {copiedLink ? <Check className="w-4 h-4" aria-hidden="true" /> : <Share2 className="w-4 h-4" aria-hidden="true" />}
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="विवरण बंद करें (Close ritual details)"
                className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-black/20 text-white hover:bg-black/30 transition"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto overscroll-contain" onScroll={handleBodyScroll}>
          {/* Quick Section Jump Pills */}
          <nav aria-label="अनुष्ठान अनुभाग · Quick section jump" className="flex flex-wrap gap-1.5">
            {jumpLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToSection(item.id)}
                className="focus-ring inline-flex min-h-[44px] items-center rounded-full border border-dharma-border bg-dharma-card px-3 text-xs font-medium text-dharma-muted transition hover:border-saffron-400 hover:text-dharma-text"
              >
                <span lang="hi" className="font-devanagari">{item.hi}</span>
              </button>
            ))}
          </nav>

          {/* Initiation Warning */}
          {ritual.requiresInitiation && ritual.initiationWarning && (
            <div className="flex items-start gap-3 bg-amber-500/10 border border-amber-500/35 rounded-2xl p-4">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold text-amber-900 dark:text-amber-200 mb-1">
                  <span data-bi="en" className="uppercase tracking-wider">Initiation Guidance</span>
                  <span data-bi="sep" aria-hidden="true"> (</span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">चेतावनी: दीक्षा/निर्देशन आवश्यक</span>
                  <span data-bi="sep" aria-hidden="true">)</span>
                </p>
                <p lang="hi" className="font-devanagari text-sm text-dharma-text leading-relaxed">
                  {ritual.initiationWarning}
                </p>
              </div>
            </div>
          )}

          <Section id="ritual-sec-meaning" icon={Sparkles} titleHi="अर्थ" titleEn="Meaning">
            <p lang="hi" className="font-devanagari text-sm text-dharma-text leading-relaxed">
              {ritual.meaning}
            </p>
          </Section>

          <Section id="ritual-sec-basis" icon={BookOpen} titleHi="शास्त्रीय एवं पारंपरिक आधार" titleEn="Scriptural Basis">
            <p lang="hi" className="font-devanagari text-sm text-dharma-text leading-relaxed">
              {ritual.scripturalBasis}
            </p>
          </Section>

          <Section id="ritual-sec-symbolism" icon={Lightbulb} titleHi="प्रतीकवाद" titleEn="Symbolism">
            <p lang="hi" className="font-devanagari text-sm text-dharma-text leading-relaxed">
              {ritual.symbolism}
            </p>
          </Section>

          <Section id="ritual-sec-regional" icon={MapPin} titleHi="क्षेत्रीय विविधता" titleEn="Regional Variations">
            <div className="grid sm:grid-cols-2 gap-3">
              {ritual.regionalVariations.map((rv, i) => (
                <div key={i} className="glass-card rounded-xl border p-3.5">
                  <p lang="hi" className="font-devanagari text-xs font-bold text-saffron-700 dark:text-saffron-300 mb-1">
                    {rv.region}
                  </p>
                  <p lang="hi" className="font-devanagari text-sm text-dharma-text leading-relaxed">
                    {rv.variation}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="ritual-sec-meaning-phil" icon={Sparkles} titleHi="दार्शनिक व्याख्या" titleEn="Philosophical Interpretation">
            <p lang="hi" className="font-devanagari text-sm text-dharma-text leading-relaxed">
              {ritual.philosophicalInterpretation}
            </p>
          </Section>

          <Section id="ritual-sec-etiquette" icon={HandHeart} titleHi="व्यावहारिक शिष्टाचार" titleEn="Practical Etiquette">
            <ul className="space-y-2">
              {ritual.practicalEtiquette.map((item, i) => (
                <li key={i} lang="hi" className="font-devanagari text-sm leading-relaxed text-dharma-text flex items-start gap-2.5">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-saffron-500/15 text-saffron-800 dark:text-saffron-300"
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Section>

          {ritual.steps && ritual.steps.length > 0 && (
            <Section id="ritual-sec-steps" icon={ListChecks} titleHi="विधि चरण" titleEn="Steps">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <PujaModeButton count={ritual.steps.length} onClick={onStartPuja} />
                <div className="flex flex-wrap items-center gap-1.5">
                  <span lang="hi" className="font-devanagari text-xs font-semibold tabular-nums text-dharma-muted">
                    {checkedSteps.length} / {ritual.steps.length} पूर्ण
                  </span>
                  {checkedSteps.length > 0 && (
                    <button
                      type="button"
                      onClick={resetChecklist}
                      className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full border border-dharma-border px-3 text-xs font-medium text-dharma-muted hover:text-dharma-text"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset</span>{' '}
                      <span lang="hi" className="font-devanagari">पुनः</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleCopySteps}
                    aria-label="विधि कॉपी करें · Copy ritual steps"
                    className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full border border-dharma-border px-3 text-xs font-medium text-dharma-muted hover:text-dharma-text"
                  >
                    {copiedSteps ? <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span lang="hi" className="font-devanagari">{copiedSteps ? 'विधि कॉपी हुई' : 'विधि कॉपी करें'}</span>
                  </button>
                </div>
              </div>
              <p role="status" aria-live="polite" className="sr-only">
                {copiedSteps ? 'विधि कॉपी हुई · Ritual steps copied' : ''}
              </p>
              <ol>
                {ritual.steps.map((step, i, arr) => {
                  const done = checkedSteps.includes(i);
                  return (
                    <li key={i} className="relative flex items-start gap-2.5 pb-2.5 last:pb-0">
                      {/* Timeline connector between step badges */}
                      {i < arr.length - 1 && (
                        <span aria-hidden="true" className="absolute left-5 top-10 bottom-0 w-px -translate-x-1/2 bg-saffron-500/25" />
                      )}
                      <button
                        type="button"
                        aria-pressed={done}
                        aria-label={`चरण ${i + 1} चिह्नित करें · Toggle step ${i + 1}`}
                        onClick={() => toggleStepDone(i)}
                        className={`focus-ring relative flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border text-xs font-bold tabular-nums transition ${
                          done
                            ? 'border-emerald-700 bg-emerald-700 text-white'
                            : 'border-saffron-500/35 bg-dharma-card text-saffron-800 hover:border-saffron-500 dark:text-saffron-300'
                        }`}
                      >
                        {done ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
                      </button>
                      <span
                        lang="hi"
                        className={`font-devanagari pt-2.5 text-sm leading-relaxed transition ${
                          done ? 'text-dharma-muted line-through' : 'text-dharma-text'
                        }`}
                      >
                        {step}
                      </span>
                    </li>
                  );
                })}
              </ol>
              <p lang="hi" className="mt-3 border-t border-dharma-border/60 pt-3 font-devanagari text-xs leading-relaxed text-dharma-muted">
                {ritual.stepsAiDrafted ? 'ये चरण सामान्य गृह-परम्परा का सार हैं। ' : ''}
                विधि परिवार, क्षेत्र और सम्प्रदाय के अनुसार बदलती है; अपनी कुल-परम्परा या आचार्य के निर्देश को प्राथमिकता दें।
              </p>
            </Section>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function Section({
  id,
  icon: Icon,
  titleHi,
  titleEn,
  children,
}: {
  id?: string;
  icon: typeof BookOpen;
  titleHi: string;
  titleEn: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="glass-card scroll-mt-4 rounded-2xl border p-4">
      <h3 className="text-xs font-bold text-dharma-muted mb-2.5 flex items-center gap-2">
        <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-saffron-500/15 ring-1 ring-inset ring-saffron-500/20">
          <Icon className="w-3.5 h-3.5 text-dharma-saffron" />
        </span>
        <span>
          {/* Letter-spacing on the Latin label only — never on Devanagari. */}
          <span data-bi="en" className="uppercase tracking-wider">{titleEn}</span>
          <span data-bi="sep" aria-hidden="true"> (</span>
          <span lang="hi" data-bi="hi" className="font-devanagari">{titleHi}</span>
          <span data-bi="sep" aria-hidden="true">)</span>
        </span>
      </h3>
      {children}
    </section>
  );
}
