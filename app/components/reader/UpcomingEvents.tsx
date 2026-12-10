'use client';

import { useEffect, useState } from 'react';
import Link from '@/app/components/SiteLink';
import type { UpcomingEvent } from '@/lib/upcoming-events';

/** Matches the CSS that shows the reader's side rails (.reader-side in components.css). */
const WIDE = '(min-width: 1360px)';

function whenLabel(daysAway: number): string {
  if (daysAway === 0) return 'आज · Today';
  if (daysAway === 1) return 'कल · Tomorrow';
  return `${daysAway} दिन में · in ${daysAway} days`;
}

function dateLabel(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}

/**
 * Upcoming festivals and Ekadashis beside the chapter reader. The dated calendar loads only on a
 * screen wide enough to show the rail, and only once the page is idle, so a phone or the first
 * paint never pays for it. Dates depend on today, so nothing is pre-rendered.
 */
export function UpcomingEvents() {
  const [events, setEvents] = useState<UpcomingEvent[] | null>(null);

  useEffect(() => {
    const media = window.matchMedia(WIDE);
    let cancelled = false;
    let started = false;
    const load = () => {
      if (started || !media.matches) return;
      started = true;
      const run = () => {
        import('@/lib/upcoming-events')
          .then((m) => { if (!cancelled) setEvents(m.upcomingEvents(5)); })
          .catch(() => { /* The rail simply stays empty. */ });
      };
      if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 2500 });
      else setTimeout(run, 800);
    };
    load();
    media.addEventListener('change', load);
    return () => {
      cancelled = true;
      media.removeEventListener('change', load);
    };
  }, []);

  if (!events || events.length === 0) return null;

  return (
    <section aria-labelledby="reader-upcoming-h" className="reader-side-card">
      <h2 id="reader-upcoming-h" className="reader-side-heading">
        <span lang="hi">आगामी पर्व</span> <span className="reader-side-sub">Coming up</span>
      </h2>
      <ul className="mt-2 divide-y divide-dharma-border/60">
        {events.map((e) => (
          <li key={`${e.date}-${e.nameEn}`}>
            <Link href={e.href} className="group flex min-h-11 flex-col justify-center py-2">
              <span lang="hi" className="font-devanagari text-sm font-semibold leading-snug text-dharma-text transition-colors group-hover:text-saffron-700 dark:group-hover:text-saffron-300">
                {e.nameHi}
              </span>
              <span className="text-caption leading-snug text-dharma-muted">
                {e.nameEn !== e.nameHi ? `${e.nameEn} · ` : ''}{dateLabel(e.date)}
              </span>
              <span lang="hi" className={`mt-0.5 text-caption font-semibold ${e.daysAway <= 1 ? 'text-saffron-700 dark:text-saffron-300' : 'text-dharma-muted'}`}>
                {whenLabel(e.daysAway)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/panchang/calendar/" className="mt-2 inline-flex min-h-11 items-center text-xs font-semibold text-saffron-700 hover:underline dark:text-saffron-300">
        पूरा पर्व कैलेंडर · Full calendar →
      </Link>
      <p className="text-caption leading-snug text-dharma-muted">Dates as widely published for India; your local panchang may differ by a day.</p>
    </section>
  );
}
