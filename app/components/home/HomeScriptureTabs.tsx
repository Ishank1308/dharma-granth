'use client';

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import Link from '@/app/components/SiteLink';
import type { ShowcaseScripture, ShowcaseTabId } from './home-showcase';
import { triggerTactileFeedback } from '@/lib/haptics-lazy';

const CATEGORY_TABS = [
  { id: 'featured', labelHi: 'प्रमुख ग्रन्थ', labelEn: 'Classics' },
  { id: 'upanishad', labelHi: 'उपनिषद्', labelEn: 'Upanishads' },
  { id: 'veda', labelHi: 'वेद संहिता', labelEn: 'Four Vedas' },
  { id: 'darshana', labelHi: 'गीता व दर्शन', labelEn: 'Philosophy' },
  { id: 'itihasa', labelHi: 'इतिहास व काव्‍य', labelEn: 'Itihāsa' },
  { id: 'purana', labelHi: 'पुराण', labelEn: 'Purāṇas' },
] as const;

type TabId = (typeof CATEGORY_TABS)[number]['id'] & ShowcaseTabId;


export function HomeScriptureTabs({ items }: { items: Record<ShowcaseTabId, ShowcaseScripture[]> }) {
  const [activeTab, setActiveTab] = useState<TabId>('featured');
  const tabsId = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = CATEGORY_TABS.length - 1;
    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = index === 0 ? last : index - 1; break;
      case 'ArrowRight': next = index === last ? 0 : index + 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    setActiveTab(CATEGORY_TABS[next].id);
    tabs.current[next]?.focus({ preventScroll: true });
    tabs.current[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  const currentItems = items[activeTab];

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label="ग्रन्थ श्रेणियां · Scripture Categories"
        className="flex items-center gap-2 overflow-x-auto pb-4 pt-1 scrollbar-none sm:mx-auto sm:w-fit sm:max-w-full sm:gap-1 sm:rounded-pill sm:border sm:border-separator-strong/80 sm:bg-surface-raised/70 sm:p-1.5 sm:shadow-raised sm:backdrop-blur-xl"
      >
        {CATEGORY_TABS.map((tab, index) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(element) => { tabs.current[index] = element; }}
              id={`${tabsId}-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`${tabsId}-panel`}
              tabIndex={isSelected ? 0 : -1}
              onKeyDown={(event) => handleTabKey(event, index)}
              onClick={() => {
                if (isSelected) return;
                triggerTactileFeedback('selection', 'softTap');
                setActiveTab(tab.id);
              }}
              className={`library-category-tab focus-ring relative isolate inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-pill border px-4 py-2 text-caption font-semibold motion-safe:transition-all duration-fast ease-out-soft motion-safe:active:scale-95 motion-reduce:transition-none motion-reduce:transform-none sm:px-3.5 ${
                isSelected
                  ? 'border-dharma-saffron/80 bg-tint-fill text-label-primary shadow-hairline ring-1 ring-inset ring-dharma-saffron/35'
                  : 'border-separator-strong/75 bg-surface-raised/75 text-label-tertiary backdrop-blur-md hover:border-dharma-saffron/45 hover:text-label-primary sm:border-transparent sm:bg-transparent sm:backdrop-blur-none sm:hover:bg-fill-quaternary'
              }`}
            >
              {isSelected && (
                // A CSS pop-in (colour.css), not a framer-motion layout animation: framer was the
                // only thing that made the home page load its 42 KB library.
                <span
                  aria-hidden="true"
                  className="library-category-indicator pointer-events-none absolute inset-0 -z-10 rounded-pill"
                />
              )}
              <span data-bi="en" className="text-footnote font-semibold">{tab.labelEn}</span>
              <span data-bi="sep" aria-hidden="true" className="text-caption font-normal text-label-tertiary">·</span>
              <span lang="hi" data-bi="hi" className="font-devanagari text-footnote font-normal">
                {tab.labelHi}
              </span>
            </button>
          );
        })}
      </div>

      <div
        key={activeTab}
        id={`${tabsId}-panel`}
        role="tabpanel"
        aria-labelledby={`${tabsId}-${activeTab}`}
        data-library-category={activeTab}
        className={`fluid-grid-md fluid-panel-swap mt-6 ${currentItems.length === 4 ? 'fluid-grid-four' : currentItems.length === 6 ? 'fluid-grid-six' : ''}`}
      >
        {currentItems.map((book) => (
          <article
            key={`${activeTab}-${book.id}`}
            data-vt-source
            className="library-showcase-book fluid-cq group relative flex flex-col overflow-hidden rounded-card border border-separator-strong/80 bg-surface-raised/80 p-4 shadow-raised motion-safe:transition-all duration-standard ease-out-soft hover:border-dharma-saffron/55 hover:shadow-lifted motion-safe:hover:-translate-y-1 motion-safe:active:scale-[0.99] motion-reduce:transition-none motion-reduce:transform-none sm:p-6"
          >
            {/* The book's designed cover (showcase-covers.ts, drawn in colour.css .library-cover): its
                letter over a pattern of its subject, on a ground of its own colour. No image, no script. */}
            <div
              className="library-book-art library-cover relative mb-3.5 h-24 shrink-0 overflow-hidden rounded-field sm:mb-4 sm:h-40"
              style={{ '--cover': book.colour } as CSSProperties}
              data-motif={book.cover?.motif}
              aria-hidden="true"
              data-decorative
            >
              <span className="library-cover-motif" />
              <span className="library-cover-title">{book.titleEn}</span>
              <span lang="sa" className="library-cover-glyph">{book.cover?.glyph}</span>
            </div>

            {/* Top row: Tags & Tradition */}
            <div className="pb-2 sm:pb-5">
              <div className="flex items-center justify-between gap-2">
                <span
                  lang="hi"
                  className="inline-flex items-center rounded-chip border border-separator/80 bg-surface-canvas/75 px-2.5 py-0.5 font-devanagari text-footnote font-medium text-label-secondary"
                >
                  {book.categoryTag}
                </span>
                <span className="text-caption-2 font-semibold uppercase tracking-wider text-tint">
                  {book.tradition}
                </span>
              </div>

              {/* Title Header */}
              <div className="mt-3.5">
                <h3 lang="sa" className="font-devanagari text-title-2 font-bold leading-snug text-label-primary transition-colors duration-fast group-hover:text-tint">
                  {book.titleSa}
                </h3>
                <p className="mt-1 text-footnote font-medium text-label-secondary">
                  {book.titleEn} <span aria-hidden="true" className="text-label-quaternary">·</span>{' '}
                  <span className="tabular-nums font-sans">{book.metrics}</span>
                </p>
              </div>

              {/* Mahāvākya / Essence Preview */}
              <div className="mt-4 rounded-group border border-separator/75 bg-surface-canvas/65 p-3.5 shadow-hairline">
                <p lang="sa" className="font-devanagari text-subhead font-medium leading-relaxed text-tint">
                  « {book.essenceQuote} »
                </p>
                <p lang="hi" className="mt-1.5 font-devanagari text-footnote leading-relaxed text-label-secondary">
                  {book.essenceMeaning}
                </p>
              </div>
            </div>

            {/* The whole card opens the book: the link's ::after covers the card (a stretched link),
                so the card needs no heavy button, only this quiet line. */}
            <div className="mt-auto flex items-center justify-end border-t border-separator/60 pt-3">
              <Link
                href={book.href}
                data-vt="open"
                className="library-showcase-link chevron-nudge inline-flex min-h-[44px] items-center gap-1.5 rounded-control px-1 text-subhead font-semibold text-tint after:absolute after:inset-0 after:rounded-card after:content-[''] focus-ring"
              >
                <span data-bi="en">Read</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi">अध्ययन आरम्भ करें</span>{' '}
                <span
                  aria-hidden="true"
                  className="inline-block motion-safe:transition-transform duration-fast ease-out-soft motion-safe:group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
                >
                  ›
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

