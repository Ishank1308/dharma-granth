'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import type { ShowcaseScripture, ShowcaseTabId } from './home-showcase';
import { triggerTactileFeedback } from '@/lib/haptics';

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
        className="flex items-center gap-2 overflow-x-auto pb-4 pt-1 scrollbar-none sm:mx-auto sm:w-fit sm:max-w-full sm:gap-1 sm:rounded-full sm:border sm:border-dharma-border/70 sm:bg-dharma-card/55 sm:p-1.5 sm:shadow-[inset_0_1px_0_var(--glass-specular-top)] sm:backdrop-blur-xl"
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
              className={`library-category-tab focus-ring relative isolate inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:px-3 ${
                isSelected
                  ? 'border-dharma-saffron text-dharma-text'
                  : 'border-dharma-border/75 bg-dharma-card/65 text-dharma-muted backdrop-blur-md hover:border-dharma-saffron/40 hover:text-dharma-text'
              }`}
            >
              {isSelected && (
                // A CSS pop-in (colour.css), not a framer-motion layout animation: framer was the
                // only thing that made the home page load its 42 KB library.
                <span
                  aria-hidden="true"
                  className="library-category-indicator pointer-events-none absolute inset-0 -z-10 rounded-full"
                />
              )}
              <span data-bi="en" className="text-sm">{tab.labelEn}</span>
              <span data-bi="sep" aria-hidden="true" className="text-xs font-normal">·</span>
              <span lang="hi" data-bi="hi" className="font-devanagari text-xs font-normal">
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
        className={`fluid-grid-md fluid-panel-swap mt-6 ${currentItems.length === 4 ? 'fluid-grid-four' : ''}`}
      >
        {currentItems.map((book) => (
          <article
            key={`${activeTab}-${book.id}`}
            data-vt-source
            className="library-showcase-book fluid-cq group relative flex flex-col overflow-hidden rounded-2xl border border-dharma-border/80 bg-dharma-card/75 p-5 shadow-raised backdrop-blur-xl transition-all hover:border-dharma-saffron/40 hover:shadow-hover sm:p-6"
            style={{ borderLeftWidth: '5px', borderLeftColor: book.colour }}
          >
            {/* The book's own licensed painting (the frontispiece its scripture page opens on, credits on
                /sources/), a CSS background so it costs no script. Data Saver shows the book's colour only. */}
            <div
              className="library-book-art relative mb-4 h-36 shrink-0 overflow-hidden rounded-xl border border-dharma-border/50 sm:h-40"
              style={{ backgroundColor: `color-mix(in srgb, ${book.colour} 22%, var(--dharma-card))` }}
              aria-hidden="true"
              data-decorative
            >
              <span className="library-book-art-image absolute inset-0" data-photo={book.photo} />
              <span className="cinemagraph-beam" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-amber-100/10" />
              <div className="pointer-events-none absolute inset-2 rounded-[10px] border border-white/25 dark:border-amber-200/15" />
            </div>

            {/* Top row: Tags & Tradition */}
            <div className="pb-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-md bg-dharma-bg px-2 py-0.5 text-xs font-medium text-dharma-muted border border-dharma-border/60">
                  {book.categoryTag}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-dharma-saffron">
                  {book.tradition}
                </span>
              </div>

              {/* Title Header */}
              <div className="mt-3.5">
                <h3 lang="sa" className="font-devanagari text-2xl font-bold text-dharma-text sm:text-[26px]">
                  {book.titleSa}
                </h3>
                <p className="text-[13px] font-medium text-dharma-text/80">
                  {book.titleEn} · <span className="tabular-nums font-sans">{book.metrics}</span>
                </p>
              </div>

              {/* Mahāvākya / Essence Preview */}
              <div className="mt-4 rounded-xl border border-dharma-border/50 bg-dharma-bg/60 p-3">
                <p lang="sa" className="font-devanagari text-sm font-medium text-dharma-saffron/90 leading-relaxed">
                  « {book.essenceQuote} »
                </p>
                <p lang="hi" className="mt-1 font-devanagari text-xs text-dharma-muted leading-relaxed">
                  {book.essenceMeaning}
                </p>
              </div>
            </div>

            {/* Bottom: Read Action */}
            <div className="mt-auto border-t border-dharma-border/50 pt-3">
              <Link
                href={book.href}
                data-vt="open"
                className="library-showcase-link chevron-nudge flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-dharma-border bg-dharma-bg/80 py-2.5 text-xs font-semibold text-dharma-text transition-all group-hover:border-dharma-saffron/50 group-hover:bg-dharma-saffron/10 group-hover:text-dharma-saffron focus-ring"
              >
                <span data-bi="en">Read</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi">अध्ययन आरम्भ करें</span>{' '}
                <span aria-hidden="true">›</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

