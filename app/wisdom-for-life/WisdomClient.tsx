'use client';

import React, { useState, useMemo } from 'react';
import Link from '@/app/components/SiteLink';
import { Search, BookOpen, ArrowRight, ShieldAlert, Sparkles, Clock, ChevronDown, ChevronRight, X } from 'lucide-react';
import type { WisdomCategory, WisdomTopicCard } from '@/lib/wisdom-topic-card';
import {
  LIFE_DISCOVERY_INTENTS,
  LIFE_DISCOVERY_QUICK_PICKS,
  type LifeDiscoveryKind,
} from '@/data/life-discovery-intents';
import { TopicIllustration } from './TopicIllustrations';

const DISCOVERY_KIND_ORDER: LifeDiscoveryKind[] = [
  'emotion',
  'situation',
  'question',
  'practice',
];

const DISCOVERY_KIND_LABELS: Record<LifeDiscoveryKind, { en: string; hi: string }> = {
  emotion: { en: 'Emotions & feelings', hi: 'भाव और मनःस्थिति' },
  situation: { en: 'Life situations', hi: 'जीवन-परिस्थितियाँ' },
  question: { en: 'Questions', hi: 'प्रश्न' },
  practice: { en: 'Practices', hi: 'अभ्यास' },
};

/** The two best-known study starting points of each kind: eight chips, one row or two. */
const POPULAR = DISCOVERY_KIND_ORDER.flatMap((kind) =>
  LIFE_DISCOVERY_QUICK_PICKS.filter((intent) => intent.kind === kind).slice(0, 2),
);

const chipLink =
  'focus-ring inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-pill border border-dharma-border bg-dharma-card px-3.5 text-footnote font-medium text-dharma-text transition-colors hover:border-saffron-500/60';

