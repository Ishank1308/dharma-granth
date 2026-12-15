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
      className="focus-ring group relative isolate flex min-h-[540px] flex-col justify-between overflow-hidden rounded-panel border border-amber-300/30 bg-sanctuary-ink-deep p-5 text-sanctuary-cream shadow-lifted motion-safe:hover:shadow-overlay sm:min-h-[600px] sm:p-7"
    >
      {/* Full-bleed vertical chiaroscuro sandstone mandapa & sanctuary artwork */}
      <div
        aria-hidden="true"
        data-decorative
        data-sanctuary={sanctuary}
        className="verse-sanctuary-art pointer-events-none absolute inset-0 -z-20 bg-cover bg-no-repeat motion-safe:transition-transform motion-safe:duration-slow motion-safe:ease-out-soft motion-safe:group-hover:scale-[1.03]"
        style={{
          backgroundImage: 'var(--sanctuary-photo)',
          backgroundPosition: 'var(--sanctuary-focus, 50% 24%)',
        }}
      />

      {/* Five-stop chiaroscuro scrim: leaves upper architectural light, arches & diyas glowing
          crystal-clear, and deepens smoothly into rich espresso shadow behind the verse & commentary */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(14,7,3,0.12)_0%,rgba(14,7,3,0.02)_26%,rgba(14,7,3,0.44)_44%,rgba(14,7,3,0.86)_60%,rgba(14,7,3,0.95)_76%,rgba(10,4,1,0.99)_100%)]"
      />
      <span aria-hidden="true" className="cinemagraph-beam -z-10" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-panel ring-1 ring-inset ring-amber-200/25" />

      {/* Upper architectural window: scripture ref pill at top-left, tactile orb at top-right */}
      <div className="relative flex min-h-[155px] items-start justify-between gap-3 sm:min-h-[195px]">
        <p
          lang="hi"
          className="inline-flex items-center rounded-full border border-amber-200/25 bg-sanctuary-panel/75 px-3 py-1 font-devanagari text-xs font-semibold text-sanctuary-parchment backdrop-blur-md sm:text-sm"
        >
          {item.scriptureTitleSanskrit || item.scriptureTitle} · {coord}
        </p>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-amber-100/30 bg-sanctuary-panel/65 text-sanctuary-cream backdrop-blur-md motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
          <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
        </span>
      </div>

      {/* Lower chiaroscuro verse & frosted explanation stage */}
      <div className="relative mt-auto min-w-0 pt-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <h2 className="inline-flex items-center gap-1.5 rounded-md bg-sanctuary-gold px-2.5 py-1 text-caption-2 font-extrabold uppercase tracking-[0.1em] text-sanctuary-ink-on-gold shadow-xs">
            <span data-bi="en">Verse of the day</span>
            <span data-bi="sep" aria-hidden="true">·</span>
            <span lang="hi" data-bi="hi" className="font-devanagari font-bold normal-case tracking-normal">
              आज का श्लोक
            </span>
          </h2>
          {item.theme && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/20 bg-sanctuary-panel/75 px-2.5 py-0.5 text-caption-2 font-semibold uppercase tracking-[0.11em] text-sanctuary-gold-soft backdrop-blur-md">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              {item.theme}
            </span>
          )}
        </div>

        <p
          lang="sa"
          className="mt-3 max-w-[34ch] break-words font-devanagari text-title-3 sm:text-title-2 font-semibold leading-[1.68] text-sanctuary-cream [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]"
        >
          {lines.map((line, i) => (
            <span key={i} className="verse-line block" style={{ '--i': i } as CSSProperties}>
              {line || '\u00a0'}
            </span>
          ))}
        </p>

        {/* Direct frosted verse meaning & concise explanation panel */}
        <div className="mt-4 rounded-2xl border border-amber-200/20 bg-sanctuary-panel/82 p-4 shadow-hairline backdrop-blur-md">
          <div>
            <p className="inline-flex items-center gap-1.5 text-caption-2 font-bold uppercase tracking-[0.11em] text-sanctuary-gold-soft">
              <span data-bi="en">Meaning</span>
              <span data-bi="sep" aria-hidden="true">·</span>
              <span lang="hi" data-bi="hi" className="font-devanagari normal-case tracking-normal">
                भावार्थ
              </span>
            </p>
            {item.hindi && (
              <p lang="hi" className="mt-1 font-devanagari text-xs leading-[1.6] text-sanctuary-cream sm:text-sm">
                {item.hindi}
              </p>
            )}
            {item.translation && (
              <p className="mt-1 text-xs leading-relaxed text-sanctuary-sand">
                {item.translation}
              </p>
            )}
          </div>

          {(item.practicalTeachingHi || item.practicalTeaching) && (
            <div className="mt-3 border-t border-amber-200/15 pt-3">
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-0.5">
          <span className="text-xs font-medium text-sanctuary-sand-muted">
            {item.scriptureTitle} · {item.chapterTitle}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-200/30 bg-amber-400/15 px-3.5 py-1.5 text-xs font-semibold text-sanctuary-cream backdrop-blur-sm">
            Read the verse <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
