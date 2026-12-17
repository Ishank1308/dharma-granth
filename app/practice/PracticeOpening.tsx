'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from '@/app/components/SiteLink';
import { Bookmark, ScrollText } from 'lucide-react';
import { Bento, BentoCell, Bi } from '@/app/components/bento/Bento';
import { PRACTICE_SYNC_EVENT, localISODate } from '@/app/components/practice/shared';
import { BOOKMARKS_CHANGED_EVENT } from '@/lib/reader-actions';
import { parseStored } from '@/lib/safe-stored';

/**
 * The opening of /practice/: today's sadhana, large, beside the reader's own three spaces.
 *
 * The lead tile lists the practices the reader keeps active, each a link down to its tool.
 * Once the page has loaded it shows what was already done today, read from the same
 * localStorage keys the tools write (this device only; nothing is sent anywhere). The exported
 * HTML and a first visit show the same rows without a state, so nothing moves when it fills in.
 */

export type TodayPracticeId = 'japa' | 'meditation' | 'pranayama' | 'prayers';

const PRACTICES: Array<{ id: TodayPracticeId; en: string; hi: string }> = [
  { id: 'japa', en: 'Japa', hi: 'जप' },
  { id: 'meditation', en: 'Meditation', hi: 'ध्यान' },
  { id: 'pranayama', en: 'Pranayama', hi: 'प्राणायाम' },
  { id: 'prayers', en: 'Daily prayers', hi: 'नित्य प्रार्थना' },
];

const MY_SPACE = [
  { tile: 'wide', href: '/practice/gita-sankalpa/', hi: 'गीता संकल्प', en: 'Gita Sankalpa', sub: 'A resolve to read the Gita, kept day by day', Icon: ScrollText },
  { tile: 'wide', href: '/practice/bookmarks/', hi: 'सुरक्षित श्लोक', en: 'Saved verses', sub: '', Icon: Bookmark },
] as const;

interface Today {
  /** What each practice shows on the right of its row; empty when not done today. */
  done: Record<TodayPracticeId, string>;
  saved: number;
  /** Gita Sankalpa: whether a resolve is running, and the chapters read in this cycle (1..18). */
  sankalpa: { active: boolean; chapters: number[] };
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function readToday(): Today {
  const day = localISODate();
  const get = (key: string) => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  const japa = parseStored(get('dharma.practice.japa'), { date: '', count: 0, rounds: 0 });
  const meditation = parseStored<{ history?: Record<string, number> }>(get('dharma.practice.meditation'), {});
  const pranayama = parseStored(get('dharma.practice.pranayama'), { date: '', cyclesToday: 0 });
  const prayers = parseStored<{ date?: string; recitedIds?: unknown[] }>(get('dharma.practice.prayers'), {});
  const saved = parseStored<unknown[]>(get('dharma.bookmarkedVerses'), []);
  // Read the Sankalpa key directly (same key as lib/gita-sankalpa) so this tile does not pull in
  // the 18-chapter metadata bundle.
  const sankalpa = parseStored<{ isActive?: boolean; cycleChapters?: unknown[] }>(get('dharma.gita.sankalpa.v1'), {});

  const beads = japa.date === day ? Number(japa.count) || 0 : 0;
  const malas = japa.date === day ? Number(japa.rounds) || 0 : 0;
  const minutes = Number(meditation.history?.[day]) || 0;
  const breaths = pranayama.date === day ? Number(pranayama.cyclesToday) || 0 : 0;
  const recitedCount =
    prayers.date === day && Array.isArray(prayers.recitedIds) ? prayers.recitedIds.length : 0;

  return {
    done: {
      japa: malas > 0 ? plural(malas, 'mala', 'malas') : beads > 0 ? `${beads} of 108` : '',
      meditation: minutes > 0 ? `${minutes} min` : '',
      pranayama: breaths > 0 ? plural(breaths, 'round', 'rounds') : '',
      prayers: recitedCount > 0 ? plural(recitedCount, 'prayer', 'prayers') : '',
    },
    saved: saved.length,
    sankalpa: {
      active: sankalpa.isActive === true,
      chapters: Array.isArray(sankalpa.cycleChapters)
        ? sankalpa.cycleChapters.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 18)
        : [],
    },
  };
}

