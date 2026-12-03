'use client';

import React, { useState, useMemo } from 'react';
import Link from '@/app/components/SiteLink';
import {
  Search,
  BookOpen,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  HeartHandshake,
  Clock,
  Compass,
  Filter,
  X,
} from 'lucide-react';
import type { WisdomCategory, WisdomTopicCard } from '@/lib/wisdom-topic-card';
import {
  LIFE_DISCOVERY_INTENTS,
  LIFE_DISCOVERY_QUICK_PICKS,
  type LifeDiscoveryKind,
} from '@/data/life-discovery-intents';
import { TopicIllustration } from './TopicIllustrations';
import { FadeUp } from '@/app/components/motion/primitives';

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

export function WisdomClient({ wisdomTopics, wisdomCategories }: { wisdomTopics: WisdomTopicCard[]; wisdomCategories: readonly WisdomCategory[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeIntent, setActiveIntent] = useState<string | null>(null);

  const filteredTopics = useMemo(() => {
    return wisdomTopics.filter((topic) => {
      // Category filter
      if (selectedCategory !== 'all' && topic.category !== selectedCategory) {
        return false;
      }

      // Explicitly selected study topic; never inferred from text or behavior.
      if (activeIntent && topic.slug !== activeIntent) {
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
  }, [wisdomTopics, selectedCategory, searchQuery, activeIntent]);

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setActiveIntent(null);
  };

  return (
    <div className="relative">
      {/* ── Search & Emotional Compass Bar ────────────────────────── */}
      <section className="relative mt-2 z-20 max-w-content mx-auto px-4 sm:px-6">
        <div className="rounded-3xl border border-dharma-border bg-dharma-card/95 backdrop-blur-xl p-5 sm:p-7 shadow-2xl transition-all">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
            {/* Live Search Input */}
            <div className="relative flex-1">
              <label htmlFor="wisdom-search" className="sr-only">
                Search by life topic, scripture, or passage
              </label>
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dharma-muted pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="wisdom-search"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeIntent) setActiveIntent(null);
                }}
                placeholder="Search a question, topic, scripture, or passage..."
                className="w-full min-h-[44px] rounded-2xl border border-dharma-border bg-dharma-bg/80 pl-12 pr-12 py-3.5 text-sm sm:text-base text-dharma-text placeholder:text-dharma-muted focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-500/20 transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="focus-ring absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-dharma-muted hover:text-dharma-text hover:bg-black/5 dark:hover:bg-white/10 transition"
                  aria-label="Clear search query"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Quick stats counter */}
            <div className="flex items-center justify-between md:justify-end gap-3 px-1 text-xs sm:text-sm text-dharma-muted font-medium">
              <span className="flex items-center gap-1.5 bg-saffron-500/10 text-saffron-700 dark:text-saffron-300 px-3 py-1.5 rounded-full border border-saffron-500/20">
                <Compass className="w-3.5 h-3.5" />
                <span>{wisdomTopics.length} जीवन-विषय</span>
              </span>
              <span>
                Showing <strong className="text-dharma-text">{filteredTopics.length}</strong> of {wisdomTopics.length}
              </span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-dharma-border">
            <div className="flex items-center gap-2 mb-2.5">
              <HeartHandshake className="w-4 h-4 text-saffron-600" />
              <p id="life-discovery-heading" className="text-xs font-bold uppercase tracking-wider text-dharma-muted">
                Choose a study starting point / अध्ययन का विषय चुनें
              </p>
            </div>
            <p className="mb-3 text-xs leading-relaxed text-dharma-muted">
              Explore a question, situation, or practice through selected passages and sources. These are study pathways, not diagnosis or treatment.
              <span lang="hi" className="ml-1 font-devanagari">चयनित श्लोकों और स्रोतों के साथ जीवन-विषय का अध्ययन करें। यह निदान या उपचार नहीं है।</span>
            </p>
            <div aria-labelledby="life-discovery-heading" className="fluid-grid-xs">
              {DISCOVERY_KIND_ORDER.map((kind) => {
                const kindId = `life-discovery-${kind}`;
                const kindLabel = DISCOVERY_KIND_LABELS[kind];
                const intents = LIFE_DISCOVERY_QUICK_PICKS.filter((intent) => intent.kind === kind);

                return (
                  <section
                    key={kind}
                    role="group"
                    aria-labelledby={`${kindId}-heading`}
                    className="min-w-0 rounded-2xl border border-dharma-border/70 bg-dharma-bg/35 p-3"
                  >
                    <h3 id={`${kindId}-heading`} className="mb-2 text-xs font-semibold text-dharma-muted">
                      <span data-bi="en">{kindLabel.en}</span>
                      <span data-bi="sep" aria-hidden="true"> · </span>
                      <span data-bi="hi" className="font-devanagari" lang="hi">{kindLabel.hi}</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {intents.map((intent) => {
                        const isSelected = activeIntent === intent.slug;
                        return (
                          <button
                            key={intent.slug}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => {
                              if (isSelected) {
                                setActiveIntent(null);
                              } else {
                                setActiveIntent(intent.slug);
                                setSearchQuery('');
                              }
                            }}
                            className={`inline-flex min-h-[44px] max-w-full items-center gap-1.5 rounded-xl border px-3 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500 focus-visible:ring-offset-2 ${
                              isSelected
                                ? 'border-saffron-700 bg-saffron-700 text-white'
                                : 'border-dharma-border bg-dharma-bg/60 text-dharma-text hover:border-saffron-400'
                            }`}
                          >
                            <span data-bi="en">{intent.labelEn}</span>
                            <span className={`text-[11px] font-devanagari ${isSelected ? 'text-white/95' : 'text-dharma-muted'}`} lang="hi" data-bi="hi">
                              {intent.labelHi}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Category Filters ─────────────────────────────────────── */}
      <section className="max-w-content mx-auto px-4 sm:px-6 pt-10 pb-6">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-saffron-600" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-dharma-muted">
              <span data-bi="en">Filter by Life Domain</span><span data-bi="sep"> (</span><span lang="hi" data-bi="hi">विषय वर्ग</span><span data-bi="sep">)</span>
            </h2>
          </div>

          {(selectedCategory !== 'all' || searchQuery || activeIntent) && (
            <button
              type="button"
              onClick={clearFilters}
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-xl px-2.5 text-xs text-saffron-700 dark:text-saffron-300 hover:underline font-semibold"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              Reset all filters
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {wisdomCategories.map((cat) => {
            const isSelected = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedCategory(cat.key);
                  setActiveIntent(null);
                }}
                className={`focus-ring inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-2xl text-xs sm:text-sm font-medium border transition-all ${
                  isSelected
                    ? 'border-saffron-700 bg-saffron-700 text-white shadow-md'
                    : 'border-dharma-border bg-dharma-card text-dharma-text hover:border-saffron-300 hover:bg-dharma-card/80'
                }`}
              >
                <span data-bi="en">{cat.labelEn}</span>
                <span data-bi="sep" aria-hidden="true">{' '}</span>
                <span lang="hi" data-bi="hi" className={`font-devanagari text-xs ${isSelected ? 'text-white/95' : 'text-dharma-muted'}`}>
                  {cat.labelHi}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── Topic Cards Grid ──────────────────────────────────────── */}
      <section className="max-w-content mx-auto px-4 sm:px-6 pb-20">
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
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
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
  return (
    <article
      id={`topic-card-${topic.slug}`}
      className={`group relative flex flex-col rounded-3xl hairline-warm-border bg-dharma-card manuscript-surface hover:border-saffron-400/60 dark:hover:border-saffron-500/50 hover:shadow-2xl transition-all duration-standard overflow-hidden ${className}`}
    >
      {/* Top accent gradient bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${topic.colorGradient}`} />

      {/* Main card body */}
      <div className={`p-6 sm:p-7 flex flex-col flex-grow ${isFeatured ? 'md:grid md:grid-cols-12 md:gap-8 md:items-start' : ''}`}>
        <div className={isFeatured ? 'md:col-span-4 flex flex-col items-start' : ''}>
          <div className="flex items-start justify-between w-full gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-stone-100/80 dark:bg-stone-900/80 border border-stone-200/80 dark:border-stone-800/80 shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
              <TopicIllustration topicId={topic.id} size={isFeatured ? 96 : 80} />
            </div>

            <div className="text-right">
              <span className="editorial-meta-pill text-saffron-800 dark:text-saffron-300 bg-saffron-500/10 border-saffron-500/20 mb-1.5">
                {topic.categoryLabelEn}
              </span>
              <div className="flex items-center justify-end gap-1 text-[11px] tabular-nums text-dharma-muted">
                <Clock className="w-3 h-3" />
                <span>{topic.readingTimeMinutes} min</span>
              </div>
            </div>
          </div>

          {isFeatured && (
            <div className="hidden md:flex items-center gap-1.5 text-xs text-saffron-700 dark:text-saffron-400 font-medium pt-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Editorial Spotlight</span>
            </div>
          )}
        </div>

        {/* Content column */}
        <div className={`flex flex-col flex-grow ${isFeatured ? 'md:col-span-8' : ''}`}>
          {/* Titles */}
          <div className="mb-3">
            <h3 className={`font-serif font-bold text-dharma-text group-hover:text-saffron-700 dark:group-hover:text-saffron-400 transition-colors ${isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
              {topic.titleEn}
            </h3>
            <p lang="hi" className="text-base sm:text-lg font-devanagari font-semibold text-rose-700 dark:text-rose-400 mt-0.5">
              {topic.titleHi}
            </p>
            <p lang="sa" className="text-xs font-devanagari text-dharma-muted italic mt-1 line-clamp-1">
              {topic.sanskritSubtitle}
            </p>
          </div>

          {/* Short Premise */}
          <p className="text-sm text-dharma-muted leading-relaxed line-clamp-3 mb-4">
            {topic.shortDescEn}
          </p>

          {/* Scripture Citation Preview Badges */}
          <div className="mt-auto pt-3 border-t border-stone-200/70 dark:border-stone-800/70">
            <p className="text-[11px] uppercase tracking-[0.06em] font-semibold text-dharma-muted mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-saffron-600" />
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
      </div>

      {/* Card Footer Action */}
      <div className="px-6 py-3.5 bg-stone-50/60 dark:bg-stone-900/60 border-t border-stone-200/70 dark:border-stone-800/70 flex items-center justify-between">
        <span className="text-xs text-dharma-muted font-devanagari font-medium">
          सम्पूर्ण शास्त्रीय समाधान
        </span>
        <Link
          href={`/wisdom-for-life/${topic.slug}/`}
          data-vt="open"
          className="focus-ring tap-target inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-saffron-700 dark:text-saffron-400 hover:text-saffron-800 dark:hover:text-saffron-300 transition-colors group-hover:translate-x-1 duration-fast"
          aria-label={`Explore scriptural guidance for ${topic.titleEn}`}
        >
          <span>Explore Teachings</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
