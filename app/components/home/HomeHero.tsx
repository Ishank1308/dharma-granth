import Link from '@/app/components/SiteLink';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HeroSearchButton } from './HeroSearchButton';
import { HeroHalo } from './HeroHalo';
import { HomeHeroVerse } from './HomeTodayVerse';

/**
 * Editorial home introduction: the promise, search, two ways in, and today's verse, complete
 * (HeroTodayVerse). Kept deliberately short: the verse page carries the meanings and study steps.
 *
 * Server-rendered by design. Visual depth uses CSS only; no new client bundle,
 * image request or auto-playing media is introduced.
 */
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero-stage relative isolate overflow-x-clip pb-10 pt-8 text-left sm:pb-14 sm:pt-12 lg:pt-16"
    >
      <HeroHalo />
      <div
        aria-hidden="true"
        className="hero-daylight pointer-events-none absolute inset-x-0 top-0 h-[580px] bg-[radial-gradient(ellipse_at_78%_24%,rgba(221,146,68,0.11),transparent_48%)]"
      />

      <div className="relative mx-auto grid w-full max-w-content items-center px-gutter gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16 2xl:max-w-wide">
        <div className="max-w-[660px]">
          {/* A greeting for the hour (सुप्रभात, शुभ सन्ध्या…). Its words are CSS content keyed on
              <html data-daypart>, set before first paint, so the HTML is the same at every hour. */}
          <p className="daypart-greeting mb-4 font-devanagari text-footnote font-semibold text-label-tertiary" />

          <h1
            id="hero-title"
            className="mt-4 max-w-[13ch] text-[clamp(1.6rem,12vw,3.2rem)] sm:text-[clamp(2.9rem,6.5vw,5.8rem)] lg:text-[clamp(2.9rem,5vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-label-primary"
          >
            Ancient words.
            <span className="ink-dawn mt-1.5 block">Living wisdom.</span>
          </h1>
          <p
            lang="hi"
            className="mt-5 font-devanagari text-[clamp(1.25rem,2.35vw,1.9rem)] font-semibold leading-[1.5] text-label-primary"
          >
            शास्त्रों से संवाद, जीवन के साथ।
          </p>
          <p className="mt-4 max-w-[53ch] text-body leading-relaxed text-label-secondary sm:text-lg">
            Read the Vedas, Upanishads, Gita, Itihāsas and Purāṇas. Explore original texts,
            with Hindi and English meanings and carefully identified explanations where available.
          </p>

          <div className="mt-7 w-full max-w-[580px]">
            <HeroSearchButton />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/scriptures/"
              data-vt="open"
              className="cta-primary focus-ring inline-flex min-h-[48px] items-center gap-2 rounded-pill bg-dharma-saffron px-6 py-3 text-subhead font-semibold text-white shadow-raised motion-safe:transition-transform duration-fast ease-out-soft motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none dark:text-black"
            >
              <span>Explore the library</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/scripture/bhagavadgita/"
              data-vt="open"
              className="chevron-nudge focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-pill px-2 py-2 text-subhead font-semibold text-tint hover:underline"
            >
              <span>Start with the Gita</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <aside className="relative min-w-0" aria-label="Verse of the day">
          <HomeHeroVerse />
        </aside>
      </div>
    </section>
  );
}
