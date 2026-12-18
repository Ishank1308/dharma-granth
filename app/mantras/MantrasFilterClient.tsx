'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { SacredMantra } from '@/data/mantras';
import {
  Copy,
  Check,
  MessageCircle,
  BookOpen,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Search,
  X,
  HelpCircle,
} from 'lucide-react';
import { SITE_URL } from '@/lib/jsonld';
import { NavagrahaMandalam } from './NavagrahaMandalam';
import { OnThisPage } from '@/app/components/OnThisPage';
import { MantraShareImageButton } from './MantraShareImageButton';

type CategoryKey = 'all' | 'vedic' | 'shanti' | 'stotra';
/** A mantra as the index carries it. A very long hymn arrives as its first whole verses plus its full verse count; its own page has the rest. */
export type IndexMantra = SacredMantra & { fullVerseCount?: number };
/** Where a card's share text points: the mantra's own page when the index holds only a preview. */
const shareUrl = (m: IndexMantra) => (m.fullVerseCount ? `${SITE_URL}/mantras/${m.slug}/` : `${SITE_URL}/mantras/#${m.slug}`);
function preferredScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

const CARD_HUES = [
  'var(--hue-saffron)',
  'var(--hue-gold)',
  'var(--hue-lotus)',
  'var(--hue-peacock)',
  'var(--hue-indigo)',
  'var(--hue-tulsi)',
] as const;

/** A text's verses: lines gathered up to each closing double danda (॥, or || in IAST). */
function splitVerses(text: string, end: RegExp): string[] {
  const verses: string[] = [];
  let current: string[] = [];
  for (const line of text.split('\n')) {
    current.push(line);
    if (end.test(line.trim())) {
      verses.push(current.join('\n'));
      current = [];
    }
  }
  if (current.some((line) => line.trim())) verses.push(current.join('\n'));
  // A verse number on its own line ("1 ॥") belongs to the verse above it; a heading such as
  // "॥ अथ सूर्य ध्यानम् ॥" belongs to the verse below it.
  const merged: string[] = [];
  let heading = '';
  for (const verse of verses) {
    const lines = verse.split('\n').filter((l) => l.trim());
    if (merged.length && lines.length === 1 && /^[\d०-९.\s|॥]+$/.test(lines[0].trim())) {
      merged[merged.length - 1] += `\n${verse}`;
    } else if (lines.length === 1 && /^(॥|\|\|)/.test(lines[0].trim())) {
      heading += `${verse}\n`;
    } else {
      merged.push(heading + verse);
      heading = '';
    }
  }
  if (heading) merged.push(heading.trimEnd());
  return merged;
}

/**
 * How many whole verses a closed card shows: at least four lines, always ending on a verse
 * boundary, so a shloka is never cut midway. Short texts (eight lines or fewer) show in full.
 */
function versesShownClosed(verses: string[]): number {
  const lineCount = (v: string) => v.split('\n').filter((l) => l.trim()).length;
  const total = verses.reduce((sum, v) => sum + lineCount(v), 0);
  if (total <= 8) return verses.length;
  let lines = 0;
  for (let i = 0; i < verses.length; i++) {
    lines += lineCount(verses[i]);
    if (lines >= 4) return verses.length - (i + 1) >= 2 ? i + 1 : verses.length;
  }
  return verses.length;
}

const LONG_MEANING = 280;
const IAST_KEY = 'dharma.mantras.iast';

