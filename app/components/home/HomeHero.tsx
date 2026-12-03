import Link from '@/app/components/SiteLink';
import { ArrowRight, ArrowUpRight, BookOpen, Compass, ScrollText } from 'lucide-react';
import { HeroSearchButton } from './HeroSearchButton';
import { HeroHalo } from './HeroHalo';
import { HomeInquiryChips } from './HomeInquiryChips';
import { HomeHeroVerse, HomeTodayVerse } from './HomeTodayVerse';

/**
 * Editorial home introduction: a type-led museum-style layout with today's verse, complete
 * (HeroTodayVerse), its meanings and contemplation steps just below, useful reading entrances,
 * and an immediately available search.
 *
 * Server-rendered by design. Visual depth uses CSS only; no new client bundle,
 * image request or auto-playing media is introduced.
 */
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero-stage relative isolate overflow-x-clip pb-8 pt-6 text-left sm:pb-10 sm:pt-12 lg:pt-14"
    >
      <HeroHalo />
      <div
        aria-hidden="true"
        className="hero-daylight pointer-events-none absolute inset-x-0 top-0 h-[580px] bg-[radial-gradient(ellipse_at_78%_24%,rgba(221,146,68,0.11),transparent_48%)]"
      />

      <div className="relative mx-auto grid w-full max-w-content items-center 2xl:max-w-wide px-gutter gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div className="max-w-[660px]">
          {/* A greeting for the hour (सुप्रभात, शुभ सन्ध्या…). Its words are CSS content keyed on
              <html data-daypart>, set before first paint, so the HTML is the same at every hour. */}
          <p className="daypart-greeting mb-3 font-devanagari text-footnote font-semibold text-dharma-muted" />
          <p className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-dharma-saffron/30 bg-dharma-saffron/10 px-3 py-1.5 text-[11px] font-semibold text-saffron-800 shadow-[inset_0_1px_0_var(--glass-specular-top)] backdrop-blur-md dark:text-saffron-300 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-dharma-saffron" />
            <span data-bi="en">A living archive of Indian wisdom</span>
            <span data-bi="sep" aria-hidden="true" className="opacity-50">·</span>
            <span lang="hi" data-bi="hi" className="font-devanagari">सनातन ग्रन्थ कोश</span>
          </p>

          <h1
            id="hero-title"
            className="mt-6 max-w-[13ch] text-[clamp(1.6rem,12vw,3.2rem)] sm:text-[clamp(2.9rem,6.5vw,5.8rem)] lg:text-[clamp(2.9rem,5vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-dharma-text"
          >
            Ancient words.
            <span className="ink-dawn mt-1 block">Living wisdom.</span>
          </h1>
          <p
            lang="hi"
            className="mt-5 font-devanagari text-[clamp(1.25rem,2.35vw,1.9rem)] font-semibold leading-[1.5] text-dharma-text"
          >
            शास्त्रों से संवाद, जीवन के साथ।
          </p>
          <p className="mt-4 max-w-[53ch] text-body leading-relaxed text-dharma-muted sm:text-lg">
            Read the Vedas, Upanishads, Gita, Itihāsas and Purāṇas. Explore original texts,
            with Hindi and English meanings and carefully identified explanations where available.
          </p>

          <div className="mt-6 w-full [&>button]:!mx-0 [&>button]:!max-w-full">
            <HeroSearchButton />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/scriptures/"
              data-vt="open"
              className="cta-primary focus-ring inline-flex min-h-[48px] items-center gap-2 rounded-full bg-dharma-saffron px-5 py-3 text-sm font-semibold text-white shadow-raised motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 dark:text-black"
            >
              Explore the library <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/scripture/bhagavadgita/"
              data-vt="open"
              className="chevron-nudge focus-ring inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-dharma-saffron hover:underline"
            >
              Start with the Gita <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <p className="mt-5 flex items-center gap-2 text-xs text-dharma-muted">
            <BookOpen aria-hidden="true" className="h-4 w-4 shrink-0 text-dharma-saffron" />
            Open access · No ads · No account required
          </p>
        </div>

        <aside className="relative min-w-0" aria-label="Featured paths into the library">
          <div className="pointer-events-none absolute -inset-3 rounded-[38px] border border-dharma-saffron/10 sm:-inset-4" aria-hidden="true" />
          <HomeHeroVerse />

          {/* On a phone these two wait further down the page (the Upanishads tab and the study card
              just below), so the first screens stay short. */}
          <div className="mt-3 hidden grid-cols-2 gap-3 sm:mt-4 sm:grid sm:gap-4">
            <Link
              href="/scripture/ishavasya/"
              data-vt="open"
              className="apple-card focus-ring group flex min-h-[138px] flex-col justify-between rounded-[22px] border border-dharma-border/80 bg-dharma-card/75 p-4 shadow-raised motion-safe:transition-[transform,border-color,box-shadow] motion-safe:duration-base motion-safe:hover:-translate-y-1 hover:border-dharma-saffron/45 sm:p-5"
            >
              <span className="flex items-center justify-between text-dharma-saffron">
                <Compass aria-hidden="true" className="h-5 w-5" />
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
              </span>
              <span className="min-w-0">
                <strong lang="hi" className="block font-devanagari text-base text-dharma-text [overflow-wrap:anywhere]">ईशावास्योपनिषद्</strong>
                <span className="mt-1 block text-xs text-dharma-muted">Discover the Upanishads</span>
              </span>
            </Link>
            <a
              href="#today-verse"
              className="apple-card focus-ring group flex min-h-[138px] flex-col justify-between rounded-[22px] border border-dharma-saffron/25 bg-dharma-saffron/10 p-4 motion-safe:transition-[transform,border-color,box-shadow] motion-safe:duration-base motion-safe:hover:-translate-y-1 hover:border-dharma-saffron/50 sm:p-5"
            >
              <span className="flex items-center justify-between text-dharma-saffron">
                <ScrollText aria-hidden="true" className="h-5 w-5" />
                <ArrowRight aria-hidden="true" className="h-4 w-4 rotate-90" />
              </span>
              <span>
                <strong lang="hi" className="block font-devanagari text-base text-dharma-text">त्रि-चरणीय मनन</strong>
                <span className="mt-1 block text-xs text-dharma-muted">Contemplate today&apos;s verse</span>
              </span>
            </a>
          </div>
        </aside>
      </div>

      {/* Today's verse, continued: its meanings, word chips and three contemplation steps. */}
      <div className="relative mx-auto mt-6 max-w-content px-gutter sm:mt-10 2xl:max-w-wide">
        <HomeTodayVerse />
      </div>

      <div className="relative mx-auto mt-8 max-w-content px-gutter sm:mt-10 2xl:max-w-wide">
        <div className="border-t border-dharma-border/70 pt-6 sm:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-dharma-saffron">Begin with a question</p>
            <h2 className="mt-2 text-title-2 font-semibold text-dharma-text">Find your way into the texts</h2>
          </div>
          <p lang="hi" className="font-devanagari text-sm text-dharma-muted">ज्ञान और साधना के सरल प्रवेश-द्वार</p>
        </div>
        <HomeInquiryChips />
        </div>
      </div>
    </section>
  );
}
