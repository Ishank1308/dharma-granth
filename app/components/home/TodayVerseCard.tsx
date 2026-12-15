'use client';

import dynamic from 'next/dynamic';
import Link from '@/app/components/SiteLink';
import {
  Share2,
  Sparkles,
  Compass,
  Target,
  CheckCircle2,
  Languages,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  ScrollText,
} from 'lucide-react';
import { PadaLine } from '@/app/components/PadaLine';
import { useEffect, useId, useState, useCallback, type CSSProperties } from 'react';
import { DAILY_WISDOM_REGISTRY, type DailyWisdomItem } from '@/data/daily-wisdom-engine';
import { setDailyVerseIndex, useDailyVerseIndex } from './daily-verse-choice';
import { sanctuaryArtFor } from './HeroTodayVerse';
import { SITE_URL } from '@/lib/jsonld';
import { readHref } from '@/lib/verse-paths';
import type { vibeAttrs } from '@/lib/scripture-vibes';
import { cleanVerseField, toAsciiDigits, verseLines } from '@/lib/verse-format';
import { triggerTactileFeedback } from '@/lib/haptics-lazy';
import { recordSadhanaActivity } from '@/lib/sadhana-streak';

const PatrikaShareStudioModal = dynamic(
  () => import('@/app/components/share/PatrikaShareStudioModal').then((m) => m.PatrikaShareStudioModal),
  { ssr: false }
);

/** Cover colours for each scripture the daily pool can pick, worked out on the server (see HomeTodayVerse)
 * so the browser never loads the whole scripture catalogue to colour one card. */
export type TodayVerseVibes = Record<string, ReturnType<typeof vibeAttrs>>;

type StepTab = 'apply' | 'reflect' | 'sadhana';

const STEPS = [
  { id: 'apply', en: 'Apply', hi: 'प्रयोग', Icon: Compass, title: { en: 'Real-life application', hi: 'जीवन में प्रयोग' }, tone: 'border-dharma-saffron/30 bg-dharma-saffron/[0.07] text-dharma-saffron' },
  { id: 'reflect', en: 'Reflect', hi: 'मनन', Icon: Target, title: { en: 'Inner inquiry', hi: 'आत्म-चिन्तन प्रश्न' }, tone: 'border-amber-500/30 bg-amber-500/[0.07] text-amber-800 dark:text-amber-300' },
  { id: 'sadhana', en: 'Practise', hi: 'संकल्प', Icon: CheckCircle2, title: { en: "Today's practice", hi: 'आज का अभ्यास संकल्प' }, tone: 'border-emerald-500/30 bg-emerald-500/[0.07] text-emerald-800 dark:text-emerald-300' },
] as const satisfies ReadonlyArray<{ id: StepTab } & Record<string, unknown>>;

/**
 * `study`: the home page, where the hero card above already shows the verse (HeroTodayVerse). The
 * card then leaves the shloka out and carries the meanings, word chips and steps.
 */
