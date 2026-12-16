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
          className="apple-card group relative isolate flex flex-col justify-between overflow-hidden rounded-panel border border-separator-strong/80 bg-surface-raised/75 p-6 shadow-raised motion-safe:transition-shadow duration-standard ease-out-soft hover:shadow-lifted motion-reduce:transition-none sm:p-7 xl:col-span-7"
        >
          <span
            aria-hidden="true"
            lang="hi"
            className="pointer-events-none absolute -bottom-6 right-3 -z-10 select-none font-devanagari text-9xl font-bold leading-none text-dharma-saffron/[0.07] motion-safe:transition-transform duration-deliberate ease-out-soft motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
          >
            प्र
          </span>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-separator/70 pb-3.5">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-pill bg-tint-fill px-2 font-sans text-caption-2 font-bold tabular-nums text-tint ring-1 ring-inset ring-dharma-saffron/25"
                >
                  01
                </span>
                <span className="glass-pill inline-flex max-w-full items-center gap-1.5 rounded-pill border px-3 py-1 text-caption font-semibold text-label-primary">
                  <span lang="hi" className="truncate font-devanagari text-footnote">{q.stageHi}</span>
                  <span aria-hidden="true" className="hidden text-label-tertiary sm:inline">·</span>
                  <span className="hidden truncate text-label-tertiary sm:inline">{q.stageEn}</span>
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1" role="group" aria-label="Step through daily life questions">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="पिछला जीवन-प्रश्न (Previous life question)"
                  className="glass-pill focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill border text-callout font-semibold text-label-primary motion-safe:transition-all duration-fast ease-out-soft hover:border-dharma-saffron/60 hover:text-tint motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 motion-reduce:transition-none motion-reduce:transform-none"
                >
                  <span aria-hidden="true">‹</span>
                </button>
                <span className="min-w-[3.25rem] text-center text-caption font-semibold tabular-nums text-label-tertiary" aria-live="polite">
                  {safeIndex + 1} / {questions.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="अगला जीवन-प्रश्न (Next life question)"
                  className="glass-pill focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill border text-callout font-semibold text-label-primary motion-safe:transition-all duration-fast ease-out-soft hover:border-dharma-saffron/60 hover:text-tint motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 motion-reduce:transition-none motion-reduce:transform-none"
                >
                  <span aria-hidden="true">›</span>
                </button>
              </div>
            </div>

            <p className="mt-3.5 text-caption-2 font-semibold text-label-tertiary">
              <span lang="hi" className="font-devanagari">आज का जीवन-प्रश्न · संपादकीय सार · मूल शास्त्र नहीं</span>
              <span aria-hidden="true"> · </span>
              <span>Editorial Summary · Not Scripture</span>
            </p>

            <h3 className="mt-2 text-title-3 font-semibold leading-snug text-label-primary sm:text-title-2">
              <Link
                href={`/wisdom-pathways/#${q.anchor}`}
                className="focus-ring rounded-control transition-colors duration-fast hover:text-tint"
              >
                <span lang="hi" data-bi="hi" className="block font-devanagari">{q.questionHi}</span>{' '}
                <span data-bi="en" className="mt-1 block text-callout font-medium leading-snug text-label-secondary sm:text-title-3">
                  {q.questionEn}
                </span>
              </Link>
            </h3>

            <div className="glass-pill mt-4 rounded-card border border-separator/80 border-l-4 border-l-saffron-600 p-4 shadow-hairline">
              <p lang="hi" className="font-devanagari text-subhead leading-relaxed text-label-primary">
                {q.answerHi}
              </p>
              <p className="mt-2 text-footnote leading-relaxed text-label-secondary sm:text-subhead">
                {q.answerEn}
              </p>
            </div>

            {q.refs.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span lang="hi" className="font-devanagari text-footnote font-semibold text-label-tertiary">
                  मूल सन्दर्भ:
                </span>
                {q.refs.map((ref) => (
                  <Link
                    key={ref.label}
                    href={ref.href}
                    className="glass-pill focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-3.5 py-2 text-caption font-semibold text-label-primary motion-safe:transition-all duration-fast ease-out-soft hover:border-dharma-saffron/60 hover:text-tint motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 motion-reduce:transition-none motion-reduce:transform-none"
                  >
                    <span>{ref.label}</span>
                    <span aria-hidden="true">›</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-separator/60 pt-4">
            <Link
              href={`/wisdom-pathways/#${q.anchor}`}
              className="focus-ring group/btn inline-flex min-h-[44px] items-center gap-1.5 rounded-pill bg-dharma-saffron px-4 py-2 text-caption font-semibold text-white transition-opacity duration-fast hover:opacity-90 dark:text-black"
            >
              <span lang="hi" className="font-devanagari text-footnote">विस्तार से पढ़ें</span>
              <span aria-hidden="true" className="inline-block motion-safe:transition-transform duration-standard ease-standard motion-safe:group-hover/btn:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none">›</span>
            </Link>
            <Link
              href="/wisdom-pathways/#life-questions-heading"
              className="chevron-nudge focus-ring inline-flex min-h-[44px] items-center rounded-pill px-2 text-caption font-semibold text-tint hover:underline sm:text-footnote"
            >
              <span lang="hi" className="font-devanagari text-footnote">सभी {totalQuestions} जीवन-प्रश्न</span>
              <span aria-hidden="true">&nbsp;›</span>
            </Link>
          </div>
        </article>
      )}

      {/* 2. Upcoming Sacred Observances Card */}
      <article
        style={{ '--chip': 'var(--hue-gold)' } as CSSProperties}
        className="apple-card group relative isolate flex flex-col justify-between overflow-hidden rounded-panel border border-separator-strong/80 bg-surface-raised/75 p-6 shadow-raised motion-safe:transition-shadow duration-standard ease-out-soft hover:shadow-lifted motion-reduce:transition-none sm:p-7 xl:col-span-5"
      >
        <span
          aria-hidden="true"
          lang="hi"
          className="pointer-events-none absolute -bottom-5 right-3 -z-10 select-none font-devanagari text-8xl font-bold leading-none text-dharma-saffron/[0.07] motion-safe:transition-transform duration-deliberate ease-out-soft motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
        >
          पर्व
        </span>

        <div>
          <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-separator/70 pb-3">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-pill bg-tint-fill px-2 font-sans text-caption-2 font-bold tabular-nums text-tint ring-1 ring-inset ring-dharma-saffron/25"
              >
                02
              </span>
              <span className="text-caption-2 font-semibold uppercase tracking-wider text-label-tertiary">
                Sacred Calendar
              </span>
            </span>
            <span lang="hi" className="font-devanagari text-footnote font-medium text-label-tertiary">
              संवत्सर · व्रत व पर्व
            </span>
          </div>

          <h3 className="text-title-3 font-semibold tracking-[-0.02em] text-label-primary sm:text-title-2">
            <Link href="/panchang/calendar/" className="focus-ring rounded-control transition-colors duration-fast hover:text-tint">
              <span data-bi="en">Upcoming Events</span>{' '}
              <span data-bi="sep" aria-hidden="true" className="font-normal text-label-tertiary">· </span>
              <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-normal text-label-tertiary">
                आगामी पर्व व एकादशी
              </span>
            </Link>
          </h3>
          <p lang="hi" className="mt-1.5 font-devanagari text-subhead leading-relaxed text-label-secondary">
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
                    className="glass-pill focus-ring group/row flex min-h-[56px] items-center gap-3 rounded-group border border-separator/80 px-3 py-2.5 motion-safe:transition-all duration-fast ease-out-soft hover:border-dharma-saffron/60 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.99] motion-reduce:transition-none motion-reduce:transform-none"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-field text-center leading-none text-white shadow-hairline"
                      style={{ backgroundColor: isEkadashi ? '#4338ca' : '#9a3412', color: '#ffffff' }}
                    >
                      <span className="text-caption-2 font-bold tracking-wider">{month}</span>
                      <span className="mt-0.5 text-footnote font-bold tabular-nums">{day}</span>
                    </span>

                    <span className="min-w-0 flex-1">
                      <span lang="hi" className="block truncate font-devanagari text-subhead font-semibold leading-snug text-label-primary transition-colors duration-fast group-hover/row:text-tint">
                        {ev.nameHi}
                      </span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-caption leading-snug text-label-secondary">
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
                        className={`shrink-0 rounded-pill px-2.5 py-0.5 font-devanagari text-footnote font-semibold tabular-nums ${
                          chip.urgent ? '' : 'border border-separator-strong/80 text-label-secondary'
                        }`}
                        style={chip.urgent ? { backgroundColor: '#9a3412', color: '#ffffff' } : undefined}
                      >
                        {chip.text}
                      </span>
                    ) : (
                      <span aria-hidden="true" className="shrink-0 text-label-tertiary motion-safe:transition-transform duration-standard motion-safe:group-hover/row:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none">
                        ›
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-5 space-y-2.5 border-t border-separator/60 pt-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href="/panchang/calendar/"
              className="focus-ring group/btn inline-flex min-h-[44px] items-center gap-1.5 rounded-pill bg-dharma-saffron px-4 py-2 text-caption font-semibold text-white transition-opacity duration-fast hover:opacity-90 dark:text-black"
            >
              <span lang="hi" className="font-devanagari text-footnote">पर्व कैलेंडर</span>
              <span aria-hidden="true" className="inline-block motion-safe:transition-transform duration-standard ease-standard motion-safe:group-hover/btn:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none">›</span>
            </Link>
            <Link
              href="/festivals/"
              className="chevron-nudge focus-ring inline-flex min-h-[44px] items-center rounded-pill px-2 text-caption font-semibold text-tint hover:underline sm:text-footnote"
            >
              <span lang="hi" className="font-devanagari text-footnote">सभी पर्व परिचय</span>
              <span aria-hidden="true">&nbsp;›</span>
            </Link>
          </div>
          <p lang="hi" className="font-devanagari text-footnote leading-snug text-label-tertiary">
            भारत में प्रचलित तिथियाँ · स्थानीय पंचांग में एक दिन का अन्तर सम्भव।
          </p>
        </div>
      </article>
    </div>
  );
}
