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
    <div className="mx-auto w-full max-w-[580px]">
      <button
      type="button"
      onClick={(event) => openGlobalSearch(undefined, event.currentTarget)}
      aria-haspopup="dialog"
      className="liquid-pill focus-ring mx-auto mt-5 flex min-h-[54px] w-full max-w-[580px] items-center gap-2.5 rounded-2xl border border-dharma-border/80 bg-dharma-card/75 px-4 text-left text-body text-dharma-muted shadow-raised backdrop-blur-xl lift-hover transition-colors hover:border-dharma-saffron/45 hover:text-dharma-text sm:px-5"
      aria-label={`श्लोक, शब्द या जीवन-प्रश्न खोजें Search verse or question ${shortcut} — Search scriptures`}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-dharma-saffron/12 text-dharma-saffron shadow-[inset_0_1px_0_var(--glass-specular-top)]">
        <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1 py-2.5">
        <span className="font-devanagari text-sm font-medium text-dharma-text" lang="hi">
          श्लोक, शब्द या जीवन-प्रश्न खोजें
        </span>{' '}
        <span className="mx-2 hidden h-3.5 w-px align-middle bg-dharma-border sm:inline-block" aria-hidden="true" />
        <span className="hidden text-xs text-dharma-muted sm:inline">
          Search verse or question
        </span>{' '}
      </span>
      <kbd aria-hidden="true" className="kbd-hint hidden shrink-0 sm:inline-block rounded-md border border-dharma-border/80 bg-dharma-bg/65 px-2 py-0.5 font-sans text-xs text-dharma-text-secondary backdrop-blur-sm">{shortcut}</kbd>
      </button>
    </div>
  );
}