export function TodayVerseCard({
  vibes = {},
  initialItem,
  study = false,
}: {
  vibes?: TodayVerseVibes;
  initialItem?: DailyWisdomItem;
  study?: boolean;
}) {
  const itemIndex = useDailyVerseIndex(initialItem);
  const [shareOpen, setShareOpen] = useState(false);
  const [showTranslit, setShowTranslit] = useState(false);
  const [activeWordIdx, setActiveWordIdx] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<StepTab>('apply');
  // On a phone the three steps wait behind one tap, so the verse and its meaning come first.
  const [stepsOpen, setStepsOpen] = useState(false);
  const stepsId = useId();
  const goToStep = (id: StepTab) => {
    triggerTactileFeedback('selection', 'softTap');
    setActiveStep(id);
  };
  const [sadhanaDone, setSadhanaDone] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const item = DAILY_WISDOM_REGISTRY[itemIndex] ?? initialItem ?? DAILY_WISDOM_REGISTRY[0];

  useEffect(() => {
    setActiveWordIdx(item.wordMeaning?.length ? 0 : null);
    try {
      const todayIso = new Date().toISOString().slice(0, 10);
      setSadhanaDone(
        Boolean(
          localStorage.getItem(`dharma.daily.sadhana.${item.id}.${todayIso}`) ||
          localStorage.getItem(`dharma.daily.challenge.${item.id}.${todayIso}`)
        )
      );
    } catch {
      setSadhanaDone(false);
    }
  }, [item.id, item.wordMeaning]);

  const showNotice = useCallback((msg: string) => {
    setToastMsg(msg);
    const timer = setTimeout(() => setToastMsg(null), 3200);
    return () => clearTimeout(timer);
  }, []);

  const handleCompleteSadhana = () => {
    triggerTactileFeedback('selection', 'softTap');
    const next = !sadhanaDone;
    setSadhanaDone(next);
    try {
      const todayIso = new Date().toISOString().slice(0, 10);
      const sadhanaKey = `dharma.daily.sadhana.${item.id}.${todayIso}`;
      const challengeKey = `dharma.daily.challenge.${item.id}.${todayIso}`;
      if (next) {
        localStorage.setItem(sadhanaKey, '1');
        localStorage.setItem(challengeKey, 'true');
        recordSadhanaActivity();
      } else {
        localStorage.removeItem(sadhanaKey);
        localStorage.removeItem(challengeKey);
      }
    } catch {}
    if (next) {
      showNotice('आज का स्वाध्याय संकल्प पूर्ण हुआ · Daily Sadhana recorded on this device');
    }
  };

  const cycleItem = (delta: number) => {
    triggerTactileFeedback('selection', 'softTap');
    setDailyVerseIndex(itemIndex + delta);
  };

  const handleShareClick = () => {
    triggerTactileFeedback('selection', 'softTap');
    setShareOpen(true);
  };

  const attrs = vibes[item.scriptureId];
  const lines = verseLines(cleanVerseField(item.sanskrit));
  const verseHref = readHref(item.scriptureId, item.chapterId, item.verseId);
  // A dotted verse number (Chandogya 6.8.7) makes the export's prefetch file name wrong (404).
  const dottedVerse = String(item.verseId).includes('.');
  const coord = String(item.verseId).includes('.') ? String(item.verseId) : `${item.chapterId}.${item.verseId}`;
  const words = item.wordMeaning ?? [];

  return (
    <section
      id={study ? 'today-verse' : undefined}
      aria-labelledby="today-verse-heading"
      className="reveal verse-card today-verse relative overflow-hidden rounded-panel border border-amber-500/30 bg-dharma-card/85 p-5 text-left shadow-raised backdrop-blur-2xl sm:p-8 lg:p-9"
      data-scripture-id={item.scriptureId}
      data-material={attrs?.['data-material']}
      style={attrs?.style}
    >
      {/* Ambient Liquid-Glass Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-radial from-dharma-saffron/15 via-amber-500/5 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-radial from-amber-500/12 via-dharma-saffron/5 to-transparent blur-2xl"
      />

      {/* Classical Manuscript Corner Accents */}
      <span aria-hidden="true" className="pointer-events-none absolute left-3 top-2.5 font-serif text-sm text-dharma-saffron/45 select-none">
        𑁍
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute right-3 top-2.5 font-serif text-sm text-dharma-saffron/45 select-none">
        𑁍
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-3 font-serif text-sm text-dharma-saffron/45 select-none">
        𑁍
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-3 font-serif text-sm text-dharma-saffron/45 select-none">
        𑁍
      </span>

      {/* Non-intrusive Personalized Sadhana Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="mb-4 flex items-center justify-between gap-2 rounded-2xl border border-emerald-500/35 bg-emerald-500/12 px-4 py-2.5 text-xs font-semibold text-emerald-900 shadow-xs backdrop-blur-md dark:text-emerald-200"
        >
          <span className="flex items-center gap-2 font-devanagari">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            {toastMsg}
          </span>
        </div>
      )}

      {/* ── Top Fluent Glass Header Bar ── */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-dharma-border/60 pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 id="today-verse-heading" className="inline-flex items-center gap-2 text-sm font-bold text-dharma-saffron">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-dharma-saffron/15 text-dharma-saffron shadow-hairline">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            {study ? (
              <>
                <span data-bi="en">Contemplate today&apos;s verse</span>
                <span data-bi="sep" aria-hidden="true">·</span>
                <span lang="hi" data-bi="hi" className="font-devanagari">आज के श्लोक पर मनन</span>
              </>
            ) : (
              <>
                <span data-bi="en">Verse of the day</span>
                <span data-bi="sep" aria-hidden="true">·</span>
                <span lang="hi" data-bi="hi" className="font-devanagari">आज का श्लोक</span>
              </>
            )}
          </h2>

          {item.theme && (
            <span className="rounded-full border border-dharma-saffron/25 bg-dharma-saffron/10 px-2.5 py-0.5 text-caption-2 font-semibold text-dharma-saffron">
              {item.theme}
            </span>
          )}

          {item.meter && (
            <span className="hidden rounded-full border border-dharma-border/70 bg-dharma-bg/65 px-2.5 py-0.5 font-serif text-caption-2 text-dharma-muted sm:inline-block">
              छन्द: {item.meter}
            </span>
          )}
        </div>

        {/* Transliteration & Coordinate Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {item.transliteration && !study && (
            <button
              type="button"
              onClick={() => {
                triggerTactileFeedback('selection', 'softTap');
                setShowTranslit((v) => !v);
              }}
              aria-pressed={showTranslit}
              className={`focus-ring tap-halo inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                showTranslit
                  ? 'border-dharma-saffron/50 bg-dharma-saffron/15 text-dharma-saffron'
                  : 'border-dharma-border/80 bg-dharma-bg/70 text-dharma-muted hover:text-dharma-text'
              }`}
            >
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              <span>IAST</span>
            </button>
          )}

          <Link
            href={verseHref}
                prefetch={dottedVerse ? false : undefined}
            className="verse-ref focus-ring tap-halo inline-flex min-h-[44px] items-center gap-1 rounded-full border border-dharma-saffron/30 bg-dharma-saffron/12 px-3.5 py-2 text-xs font-semibold tabular-nums text-dharma-text hover:border-dharma-saffron"
            aria-label={`${item.scriptureTitle} ${item.chapterId}.${item.verseId}`}
          >
            <span>{item.scriptureTitle}</span>
            <span>{item.chapterId}.{item.verseId}</span>
          </Link>
        </div>
      </div>

      {/* ── Asymmetric 12-Column Bento Layout (Zero Left/Right Wasted Space) ── */}
      <div className="relative z-10 mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN (7 cols): Sacred Sanskrit Folio, Interactive Padaccheda & Bilingual Meanings */}
        <div className={`flex flex-col gap-5 lg:col-span-7 ${study ? 'justify-start' : 'justify-between'}`}>
          {/* Sacred Sanskrit Manuscript Sanctuary (on the home page the hero card shows the verse) */}
          {!study && (
          <div className="verse-folio relative isolate flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-amber-300/30 bg-sanctuary-ink-deep p-5 text-left text-sanctuary-cream shadow-lifted sm:min-h-[470px] sm:p-7">
            <div
              aria-hidden="true"
              data-decorative
              data-sanctuary={sanctuaryArtFor(item.scriptureId)}
              className="verse-sanctuary-art pointer-events-none absolute inset-0 -z-20 bg-cover bg-no-repeat"
              style={{
                backgroundImage: 'var(--sanctuary-photo)',
                backgroundPosition: 'var(--sanctuary-focus, 50% 24%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(14,7,3,0.12)_0%,rgba(14,7,3,0.02)_26%,rgba(14,7,3,0.46)_44%,rgba(14,7,3,0.88)_62%,rgba(12,6,2,0.96)_78%,rgba(10,4,1,0.99)_100%)]"
            />
            <span aria-hidden="true" className="cinemagraph-beam -z-10" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-amber-200/25" />

            {/* Upper architectural window */}
            <div className="relative flex min-h-[130px] items-start justify-between gap-2 sm:min-h-[165px]">
              <p
                lang="hi"
                className="inline-flex items-center rounded-full border border-amber-200/25 bg-sanctuary-panel/75 px-3 py-1 font-devanagari text-xs font-semibold text-sanctuary-parchment backdrop-blur-md sm:text-sm"
              >
                {item.scriptureTitleSanskrit || item.scriptureTitle} · {coord}
              </p>
            </div>

            {/* Lower chiaroscuro verse & frosted explanation stage */}
            <div className="relative mt-auto pt-3">
              <div className="mb-2.5 flex flex-wrap items-center gap-2 text-caption-2 font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-sanctuary-gold px-2.5 py-1 font-extrabold uppercase tracking-[0.09em] text-sanctuary-ink-on-gold shadow-xs">
                  <span data-bi="en">Verse of the day</span>
                  <span data-bi="sep" aria-hidden="true">·</span>
                  <span lang="hi" data-bi="hi" className="font-devanagari font-bold normal-case tracking-normal">
                    आज का श्लोक
                  </span>
                </span>
                <span lang="sa" className="font-devanagari text-xs font-semibold text-sanctuary-parchment">
                  अध्याय {item.chapterId}, श्लोक {item.verseId}
                </span>
              </div>

              <p lang="sa" className="shloka-text text-title-3 sm:text-title-2 font-semibold leading-[1.74] text-sanctuary-cream [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]">
                {lines.map((line, i) => (
                  <span key={i} className="verse-line block" style={{ '--i': i } as CSSProperties}>
                    {line ? <PadaLine line={line} /> : '\u00a0'}
                  </span>
                ))}
              </p>

              <span aria-hidden="true" className="verse-mark mt-2 block text-sm font-semibold text-sanctuary-gold-soft">
                ॥ {coord} ॥
              </span>

              {showTranslit && item.transliteration && (
                <p
                  lang="sa-Latn"
                  className="mt-3 whitespace-pre-line border-t border-amber-100/20 pt-3 font-serif text-xs sm:text-sm italic leading-relaxed text-sanctuary-parchment"
                >
                  {item.transliteration}
                </p>
              )}

              {(item.practicalTeachingHi || item.practicalTeaching) && (
                <div className="mt-4 rounded-xl border border-amber-200/20 bg-sanctuary-panel/82 p-3.5 shadow-hairline backdrop-blur-md">
                  <p className="inline-flex items-center gap-1.5 text-caption-2 font-bold uppercase tracking-[0.11em] text-sanctuary-gold-soft">
                    <span data-bi="en">Explanation</span>
                    <span data-bi="sep" aria-hidden="true">·</span>
                    <span lang="hi" data-bi="hi" className="font-devanagari normal-case tracking-normal">
                      संक्षिप्त व्याख्या
                    </span>
                  </p>
                  {item.practicalTeachingHi && (
                    <p lang="hi" className="mt-1 font-devanagari text-xs leading-[1.6] text-sanctuary-parchment sm:text-sm">
                      {item.practicalTeachingHi}
                    </p>
                  )}
                  {item.practicalTeaching && (
                    <p className="mt-1 text-xs leading-relaxed text-sanctuary-sand-muted">
                      {item.practicalTeaching}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
          )}

          {/* Interactive Word-by-Word (पदच्छेद) Explorer Strip */}
          {words.length > 0 && (
            <div className="rounded-2xl border border-dharma-border/75 bg-dharma-card p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-dharma-text">
                  <ScrollText className="h-3.5 w-3.5 text-dharma-saffron" aria-hidden="true" />
                  <span lang="hi" className="font-devanagari">पदच्छेद व शब्दार्थ</span>
                  <span className="font-normal text-dharma-muted">· Tap a Sanskrit word</span>
                </p>
                <span className="text-caption-2 text-dharma-muted">{words.length} padas</span>
              </div>

              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Word-by-word meanings">
                {words.map((w, idx) => {
                  const selected = activeWordIdx === idx;
                  return (
                    <button
                      key={`${w.word}-${idx}`}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        triggerTactileFeedback('selection', 'softTap');
                        setActiveWordIdx(idx);
                      }}
                      className={`focus-ring tap-halo inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs transition-all ${
                        selected
                          ? 'border-dharma-saffron bg-dharma-saffron/15 font-bold text-dharma-text shadow-2xs'
                          : 'border-dharma-border/70 bg-dharma-card/80 text-dharma-text/85 hover:border-dharma-saffron/45'
                      }`}
                    >
                      <span lang="sa" className="font-devanagari text-sm font-semibold text-dharma-saffron">
                        {w.word}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeWordIdx !== null && words[activeWordIdx] && (
                <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-dharma-saffron/25 bg-dharma-saffron/[0.07] px-3.5 py-2 text-xs">
                  <div>
                    <span lang="sa" className="font-devanagari font-bold text-dharma-text">
                      {words[activeWordIdx].word}
                    </span>
                    <span className="mx-2 text-dharma-muted">→</span>
                    <span className="font-medium text-dharma-text/90">{words[activeWordIdx].meaning}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* On the home page the verse itself is in the hero card; its Roman reading sits here. */}
          {study && item.transliteration && (
            <div className="rounded-2xl border border-dharma-border/75 bg-dharma-card p-4">
              <p className="mb-1.5 text-caption-2 font-bold text-dharma-saffron">
                <span data-bi="en" className="uppercase tracking-wider">Transliteration (IAST)</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">रोमन लिप्यंतरण</span>
              </p>
              <p lang="sa-Latn" className="whitespace-pre-line font-serif text-sm italic leading-relaxed text-dharma-text/85">
                {item.transliteration}
              </p>
            </div>
          )}

          {/* Side-by-Side Bilingual Translations (Hindi & English); on the home page they come first. */}
          <div className={`grid grid-cols-1 gap-3.5 sm:grid-cols-2${study ? ' order-first' : ''}`}>
            {item.hindi && (
              <div className="rounded-2xl border border-dharma-border/75 bg-dharma-card p-4 shadow-2xs">
                <p className="mb-1.5 text-caption-2 font-bold text-dharma-saffron">
                  <span data-bi="en" className="uppercase tracking-wider">Hindi Meaning</span>
                  <span data-bi="sep" aria-hidden="true"> · </span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">हिन्दी भावार्थ</span>
                </p>
                <p lang="hi" className="font-devanagari text-sm sm:text-subhead leading-[1.85] text-dharma-text">
                  {item.hindi}
                </p>
              </div>
            )}
            {item.translation && (
              <div className="rounded-2xl border border-dharma-border/75 bg-dharma-card p-4 shadow-2xs">
                <p className="mb-1.5 text-caption-2 font-bold uppercase tracking-wider text-dharma-saffron">
                  English Translation
                </p>
                <p className="font-serif text-sm sm:text-subhead leading-relaxed text-dharma-text">
                  {item.translation}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols): Step-by-Step Living Wisdom & Real-Life Sadhana Bento Stack */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-dharma-border/80 bg-dharma-card p-4 sm:p-5 lg:col-span-5">
          {!stepsOpen && (
            <button
              type="button"
              onClick={() => {
                triggerTactileFeedback('selection', 'softTap');
                setStepsOpen(true);
              }}
              aria-expanded={false}
              className="focus-ring flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border border-dharma-saffron/30 bg-dharma-saffron/[0.08] px-4 py-3 text-left text-sm font-semibold text-dharma-text lg:hidden"
            >
              <span>
                <span data-bi="en">Contemplate this verse in 3 steps</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">त्रि-चरणीय स्वाध्याय</span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-dharma-saffron" aria-hidden="true" />
            </button>
          )}
          <div className={stepsOpen ? undefined : 'max-lg:hidden'}>
            {/* Three steps: apply, reflect, practise. One panel shows at a time, but all three sit in
                one grid cell, so the card keeps the height of the longest and nothing below it jumps
                when a step changes. The tabs are the summary; each step ends with a way on to the next. */}
            <div className="flex items-center justify-between gap-3 border-b border-dharma-border/60 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-dharma-saffron">
                <span data-bi="en">3-step contemplation</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari normal-case">त्रि-चरणीय स्वाध्याय</span>
              </span>
              <span className="shrink-0 whitespace-nowrap text-caption-2 font-medium tabular-nums text-dharma-muted">
                {STEPS.findIndex((st) => st.id === activeStep) + 1} / 3
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Contemplation steps"
              className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border border-dharma-border/70 bg-dharma-bg/60 p-1"
            >
              {STEPS.map(({ id, hi, en, Icon }, i) => {
                const active = activeStep === id;
                return (
                  <button
                    key={id}
                    id={`${stepsId}-tab-${id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`${stepsId}-panel-${id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => goToStep(id)}
                    onKeyDown={(event) => {
                      const move = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
                      if (!move) return;
                      event.preventDefault();
                      const next = STEPS[(i + move + STEPS.length) % STEPS.length];
                      goToStep(next.id);
                      document.getElementById(`${stepsId}-tab-${next.id}`)?.focus();
                    }}
                    className={`focus-ring flex min-h-[48px] flex-col items-center justify-center rounded-lg px-1.5 py-1.5 text-center leading-tight transition-colors ${
                      active ? 'bg-dharma-text text-dharma-bg shadow-xs' : 'text-dharma-text/80 hover:bg-dharma-card hover:text-dharma-text'
                    }`}
                  >
                    <span className="flex items-center gap-1 whitespace-nowrap text-xs font-semibold">
                      <Icon className="h-3.5 w-3.5 shrink-0 max-sm:hidden" aria-hidden="true" />
                      <span>{i + 1}. {en}</span>
                    </span>
                    <span lang="hi" className="font-devanagari text-caption-2 opacity-80">{hi}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid">
              {STEPS.map(({ id, hi, en, Icon, title, tone }, i) => {
                const active = activeStep === id;
                const textHi = id === 'apply' ? item.practicalTeachingHi : id === 'reflect' ? item.reflectionPromptHi : item.dailyChallengeHi;
                const textEn = id === 'apply' ? item.practicalTeaching : id === 'reflect' ? item.reflectionPrompt : item.dailyChallenge;
                const next = STEPS[i + 1];
                return (
                  <div
                    key={id}
                    id={`${stepsId}-panel-${id}`}
                    role="tabpanel"
                    aria-labelledby={`${stepsId}-tab-${id}`}
                    aria-hidden={!active || undefined}
                    inert={!active || undefined}
                    className={`step-panel col-start-1 row-start-1 flex flex-col gap-2.5 rounded-2xl border p-4 ${tone}${active ? '' : ' invisible'}`}
                  >
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold uppercase tracking-wider">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{title.en}</span>
                      <span aria-hidden="true">·</span>
                      <span lang="hi" className="font-devanagari normal-case">{title.hi}</span>
                      {id === 'sadhana' && sadhanaDone && (
                        <span className="ml-auto rounded-full bg-emerald-600/20 px-2.5 py-0.5 text-caption-2 font-bold normal-case tracking-normal text-emerald-800 dark:text-emerald-200">
                          ✓ पूर्ण
                        </span>
                      )}
                    </p>
                    <p lang="hi" className="font-devanagari text-sm leading-relaxed text-dharma-text">
                      {toAsciiDigits(textHi)}
                    </p>
                    {textEn && (
                      <p className={`border-t border-dharma-border/60 pt-2 text-xs leading-relaxed text-dharma-text/80${id === 'reflect' ? ' font-serif italic' : ''}`}>
                        {id === 'reflect' ? <>&ldquo;{toAsciiDigits(textEn)}&rdquo;</> : toAsciiDigits(textEn)}
                      </p>
                    )}
                    <div className="mt-auto pt-1">
                      {next ? (
                        <button
                          type="button"
                          onClick={() => goToStep(next.id)}
                          className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-dharma-border/70 bg-dharma-card/75 px-3.5 py-2 text-xs font-semibold text-dharma-text transition hover:border-dharma-saffron/45"
                        >
                          <span data-bi="en">Next: {next.en}</span>
                          <span data-bi="sep" aria-hidden="true">·</span>
                          <span lang="hi" data-bi="hi" className="font-devanagari">{next.hi}</span>
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleCompleteSadhana}
                          aria-pressed={sadhanaDone}
                          className={`focus-ring inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                            sadhanaDone
                              ? 'border border-emerald-500/40 bg-emerald-600/15 text-emerald-900 dark:text-emerald-200'
                              : 'bg-dharma-saffron text-white shadow-xs hover:opacity-95 dark:text-black'
                          }`}
                        >
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          {sadhanaDone ? (
                            <span lang="hi" className="font-devanagari">आज का संकल्प पूर्ण हुआ</span>
                          ) : (
                            <>
                              <span data-bi="en">Mark complete</span>
                              <span data-bi="sep" aria-hidden="true">·</span>
                              <span lang="hi" data-bi="hi" className="font-devanagari">संकल्प पूर्ण करें</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right-Column Footer: Actions & Wisdom Pool Switcher */}
          <div className="space-y-3 border-t border-dharma-border/60 pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={verseHref}
                prefetch={dottedVerse ? false : undefined}
                className="chevron-nudge focus-ring inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-dharma-saffron px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs transition hover:opacity-95 dark:text-black"
              >
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Read in context</span>
                <span aria-hidden="true">›</span>
              </Link>
              <button
                type="button"
                onClick={handleShareClick}
                className="focus-ring inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-dharma-border bg-dharma-card px-4 py-2.5 text-xs sm:text-sm font-semibold text-dharma-text transition hover:border-dharma-saffron/50 hover:text-dharma-saffron"
              >
                <Share2 className="h-4 w-4 text-dharma-saffron" aria-hidden="true" />
                <span data-bi="en">Share card</span>
                <span data-bi="sep" aria-hidden="true" className="text-dharma-muted">·</span>
                <span lang="hi" data-bi="hi" className="font-devanagari">साझा करें</span>
              </button>
            </div>

            {/* Intuitive Prev/Next Daily Shloka Explorer */}
            <div className="flex items-center justify-between gap-2 text-xs text-dharma-muted">
              <button
                type="button"
                onClick={() => cycleItem(-1)}
                className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-dharma-border/70 bg-dharma-card/70 px-3.5 py-2 font-medium text-dharma-text hover:border-dharma-saffron/45"
                aria-label="Previous daily verse"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span lang="hi" className="whitespace-nowrap font-devanagari">पिछला श्लोक</span>
              </button>
              <span className="whitespace-nowrap tabular-nums text-caption-2">
                श्लोक {itemIndex + 1} / {DAILY_WISDOM_REGISTRY.length}
              </span>
              <button
                type="button"
                onClick={() => cycleItem(1)}
                className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-dharma-border/70 bg-dharma-card/70 px-3.5 py-2 font-medium text-dharma-text hover:border-dharma-saffron/45"
                aria-label="Next daily verse"
              >
                <span lang="hi" className="whitespace-nowrap font-devanagari">अगला श्लोक</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {shareOpen && (
        <PatrikaShareStudioModal
          isOpen={shareOpen}
          onClose={() => setShareOpen(false)}
          data={{
            scriptureTitle: item.scriptureTitleSanskrit || item.scriptureTitle,
            chapterTitle: item.chapterTitle,
            reference: `${item.scriptureTitleSanskrit || item.scriptureTitle} ${item.chapterId}.${item.verseId}`,
            sanskrit: item.sanskrit,
            transliteration: item.transliteration,
            hindi: item.hindi,
            translation: item.translation,
            coreShift: item.practicalTeachingHi,
            url: `${SITE_URL}${verseHref}`,
          }}
        />
      )}
    </section>
  );
}
