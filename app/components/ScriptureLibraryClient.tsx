'use client';

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Link from '@/app/components/SiteLink';
import { ArrowRight, LayoutGrid, LayoutList, Search, SlidersHorizontal, X } from 'lucide-react';
import type { ScriptureCategory } from '@/data/types';
import type { DirectCitation } from '@/lib/search-citation';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { triggerTactileFeedbackLazy as triggerTactileFeedback } from '@/lib/haptics-lazy';
import { useConnectivity } from '@/lib/useConnectivity';
import {
  EMPTY_FILTERS,
  LANGUAGES,
  LENGTHS,
  SORT_OPTIONS,
  TOPICS,
  TRADITIONS,
  activeFilterCount,
  applyFilters,
  buildSearchable,
  facetCounts,
  formatNumber,
  plural,
  sortItems,
  suggestCorrection,
  type FacetKey,
  type Filters,
  type LibraryItem,
  type SortMode,
  type ViewMode,
} from '@/lib/library';
import { LibraryCard } from '@/app/components/library/LibraryCard';
import { FilterPanel, type FilterGroup, type GroupKey, type ToggleOption } from '@/app/components/library/FilterPanel';
import { openGlobalSearch } from '@/lib/search-events';
import { FilteredEmpty, LoadFailure, NoResults, OfflineBanner, SearchCorrection, type Relaxation } from '@/app/components/library/LibraryStates';

// The phone filter sheet renders nothing until opened; it and its animation library load on the first press.
const loadFilterSheet = () => import('@/app/components/library/FilterSheet');
const FilterSheet = dynamic(() => loadFilterSheet().then((m) => m.FilterSheet), { ssr: false });

type CategoryOption = { id: ScriptureCategory; label: string; description: string };

/** A library entry as the page passes it; `facts` may be missing if measuring the data files failed. */
type IncomingItem = Omit<LibraryItem, 'facts'> & { facts?: LibraryItem['facts'] };

const SAVED_KEY = 'dharma.saved_scriptures';
const NO_SAVED: string[] = [];

/** Older shared links used `lang=sanskrit|hindi|english`. */
const LEGACY_LANGUAGE: Record<string, string> = { sanskrit: 'sa', hindi: 'hi', english: 'en' };

const SORT_IDS = SORT_OPTIONS.map((o) => o.id as string);

function withFacts(item: IncomingItem): LibraryItem {
  return (
    item.facts
      ? (item as LibraryItem)
      : { ...item, facts: { languages: { sa: true, hi: item.hasData, en: item.hasData }, hindiCommentary: false } }
  );
}

interface UrlState {
  filters: Filters;
  sort: SortMode;
  view: ViewMode;
}

function readUrl(search: string, validCategories: string[]): UrlState {
  const p = new URLSearchParams(search);
  const only = (key: string, valid?: string[]) =>
    p.getAll(key).filter((v) => !valid || valid.indexOf(v) !== -1);
  const sort = p.get('sort') ?? '';
  const view = p.get('view');
  return {
    filters: {
      q: p.get('q') ?? '',
      category: only('category', validCategories),
      tradition: only('tradition', TRADITIONS.map((t) => t.id)),
      language: p
        .getAll('lang')
        .map((v) => LEGACY_LANGUAGE[v] ?? v)
        .filter((v) => LANGUAGES.some((l) => l.id === v)),
      topic: only('topic', TOPICS.map((t) => t.id)),
      author: only('author'),
      length: only('length', LENGTHS.map((l) => l.id)),
      explained: p.get('explained') === '1',
      beginner: p.get('beginner') === '1',
    },
    sort: SORT_IDS.indexOf(sort) !== -1 ? (sort as SortMode) : 'featured',
    view: view === 'detailed' ? 'detailed' : 'compact',
  };
}

function writeUrl(f: Filters, sort: SortMode, view: ViewMode): string {
  const p = new URLSearchParams();
  if (f.q.trim()) p.set('q', f.q.trim());
  f.category.forEach((v) => p.append('category', v));
  f.tradition.forEach((v) => p.append('tradition', v));
  f.language.forEach((v) => p.append('lang', v));
  f.topic.forEach((v) => p.append('topic', v));
  f.author.forEach((v) => p.append('author', v));
  f.length.forEach((v) => p.append('length', v));
  if (f.explained) p.set('explained', '1');
  if (f.beginner) p.set('beginner', '1');
  if (sort !== 'featured') p.set('sort', sort);
  if (view !== 'compact') p.set('view', view);
  const qs = p.toString();
  return qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
}

