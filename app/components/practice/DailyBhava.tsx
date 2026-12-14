'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Hourglass, Heart, Sun, Moon, HandHeart, Sparkles, Check, RotateCcw } from 'lucide-react';
import { localISODate, offsetISODate, notifyPracticeSync } from '@/app/components/practice/shared';
import { parseStored } from '@/lib/safe-stored';

/**
 * आज का भाव · Today's intention.
 *
 * The reader picks one quality to carry through the day, gets one small, doable prompt for it,
 * and can mark it kept in the evening. A seven-day ribbon shows the week at a glance.
 * Everything stays in localStorage on this device; there is no score and no streak warning.
 * The prompts are editorial practice, not scripture.
 */

const KEY = 'dharma.practice.bhava';
const KEEP_DAYS = 30;

type BhavaId = 'dhairya' | 'karuna' | 'satya' | 'mauna' | 'seva' | 'kritajnata';

const BHAVAS: Array<{
  id: BhavaId;
  hi: string;
  en: string;
  Icon: typeof Heart;
  tint: string;
  promptHi: string;
  promptEn: string;
}> = [
  {
    id: 'dhairya', hi: 'धैर्य', en: 'Patience', Icon: Hourglass, tint: '#b45309',
    promptHi: 'आज किसी एक कठिन क्षण में उत्तर देने से पहले तीन गहरी श्वास लें।',
    promptEn: 'In one difficult moment today, take three deep breaths before you reply.',
  },
  {
    id: 'karuna', hi: 'करुणा', en: 'Compassion', Icon: Heart, tint: '#be123c',
    promptHi: 'आज किसी एक व्यक्ति की बात बिना टोके पूरी सुनें।',
    promptEn: 'Listen to one person fully today, without interrupting.',
  },
  {
    id: 'satya', hi: 'सत्य', en: 'Truthfulness', Icon: Sun, tint: '#c2410c',
    promptHi: 'आज छोटी बातों में भी वही कहें जो सच है, पर कोमलता के साथ।',
    promptEn: 'Say only what is true today, even in small things, and say it gently.',
  },
  {
    id: 'mauna', hi: 'मौन', en: 'Silence', Icon: Moon, tint: '#4f46e5',
    promptHi: 'आज 10 मिनट सब कुछ छोड़कर शान्त बैठें और केवल श्वास को देखें।',
    promptEn: 'Set everything aside for 10 minutes today and simply watch the breath.',
  },
  {
    id: 'seva', hi: 'सेवा', en: 'Service', Icon: HandHeart, tint: '#15803d',
    promptHi: 'आज बिना बताए किसी का एक छोटा काम कर दें।',
    promptEn: 'Quietly do one small task for someone today, without mentioning it.',
  },
  {
    id: 'kritajnata', hi: 'कृतज्ञता', en: 'Gratitude', Icon: Sparkles, tint: '#a16207',
    promptHi: 'आज सोने से पहले तीन बातें याद करें जिनके लिए आप आभारी हैं।',
    promptEn: 'Before sleep, recall three things you are grateful for.',
  },
];

interface DayEntry {
  id: BhavaId;
  kept: boolean;
}
type Store = Record<string, DayEntry>;

const WEEKDAY_HI = ['र', 'सो', 'मं', 'बु', 'गु', 'शु', 'श'];

function readStore(): Store {
  try {
    return parseStored<Store>(window.localStorage.getItem(KEY), {});
  } catch {
    return {};
  }
}

function writeStore(next: Store) {
  // Keep only the last month so the key never grows without bound.
  const cutoff = offsetISODate(localISODate(), -KEEP_DAYS);
  const pruned: Store = {};
  for (const [day, entry] of Object.entries(next)) if (day >= cutoff) pruned[day] = entry;
  try {
    const raw = JSON.stringify(pruned);
    window.localStorage.setItem(KEY, raw);
    notifyPracticeSync(KEY, raw);
  } catch {
    /* this browser blocked storage */
  }
}

