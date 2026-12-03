'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from '@/app/components/SiteLink';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, BookOpen, Sparkles } from 'lucide-react';
import { dictionary, termCategories, type TermCategory } from '@/data/dictionary';
import { plural, verseCount } from '@/lib/format';

export function DictionaryClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TermCategory | 'all'>('all');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const q = new URLSearchParams(window.location.search).get('q');
      if (q) setSearchQuery(q);
    }
  }, []);

  const filteredTerms = useMemo(() => {
    let list = dictionary;

    if (selectedCategory !== 'all') {
      list = list.filter((t) => t.category === selectedCategory);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((t) => {
        const text = `${t.term} ${t.sanskrit} ${t.transliteration} ${t.shortDef} ${t.etymology}`.toLowerCase();
        return text.includes(q);
      });
    }

    return list;
  }, [searchQuery, selectedCategory]);

  return (
    <div className="space-y-5 sm:space-y-8">
      {/* Controls Bar: Search & Category Filter */}
      <div className="rounded-2xl border border-dharma-border bg-dharma-card p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 mb-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-lg">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-dharma-muted" aria-hidden="true" />
            <input
              type="text"
              aria-label="Search dictionary terms"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concepts e.g. Dharma, Atman, Moksha, कर्म..."
              className="focus-ring w-full min-h-[44px] rounded-xl border border-dharma-border/80 bg-dharma-bg pl-10 pr-10 py-2 text-sm text-dharma-text placeholder:text-dharma-muted/70 focus:border-saffron-400 focus:ring-2 focus:ring-saffron-400/20 transition shadow-inner"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="focus-ring rounded-full absolute right-1 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center text-dharma-muted hover:text-dharma-text"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Matches Counter */}
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="flex items-center gap-2 text-xs font-medium text-dharma-muted shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-saffron-600" aria-hidden="true" />
            <span>
              Showing <span className="font-bold text-dharma-text">{filteredTerms.length}</span> of {dictionary.length} terms
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter dictionary terms by category"
          className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`focus-ring shrink-0 min-h-[44px] rounded-full px-3 py-1 text-xs font-semibold transition ${
              selectedCategory === 'all'
                ? 'bg-saffron-700 text-white shadow-sm hover:bg-saffron-800'
                : 'border border-dharma-border bg-dharma-bg text-dharma-muted hover:border-saffron-300 hover:text-dharma-text'
            }`}
          >
            All Terms ({dictionary.length})
          </button>
          {termCategories.map((cat) => {
            const count = dictionary.filter((t) => t.category === cat.key).length;
            const isSelected = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(cat.key)}
                className={`focus-ring shrink-0 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-saffron-700 text-white shadow-sm hover:bg-saffron-800'
                    : 'border border-dharma-border bg-dharma-bg text-dharma-muted hover:border-saffron-300 hover:text-dharma-text'
                }`}
              >
                <span>
                  <span data-bi="en">{cat.label}</span>
                  <span data-bi="sep" aria-hidden="true"> (</span>
                  <span lang="sa" data-bi="hi" data-bi-lead className="font-devanagari text-[11px]">
                    {cat.sanskrit}
                  </span>
                  <span data-bi="sep" aria-hidden="true">)</span>
                </span>
                <span className="text-[11px] opacity-90">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredTerms.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-dharma-border bg-dharma-card p-12 text-center max-w-lg mx-auto">
          <BookOpen className="w-10 h-10 text-saffron-500 mx-auto mb-3 opacity-60" aria-hidden="true" />
          <h3 className="text-base font-serif font-bold text-dharma-text mb-1">
            No terms match &ldquo;{searchQuery}&rdquo; yet
          </h3>
          <p className="text-xs text-dharma-muted mb-4">
            You could check the spelling, or look across all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 px-4 py-2 rounded-xl bg-saffron-700 text-white text-xs font-semibold hover:bg-saffron-800 shadow-sm transition"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {/* initial={false}: terms are server-rendered visible; only later filter changes animate. */}
          <AnimatePresence initial={false}>
            {filteredTerms.map((term) => {
              const catMeta = termCategories.find((c) => c.key === term.category);
              return (
                <motion.div
                  key={term.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                >
                  <Link
                    href={`/dictionary/${term.id}/`}
                    className="focus-ring group relative flex flex-col justify-between h-full overflow-hidden rounded-2xl border border-dharma-border bg-dharma-card p-4 sm:p-6 hover:shadow-xl hover:border-saffron-300 transition-all duration-standard"
                  >
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${catMeta?.gradient || 'from-saffron-500 to-amber-600'}`} />

                    <div>
                      <div className="flex min-w-0 flex-wrap items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="break-words text-lg sm:text-xl font-serif font-bold text-dharma-text group-hover:text-saffron-700 transition">
                            {term.term}
                          </h3>
                          <p lang="sa" className="font-devanagari text-base text-saffron-700 dark:text-saffron-300 font-medium">
                            {term.sanskrit}
                          </p>
                        </div>
                        <span className="text-xs text-dharma-muted italic mt-1 font-mono">
                          {term.transliteration}
                        </span>
                      </div>

                      <p className="text-xs md:text-sm text-dharma-muted leading-relaxed line-clamp-3 mb-4">
                        {term.shortDef}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-dharma-border/60 flex items-center justify-between text-xs text-dharma-muted mt-auto">
                      <span className="text-[11px]">
                        {term.crossTradition.length} {plural(term.crossTradition.length, 'tradition')} · {verseCount(term.verses.length)}
                      </span>
                      <span className="font-semibold text-saffron-700 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                        Explore <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