export function ScriptureLibraryClient({
  scriptures,
  categories,
  loadError = false,
  featured,
}: {
  scriptures: IncomingItem[];
  categories: CategoryOption[];
  /** The page could not read the catalogue. */
  loadError?: boolean;
  /** A curated block shown under the search bar while no search or filter is on. */
  featured?: ReactNode;
}) {
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [viewMode, setViewMode] = useState<ViewMode>('compact');
  const [sheetOpen, setSheetOpen] = useState(false);
  // Stays true after the first open, so the sheet can play its closing animation.
  const [sheetMounted, setSheetMounted] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const online = useConnectivity();
  const [saved, setSaved] = useLocalStorage<string[]>(SAVED_KEY, NO_SAVED);

  const items = useMemo(() => (Array.isArray(scriptures) ? scriptures.map(withFacts) : []), [scriptures]);
  const searchable = useMemo(() => buildSearchable(items), [items]);
  const categoryIds = useMemo(() => categories.map((c) => c.id as string), [categories]);

  // Read the URL once on mount. The writer below waits for the render that
  // follows (state flag, not a ref), otherwise it would erase ?q=… first.
  useEffect(() => {
    const url = readUrl(window.location.search, categoryIds);
    setFilters(url.filters);
    setSortMode(url.sort);
    setViewMode(url.view);
    setHydrated(true);
  }, [categoryIds]);

  useEffect(() => {
    if (!hydrated) return;
    window.history.replaceState(null, '', writeUrl(filters, sortMode, viewMode));
  }, [hydrated, filters, sortMode, viewMode]);

  const results = useMemo(() => sortItems(applyFilters(searchable, filters), sortMode), [searchable, filters, sortMode]);
  const activeCount = activeFilterCount(filters);
  const hasQuery = filters.q.trim().length > 0;
  const [directCitation, setDirectCitation] = useState<DirectCitation | null>(null);

  useEffect(() => {
    const raw = filters.q.trim();
    if (!raw || !/[0-9\u0966-\u096F]/.test(raw)) {
      setDirectCitation(null);
      return;
    }
    let active = true;
    import('@/lib/search-citation')
      .then((m) => {
        if (active) setDirectCitation(m.parseDirectCitation(raw));
      })
      .catch(() => {
        if (active) setDirectCitation(null);
      });
    return () => {
      active = false;
    };
  }, [filters.q]);

  /* ── Filter model ─────────────────────────────────────────────── */

  const groups = useMemo<FilterGroup[]>(() => {
    const build = (key: FacetKey, options: Array<{ id: string; label: string; hint?: string }>) => {
      const counts = facetCounts(searchable, filters, key, options.map((o) => o.id));
      return options.map((o) => ({ ...o, count: counts[o.id] ?? 0 }));
    };
    const authors = Array.from(new Set(items.map((i) => i.author).filter((a): a is string => !!a))).sort();
    const list: FilterGroup[] = [
      {
        key: 'category',
        title: 'Category',
        titleHi: 'श्रेणी',
        options: build('category', categories.filter((c) => items.some((i) => i.category === c.id)).map((c) => ({ id: c.id, label: c.label }))),
      },
      {
        key: 'tradition',
        title: 'Tradition',
        titleHi: 'परंपरा',
        options: build('tradition', TRADITIONS.map((t) => ({ id: t.id, label: t.label }))),
      },
      {
        key: 'language',
        title: 'Language',
        titleHi: 'भाषा',
        options: build('language', LANGUAGES.map((l) => ({ id: l.id, label: l.label, hint: l.id === 'en' ? undefined : l.native }))),
      },
      {
        key: 'length',
        title: 'Length',
        titleHi: 'लंबाई',
        options: build('length', LENGTHS.map((l) => ({ id: l.id, label: l.label, hint: l.hint }))),
        defaultOpen: false,
      },
      {
        key: 'topic',
        title: 'Topic',
        titleHi: 'विषय',
        options: build('topic', TOPICS.map((t) => ({ id: t.id, label: t.label }))),
        defaultOpen: false,
      },
    ];
    // Only a handful of texts record an author, so the group appears only when some do.
    if (authors.length > 0) {
      list.push({
        key: 'author',
        title: 'Author',
        titleHi: 'रचयिता',
        options: build('author', authors.map((a) => ({ id: a, label: a }))),
        defaultOpen: false,
      });
    }
    return list;
  }, [searchable, filters, items, categories]);

  const toggles = useMemo<ToggleOption[]>(
    () => [
      { key: 'explained', label: 'Text in the library', labelHi: 'श्लोक पुस्तकालय में', count: facetCounts(searchable, filters, 'explained', ['on']).on },
      { key: 'beginner', label: 'Beginner friendly', labelHi: 'नए पाठकों के लिए', count: facetCounts(searchable, filters, 'beginner', ['on']).on },
    ],
    [searchable, filters],
  );

  const toggleValue = useCallback((key: GroupKey, id: string) => {
    setFilters((f) => ({ ...f, [key]: f[key].indexOf(id) === -1 ? [...f[key], id] : f[key].filter((v) => v !== id) }));
  }, []);
  const toggleFlag = useCallback((key: 'explained' | 'beginner') => setFilters((f) => ({ ...f, [key]: !f[key] })), []);
  const clearFilters = useCallback(() => setFilters((f) => ({ ...EMPTY_FILTERS, q: f.q })), []);
  const clearAll = useCallback(() => setFilters(EMPTY_FILTERS), []);
  const setQuery = (q: string) => setFilters((f) => ({ ...f, q }));

  const toggleSave = useCallback(
    (id: string) => {
      triggerTactileFeedback('light', 'softTap');
      setSaved((prev) => (prev.indexOf(id) === -1 ? [...prev, id] : prev.filter((s) => s !== id)));
    },
    [setSaved],
  );

  /* ── Active chips and "what to relax" ─────────────────────────── */

  const labelFor = useCallback(
    (key: GroupKey, id: string) => groups.find((g) => g.key === key)?.options.find((o) => o.id === id)?.label ?? id,
    [groups],
  );

  const chips = useMemo(() => {
    const out: Array<{ id: string; label: string; clear: () => void; facet: FacetKey }> = [];
    (['category', 'tradition', 'language', 'length', 'topic', 'author'] as GroupKey[]).forEach((key) => {
      filters[key].forEach((id) => {
        out.push({ id: `${key}:${id}`, label: labelFor(key, id), facet: key, clear: () => toggleValue(key, id) });
      });
    });
    if (filters.explained) out.push({ id: 'explained', label: 'Text in the library', facet: 'explained', clear: () => toggleFlag('explained') });
    if (filters.beginner) out.push({ id: 'beginner', label: 'Beginner friendly', facet: 'beginner', clear: () => toggleFlag('beginner') });
    return out;
  }, [filters, labelFor, toggleValue, toggleFlag]);

  const relaxations = useMemo<Relaxation[]>(() => {
    if (results.length > 0) return [];
    const seen: Record<string, boolean> = {};
    const out: Relaxation[] = [];
    chips.forEach((chip) => {
      if (seen[chip.facet]) return;
      seen[chip.facet] = true;
      const without: Filters = { ...filters, [chip.facet]: Array.isArray(filters[chip.facet as GroupKey]) ? [] : false };
      const count = applyFilters(searchable, without).length;
      if (count > 0) {
        const label = chips.filter((c) => c.facet === chip.facet).map((c) => c.label).join(', ');
        out.push({ label, count, onApply: () => setFilters(without) });
      }
    });
    // The search text itself can be the thing ruling everything out.
    if (filters.q.trim()) {
      const count = applyFilters(searchable, { ...filters, q: '' }).length;
      if (count > 0) out.push({ label: `search: ${filters.q.trim()}`, count, onApply: () => setFilters((f) => ({ ...f, q: '' })) });
    }
    return out.sort((a, b) => b.count - a.count).slice(0, 3);
  }, [results.length, chips, filters, searchable]);

  const suggestion = useMemo(() => {
    if (results.length > 0 || !hasQuery) return null;
    const fixed = suggestCorrection(searchable, filters.q);
    return fixed && applyFilters(searchable, { ...filters, q: fixed }).length > 0 ? fixed : null;
  }, [results.length, hasQuery, searchable, filters]);

  /* ── Render ───────────────────────────────────────────────────── */

  if (loadError || items.length === 0) {
    return (
      <>
        <div className="mx-auto max-w-3xl px-gutter py-12">
          <LoadFailure onRetry={() => window.location.reload()} />
        </div>
        {featured && <div className="mx-auto max-w-wide px-gutter pb-12">{featured}</div>}
      </>
    );
  }

  const panel = (idPrefix: string) => (
    <FilterPanel idPrefix={idPrefix} groups={groups} toggles={toggles} filters={filters} onToggleValue={toggleValue} onToggleFlag={toggleFlag} />
  );

  const viewButton = (mode: ViewMode, label: string, Icon: typeof LayoutGrid) => (
    <button
      type="button"
      onClick={() => setViewMode(mode)}
      aria-pressed={viewMode === mode}
      className={`focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-control px-3 text-footnote transition-colors duration-fast motion-safe:active:scale-[0.98] motion-reduce:transform-none ${
        viewMode === mode
          ? 'bg-surface-raised font-semibold text-label-primary shadow-hairline ring-1 ring-separator/80'
          : 'text-label-secondary hover:text-label-primary'
      }`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {/* Icon-only on phones so the sort menu and both view buttons fit one row. */}
      <span className="sr-only sm:not-sr-only">{label}</span>
    </button>
  );

  return (
    <div className="mx-auto max-w-wide px-gutter pb-20">
      {online === false && (
        <div className="pt-5">
          <OfflineBanner />
        </div>
      )}

      {/* Sticky search: always in reach while scrolling a long list. */}
      <div className="material-regular apple-bar sticky top-[52px] z-30 -mx-5 border-b border-separator/80 px-5 py-3 shadow-hairline transition-colors duration-fast sm:-mx-6 sm:px-6">
        <div className="mx-auto flex max-w-wide items-center gap-3">
          <div className="relative min-w-0 flex-1">
            <label className="relative block min-w-0 w-full">
              <span className="sr-only">Search scriptures</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 z-[1] h-4 w-4 -translate-y-1/2 text-label-tertiary" aria-hidden="true" />
              <input
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                value={filters.q}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the library…"
                title="Search a title, topic or verse, for example Gita 2.47 or Yoga Sutra 1.2"
                className="min-h-[44px] w-full rounded-field border border-separator/80 bg-fill-tertiary/90 py-2.5 pl-11 pr-11 text-body text-label-primary shadow-hairline outline-none transition-colors duration-fast placeholder:text-label-tertiary focus:border-tint/50 focus:bg-surface-raised focus:ring-2 focus:ring-tint/30"
              />
            </label>
            {filters.q.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="focus-ring absolute right-1 top-1/2 flex h-10 w-10 min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-control text-label-tertiary transition-colors duration-fast hover:text-label-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setSheetMounted(true);
              setSheetOpen(true);
            }}
            onPointerEnter={() => void loadFilterSheet()}
            onPointerDown={() => void loadFilterSheet()}
            onFocus={() => void loadFilterSheet()}
            aria-haspopup="dialog"
            className="focus-ring relative inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-field border border-separator/80 bg-fill-tertiary/90 px-4 text-subhead font-medium text-label-primary shadow-hairline transition-colors duration-fast hover:border-separator-strong hover:bg-fill-secondary lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters
            {activeCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-tint px-1.5 text-caption-2 font-semibold text-on-tint" aria-label={`${activeCount} active`}>
                {activeCount}
              </span>
            )}
          </button>
        </div>

        {/* Quick category pills: a shortcut beside the Filters sheet on phones and tablets. On a wide
            screen the sidebar holds the same choices, so the pills step aside there. */}
        <div className="scroll-fade-x mx-auto mt-2.5 flex max-w-wide items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:hidden">
          {[
            { id: 'all', en: `All ${items.length}`, label: 'सभी' },
            { id: 'vedanta', en: 'Vedanta', label: 'वेदान्त', matchCat: ['vedanta'] },
            { id: 'upanishad', en: 'Upanishads', label: 'उपनिषद्', matchCat: ['upanishad'] },
            { id: 'veda', en: 'Vedas', label: 'वेद', matchCat: ['veda'] },
            { id: 'itihasa', en: 'Itihasa', label: 'इतिहास', matchCat: ['itihasa'] },
            { id: 'purana', en: 'Puranas', label: 'पुराण', matchCat: ['purana'] },
          ].map((pill) => {
            const isAll = pill.id === 'all';
            const isActive = isAll
              ? filters.category.length === 0
              : pill.matchCat?.some((c) => filters.category.includes(c));

            return (
              <button
                key={pill.id}
                type="button"
                aria-pressed={Boolean(isActive)}
                onClick={() => {
                  triggerTactileFeedback('light', 'softTap');
                  if (isAll) {
                    setFilters((f) => ({ ...f, category: [] }));
                  } else {
                    setFilters((f) => ({
                      ...f,
                      category: isActive
                        ? f.category.filter((c) => !pill.matchCat?.includes(c))
                        : [...new Set([...f.category, ...(pill.matchCat || [])])],
                    }));
                  }
                }}
                className={`focus-ring inline-flex min-h-[44px] shrink-0 items-center rounded-pill px-4 py-2 text-footnote transition-colors duration-fast motion-safe:active:scale-[0.97] motion-reduce:transform-none ${
                  isActive
                    ? 'border border-tint/40 bg-tint font-semibold text-on-tint shadow-hairline'
                    : 'border border-separator/80 bg-surface-raised/85 font-medium text-label-secondary hover:border-separator-strong hover:bg-fill-tertiary hover:text-label-primary'
                }`}
              >
                <span data-bi="en">{pill.en}</span>
                <span data-bi="sep" aria-hidden="true">&nbsp;·&nbsp;</span>
                <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-medium">{pill.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Curated picks sit below the search bar, and step aside once someone is searching or filtering. */}
      {activeCount === 0 && !hasQuery && featured}

      <div className="pt-6 lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-10">
        <aside aria-label="Filters" className="hidden lg:block">
          <div className="sticky top-[136px] max-h-[calc(100dvh-156px)] overflow-y-auto rounded-card border border-separator/80 bg-surface-raised/90 p-3.5 shadow-raised">
            <div className="flex items-center justify-between px-2 pb-2">
              <h2 className="text-body font-semibold text-label-primary">
                <span data-bi="en">Filters</span>{' '}
                <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari text-subhead font-normal text-label-secondary">फ़िल्टर</span>
              </h2>
              {activeCount > 0 && (
                <button type="button" onClick={clearFilters} className="focus-ring min-h-[44px] rounded-control px-2.5 text-footnote font-medium text-tint hover:underline">
                  Clear all
                </button>
              )}
            </div>
            {panel('side')}
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p role="status" aria-live="polite" className="text-subhead text-label-secondary">
              <span className="font-semibold text-label-primary">{formatNumber(results.length)}</span> of {plural(items.length, 'text')}
              <span lang="hi" className="ml-2 font-devanagari">परिणाम</span>
              {hasQuery && (
                <>
                  {' '}
                  for <span className="font-semibold text-label-primary">“{filters.q.trim()}”</span>
                </>
              )}
            </p>
            <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
              {hasQuery && (
                <button
                  type="button"
                  onClick={(event) => openGlobalSearch(filters.q.trim(), event.currentTarget)}
                  aria-label={`Search all content for ${filters.q.trim()}`}
                  className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-field border border-tint/30 bg-tint-fill px-3.5 text-footnote font-semibold text-label-primary transition-colors duration-fast hover:border-tint/60 hover:bg-tint/15"
                >
                  <Search className="h-4 w-4 text-tint" aria-hidden="true" />
                  <span lang="hi" className="font-devanagari">सभी में खोजें</span>
                  <span className="hidden sm:inline">· Search all</span>
                </button>
              )}
              <label className="inline-flex min-h-[44px] min-w-0 items-center gap-2 rounded-track border border-separator/80 bg-fill-tertiary/85 pl-3 text-footnote text-label-secondary shadow-hairline">
                Sort
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="min-h-[44px] cursor-pointer rounded-control bg-transparent py-1.5 pl-1 pr-3 font-semibold text-label-primary outline-none"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id} className="bg-surface-raised text-label-primary">
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
              <div role="group" aria-label="Card view" className="inline-flex rounded-track border border-separator/80 bg-fill-tertiary/85 p-0.5 shadow-hairline">
                {viewButton('compact', 'Compact', LayoutGrid)}
                {viewButton('detailed', 'Detailed', LayoutList)}
              </div>
            </div>
          </div>

          {chips.length > 0 && (
            <ul aria-label="Active filters" className="mt-4 flex flex-wrap items-center gap-2">
              {chips.map((chip) => (
                <li key={chip.id}>
                  <button
                    type="button"
                    onClick={chip.clear}
                    aria-label={`Remove filter: ${chip.label}`}
                    className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border border-tint/25 bg-tint-fill pl-3.5 pr-2.5 text-footnote font-medium text-tint transition-colors duration-fast hover:border-tint/45 hover:bg-tint/15"
                  >
                    {chip.label}
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
              <li>
                <button type="button" onClick={clearFilters} className="focus-ring min-h-[44px] rounded-pill px-3 text-footnote font-semibold text-label-secondary underline-offset-4 hover:text-label-primary hover:underline">
                  Clear filters
                </button>
              </li>
            </ul>
          )}

          <div className="mt-6">
            {directCitation && (
              <div className="mb-5">
                <Link
                  href={directCitation.href}
                  data-vt="open"
                  className="apple-card focus-ring group flex items-center justify-between gap-4 border border-tint/35 p-4 shadow-raised transition-colors duration-fast hover:border-tint/70 motion-safe:transition-transform motion-safe:duration-standard motion-safe:[@media(hover:hover)]:hover:-translate-y-0.5 motion-reduce:transform-none"
                >
                  <div className="min-w-0">
                    <p className="text-footnote font-bold text-tint">
                      <span className="uppercase tracking-[0.14em]">Exact reference</span>{' '}
                      <span aria-hidden="true">·</span>{' '}
                      <span lang="hi" className="font-devanagari">सीधा श्लोक</span>
                    </p>
                    <p className="mt-1 truncate text-callout font-semibold text-label-primary group-hover:text-tint">
                      {directCitation.title}
                    </p>
                    <p lang="hi" className="mt-0.5 truncate font-devanagari text-footnote text-label-secondary">
                      {directCitation.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-pill bg-tint px-4 py-2 text-caption font-semibold text-on-tint shadow-hairline motion-safe:transition-transform motion-safe:duration-fast motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none">
                    <span>Open</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            )}
            <p lang="hi" className="mb-4 font-devanagari text-footnote leading-relaxed text-label-secondary">
              भाषा प्रतिशत केवल यहाँ उपलब्ध श्लोकों में भाषा-पाठ की उपलब्धता दिखाते हैं; ये सम्पूर्ण ग्रंथ के प्रकाशन या विद्वत्-सत्यापन का प्रमाण नहीं हैं।
            </p>
            {/* Parent heading for the cards' h3s (the visible Filters h2 is desktop-only). */}
            <h2 className="sr-only"><span data-bi="en">Texts</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">ग्रंथ</span></h2>
            {results.length === 0 ? (
              activeCount > 0 ? (
                <FilteredEmpty
                  total={items.length}
                  relaxations={relaxations}
                  onClearFilters={clearFilters}
                  suggestion={suggestion}
                  onApplySuggestion={() => suggestion && setQuery(suggestion)}
                />
              ) : suggestion ? (
                <SearchCorrection query={filters.q.trim()} suggestion={suggestion} onApply={() => setQuery(suggestion)} onClear={() => setQuery('')} />
              ) : (
                <NoResults query={filters.q.trim()} onClear={() => setQuery('')} />
              )
            ) : (
              <ul className={`reveal-grid ${viewMode === 'detailed' ? 'fluid-grid-fill-lg' : 'fluid-grid-fill-sm max-sm:gap-2.5'}`}>
                {results.map((item) => (
                  <li key={item.id} className="fluid-cq min-w-0">
                    <div className="h-full rounded-card motion-safe:transition-transform motion-safe:duration-standard motion-safe:ease-out-soft motion-safe:[@media(hover:hover)]:hover:-translate-y-0.5 motion-reduce:transform-none">
                      <LibraryCard
                        item={item}
                        categoryLabel={categories.find((c) => c.id === item.category)?.label ?? item.category}
                        view={viewMode}
                        saved={saved.indexOf(item.id) !== -1}
                        onToggleSave={toggleSave}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {sheetMounted && (
        <FilterSheet open={sheetOpen} onClose={() => setSheetOpen(false)} resultCount={results.length} activeCount={activeCount} onClear={clearFilters}>
          {panel('sheet')}
        </FilterSheet>
      )}
    </div>
  );
}
