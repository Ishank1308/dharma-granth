'use client';

/**
 * The home hero's big card: today's verse, complete, with a short Hindi meaning and the way into
 * the verse page. Its meanings, word chips and three contemplation steps follow just below the
 * hero (TodayVerseCard in study mode), so the home page shows the verse once.
 *
 * The verse is in the server HTML (the build day's verse), so the first screen reads without
 * JavaScript; after load it moves to today's verse.
 */

import Link from '@/app/components/SiteLink';
import type { CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { DAILY_WISDOM_REGISTRY, type DailyWisdomItem } from '@/data/daily-wisdom-engine';
import { readHref } from '@/lib/verse-paths';
import { cleanVerseField, verseLines } from '@/lib/verse-format';
import { useDailyVerseIndex } from './daily-verse-choice';

export function HeroTodayVerse({ initialItem, photos }: { initialItem: DailyWisdomItem; photos: Record<string, string | undefined> }) {
  const index = useDailyVerseIndex(initialItem);
  const item = DAILY_WISDOM_REGISTRY[index] ?? initialItem;
  const href = readHref(item.scriptureId, item.chapterId, item.verseId);
  // A danda stays on the line it closes.
  const lines = verseLines(cleanVerseField(item.sanskrit)).map((line) => line.replace(/\s+(।|॥)/g, '\u00a0$1'));
  const photo = photos[item.id];

  return (
    <Link
      href={href}
      // A dotted verse number (Chandogya 6.8.7) makes the export's prefetch file name wrong (404).
      prefetch={String(item.verseId).includes('.') ? false : undefined}
      data-vt="open"
      data-tilt="subtle"
      data-testid="hero-today-verse"
      className="focus-ring group relative flex min-h-[355px] flex-col justify-between overflow-hidden rounded-panel border border-amber-200/25 bg-[#321c27] p-6 text-[#fff7e9] shadow-[0_28px_68px_-36px_rgba(58,29,15,0.6)] motion-safe:hover:shadow-[0_34px_74px_-30px_rgba(58,29,15,0.65)] sm:min-h-[400px] sm:p-9"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgba(245,189,100,0.21),transparent_42%),linear-gradient(140deg,rgba(181,88,53,0.13),transparent_65%)]" aria-hidden="true" />
      {/* The scripture's own picture (scene-photos.generated.css), faint behind the verse, with an
          isolated cinemagraph dawn-beam. */}
      {photo && (
        <div
          aria-hidden="true"
          data-decorative
          data-photo={photo}
          className="pointer-events-none absolute inset-y-0 right-0 w-[72%] bg-cover opacity-[0.3]"
          style={{
            backgroundImage: 'var(--photo)',
            backgroundPosition: 'var(--photo-focus, 50% 50%)',
            maskImage: 'linear-gradient(to right, transparent, black 55%)',
          }}
        />
      )}
      <span aria-hidden="true" className="cinemagraph-beam" />
      <div data-depth="4" className="pointer-events-none absolute -right-24 top-12 size-[310px] rounded-full border border-amber-200/15 sm:size-[370px]" aria-hidden="true" />
      <div data-depth="8" className="pointer-events-none absolute -right-12 top-24 size-[235px] rounded-full border border-amber-200/20 sm:size-[275px]" aria-hidden="true" />
      <div data-depth="4" className="pointer-events-none absolute -right-4 top-32 size-[165px] rounded-full border border-amber-200/15 sm:size-[200px]" aria-hidden="true" />

      <div className="relative flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-caption font-bold uppercase tracking-[0.16em] text-[#f4d39a]">
            <span data-bi="en">Verse of the day</span>
            <span data-bi="sep" aria-hidden="true"> · </span>
            <span lang="hi" data-bi="hi" className="font-devanagari normal-case tracking-normal">आज का श्लोक</span>
          </h2>
          <p lang="hi" className="mt-1 font-devanagari text-sm text-[#fbe6c4]">
            {item.scriptureTitleSanskrit || item.scriptureTitle} · अध्याय {item.chapterId}, श्लोक {item.verseId}
          </p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-amber-100/25 bg-white/10 text-[#fff7e9] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
          <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
        </span>
      </div>

      <div className="relative my-7">
        {item.theme && (
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-[#f4d39a]">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            {item.theme}
          </span>
        )}
        <p lang="sa" className="max-w-[28ch] font-devanagari text-[clamp(1.25rem,2.3vw,1.85rem)] font-semibold leading-[1.8] text-[#fffaf0]">
          {lines.map((line, i) => (
            <span key={i} className="verse-line block" style={{ '--i': i } as CSSProperties}>
              {line || ' '}
            </span>
          ))}
        </p>
      </div>

      <div className="relative flex flex-wrap items-end justify-between gap-3 border-t border-amber-100/20 pt-5">
        {item.hindi && (
          <p lang="hi" className="line-clamp-2 max-w-[34ch] font-devanagari text-sm leading-[1.9] text-[#f8ddad]">
            {item.hindi}
          </p>
        )}
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#fff7e9]">
          Read the verse <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