export function DailyBhava() {
  const reduce = useReducedMotion();
  const [store, setStore] = useState<Store | null>(null);
  // The date is read only after mount: the static export is built on another day than the reader
  // opens it, and a date in the first render would not match the HTML (React hydration #418).
  const [today, setToday] = useState('');

  useEffect(() => {
    setToday(localISODate());
    const read = () => setStore(readStore());
    read();
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === KEY) read();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const entry = today ? store?.[today] : undefined;
  const current = entry ? BHAVAS.find((b) => b.id === entry.id) : undefined;

  function update(next: DayEntry | null) {
    if (!today) return;
    setStore((prev) => {
      const base = { ...(prev ?? {}) };
      if (next) base[today] = next;
      else delete base[today];
      writeStore(base);
      return base;
    });
  }

  // Last seven days, oldest first, ending today. Before mount: seven blank slots of the same size.
  const week = Array.from({ length: 7 }, (_, i) => {
    if (!today) return { day: `slot-${i}`, label: '', entry: undefined };
    const day = offsetISODate(today, i - 6);
    const [y, m, d] = day.split('-').map(Number);
    const weekday = new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
    return { day, label: WEEKDAY_HI[weekday], entry: store?.[day] };
  });

  const tint = current?.tint ?? '#c2410c';

  return (
    <section
      aria-labelledby="daily-bhava-heading"
      className="apple-card relative isolate overflow-hidden p-5 sm:p-6"
      style={{ '--chip': tint } as CSSProperties}
    >
      {/* Ambient tint that follows the chosen bhava */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 -z-10 h-56 w-56 rounded-full opacity-20 blur-3xl transition-colors duration-deliberate ease-standard"
        style={{ backgroundColor: tint }}
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-footnote font-semibold uppercase tracking-wider text-dharma-muted">Bhava</p>
          <h2 id="daily-bhava-heading" className="mt-0.5 text-title-2 font-semibold leading-tight text-dharma-text">
            <span data-bi="en">Today&rsquo;s intention</span>{' '}
            <span lang="hi" data-bi="hi" data-bi-lead className="mt-1 block font-devanagari text-title-3 font-normal text-dharma-muted">आज का भाव</span>
          </h2>
        </div>

        {/* Seven-day ribbon */}
        <ol aria-label="पिछले 7 दिन (Last 7 days)" className="flex items-end gap-1.5">
          {week.map(({ day, label, entry: e }) => {
            const b = e ? BHAVAS.find((x) => x.id === e.id) : undefined;
            const isToday = day === today;
            const state = !b ? 'खाली' : e?.kept ? `${b.hi} · निभाया` : b.hi;
            return (
              <li key={day} className="flex flex-col items-center gap-1" title={state}>
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-standard ease-standard ${
                    !b
                      ? 'border border-dashed border-dharma-border'
                      : e?.kept
                        ? 'text-white shadow-xs'
                        : 'border-2'
                  } ${isToday ? 'ring-2 ring-dharma-saffron/40 ring-offset-2 ring-offset-dharma-card' : ''}`}
                  style={b ? (e?.kept ? { backgroundColor: b.tint } : { borderColor: b.tint, color: b.tint }) : undefined}
                >
                  {b && <b.Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span className="sr-only">{today ? `${day}: ${state}` : ''}</span>
                </span>
                <span lang="hi" aria-hidden="true" className={`min-h-[1.3em] font-devanagari text-caption-2 ${isToday ? 'font-bold text-dharma-text' : 'text-dharma-muted'}`}>
                  {label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Picker */}
      <div role="radiogroup" aria-label="भाव चुनें (Choose an intention)" className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {BHAVAS.map((b) => {
          const active = current?.id === b.id;
          return (
            <button
              key={b.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => update(active ? null : { id: b.id, kept: false })}
              className={`group relative flex min-h-[52px] items-center gap-2.5 rounded-2xl border px-3 py-2 text-left transition-all duration-fast ease-standard active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dharma-saffron focus-visible:ring-offset-2 ${
                active
                  ? 'border-transparent bg-dharma-bg shadow-raised'
                  : 'border-dharma-border bg-dharma-bg/40 hover:-translate-y-px hover:border-dharma-text/20 motion-reduce:hover:translate-y-0'
              }`}
              style={active ? { boxShadow: `0 0 0 2px ${b.tint}` } : undefined}
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white transition-transform duration-standard ease-standard group-hover:-rotate-6 motion-reduce:transform-none"
                style={{ backgroundColor: b.tint }}
              >
                <b.Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 leading-tight">
                <span lang="hi" className="block font-devanagari text-subhead font-semibold text-dharma-text">{b.hi}</span>
                <span className="block text-caption-2 text-dharma-muted">{b.en}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Today's prompt */}
      <div aria-live="polite" className="min-h-[1px]">
        <AnimatePresence mode="wait" initial={false}>
          {current && entry && (
            <motion.div
              key={current.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 rounded-2xl border-l-4 bg-dharma-bg/70 p-4"
              style={{ borderLeftColor: current.tint }}
            >
              <p lang="hi" className="font-devanagari text-body leading-relaxed text-dharma-text">{current.promptHi}</p>
              <p className="mt-1 text-footnote leading-snug text-dharma-muted">{current.promptEn}</p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={entry.kept}
                  onClick={() => update({ ...entry, kept: !entry.kept })}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-footnote font-semibold transition-colors duration-fast ease-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dharma-saffron focus-visible:ring-offset-2 ${
                    entry.kept ? 'text-white shadow-xs' : 'border border-dharma-border bg-dharma-card text-dharma-text hover:border-dharma-text/25'
                  }`}
                  style={entry.kept ? { backgroundColor: current.tint } : undefined}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-5 w-5 items-center justify-center rounded-full transition-all duration-standard ${entry.kept ? 'bg-white/25' : 'border-[1.5px] border-dharma-muted/60'}`}
                  >
                    <Check className={`h-3 w-3 transition-all duration-standard ${entry.kept ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} strokeWidth={3} />
                  </span>
                  <span lang="hi" className="font-devanagari">{entry.kept ? 'आज निभाया' : 'आज निभाया? चिह्नित करें'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => update(null)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-footnote text-dharma-muted transition-colors duration-fast hover:text-dharma-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dharma-saffron"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span lang="hi" className="font-devanagari">बदलें</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="mt-4 text-caption-2 text-dharma-muted">
        <span lang="hi" className="font-devanagari">संपादकीय अभ्यास · मूल शास्त्र नहीं</span>
        <span aria-hidden="true"> · </span>
        <span>Editorial Application · Not Scripture · Saved only on this device</span>
      </p>
    </section>
  );
}