export function PracticeOpening({ active }: { active: (id: TodayPracticeId) => boolean }) {
  const [today, setToday] = useState<Today | null>(null);
  const tile = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => setToday(readToday());
    read();
    // The tools further down save as the reader practises; sync on custom same-tab event,
    // cross-tab storage, focus/visibility, and whenever the tile scrolls back into view.
    const onVisibility = () => {
      if (!document.hidden) read();
    };
    const seen = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) read();
    });
    if (tile.current) seen.observe(tile.current);
    window.addEventListener('storage', read);
    window.addEventListener(PRACTICE_SYNC_EVENT, read);
    window.addEventListener(BOOKMARKS_CHANGED_EVENT, read);
    window.addEventListener('focus', read);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      seen.disconnect();
      window.removeEventListener('storage', read);
      window.removeEventListener(PRACTICE_SYNC_EVENT, read);
      window.removeEventListener(BOOKMARKS_CHANGED_EVENT, read);
      window.removeEventListener('focus', read);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const rows = PRACTICES.filter((p) => active(p.id));
  const doneCount = today ? rows.filter((p) => today.done[p.id]).length : 0;

  return (
    <Bento>
      <BentoCell tile="lead">
        <div
          ref={tile}
          className="apple-card bento-tile bento-lead"
          style={{ '--chip': 'var(--hue-saffron)', '--bento-lead-min': '19.5rem' } as CSSProperties}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="bento-kicker"><Bi en="Today" hi="आज" /></p>
            {rows.length > 0 && (
              <span
                aria-hidden={!today}
                className={`glass-pill inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-0.5 text-footnote font-medium tabular-nums transition-opacity duration-fast motion-reduce:transition-none ${
                  today ? 'opacity-100' : 'opacity-0'
                } ${
                  doneCount === rows.length && today
                    ? 'border-dharma-success/35 text-dharma-success'
                    : 'border-separator/70 text-label-secondary'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-pill bg-current" aria-hidden="true" />
                <span>{today ? `${doneCount}/${rows.length}` : '0/0'}</span>
              </span>
            )}
          </div>
          <h2 id="practice-today-heading" className="text-title-2 font-semibold leading-tight text-dharma-text">
            <span data-bi="en">Today&rsquo;s sadhana</span>{' '}
            <span lang="hi" data-bi="hi" data-bi-lead className="mt-1 block font-devanagari text-title-3 font-normal text-dharma-muted">आज की साधना</span>
          </h2>
          {rows.length > 0 ? (
            <ul className="bento-rows" aria-labelledby="practice-today-heading">
              {rows.map((p) => {
                const state = today?.done[p.id] ?? '';
                return (
                  <li key={p.id}>
                    <a href={`#practice-${p.id}`} className="bento-row min-h-[44px]">
                      <span className="bento-row-label min-w-0">
                        <span className="bento-mark" data-done={state ? 'true' : 'false'} aria-hidden="true" />
                        <span data-bi="en">{p.en}</span>{' '}
                        <span lang="hi" data-bi="hi" className="font-devanagari text-dharma-muted">{p.hi}</span>
                      </span>
                      <span className="bento-row-state" data-practice-state={p.id}>
                        {state ? (
                          <span className="glass-pill inline-flex h-6 items-center rounded-pill border border-tint/30 px-2.5 leading-none font-medium text-label-primary">
                            {state}<span className="sr-only"> today</span>
                          </span>
                        ) : today ? (
                          <span className="inline-flex h-6 items-center rounded-pill border border-transparent px-2.5 leading-none text-label-tertiary">
                            Not yet<span className="sr-only"> today</span>
                          </span>
                        ) : null}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-subhead leading-snug text-dharma-muted">
              <a href="#practice-tools-heading" className="bento-aside">Choose the practices to keep active&nbsp;<span aria-hidden="true">›</span></a>
            </p>
          )}
          <p className="mt-auto flex min-h-10 items-center border-t border-separator/60 pt-2.5 text-footnote text-dharma-muted">
            {today && rows.length > 0 && (
              doneCount === 0 ? (
                <span>Begin with any one. Five quiet minutes count.</span>
              ) : doneCount === rows.length ? (
                <span>
                  <span data-bi="en">Complete for today.</span>{' '}
                  <span lang="hi" data-bi="hi" className="font-devanagari">आज की साधना पूर्ण।</span>
                </span>
              ) : (
                <span>
                  <span data-bi="en">Well begun.</span>{' '}
                  <span lang="hi" data-bi="hi" className="font-devanagari">शुभारम्भ।</span>
                </span>
              )
            )}
          </p>
        </div>
      </BentoCell>

      {MY_SPACE.map(({ tile: size, href, hi, en, sub, Icon }) => (
        <BentoCell key={href} tile={size}>
          <Link href={href} className="apple-card bento-tile group relative isolate overflow-hidden">
            <span className="apple-tint-chip" aria-hidden="true">
              <Icon className="h-4 w-4" />
            </span>
            {href === '/practice/gita-sankalpa/' ? (
              <SankalpaStrip chapters={today?.sankalpa.chapters ?? []} active={today?.sankalpa.active ?? false} />
            ) : (
              <SavedStack count={today?.saved ?? 0} />
            )}
            <span className="mt-auto min-w-0 pt-2 text-subhead font-semibold leading-tight text-dharma-text sm:text-body">
              <span data-bi="en" className="block">{en}</span>{' '}
              <span lang="hi" data-bi="hi" data-bi-lead className="mt-0.5 block font-devanagari text-footnote font-normal text-dharma-muted">{hi}</span>
              {sub && <>{' '}<span className="mt-1 block text-footnote leading-snug text-dharma-muted">{sub}</span></>}
              {/* Every tile keeps this line so their titles sit at the same height; only Saved verses fills it. */}
              {href === '/practice/bookmarks/' ? (
                <>{' '}<span className="mt-1 block min-h-[1.125rem] text-footnote tabular-nums text-label-secondary" data-saved-count>{today && today.saved > 0 ? `${today.saved} saved` : ''}</span></>
              ) : !sub ? <span className="mt-1 block min-h-[1.125rem]" aria-hidden="true" /> : null}
            </span>
          </Link>
        </BentoCell>
      ))}
    </Bento>
  );
}

