'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import Link from '@/app/components/SiteLink';
import type { UpcomingEvent } from '@/lib/upcoming-events';

export interface HomeLifeQuestionItem {
  stageEn: string;
  stageHi: string;
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
  anchor: string;
  refs: Array<{ label: string; href: string }>;
}

export interface HomeSeedEvent {
  nameHi: string;
  nameEn: string;
  date: string;
  href: string;
  kind: 'festival' | 'ekadashi';
}

const MONTHS_SHORT = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

/** True IST calendar date (YYYY, M, D) and 1-based day-of-year on the reader's clock. */
function istCalendarNow(): { dateAtMidnightLocal: Date; dayOfYear: number } {
  const now = new Date();
  let y = now.getFullYear();
  let m = now.getMonth() + 1;
  let d = now.getDate();
  try {
    const iso = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(now);
    const parts = iso.split('-').map(Number);
    if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
      [y, m, d] = parts;
    }
  } catch {
    // fallback to device local calendar date
  }
  const startUtc = Date.UTC(y, 0, 0);
  const todayUtc = Date.UTC(y, m - 1, d);
  const dayOfYear = Math.max(1, Math.floor((todayUtc - startUtc) / 86_400_000));
  return { dateAtMidnightLocal: new Date(y, m - 1, d), dayOfYear };
}

function parseMonthDay(iso: string): { day: string; month: string } {
  const [, m, d] = iso.split('-').map(Number);
  return {
    day: String(d || 1).padStart(2, '0'),
    month: MONTHS_SHORT[(m || 1) - 1] ?? 'JAN',
  };
}

function whenChip(daysAway: number): { text: string; urgent: boolean } {
  if (daysAway === 0) return { text: 'आज · Today', urgent: true };
  if (daysAway === 1) return { text: 'कल · Tomorrow', urgent: true };
  return { text: `${daysAway} दिन में`, urgent: false };
}

