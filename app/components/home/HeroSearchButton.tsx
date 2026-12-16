'use client';

import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { openGlobalSearch } from '@/lib/search-events';

/** The hero's search field: a button that opens the ⌘K palette. */
export function HeroSearchButton() {
  const [shortcut, setShortcut] = useState('Ctrl K');

  useEffect(() => {
    setShortcut(/Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent) ? '⌘K' : 'Ctrl K');
  }, []);

  return (
    <div className="w-full max-w-[580px]">
      <button
        type="button"
        onClick={(event) => openGlobalSearch(undefined, event.currentTarget)}
        aria-haspopup="dialog"
        className="liquid-pill focus-ring group relative flex min-h-[54px] w-full items-center gap-3 rounded-card border border-separator-strong/80 bg-surface-raised/80 px-4 py-2 text-left text-body text-label-tertiary shadow-raised backdrop-blur-xl lift-hover motion-safe:transition-all duration-fast ease-out-soft hover:border-dharma-saffron/55 hover:text-label-primary hover:shadow-lifted focus-visible:border-dharma-saffron/70 focus-visible:ring-4 focus-visible:ring-tint/25 motion-safe:active:scale-[0.99] motion-reduce:transition-none motion-reduce:transform-none sm:px-5"
        aria-label={`श्लोक, शब्द या जीवन-प्रश्न खोजें Search verse or question ${shortcut} — Search scriptures`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/25"
        />
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-field border border-dharma-saffron/25 bg-tint-fill text-tint shadow-hairline motion-safe:transition-transform duration-fast ease-out-soft motion-safe:group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none">
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1 py-2">
          <span className="font-devanagari text-subhead font-medium text-label-primary" lang="hi">
            श्लोक, शब्द या जीवन-प्रश्न खोजें
          </span>{' '}
          <span className="mx-2.5 hidden h-3.5 w-px align-middle bg-separator-strong sm:inline-block" aria-hidden="true" />
          <span className="hidden text-footnote text-label-tertiary sm:inline">
            Search verse or question
          </span>{' '}
        </span>
        <kbd
          aria-hidden="true"
          className="kbd-hint hidden shrink-0 items-center rounded-chip border border-separator-strong bg-surface-elevated/90 px-2.5 py-1 font-sans text-caption-2 font-semibold text-label-secondary shadow-hairline backdrop-blur-sm transition-colors duration-fast group-hover:border-dharma-saffron/40 group-hover:text-label-primary sm:inline-flex"
        >
          {shortcut}
        </kbd>
      </button>
    </div>
  );
}