/**
 * Eighteen small cells, one per Gita chapter, in the tile's quiet top-right corner. Cells read in
 * the current Sankalpa cycle fill; before a resolve is taken they sit as an empty outline.
 */
function SankalpaStrip({ chapters, active }: { chapters: number[]; active: boolean }) {
  const read = new Set(chapters);
  return (
    <span className="pointer-events-none absolute right-4 top-4 flex flex-col items-end gap-1.5">
      <span aria-hidden="true" className="grid grid-cols-9 gap-1 rounded-field border border-separator/70 bg-surface-raised/70 p-1.5 shadow-hairline">
        {Array.from({ length: 18 }, (_, i) => {
          const filled = read.has(i + 1);
          return (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-sm transition-colors duration-standard ease-standard motion-reduce:transition-none ${
                filled ? 'bg-dharma-saffron' : active ? 'bg-dharma-text/10' : 'border border-dharma-text/15'
              }`}
              style={filled ? { transitionDelay: `${i * 20}ms` } : undefined}
            />
          );
        })}
      </span>
      <span className="glass-pill inline-flex items-center rounded-pill border border-separator/70 px-2 py-0.5 text-footnote font-medium tabular-nums text-label-secondary">
        {active ? (
          <>
            <span aria-hidden="true">{read.size}/18</span>
            <span className="sr-only">{`${read.size} of 18 chapters read in this cycle`}</span>
          </>
        ) : (
          <span lang="hi" aria-hidden="true" className="font-devanagari">18 अध्याय</span>
        )}
      </span>
    </span>
  );
}

/** Three fanned verse cards that spread a little on hover; the top one carries a ॥ mark.
 *  Once a verse is saved, the top card takes a saffron edge. */
function SavedStack({ count }: { count: number }) {
  const base =
    'absolute inset-0 rounded-control border border-separator-strong/80 bg-surface-raised/90 shadow-hairline transition-transform duration-standard ease-out-soft motion-reduce:transform-none motion-reduce:transition-none';
  return (
    <span aria-hidden="true" className="pointer-events-none absolute right-5 top-4 h-12 w-10">
      <span className={`${base} rotate-[-10deg] opacity-60 group-hover:-translate-x-1.5 group-hover:rotate-[-16deg]`} />
      <span className={`${base} rotate-[6deg] opacity-80 group-hover:translate-x-1.5 group-hover:rotate-[12deg]`} />
      <span className={`${base} flex flex-col items-center justify-center gap-1 group-hover:-translate-y-1 ${count > 0 ? 'border-tint/45' : ''}`}>
        <span lang="sa" className="font-devanagari text-footnote leading-none text-dharma-saffron">॥</span>
        <span className="h-0.5 w-5 rounded-pill bg-dharma-text/10" />
        <span className="h-0.5 w-3.5 rounded-pill bg-dharma-text/10" />
      </span>
    </span>
  );
}