export function HomeLifeAndKalaClient({
  questions,
  seedQuestionIndex,
  totalQuestions,
  seedEvents,
}: {
  questions: HomeLifeQuestionItem[];
  seedQuestionIndex: number;
  totalQuestions: number;
  seedEvents: HomeSeedEvent[];
}) {
  const [index, setIndex] = useState(seedQuestionIndex);
  const [liveEvents, setLiveEvents] = useState<UpcomingEvent[] | null>(null);

  useEffect(() => {
    let active = true;
    const { dateAtMidnightLocal, dayOfYear } = istCalendarNow();
    if (questions.length > 0) {
      setIndex(dayOfYear % questions.length);
    }
    import('@/lib/upcoming-events')
      .then((mod) => {
        if (!active) return;
        const next = mod.upcomingEvents(4, dateAtMidnightLocal);
        if (next.length > 0) setLiveEvents(next);
      })
      .catch(() => {
        // Keep the build-day seed events visible if lazy chunk fails offline.
      });
    return () => {
      active = false;
    };
  }, [questions.length]);

  const safeIndex = questions.length > 0 ? ((index % questions.length) + questions.length) % questions.length : 0;
  const q = questions[safeIndex];
  const eventsToRender: Array<HomeSeedEvent & { daysAway?: number }> = liveEvents ?? seedEvents;

  const step = (delta: number) => {
    if (questions.length === 0) return;
    setIndex((prev) => ((prev + delta) % questions.length + questions.length) % questions.length);
  };

  return (
    <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-12 sm:gap-5">
      {/* 1. Daily Life Question Card */}
      {q && (
        <article
          style={{ '--chip': 'var(--hue-tulsi)' } as CSSProperties}
          className="apple-card group relative isolate flex flex-col justify-between overflow-hidden rounded-panel border border-dharma-border/80 bg-dharma-card/75 p-6 shadow-raised sm:p-7 xl:col-span-7"
        >
          <span
            aria-hidden="true"
            lang="hi"
            className="pointer-events-none absolute -bottom-6 right-3 -z-10 select-none font-devanagari text-[7.5rem] font-bold leading-none text-dharma-saffron/[0.07] transition-transform duration-deliberate ease-out-soft group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transform-none"
          >
            प्र
          </span>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="glass-pill inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold text-dharma-text">
                  <span lang="hi" className="truncate font-devanagari">{q.stageHi}</span>
                  <span aria-hidden="true" className="hidden text-dharma-muted sm:inline">·</span>
                  <span className="hidden truncate text-dharma-muted sm:inline">{q.stageEn}</span>
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1" role="group" aria-label="Step through daily life questions">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="पिछला जीवन-प्रश्न (Previous life question)"
                  className="glass-pill focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border text-base font-semibold text-dharma-text transition-colors duration-fast hover:border-saffron-500/60 hover:text-dharma-saffron"
                >
                  <span aria-hidden="true">‹</span>
                </button>
                <span className="min-w-[3.25rem] text-center text-xs font-semibold tabular-nums text-dharma-muted" aria-live="polite">
                  {safeIndex + 1} / {questions.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="अगला जीवन-प्रश्न (Next life question)"
                  className="glass-pill focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border text-base font-semibold text-dharma-text transition-colors duration-fast hover:border-saffron-500/60 hover:text-dharma-saffron"
                >
                  <span aria-hidden="true">›</span>
                </button>
              </div>
            </div>

            <p className="mt-3 text-caption-2 font-semibold text-dharma-muted">
              <span lang="hi" className="font-devanagari">आज का जीवन-प्रश्न · संपादकीय सार · मूल शास्त्र नहीं</span>
              <span aria-hidden="true"> · </span>
              <span>Editorial Summary · Not Scripture</span>
            </p>

            <h3 className="mt-1.5 text-xl font-semibold leading-snug text-dharma-text sm:text-2xl">
              <Link
                href={`/wisdom-pathways/#${q.anchor}`}
                className="focus-ring rounded transition-colors hover:text-dharma-saffron"
              >
                <span lang="hi" data-bi="hi" className="block font-devanagari">{q.questionHi}</span>{' '}
                <span data-bi="en" className="mt-1 block text-base font-medium leading-snug text-dharma-muted sm:text-lg">
                  {q.questionEn}
                </span>
              </Link>
            </h3>

            <div className="glass-pill mt-4 rounded-2xl border border-l-4 border-l-saffron-600 p-4">
              <p lang="hi" className="font-devanagari text-sm leading-relaxed text-dharma-text">
                {q.answerHi}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-dharma-muted sm:text-sm">
                {q.answerEn}
              </p>
            </div>

            {q.refs.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span lang="hi" className="font-devanagari text-xs font-semibold text-dharma-muted">
                  मूल सन्दर्भ:
                </span>
                {q.refs.map((ref) => (
                  <Link
                    key={ref.label}
                    href={ref.href}
                    className="glass-pill focus-ring inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold text-dharma-text transition-colors duration-fast ease-standard hover:border-saffron-500/60 hover:text-dharma-saffron"
                  >
                    <span>{ref.label}</span>
                    <span aria-hidden="true">›</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href={`/wisdom-pathways/#${q.anchor}`}
              className="focus-ring group/btn inline-flex min-h-[44px] items-center gap-1 rounded-full bg-dharma-saffron px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-black"
            >
              <span lang="hi" className="font-devanagari">विस्तार से पढ़ें</span>
              <span aria-hidden="true" className="inline-block transition-transform duration-standard ease-standard group-hover/btn:translate-x-0.5">›</span>
            </Link>
            <Link
              href="/wisdom-pathways/#life-questions-heading"
              className="chevron-nudge focus-ring inline-flex min-h-[44px] items-center text-xs font-semibold text-dharma-saffron hover:underline sm:text-sm"
            >
              <span lang="hi" className="font-devanagari">सभी {totalQuestions} जीवन-प्रश्न</span>
              <span aria-hidden="true">&nbsp;›</span>
            </Link>
          </div>
        </article>
      )}

      {/* 2. Upcoming Sacred Observances Card */}
      <article
        style={{ '--chip': 'var(--hue-gold)' } as CSSProperties}
        className="apple-card group relative isolate flex flex-col justify-between overflow-hidden rounded-panel border border-dharma-border/80 bg-dharma-card/75 p-6 shadow-raised sm:p-7 xl:col-span-5"
      >
        <span
          aria-hidden="true"
          lang="hi"
          className="pointer-events-none absolute -bottom-5 right-3 -z-10 select-none font-devanagari text-[6.5rem] font-bold leading-none text-dharma-saffron/[0.07] transition-transform duration-deliberate ease-out-soft group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transform-none"
        >
          पर्व
        </span>

        <div>
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-dharma-text sm:text-2xl">
            <Link href="/panchang/calendar/" className="focus-ring rounded transition-colors hover:text-dharma-saffron">
              <span data-bi="en">Upcoming Events</span>{' '}
              <span data-bi="sep" aria-hidden="true" className="font-normal text-dharma-muted">· </span>
              <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-normal text-dharma-muted">
                आगामी पर्व व एकादशी
              </span>
            </Link>
          </h3>
          <p lang="hi" className="mt-1.5 font-devanagari text-sm leading-relaxed text-dharma-muted">
            आने वाले प्रमुख सनातन पर्व, व्रत और एकादशी तिथियाँ।
          </p>

          <ul className="mt-4 space-y-2.5" aria-label="Upcoming festivals and Ekadashis">
            {eventsToRender.map((ev) => {
              const { day, month } = parseMonthDay(ev.date);
              const chip = typeof ev.daysAway === 'number' ? whenChip(ev.daysAway) : null;
              const isEkadashi = ev.kind === 'ekadashi';
              return (
                <li key={`${ev.date}-${ev.nameEn}`}>
                  <Link
                    href={ev.href}
                    className="glass-pill focus-ring group/row flex min-h-[56px] items-center gap-3 rounded-2xl border px-3 py-2.5 transition-colors duration-fast ease-standard hover:border-saffron-500/60"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl text-center leading-none text-white shadow-xs"
                      style={{ backgroundColor: isEkadashi ? '#4338ca' : '#9a3412', color: '#ffffff' }}
                    >
                      <span className="text-caption-2 font-bold tracking-wider">{month}</span>
                      <span className="mt-0.5 text-sm font-bold tabular-nums">{day}</span>
                    </span>

                    <span className="min-w-0 flex-1">
                      <span lang="hi" className="block truncate font-devanagari text-sm font-semibold leading-snug text-dharma-text transition-colors group-hover/row:text-dharma-saffron">
                        {ev.nameHi}
                      </span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs leading-snug text-dharma-muted">
                        {ev.nameEn !== ev.nameHi && <span className="truncate">{ev.nameEn}</span>}
                        <span aria-hidden="true">·</span>
                        <span lang="hi" className="font-devanagari font-medium">
                          {isEkadashi ? 'एकादशी' : 'पर्व'}
                        </span>
                      </span>
                    </span>

                    {chip ? (
                      <span
                        lang="hi"
                        className={`shrink-0 rounded-full px-2.5 py-0.5 font-devanagari text-caption-2 font-semibold tabular-nums ${
                          chip.urgent ? '' : 'border border-dharma-border/80 text-dharma-muted'
                        }`}
                        style={chip.urgent ? { backgroundColor: '#9a3412', color: '#ffffff' } : undefined}
                      >
                        {chip.text}
                      </span>
                    ) : (
                      <span aria-hidden="true" className="shrink-0 text-dharma-muted transition-transform duration-standard group-hover/row:translate-x-0.5">
                        ›
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-5 space-y-2.5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href="/panchang/calendar/"
              className="focus-ring group/btn inline-flex min-h-[44px] items-center gap-1 rounded-full bg-dharma-saffron px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-black"
            >
              <span lang="hi" className="font-devanagari">पर्व कैलेंडर</span>
              <span aria-hidden="true" className="inline-block transition-transform duration-standard ease-standard group-hover/btn:translate-x-0.5">›</span>
            </Link>
            <Link
              href="/festivals/"
              className="chevron-nudge focus-ring inline-flex min-h-[44px] items-center text-xs font-semibold text-dharma-saffron hover:underline sm:text-sm"
            >
              <span lang="hi" className="font-devanagari">सभी पर्व परिचय</span>
              <span aria-hidden="true">&nbsp;›</span>
            </Link>
          </div>
          <p lang="hi" className="font-devanagari text-caption-2 leading-snug text-dharma-muted">
            भारत में प्रचलित तिथियाँ · स्थानीय पंचांग में एक दिन का अन्तर सम्भव।
          </p>
        </div>
      </article>
    </div>
  );
}