export function MantrasFilterClient({ mantras }: { mantras: IndexMantra[] }) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedSlugs, setExpandedSlugs] = useState<Set<string>>(() => new Set());
  /** Cards opened to their whole text (every verse, both meanings in full). */
  const [fullSlugs, setFullSlugs] = useState<Set<string>>(() => new Set());
  /** IAST under each mantra: off by default, the reader's choice kept on this device. */
  const [showIast, setShowIast] = useState(false);
  useEffect(() => {
    try {
      if (localStorage.getItem(IAST_KEY) === '1') setShowIast(true);
    } catch {
      // ignore
    }
  }, []);
  const toggleIast = () => {
    setShowIast((on) => {
      try {
        if (on) localStorage.removeItem(IAST_KEY);
        else localStorage.setItem(IAST_KEY, '1');
      } catch {
        // ignore
      }
      return !on;
    });
  };
  const toggleFull = (slug: string) =>
    setFullSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const toggleBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Support #slug or ?mantra=slug deep links without redirecting away from /mantras/
  useEffect(() => {
    const syncFromUrl = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const fromQuery = params.get('mantra');
        const fromHash = decodeURIComponent(window.location.hash.replace(/^#/, ''));
        const target = fromQuery || fromHash;
        if (!target) return;
        const matched = mantras.find((m) => m.slug === target || m.id === target);
        if (matched) {
          setActiveCategory('all');
          setExpandedSlugs((prev) => {
            const next = new Set(prev);
            next.add(matched.slug);
            return next;
          });
          setFullSlugs((prev) => new Set(prev).add(matched.slug));
          requestAnimationFrame(() => {
            cardRefs.current[matched.slug]?.scrollIntoView({ behavior: preferredScrollBehavior(), block: 'start' });
          });
        }
      } catch {
        // ignore
      }
    };

    syncFromUrl();
    window.addEventListener('hashchange', syncFromUrl);
    return () => window.removeEventListener('hashchange', syncFromUrl);
  }, [mantras]);

  const counts = useMemo(() => {
    return {
      all: mantras.length,
      vedic: mantras.filter((m) => m.category === 'vedic').length,
      shanti: mantras.filter((m) => m.category === 'shanti').length,
      stotra: mantras.filter((m) => m.category === 'stotra').length,
    };
  }, [mantras]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mantras.filter((m) => {
      if (activeCategory !== 'all' && m.category !== activeCategory) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.titleHi.toLowerCase().includes(q) ||
        m.sanskrit.toLowerCase().includes(q) ||
        m.transliteration.toLowerCase().includes(q) ||
        m.hindiMeaning.toLowerCase().includes(q) ||
        m.englishMeaning.toLowerCase().includes(q) ||
        m.sourceCoordinates.toLowerCase().includes(q) ||
        (m.rishi?.toLowerCase().includes(q) ?? false) ||
        (m.devata?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [mantras, activeCategory, query]);

  const toggleExpanded = (slug: string) => {
    setExpandedSlugs((prev) => {
      const next = new Set(prev);
      const opening = !next.has(slug);
      if (opening) {
        next.add(slug);
        try {
          const url = new URL(window.location.href);
          url.hash = slug;
          window.history.replaceState(null, '', url.toString());
        } catch {
          // ignore
        }
      } else {
        next.delete(slug);
      }
      return next;
    });
  };

  const collapseFromBottom = (slug: string) => {
    setExpandedSlugs((prev) => {
      const next = new Set(prev);
      next.delete(slug);
      return next;
    });
    requestAnimationFrame(() => {
      toggleBtnRefs.current[slug]?.focus({ preventScroll: true });
      cardRefs.current[slug]?.scrollIntoView({ behavior: preferredScrollBehavior(), block: 'nearest' });
    });
  };

  const onCopy = async (m: IndexMantra) => {
    try {
      const text = `${m.titleHi} (${m.title})\n\n${m.sanskrit}\n\nभावार्थ: ${m.hindiMeaning}\n\nEnglish: ${m.englishMeaning}\n\nस्रोत: ${m.sourceCoordinates}\n${shareUrl(m)}`;
      await navigator.clipboard.writeText(text);
      setCopiedId(m.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const categories: Array<{ key: CategoryKey; en: string; hi: string; count: number }> = [
    { key: 'all', en: 'All Mantras', hi: 'सभी मन्त्र', count: counts.all },
    { key: 'vedic', en: 'Vedic Mahamantras', hi: 'वैदिक मन्त्र', count: counts.vedic },
    { key: 'shanti', en: 'Shanti Patha', hi: 'शान्ति पाठ', count: counts.shanti },
    { key: 'stotra', en: 'Stotras', hi: 'स्तोत्र', count: counts.stotra },
  ];

  return (
    <div>
      {/* Search Filter Input */}
      <div className="mb-6 space-y-4">
        <div className="relative max-w-xl mx-auto">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-label-tertiary"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="मन्त्र खोजें — गायत्री, महामृत्युंजय, शान्ति पाठ, हनुमान चालीसा…"
            aria-label="मन्त्र खोजें (Search sacred mantras)"
            className="apple-field focus-ring !pl-11 !pr-11 text-subhead sm:text-body"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="खोज साफ़ करें (Clear search)"
              className="focus-ring chrome-press absolute right-0.5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-pill text-label-secondary hover:bg-fill-tertiary hover:text-label-primary"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Categories and the IAST switch stay in reach while a long list scrolls. */}
      <div className="apple-bar sticky top-[52px] z-20 -mx-gutter mb-6 flex items-center gap-2 overflow-x-auto border-y border-separator px-gutter py-2.5 no-scrollbar sm:mx-0 sm:flex-wrap sm:justify-center sm:rounded-pill sm:border">
        <div
          className="flex shrink-0 items-center gap-2 sm:flex-wrap sm:justify-center"
          role="group"
          aria-label="मन्त्र श्रेणियाँ (Mantra categories)"
        >
          {categories.map((tab) => {
            const active = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(tab.key)}
                className={
                  active
                    ? 'focus-ring apple-pill chrome-press min-h-tap shrink-0 px-4 py-2 text-footnote sm:text-subhead font-semibold'
                    : 'focus-ring glass-pill chrome-press inline-flex min-h-tap shrink-0 items-center rounded-pill border px-4 py-2 text-footnote sm:text-subhead font-medium text-label-primary hover:border-tint/45 hover:text-tint'
                }
              >
                <span>
                  <span data-bi="en">{tab.en}</span>
                  <span data-bi="sep" aria-hidden="true"> · </span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">{tab.hi}</span>
                </span>
                <span className="ml-1.5 tabular-nums opacity-85">({tab.count})</span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          aria-pressed={showIast}
          onClick={toggleIast}
          className={
            showIast
              ? 'focus-ring apple-pill apple-pill-tinted chrome-press min-h-tap shrink-0 px-3.5 py-2 text-footnote sm:text-subhead font-semibold'
              : 'focus-ring glass-pill chrome-press inline-flex min-h-tap shrink-0 items-center gap-1.5 rounded-pill border px-3.5 py-2 text-footnote sm:text-subhead font-medium text-label-secondary hover:border-tint/45 hover:text-label-primary'
          }
        >
          <span data-bi="en">IAST</span>
          <span data-bi="sep" aria-hidden="true"> · </span>
          <span lang="hi" data-bi="hi" className="font-devanagari">लिप्यन्तरण</span>
        </button>
      </div>

      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {filtered.length} मन्त्र मिले।
      </p>

      {/* The mantras now showing, so a row never points at one the search has hidden. */}
      <OnThisPage
        className="mx-auto mb-8"
        items={filtered.map((m) => ({ id: m.slug, hi: m.titleHi, en: m.title }))}
      />

      {filtered.length === 0 ? (
        <div
          className="apple-card p-10 text-center space-y-3"
          style={{ '--chip': 'var(--hue-saffron)' } as CSSProperties}
        >
          <p lang="hi" className="font-devanagari text-callout font-semibold text-label-primary">
            इस खोज से मेल खाता कोई मन्त्र नहीं मिला।
          </p>
          <p className="text-subhead text-label-secondary">
            No mantras matched &ldquo;{query}&rdquo;. Try clearing the search or switching categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('all');
            }}
            className="focus-ring apple-pill chrome-press min-h-tap px-4 py-2 text-footnote font-semibold"
          >
            <span data-bi="en">Show all mantras</span>
            <span data-bi="sep" aria-hidden="true">·</span>
            <span lang="hi" data-bi="hi" className="font-devanagari">सभी मन्त्र दिखाएँ</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:gap-8">
          {filtered.map((m, idx) => {
            const whatsappText = `${m.titleHi} (${m.title})\n\n${m.sanskrit}\n\nभावार्थ: ${m.hindiMeaning}\n\nEnglish: ${m.englishMeaning}\n\nस्रोत: ${m.sourceCoordinates}\n${shareUrl(m)}`;
            const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;
            const isCopied = copiedId === m.id;
            const isExpanded = expandedSlugs.has(m.slug);
            const detailId = `mantra-detail-${m.slug}`;
            const headingId = `mantra-heading-${m.slug}`;
            const isFull = fullSlugs.has(m.slug);
            const verses = splitVerses(m.sanskrit, /॥\s*[\d०-९.]*\s*॥?$/);
            const iastVerses = splitVerses(m.transliteration, /\|\|\s*[\d.]*\s*(\|\|)?$/);
            const shownClosed = versesShownClosed(verses);
            const previewOnly = Boolean(m.fullVerseCount);
            const totalVerses = m.fullVerseCount ?? verses.length;
            const hiddenVerses = totalVerses - shownClosed;
            const meaningsLong = m.hindiMeaning.length > LONG_MEANING || m.englishMeaning.length > LONG_MEANING;
            const canOpenFull = hiddenVerses > 0 || meaningsLong;
            const showAll = isFull || !canOpenFull;
            const sanskritShown = showAll ? m.sanskrit : verses.slice(0, shownClosed).join('\n');
            // Verses not on screen right now: past the closed cut, or (for a preview) past the preview.
            const versesNotShown = totalVerses - (showAll ? verses.length : shownClosed);
            // IAST follows the same verses when both texts split alike; otherwise it waits for the full view.
            const iastShown = showAll
              ? m.transliteration
              : iastVerses.length === verses.length
                ? iastVerses.slice(0, shownClosed).join('\n')
                : '';
            const fullId = `mantra-full-${m.slug}`;

            return (
              <article
                key={m.id}
                id={m.slug}
                ref={(el) => {
                  cardRefs.current[m.slug] = el;
                }}
                style={{ '--chip': CARD_HUES[idx % CARD_HUES.length] } as CSSProperties}
                className="apple-card scroll-mt-32 p-5 sm:p-8"
              >
                {/* Top row */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-separator pb-3.5 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="glass-pill inline-flex items-center gap-1 rounded-pill border px-3 py-0.5 text-footnote font-semibold text-tint">
                        <span data-bi="en">{m.categoryLabel}</span>
                        <span data-bi="sep" aria-hidden="true">·</span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">{m.categoryLabelHi}</span>
                      </span>
                      <span className="text-footnote text-label-secondary font-medium">
                        {m.sourceCoordinates}
                      </span>
                    </div>
                    <h2 id={headingId} className="mt-2.5 text-title-2 font-semibold text-label-primary">
                      <button
                        type="button"
                        onClick={() => toggleExpanded(m.slug)}
                        aria-expanded={isExpanded}
                        aria-controls={detailId}
                        className="focus-ring rounded-control text-left transition-colors duration-fast hover:text-tint"
                      >
                        <span data-bi="en">{m.title}</span>
                        <span data-bi="sep" aria-hidden="true"> · </span>
                        <span lang="sa" data-bi="hi" data-bi-lead className="font-devanagari font-normal text-label-secondary">
                          {m.titleHi}
                        </span>
                      </button>
                    </h2>
                  </div>
                </div>

                {/* Sanskrit Shloka */}
                <div id={fullId} className="verse-leaf my-4 rounded-card border border-separator bg-fill-quaternary p-4 sm:p-6 text-center">
                  {/* Whole verses only: a closed card stops at a verse boundary, never inside a shloka. */}
                  <p
                    lang="sa"
                    className="shloka-text font-sanskrit text-title-3 sm:text-title-2 font-normal leading-[var(--leading-devanagari)] text-label-primary whitespace-pre-line"
                  >
                    {sanskritShown}
                  </p>
                  {showIast && iastShown && (
                    <p lang="sa-Latn" className="mt-2.5 font-serif text-subhead italic text-label-secondary whitespace-pre-line">
                      {iastShown}
                    </p>
                  )}
                  {versesNotShown > 0 && (
                    <p className="mt-3 text-footnote text-label-secondary">
                      <span data-bi="en">{versesNotShown} more {versesNotShown === 1 ? 'verse' : 'verses'}</span>
                      <span data-bi="sep" aria-hidden="true"> · </span>
                      <span lang="hi" data-bi="hi" className="font-devanagari">{versesNotShown} और श्लोक</span>
                    </p>
                  )}
                </div>

                {/* Meanings */}
                <div className="space-y-3 my-4">
                  <div className="rounded-field border border-separator bg-fill-quaternary p-4">
                    <span lang="hi" className="font-devanagari text-footnote font-semibold text-tint block mb-1">
                      हिन्दी भावार्थ
                    </span>
                    <p lang="hi" className={`whitespace-pre-line font-devanagari text-subhead sm:text-callout leading-relaxed text-label-primary ${showAll ? '' : 'line-clamp-3'}`}>
                      {m.hindiMeaning}
                    </p>
                  </div>
                  <div className="rounded-field border border-separator bg-fill-quaternary p-4">
                    <span className="text-footnote font-semibold text-label-secondary block mb-1">
                      English Translation
                    </span>
                    <p className={`whitespace-pre-line font-serif text-subhead sm:text-callout italic leading-relaxed text-label-secondary ${showAll ? '' : 'line-clamp-3'}`}>
                      {m.englishMeaning}
                    </p>
                  </div>
                  {previewOnly && (
                    <a
                      href={`/mantras/${m.slug}/`}
                      className="focus-ring glass-pill chrome-press chevron-nudge inline-flex min-h-tap w-full items-center justify-center gap-1.5 rounded-field border px-4 py-2 text-footnote sm:text-subhead font-semibold text-label-primary hover:border-tint/45 hover:text-tint"
                    >
                      <span data-bi="en">{`Read all ${totalVerses} verses`}</span>
                      <span data-bi="sep" aria-hidden="true"> · </span>
                      <span lang="hi" data-bi="hi" className="font-devanagari">पूरा पढ़ें</span>
                    </a>
                  )}
                  {canOpenFull && !previewOnly && (
                    <button
                      type="button"
                      aria-expanded={isFull}
                      aria-controls={fullId}
                      onClick={() => toggleFull(m.slug)}
                      className="focus-ring glass-pill chrome-press inline-flex min-h-tap w-full items-center justify-center gap-1.5 rounded-field border px-4 py-2 text-footnote sm:text-subhead font-semibold text-label-primary hover:border-tint/45 hover:text-tint"
                    >
                      <span data-bi="en">{isFull ? 'Show less' : hiddenVerses > 0 ? `Read all ${verses.length} verses` : 'Read the full meaning'}</span>
                      <span data-bi="sep" aria-hidden="true"> · </span>
                      <span lang="hi" data-bi="hi" className="font-devanagari">{isFull ? 'कम दिखाएँ' : 'पूरा पढ़ें'}</span>
                      {isFull ? <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" /> : <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </button>
                  )}
                </div>

                {/* Footer row — inline toggle (zero page redirection) */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-separator text-footnote text-label-secondary">
                  <div className="flex flex-wrap items-center gap-3">
                    {m.rishi && (
                      <span>
                        <span lang="hi" className="font-devanagari">ऋषि:</span>{' '}
                        <strong lang="hi" className="font-devanagari text-label-primary font-normal">{m.rishi}</strong>
                      </span>
                    )}
                    {m.devata && (
                      <span>
                        <span lang="hi" className="font-devanagari">देवता:</span>{' '}
                        <strong lang="hi" className="font-devanagari text-label-primary font-normal">{m.devata}</strong>
                      </span>
                    )}
                    {m.chhandas && (
                      <span>
                        <span lang="hi" className="font-devanagari">छन्द:</span>{' '}
                        <strong lang="hi" className="font-devanagari text-label-primary font-normal">{m.chhandas}</strong>
                      </span>
                    )}
                  </div>

                  <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
                    <button
                      ref={(el) => {
                        toggleBtnRefs.current[m.slug] = el;
                      }}
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={detailId}
                      onClick={() => toggleExpanded(m.slug)}
                      className="focus-ring apple-pill apple-pill-tinted chrome-press min-h-tap px-4 py-2 text-footnote font-semibold"
                    >
                      <span lang="en" data-bi="en">{isExpanded ? 'Hide Explanation' : 'Detailed Explanation'}</span>
                      <span data-bi="sep" aria-hidden="true">·</span>
                      <span lang="hi" data-bi="hi" className="font-devanagari">
                        {isExpanded ? 'व्याख्या छिपाएँ' : 'पदच्छेद व विस्तृत व्याख्या देखें'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                    <div className="ml-auto flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onCopy(m)}
                        aria-label={`Copy ${m.title}`}
                        className="focus-ring glass-pill chrome-press inline-flex min-h-tap items-center gap-1.5 rounded-pill border px-3.5 py-2 text-footnote font-semibold text-label-primary hover:border-tint/45 hover:text-tint"
                      >
                        {isCopied ? <Check className="h-3.5 w-3.5 text-dharma-success" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span className="sr-only sm:not-sr-only">{isCopied ? 'Copied' : 'Copy'}</span>
                      </button>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Share ${m.title} on WhatsApp`}
                        className="focus-ring glass-pill chrome-press inline-flex min-h-tap items-center gap-1.5 rounded-pill border px-3.5 py-2 text-footnote font-semibold text-dharma-success hover:border-dharma-success/50"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="sr-only sm:not-sr-only">WhatsApp</span>
                      </a>
                      <MantraShareImageButton
                        mantra={m}
                        url={shareUrl(m)}
                        compact
                        className="focus-ring glass-pill chrome-press inline-flex min-h-tap items-center gap-1.5 rounded-pill border px-3.5 py-2 text-footnote font-semibold text-label-primary hover:border-tint/45 hover:text-tint"
                      />
                    </div>
                  </div>
                </div>

                {/* Inline Detailed Explanation (Padaccheda, Word-by-Word, Significance, FAQs) */}
                {isExpanded && (
                  <div
                    id={detailId}
                    role="region"
                    aria-labelledby={headingId}
                    className="liquid-reveal mt-6 space-y-6 border-t border-separator pt-6"
                  >
                    {/* 1. Padaccheda & Word-by-Word Meaning */}
                    {m.wordMeanings.length > 0 && (
                      <details aria-label={`पदच्छेद एवं शब्दार्थ — ${m.title}`} className="fold-ease group/pada" data-testid="mantra-padaccheda">
                        {/* Folded until a reader opens it. */}
                        <summary className="focus-ring glass-pill chrome-press flex min-h-tap cursor-pointer list-none items-center gap-2.5 rounded-field border px-4 py-3 [&::-webkit-details-marker]:hidden">
                          <BookOpen className="h-5 w-5 text-tint shrink-0" aria-hidden="true" />
                          <h3 className="min-w-0 flex-1 text-title-3 font-semibold text-label-primary">
                            <span lang="hi" data-bi="hi" className="font-devanagari">
                              पदच्छेद, अन्वय एवं शब्दार्थ
                            </span>{' '}
                            <span data-bi="sep" className="text-subhead font-normal text-label-secondary">· </span>
                            <span data-bi="en" data-bi-lead className="text-subhead font-normal text-label-secondary">Word-by-Word Meaning</span>
                          </h3>
                          <ChevronDown className="h-4 w-4 shrink-0 text-label-secondary transition-transform group-open/pada:rotate-180" aria-hidden="true" />
                        </summary>

                        {/* Compact mobile padaccheda: short rows, optional IAST/English on demand. */}
                        <div className="mt-3 grid gap-2 sm:hidden">
                          {m.wordMeanings.map((w, wordIdx) => (
                            <details key={wordIdx} className="fold-ease group rounded-field border border-separator bg-fill-quaternary px-3.5 py-2.5">
                              <summary className="focus-ring flex min-h-tap cursor-pointer list-none items-center gap-2 rounded-control [&::-webkit-details-marker]:hidden">
                                <span lang="sa" className="min-w-0 flex-[0_1_42%] font-devanagari text-subhead font-semibold leading-snug text-tint">
                                  {w.sanskrit}
                                </span>
                                <span lang="hi" className="min-w-0 flex-1 font-devanagari text-footnote leading-snug text-label-primary">
                                  {w.hindi}
                                </span>
                                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-label-secondary transition-transform group-open:rotate-180" aria-hidden="true" />
                              </summary>
                              <div className="mt-2 border-t border-separator pt-2 space-y-1">
                                <p className="font-serif text-footnote italic text-label-secondary">{w.iast}</p>
                                <p className="font-serif text-footnote leading-relaxed text-label-secondary">{w.english}</p>
                              </div>
                            </details>
                          ))}
                        </div>

                        {/* Tablet & Desktop 4-column table */}
                        <div className="mt-3 hidden sm:block overflow-x-auto rounded-card border border-separator bg-fill-quaternary shadow-hairline">
                          <table className="w-full text-left text-subhead">
                            <thead className="border-b border-separator bg-fill-tertiary text-footnote font-semibold text-label-secondary">
                              <tr>
                                <th scope="col" className="p-3.5 sm:px-4">
                                  <span data-bi="en">Sanskrit</span>
                                  <span data-bi="sep" aria-hidden="true"> · </span>
                                  <span lang="sa" data-bi="hi" className="font-devanagari">पद</span>
                                </th>
                                <th scope="col" className="p-3.5 sm:px-4">IAST</th>
                                <th scope="col" lang="hi" className="font-devanagari p-3.5 sm:px-4">हिन्दी अर्थ</th>
                                <th scope="col" className="p-3.5 sm:px-4">English Meaning</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-separator">
                              {m.wordMeanings.map((w, wordIdx) => (
                                <tr key={wordIdx} className="hover:bg-fill-quaternary transition-colors duration-fast">
                                  <td className="p-3.5 sm:px-4 whitespace-nowrap">
                                    <span
                                      lang="sa"
                                      className="font-devanagari font-semibold text-tint"
                                    >
                                      {w.sanskrit}
                                    </span>
                                  </td>
                                  <td className="p-3.5 sm:px-4 font-serif text-footnote italic text-label-secondary">
                                    {w.iast}
                                  </td>
                                  <td lang="hi" className="p-3.5 sm:px-4 font-devanagari text-subhead text-label-primary">
                                    {w.hindi}
                                  </td>
                                  <td className="p-3.5 sm:px-4 font-serif text-footnote text-label-secondary">
                                    {w.english}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </details>
                    )}

                    {/* 2. Dedicated Navagraha Mandalam inline for Navagraha Stotram */}
                    {m.slug === 'navagraha-stotram' && <NavagrahaMandalam inlineOnly />}

                    {/* 3. Spiritual Significance & Contemplation */}
                    <section
                      aria-label={`दार्शनिक रहस्य एवं साधना-महत्त्व — ${m.title}`}
                      className="rounded-card border border-separator bg-fill-quaternary p-5 sm:p-6 space-y-3"
                    >
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-tint shrink-0" aria-hidden="true" />
                        <h3 className="text-title-3 font-semibold text-label-primary">
                          <span lang="hi" data-bi="hi" className="font-devanagari">
                            दार्शनिक रहस्य एवं साधना-महत्त्व
                          </span>{' '}
                          <span data-bi="sep" className="text-subhead font-normal text-label-secondary">· </span>
                          <span data-bi="en" data-bi-lead className="text-subhead font-normal text-label-secondary">Spiritual Significance</span>
                        </h3>
                      </div>
                      <p lang="hi" className="font-devanagari text-subhead sm:text-callout leading-relaxed text-label-primary">
                        {m.significanceHi}
                      </p>
                      <p className="font-serif text-subhead italic leading-relaxed text-label-secondary border-t border-separator pt-3">
                        {m.significance}
                      </p>
                    </section>

                    {/* 4. Frequently Asked Questions */}
                    {m.faqs.length > 0 && (
                      <section aria-label={`जिज्ञासा समाधान — ${m.title}`} className="space-y-3">
                        <div className="flex items-center gap-2">
                          <HelpCircle className="h-5 w-5 text-tint shrink-0" aria-hidden="true" />
                          <h3 className="text-title-3 font-semibold text-label-primary">
                            <span lang="hi" data-bi="hi" className="font-devanagari">
                              जिज्ञासा समाधान
                            </span>{' '}
                            <span data-bi="sep" className="text-subhead font-normal text-label-secondary">· </span>
                            <span data-bi="en" data-bi-lead className="text-subhead font-normal text-label-secondary">Frequently Asked Questions</span>
                          </h3>
                        </div>
                        <div className="space-y-2.5">
                          {m.faqs.map((f, faqIdx) => (
                            <details
                              key={faqIdx}
                              className="fold-ease group rounded-field border border-separator bg-fill-quaternary p-4 transition-colors duration-fast"
                            >
                              <summary className="focus-ring rounded-control text-subhead sm:text-callout font-semibold text-label-primary cursor-pointer list-none flex items-center justify-between gap-3">
                                <span>{f.question}</span>
                                <span
                                  aria-hidden="true"
                                  className="text-tint text-title-3 font-semibold shrink-0 transition-transform duration-fast group-open:rotate-45"
                                >
                                  +
                                </span>
                              </summary>
                              <p className="mt-3 text-subhead leading-relaxed text-label-secondary border-t border-separator pt-3">
                                {f.answer}
                              </p>
                            </details>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Bottom Collapse Control */}
                    <div className="flex justify-center border-t border-separator pt-4">
                      <button
                        type="button"
                        onClick={() => collapseFromBottom(m.slug)}
                        className="focus-ring glass-pill chrome-press inline-flex min-h-tap items-center gap-2 rounded-pill border px-4 py-2 text-footnote font-semibold text-label-secondary hover:border-tint/45 hover:text-label-primary"
                      >
                        <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span lang="en" data-bi="en">Close detailed explanation</span>
                        <span data-bi="sep" aria-hidden="true">·</span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">
                          व्याख्या छिपाएँ
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
