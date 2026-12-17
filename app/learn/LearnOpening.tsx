'use client';

import type { CSSProperties } from 'react';
import Link from '@/app/components/SiteLink';
import { Clock, Compass, Flame, GraduationCap } from 'lucide-react';
import { Bento, BentoCell, Bi } from '@/app/components/bento/Bento';
import { learningPaths, type LearningPath, type LearningPathLesson } from '@/data/learning-paths';
import type { PathwayProgress } from '@/lib/useStudyProgress';

/**
 * The opening of /learn/: one large tile for the reader's next step beside the three ways to
 * study, then two quiet reference links.
 *
 * The lead tile is "Find your starting point" in the exported HTML and for a first visit. Once
 * saved progress has been read (this device only), it becomes the path the reader is on, with
 * the next lesson. Both states fit the tile's fixed height, so nothing below moves.
 */

const WAYS = [
  { tile: 'tall', href: '/learn/journeys/', en: 'Guided journeys', hi: 'स्वाध्याय यात्राएँ', sub: 'Daily lessons with a reflection', Icon: Flame, chip: 'var(--hue-gold)' },
  { tile: undefined, href: '/wisdom-pathways/', en: 'Wisdom pathways', hi: 'ज्ञान मार्ग', sub: 'Begin from fear, anger, grief or purpose', Icon: Compass, chip: 'var(--hue-tulsi)' },
  { tile: undefined, href: '/learn/plans/', en: 'Reading plans', hi: 'स्वाध्याय योजना', sub: 'Day-by-day schedules and study orders', Icon: Clock, chip: 'var(--hue-indigo)' },
] as const;

const REFERENCE = [
  { href: '/learn/faq/', en: 'Scripture FAQs', hi: 'जिज्ञासा समाधान', sub: 'Canon, schools of thought and ethics', Icon: GraduationCap, chip: 'var(--hue-lotus)' },
];

interface NextStep {
  course: LearningPath;
  done: number;
  lesson: LearningPathLesson;
}

/** The unfinished path started most recently, with its first unread lesson. */
function pathInProgress(getPathwayProgress: (id: string) => PathwayProgress | undefined): NextStep | null {
  let found: NextStep | null = null;
  let latest = '';
  for (const course of learningPaths) {
    const saved = getPathwayProgress(course.id);
    const steps = saved?.completedSteps ?? [];
    const lesson = course.lessons.find((l) => !steps.includes(l.id));
    if (!saved || steps.length === 0 || !lesson) continue;
    const started = saved.startedAt ?? '';
    if (!found || started > latest) {
      found = { course, done: course.lessons.filter((l) => steps.includes(l.id)).length, lesson };
      latest = started;
    }
  }
  return found;
}

