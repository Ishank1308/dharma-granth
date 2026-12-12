'use client';

import { useId, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { ChevronLeft, ChevronRight, ImageIcon, ListOrdered } from 'lucide-react';
import { useEverTrue } from '@/lib/use-ever-true';
import type { SharePassage } from '@/lib/sacred-share';

// The verse page's own share window, loaded the first time it opens so it stays out of the
// page's first-load JS.
const SacredShareModal = dynamic(() => import('./SacredShareModal').then((m) => m.SacredShareModal), {
  ssr: false,
});

interface Props {
  /**
   * What can go on the card: one passage, or one per verse of a long stotra. A function is
   * called when the window first opens, so a page with many texts does no work up front; keep
   * it stable (useCallback) so it is not rebuilt on every render. A server page passes the list.
   */
  passages: SharePassage[] | (() => SharePassage[]);
  /** Accessible name of the button, e.g. "Share Hanuman Chalisa as an image". */
  label: string;
  /** Window title. */
  heading?: string;
  headingHi?: string;
  /** Icon with a short label from the small breakpoint up, for a row of small actions. */
  compact?: boolean;
  className?: string;
}

/**
 * "Share as image" for texts outside the verse reader (Sacred Mantras, festival chants, vrata
 * mantras): opens the verse page's share window on the same card, with a verse picker when a
 * long stotra is shared one verse at a time.
 */
export function ShareImageButton({
  passages,
  label,
  heading = 'Share as an image',
  headingHi = 'साझा करने हेतु सुंदर चित्र बनाएं',
  compact = false,
  className,
}: Props) {
  const [open, setOpen] = useState(false);
  const loaded = useEverTrue(open);
  const list = useMemo(
    () => (loaded ? (typeof passages === 'function' ? passages() : passages) : []),
    [loaded, passages],
  );
  const [index, setIndex] = useState(0);
  const selectId = useId();
  const current = list[Math.min(index, list.length - 1)];

  const picker =
    list.length > 1 ? (
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dharma-border/40 pb-2.5">
        <label htmlFor={selectId} className="flex items-center gap-1 font-bold text-dharma-muted">
          <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
          <span data-bi="en">Verse</span>
          <span data-bi="sep" aria-hidden="true">
            ·
          </span>
          <span lang="hi" data-bi="hi" className="font-devanagari">
            श्लोक
          </span>
        </label>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            aria-label="Previous verse"
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border border-dharma-border bg-dharma-card text-dharma-muted transition hover:text-dharma-text disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <select
            id={selectId}
            lang="hi"
            value={Math.min(index, list.length - 1)}
            onChange={(e) => setIndex(Number(e.target.value))}
            className="focus-ring min-h-[44px] max-w-[10rem] rounded-lg border border-dharma-border bg-dharma-card px-2 font-devanagari text-xs font-semibold text-dharma-text"
          >
            {list.map((p, i) => (
              <option key={p.id} value={i}>
                {p.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(list.length - 1, i + 1))}
            disabled={index >= list.length - 1}
            aria-label="Next verse"
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border border-dharma-border bg-dharma-card text-dharma-muted transition hover:text-dharma-text disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    ) : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={label}
        aria-haspopup="dialog"
        className={
          className ??
          'focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-dharma-border bg-dharma-bg px-4 text-xs font-semibold text-dharma-text transition hover:border-saffron-400 sm:text-sm'
        }
      >
        <ImageIcon className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
        {compact ? (
          <span className="sr-only sm:not-sr-only">Image</span>
        ) : (
          <>
            <span data-bi="en">Share as image</span>
            <span data-bi="sep" aria-hidden="true">
              ·
            </span>
            <span lang="hi" data-bi="hi" className="font-devanagari">
              चित्र साझा करें
            </span>
          </>
        )}
      </button>
      {loaded && current && (
        <SacredShareModal
          isOpen={open}
          onClose={() => setOpen(false)}
          data={current.data}
          heading={heading}
          headingHi={headingHi}
          picker={picker}
        />
      )}
    </>
  );
}