export function WisdomClient({ wisdomTopics, wisdomCategories }: { wisdomTopics: WisdomTopicCard[]; wisdomCategories: readonly WisdomCategory[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: wisdomTopics.length };
    for (const topic of wisdomTopics) map[topic.category] = (map[topic.category] ?? 0) + 1;
    return map;
  }, [wisdomTopics]);

  const filteredTopics = useMemo(() => {
    return wisdomTopics.filter((topic) => {
      // Category filter
      if (selectedCategory !== 'all' && topic.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const matchTitle =
        topic.titleEn.toLowerCase().includes(q) ||
        topic.titleHi.includes(q) ||
        topic.sanskritSubtitle.toLowerCase().includes(q);
      const matchDesc =
        topic.shortDescEn.toLowerCase().includes(q) ||
        topic.shortDescHi.includes(q);
      const matchKeywords = topic.searchKeywords.some((k) =>
        k.toLowerCase().includes(q)
      );
      const intent = LIFE_DISCOVERY_INTENTS.find((item) => item.slug === topic.slug);
      const matchIntentTerms = intent?.searchTerms.some((term) =>
        term.toLowerCase().includes(q),
      ) ?? false;
      const matchVerses = topic.verses.some(
        (v) =>
          v.scriptureName.toLowerCase().includes(q) ||
          v.sanskritDevanagari.includes(q) ||
          v.literalTranslationEn.toLowerCase().includes(q) ||
          v.literalTranslationHi.includes(q)
      );

      return matchTitle || matchDesc || matchKeywords || matchIntentTerms || matchVerses;
    });
  }, [wisdomTopics, selectedCategory, searchQuery]);

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="relative">
      {/* ── Search first, then the life areas, then a short row of questions ───────── */}
      <section aria-label="Find a topic" className="mx-auto max-w-content px-gutter pt-6">
        <div className="relative">
          <label htmlFor="wisdom-search" className="sr-only">
            Search by life topic, scripture, or passage
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-dharma-muted"
            aria-hidden="true"
          />
          <input
            id="wisdom-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search a question, topic or scripture"
            className="min-h-[52px] w-full rounded-field border border-dharma-border bg-dharma-card pl-12 pr-12 text-callout text-dharma-text shadow-xs transition-colors placeholder:text-dharma-muted focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-500/20 [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="focus-ring absolute right-1 top-1/2 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full text-dharma-muted transition hover:bg-black/5 hover:text-dharma-text dark:hover:bg-white/10"
              aria-label="Clear search query"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Life areas: one row that scrolls sideways on a phone and wraps on a wide screen. */}
        <h2 id="life-areas-heading" className="sr-only">
          <span data-bi="en">Life areas</span>
          <span data-bi="sep" aria-hidden="true"> · </span>
          <span lang="hi" data-bi="hi">जीवन के क्षेत्र</span>
        </h2>
        <div
          role="group"
          aria-labelledby="life-areas-heading"
          className="-mx-gutter mt-4 flex items-center gap-2 overflow-x-auto px-gutter pb-1 scrollbar-none md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          {wisdomCategories.map((cat) => {
            const isSelected = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(cat.key)}
                className={`focus-ring inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-pill border px-4 text-footnote font-semibold transition-colors ${
                  isSelected
                    ? 'border-saffron-700 bg-saffron-700 text-white'
                    : 'border-dharma-border bg-dharma-card text-dharma-text hover:border-saffron-500/60'
                }`}
              >
                <span data-bi="en">{cat.labelEn}</span>
                <span data-bi="sep" aria-hidden="true">{' '}</span>
                <span lang="hi" data-bi="hi" className={`font-devanagari font-normal ${isSelected ? 'text-white/95' : 'text-dharma-muted'}`}>
                  {cat.labelHi}
                </span>
                <span className={`tabular-nums font-normal ${isSelected ? 'text-white' : 'text-dharma-muted'}`}>{counts[cat.key] ?? 0}</span>
              </button>
            );
          })}
        </div>

        {/* Eight well-known questions; the full list opens in place and stays in the page for
            readers and crawlers alike. */}
        <div className="mt-6">
          <h2 id="popular-questions" className="text-footnote font-semibold text-dharma-muted">
            <span data-bi="en">Popular questions</span>
            <span data-bi="sep" aria-hidden="true"> · </span>
            <span lang="hi" data-bi="hi" className="font-devanagari">लोकप्रिय प्रश्न</span>
          </h2>
          <ul aria-labelledby="popular-questions" className="mt-2 flex flex-wrap gap-2">
            {POPULAR.map((intent) => (
              <li key={intent.slug} className="max-w-full">
                <Link href={`/wisdom-for-life/${intent.slug}/`} className={chipLink}>
                  <span data-bi="en">{intent.labelEn}</span>
                  <span lang="hi" data-bi="hi" className="font-devanagari text-dharma-muted">{intent.labelHi}</span>
                </Link>
              </li>
            ))}
          </ul>
          <details className="group mt-2">
            <summary className="focus-ring inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-pill px-1 text-footnote font-semibold text-saffron-700 dark:text-saffron-300 [&::-webkit-details-marker]:hidden">
              <span data-bi="en">All {LIFE_DISCOVERY_INTENTS.length} questions</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">सभी प्रश्न</span>
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="mt-2 flex flex-wrap gap-2">
              {LIFE_DISCOVERY_INTENTS.map((intent) => (
                <li key={intent.slug} className="max-w-full">
                  <Link href={`/wisdom-for-life/${intent.slug}/`} className={chipLink}>
                    <span data-bi="en">{intent.labelEn}</span>
                    <span lang="hi" data-bi="hi" className="font-devanagari text-dharma-muted">{intent.seo.titleHi}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      {/* ── Topic Cards Grid ──────────────────────────────────────── */}
      <section aria-labelledby="wisdom-topics-heading" className="mx-auto max-w-content px-gutter pb-20 pt-6">
        <div className="mb-4 flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <h2 id="wisdom-topics-heading" className="text-title-3 font-semibold text-dharma-text">
            <span data-bi="en">Topics</span>
            <span data-bi="sep" aria-hidden="true"> · </span>
            <span lang="hi" data-bi="hi" className="font-devanagari font-normal text-dharma-muted">जीवन-विषय</span>
          </h2>
          <p className="flex items-center gap-3 text-footnote text-dharma-muted" aria-live="polite">
            <span>
              Showing <strong className="text-dharma-text">{filteredTopics.length}</strong> of {wisdomTopics.length}
            </span>
            {(selectedCategory !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={clearFilters}
                className="focus-ring inline-flex min-h-11 items-center gap-1 rounded-control px-2 font-semibold text-saffron-700 hover:underline dark:text-saffron-300"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </p>
        </div>

        {filteredTopics.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-dharma-border bg-dharma-card/60 p-12 text-center max-w-xl mx-auto my-8">
            <Sparkles className="w-10 h-10 text-saffron-500 mx-auto mb-3 opacity-60" aria-hidden="true" />
            <h3 className="text-lg font-bold text-dharma-text mb-1">
              No matching life topics found
            </h3>
            <p className="text-sm text-dharma-muted mb-5 leading-relaxed">
              Try searching with simpler terms such as &ldquo;peace&rdquo;, &ldquo;duty&rdquo;, &ldquo;fear&rdquo;, or reset the active filter.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="focus-ring inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 rounded-full bg-saffron-700 text-white text-xs font-bold shadow-md hover:bg-saffron-800 transition"
            >
              {`Show all ${wisdomTopics.length} topics`}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-6">
            {filteredTopics.map((topic, index) => {
              const isOddTail = filteredTopics.length % 2 === 1 && index === filteredTopics.length - 1;
              const row = Math.floor(index / 2);
              const isFeatured = isOddTail || (row % 2 === 0 ? index % 2 === 0 : index % 2 === 1);
              return (
                <WisdomTopicCard
                  key={topic.id}
                  topic={topic}
                  isFeatured={isFeatured}
                  className={isOddTail ? 'md:col-span-12' : isFeatured ? 'md:col-span-8' : 'md:col-span-4'}
                />
              );
            })}
          </div>
        )}

        {/* ── Mandatory Medical & Contextual Disclaimer ─────────────── */}
        <div className="mt-16 rounded-3xl hairline-warm-border bg-amber-500/5 dark:bg-amber-950/20 p-6 sm:p-8 backdrop-blur-sm manuscript-surface">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-700 dark:text-amber-400 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-serif font-bold text-dharma-text flex flex-wrap items-center gap-2">
                <span data-bi="en">Editorial Guide &amp; Contextual Note</span>
                <span data-bi="sep" aria-hidden="true">·</span>
                <span lang="hi" data-bi="hi" className="font-devanagari">शास्त्रीय मार्गदर्शन एवं संदर्भ सूचना</span>
                <span className="editorial-meta-pill text-amber-800 dark:text-amber-300 bg-amber-500/10 border-amber-500/20">
                  Editorial Application · Not Scripture
                </span>
              </h3>
              <p className="text-sm text-dharma-muted leading-relaxed">
                The teachings curated in <em>Wisdom for Life</em> provide philosophical contemplation, ethical grounding, and reflective clarity from Hindu scriptures (Bhagavad Gita, Upanishads, Mahabharata, and Bhakti Sutras).
              </p>
              <ul className="text-xs sm:text-sm text-dharma-muted space-y-1 list-disc list-inside pt-1">
                <li>
                  <strong className="text-dharma-text">Not for diagnosis:</strong> These insights address spiritual and philosophical discernment, not clinical pathologies.
                </li>
                <li>
                  <strong className="text-dharma-text">Not a medical replacement:</strong> Scripture is not a substitute for licensed psychiatric, psychological, or medical treatment. If you are experiencing clinical depression, severe anxiety, trauma, or emotional crisis, please reach out to a qualified healthcare professional right away. You deserve that care.
                </li>
                <li>
                  <strong className="text-dharma-text">Verified citations only:</strong> All reflections are grounded in authentic cited verses from the primary Sanskrit canon, avoiding ungrounded claims.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function WisdomTopicCard({
  topic,
  isFeatured = false,
  className = '',
}: {
  topic: WisdomTopicCard;
  isFeatured?: boolean;
  className?: string;
}) {
  // On a phone the card is one compact row (picture, title, two lines, a count), so the list of
  // every topic is a few screens long. From 768px it opens out into the full card. The title is
  // the card's one link and covers the whole card.
  return (
    <article
      id={`topic-card-${topic.slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-card hairline-warm-border bg-dharma-card manuscript-surface transition-all duration-standard hover:border-saffron-400/60 hover:shadow-raised dark:hover:border-saffron-500/50 md:rounded-3xl ${className}`}
    >
      {/* Top accent gradient bar */}
      <div className={`hidden h-1.5 w-full bg-gradient-to-r md:block ${topic.colorGradient}`} />

      {/* Main card body */}
      <div className={`flex flex-grow items-start gap-3.5 p-4 md:p-7 ${isFeatured ? 'md:grid md:grid-cols-12 md:gap-8' : 'md:flex-col md:items-stretch md:gap-0'}`}>
        <div className={`shrink-0 ${isFeatured ? 'md:col-span-4 md:flex md:flex-col md:items-start' : ''}`}>
          <div className={`flex w-full items-start justify-between gap-4 ${isFeatured ? 'md:flex-col md:justify-start md:gap-3' : 'md:mb-4'}`}>
            <div className="flex items-center justify-center rounded-group border border-stone-200/80 bg-stone-100/80 p-2 shadow-sm dark:border-stone-800/80 dark:bg-stone-900/80 md:rounded-2xl md:p-3">
              <TopicIllustration topicId={topic.id} size={80} className={`h-12 w-12 ${isFeatured ? 'md:h-24 md:w-24' : 'md:h-20 md:w-20'}`} />
            </div>

            <div className={`hidden md:block ${isFeatured ? '' : 'text-right'}`}>
              <span className="editorial-meta-pill text-saffron-800 dark:text-saffron-300 bg-saffron-500/10 border-saffron-500/20 mb-1.5">
                {topic.categoryLabelEn}
              </span>
              <div className={`flex items-center gap-1 text-[11px] tabular-nums text-dharma-muted ${isFeatured ? '' : 'justify-end'}`}>
                <Clock className="w-3 h-3" aria-hidden="true" />
                <span>{topic.readingTimeMinutes} min</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content column */}
        <div className={`flex min-w-0 flex-grow flex-col ${isFeatured ? 'md:col-span-8' : ''}`}>
          {/* Titles */}
          <div className="md:mb-3">
            <h3 className={`text-callout font-semibold leading-snug text-dharma-text transition-colors group-hover:text-saffron-700 dark:group-hover:text-saffron-400 md:font-serif md:font-bold ${isFeatured ? 'md:text-3xl' : 'md:text-2xl'}`}>
              <Link
                href={`/wisdom-for-life/${topic.slug}/`}
                data-vt="open"
                className="rounded-control outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-saffron-500"
              >
                {topic.titleEn}
              </Link>
            </h3>
            <p lang="hi" className="mt-0.5 font-devanagari text-subhead font-medium text-rose-700 dark:text-rose-400 md:text-lg md:font-semibold">
              {topic.titleHi}
            </p>
            <p lang="sa" className="mt-1 hidden font-devanagari text-xs italic text-dharma-muted line-clamp-1 md:block">
              {topic.sanskritSubtitle}
            </p>
          </div>

          {/* Short Premise */}
          <p className="mt-1 text-footnote leading-snug text-dharma-muted line-clamp-2 md:mb-4 md:mt-0 md:text-sm md:leading-relaxed md:line-clamp-3">
            {topic.shortDescEn}
          </p>
          <p className="mt-1.5 text-caption tabular-nums text-dharma-muted md:hidden">
            {topic.verses.length} verses · {topic.readingTimeMinutes} min
          </p>

          {/* Scripture Citation Preview Badges */}
          <div className="mt-auto hidden border-t border-stone-200/70 pt-3 dark:border-stone-800/70 md:block">
            <p className="text-[11px] uppercase tracking-[0.06em] font-semibold text-dharma-muted mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-saffron-600" aria-hidden="true" />
              <span>Curated Verses ({topic.verses.length})</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {/* Three references show the range of sources; the rest open on the topic page. */}
              {topic.verses.slice(0, 3).map((verse) => (
                <span
                  key={verse.id}
                  className="editorial-meta-pill bg-stone-100/90 dark:bg-stone-900/90 border-stone-300/70 dark:border-stone-800 text-stone-700 dark:text-stone-300"
                >
                  {verse.referenceDisplay}
                </span>
              ))}
              {topic.verses.length > 3 && (
                <span className="editorial-meta-pill text-dharma-muted">+{topic.verses.length - 3} more</span>
              )}
            </div>
          </div>
        </div>

        <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-dharma-muted md:hidden" aria-hidden="true" />
      </div>

      {/* Card footer: a cue, not a second link; the title above is the link. */}
      <div aria-hidden="true" className="hidden items-center justify-end border-t border-stone-200/70 bg-stone-50/60 px-6 py-3.5 dark:border-stone-800/70 dark:bg-stone-900/60 md:flex">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-saffron-700 transition-transform duration-fast group-hover:translate-x-1 dark:text-saffron-400">
          <span>Read the passages</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
}