export function LearnOpening({
  getPathwayProgress,
}: {
  getPathwayProgress: (id: string) => PathwayProgress | undefined;
}) {
  const next = pathInProgress(getPathwayProgress);

  return (
    <section aria-labelledby="learn-start-heading" className="mx-auto max-w-content px-gutter pt-10">
      <h2 id="learn-start-heading" className="sr-only">Where to begin</h2>
      <Bento>
        <BentoCell tile="lead">
          <div
            className="apple-card bento-tile bento-lead"
            data-learn-lead={next ? 'continue' : 'start'}
            style={{ '--chip': 'var(--hue-saffron)', '--bento-lead-min': '19rem' } as CSSProperties}
          >
            {next ? (
              <>
                <p className="bento-kicker"><Bi en="Continue" hi="जारी रखें" /></p>
                <div className="min-w-0">
                  <span lang="sa" className="block text-subhead leading-snug text-tint">{next.course.titleSanskrit}</span>
                  <h3 className="text-title-3 font-semibold leading-tight text-label-primary [overflow-wrap:anywhere] sm:text-title-2">
                    <Link href={`/learn/${next.course.id}/`} className="bento-link">{next.course.title}</Link>
                  </h3>
                </div>
                <p className="text-subhead leading-snug text-label-secondary">
                  <span className="tabular-nums">Lesson {next.lesson.order} of {next.course.lessons.length}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{next.lesson.title}</span>
                </p>
                <div
                  role="progressbar"
                  aria-label="Your progress on this path"
                  aria-valuemin={0}
                  aria-valuemax={next.course.lessons.length}
                  aria-valuenow={next.done}
                  aria-valuetext={`${next.done} of ${next.course.lessons.length} lessons read`}
                  className="h-2 max-w-xs overflow-hidden rounded-pill bg-fill-secondary ring-1 ring-inset ring-separator"
                >
                  <span
                    className="block h-full origin-left rounded-pill bg-[image:var(--gradient-action)] motion-safe:transition-transform motion-safe:duration-base motion-safe:ease-out-soft"
                    style={{ transform: `scaleX(${next.done / next.course.lessons.length})` }}
                  />
                </div>
                <div className="bento-actions">
                  <span className="apple-pill chrome-press" aria-hidden="true">Continue</span>
                  <Link href="/learn/start/" className="bento-aside chevron-nudge">
                    <span>Other ways to begin</span>&nbsp;<span aria-hidden="true">›</span>
                  </Link>
                </div>
              </>
            ) : (
              <>
                <p className="bento-kicker"><Bi en="Your next step" hi="अगला चरण" /></p>
                <h3 className="max-w-[16ch] text-title-2 font-semibold leading-tight text-label-primary">
                  <Link href="/learn/start/" className="bento-link">
                    <span>Find your starting point</span>{' '}
                    <span lang="hi" className="mt-1 block font-devanagari text-title-3 font-normal text-label-secondary">आरम्भ</span>
                  </Link>
                </h3>
                <p className="max-w-[34ch] text-subhead leading-snug text-label-secondary">
                  Five short questions, one calm first step. Nothing to sign up for.
                </p>
                <div className="bento-actions">
                  <span className="apple-pill chrome-press" aria-hidden="true">Begin</span>
                  <Link href="#courses" className="bento-aside chevron-nudge">
                    <span>Browse all paths</span>&nbsp;<span aria-hidden="true">›</span>
                  </Link>
                </div>
              </>
            )}
          </div>
        </BentoCell>

        {WAYS.map(({ tile, href, en, hi, sub, Icon, chip }) => (
          <BentoCell key={href} tile={tile}>
            <Link href={href} style={{ '--chip': chip } as CSSProperties} className="apple-card bento-tile group relative isolate overflow-hidden">
              {/* Quiet oversized icon in the corner, drifting up on hover */}
              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className="pointer-events-none absolute -bottom-5 -right-5 -z-10 h-28 w-28 opacity-[0.08] motion-safe:transition-transform motion-safe:duration-deliberate motion-safe:ease-out-soft motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:-rotate-6"
                style={{ color: chip }}
              />
              <span className="apple-tint-chip" aria-hidden="true">
                <Icon className="h-4 w-4" />
              </span>
              <span className={`${tile === 'tall' ? 'mt-4' : 'mt-auto'} min-w-0 pt-2`}>
                <span className="block text-subhead font-semibold leading-snug tracking-tight text-label-primary sm:text-body">{en}</span>{' '}
                <span lang="hi" className="block font-devanagari text-footnote text-label-secondary">{hi}</span>{' '}
                <span className={`mt-1 text-footnote leading-snug text-label-secondary ${tile === 'tall' ? 'block' : 'hidden sm:block'}`}>{sub}</span>
              </span>
              {tile === 'tall' && <JourneyPath chip={chip} />}
              {tile === 'tall' && (
                <span className="mt-auto pt-3 inline-flex items-center gap-1 text-footnote font-semibold text-tint">
                  <span data-bi="en">Explore journeys</span>
                  <span data-bi="sep" aria-hidden="true"> · </span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">यात्राएँ देखें</span>
                  <span aria-hidden="true" className="inline-block motion-safe:transition-transform motion-safe:duration-base motion-safe:ease-spring motion-safe:group-hover:translate-x-1">›</span>
                </span>
              )}
            </Link>
          </BentoCell>
        ))}
      </Bento>

      <ul className="mt-3 grid grid-cols-1 gap-3 md:mt-4 md:gap-4">
        {REFERENCE.map(({ href, en, hi, sub, Icon, chip }) => (
          <li key={href}>
            <Link href={href} style={{ '--chip': chip } as CSSProperties} className="apple-card chrome-press group flex min-h-[60px] items-center gap-3 rounded-card px-4 py-3">
              <span className="apple-tint-chip" aria-hidden="true">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block text-subhead font-semibold tracking-tight text-label-primary">{en}</span>{' '}
                <span lang="hi" className="block font-devanagari text-footnote text-label-secondary">{hi}</span>{' '}
                <span className="mt-0.5 hidden text-footnote text-label-secondary sm:block">{sub}</span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill border border-separator-strong bg-fill-tertiary text-label-secondary motion-safe:transition-all motion-safe:duration-standard motion-safe:ease-spring motion-safe:group-hover:translate-x-1 group-hover:border-transparent group-hover:bg-tint group-hover:text-on-tint"
              >
                ›
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * A seven-stop path in the Guided journeys tile: the first stop lit, the rest waiting, joined by
 * a dashed line. Decorative only (the tile's own text says what it is); the stops warm in turn on
 * hover, and stay still under reduced motion.
 */
function JourneyPath({ chip }: { chip: string }) {
  return (
    <span aria-hidden="true" className="relative mt-5 block w-full max-w-[15rem]">
      <span className="absolute inset-x-2 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-separator-strong" />
      <span className="relative flex items-center justify-between">
        {Array.from({ length: 7 }, (_, i) => (
          <span
            key={i}
            className={`flex items-center justify-center rounded-pill motion-safe:transition-transform motion-safe:duration-standard motion-safe:ease-spring ${
              i === 0 ? 'h-5 w-5 text-white shadow-hairline' : 'h-2.5 w-2.5 border border-separator-strong bg-surface-raised motion-safe:group-hover:scale-125'
            }`}
            style={i === 0 ? { backgroundColor: chip } : { transitionDelay: `${i * 40}ms` }}
          >
            {i === 0 && <Flame className="h-3 w-3" />}
          </span>
        ))}
      </span>
      <span className="mt-1.5 flex justify-between text-footnote tabular-nums text-label-secondary">
        <span lang="hi" className="font-devanagari">दिन 1</span>
        <span lang="hi" className="font-devanagari">दिन 7</span>
      </span>
    </span>
  );
}
