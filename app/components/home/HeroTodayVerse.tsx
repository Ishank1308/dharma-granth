'use client';

/**
 * The home hero's big card: today's verse, complete, with a short Hindi meaning and the way into
 * the verse page, set over a full-bleed chiaroscuro carved sandstone mandapa & palm-leaf
 * granthalaya sanctuary artwork matched to the scripture's tradition.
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

export type SanctuaryArtId = 'granthalaya' | 'tapovana' | 'veda' | 'sandhya';

const VEDA_IDS = new Set(['rigveda', 'samaveda', 'yajurveda', 'atharvaveda']);
const TAPOVANA_IDS = new Set([
  'chandogya',
  'ishavasya',
  'katha',
  'mundaka',
  'kena',
  'prashna',
  'mandukya',
  'taittiriya',
  'aitareya',
  'brihadaranyaka',
  'shvetashvatara',
  'vivekchudamani',
  'ashtavakra',
  'yogasutra',
  'brahmasutra',
]);
const SANDHYA_IDS = new Set([
  'bhagavatapurana',
  'shivpurana',
  'vishnupurana',
  'durgasaptashati',
  'ramcharitmanas',
  'vinayapatrika',
  'naradabhaktisutra',
  'shandilyabhaktisutra',
]);

export function sanctuaryArtFor(scriptureId: string): SanctuaryArtId {
  if (VEDA_IDS.has(scriptureId)) return 'veda';
  if (TAPOVANA_IDS.has(scriptureId)) return 'tapovana';
  if (SANDHYA_IDS.has(scriptureId)) return 'sandhya';
  return 'granthalaya';
}

export function HeroTodayVerse({
  initialItem,
}: {
  initialItem: DailyWisdomItem;
  photos?: Record<string, string | undefined>;
}) {
  const index = useDailyVerseIndex(initialItem);
  const item = DAILY_WISDOM_REGISTRY[index] ?? initialItem;
  const href = readHref(item.scriptureId, item.chapterId, item.verseId);
  // A danda stays on the line it closes.
  const lines = verseLines(cleanVerseField(item.sanskrit)).map((line) => line.replace(/\s+(।|॥)/g, '\u00a0$1'));
  const sanctuary = sanctuaryArtFor(item.scriptureId);
  const coord = String(item.verseId).includes('.') ? String(item.verseId) : `${item.chapterId}.${item.verseId}`;

  return (
    <Link
      href={href}
      // A dotted verse number (Chandogya 6.8.7) makes the export's prefetch file name wrong (404).
      prefetch={String(item.verseId).includes('.') ? false : undefined}
      data-vt="open"
      data-tilt="subtle"
      data-testid="hero-today-verse"
      className="focus-ring group relative isolate flex min-h-[450px] flex-col justify-between overflow-hidden rounded-panel border border-amber-300/25 bg-[#140b06] p-6 text-[#fffaf0] shadow-[0_28px_68px_-32px_rgba(24,11,4,0.72)] motion-safe:hover:shadow-[0_34px_76px_-28px_rgba(24,11,4,0.8)] sm:min-h-[515px] sm:p-8"
    >
      {/* Full-bleed sandstone mandapa & palm-leaf granthalaya sanctuary artwork */}
      <div
        aria-hidden="true"
        data-decorative
        data-sanctuary={sanctuary}
        className="verse-sanctuary-art pointer-events-none absolute inset-0 -z-20 bg-cover bg-no-repeat motion-safe:transition-transform motion-safe:duration-slow motion-safe:ease-out-soft motion-safe:group-hover:scale-[1.03]"
        style={{
          backgroundImage: 'var(--sanctuary-photo)',
          backgroundPosition: 'var(--sanctuary-focus, 58% 34%)',
        }}
      />

      {/* Two-zone chiaroscuro scrim: leaves the upper jali sunbeams, carved pillars & scholar
          crystal-clear, and melts into deep espresso-umber shadow behind the verse stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(16,8,3,0.14)_0%,rgba(16,8,3,0.02)_34%,rgba(16,8,3,0.38)_50%,rgba(16,8,3,0.82)_66%,rgba(14,7,3,0.94)_82%,rgba(11,5,2,0.98)_100%)]"
      />
      <span aria-hidden="true" className="cinemagraph-beam -z-10" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-panel ring-1 ring-inset ring-amber-200/20" />

      {/* Upper architectural window: open breathing space for the sanctuary scene, orb at top-right */}
      <div className="relative flex min-h-[165px] items-start justify-end sm:min-h-[215px]">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-amber-100/30 bg-black/35 text-[#fffaf0] backdrop-blur-md motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
          <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
        </span>
      </div>

      {/* Lower chiaroscuro verse stage */}
      <div className="relative mt-auto pt-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <h2 className="inline-flex items-center gap-1.5 rounded-md bg-[#e59a28] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#1a0e05] shadow-xs">
            <span data-bi="en">Verse of the day</span>
            <span data-bi="sep" aria-hidden="true">·</span>
            <span lang="hi" data-bi="hi" className="font-devanagari font-bold normal-case tracking-normal">
              आज का श्लोक
            </span>
          </h2>
          <p
            lang="hi"
            className="font-devanagari text-xs font-semibold text-[#fdf0d5] [text-shadow:0_1px_10px_rgba(0,0,0,0.85)] sm:text-sm"
          >
            {item.scriptureTitleSanskrit || item.scriptureTitle} · {coord}
          </p>
        </div>

        {item.theme && (
          <span className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f5c97b] [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            {item.theme}
          </span>
        )}

        <p
          lang="sa"
          className="mt-2.5 max-w-[30ch] font-devanagari text-[clamp(1.2rem,2.1vw,1.72rem)] font-semibold leading-[1.72] text-[#fffaf0] [text-shadow:0_2px_14px_rgba(0,0,0,0.8)]"
        >
          {lines.map((line, i) => (
            <span key={i} className="verse-line block" style={{ '--i': i } as CSSProperties}>
              {line || '\u00a0'}
            </span>
          ))}
        </p>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-amber-100/20 pt-3.5">
          {item.hindi && (
            <p
              lang="hi"
              className="line-clamp-2 max-w-[38ch] font-devanagari text-xs leading-[1.45] text-[#f3dec0] sm:text-sm"
            >
              {item.hindi}
            </p>
          )}
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#fffaf0]">
            Read the verse <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
