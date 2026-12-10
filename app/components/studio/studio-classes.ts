/**
 * Shared chrome for the interactive study studios (Svadhyaya, Wisdom Walkthrough,
 * Kala, Sadhana Session, Shravana). Each studio hand-rolled the same pill tabs,
 * card tabs, action buttons and progress bars; keep the recipes in one place so
 * they age together.
 *
 * The 'active' styles deliberately stay one family — saffron on a light fill or a
 * solid saffron tab — matching the recipes the studios already used.
 */

/** Pill tab: filled saffron when active, bordered quiet when not. */
export function studioPillTab(active: boolean): string {
  return `focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition ${
    active
      ? 'border-dharma-saffron bg-dharma-saffron text-dharma-bg'
      : 'border-dharma-border bg-dharma-bg/70 text-dharma-text hover:border-dharma-saffron/50'
  }`;
}

/** Pill tab with a tinted (not solid) active state — used for filters and level pickers. */
export function studioPillFilter(active: boolean): string {
  return `focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition ${
    active
      ? 'border-saffron-600/60 bg-saffron-500/15 text-saffron-800 dark:border-saffron-400/60 dark:bg-saffron-400/15 dark:text-saffron-200'
      : 'border-dharma-border bg-dharma-bg/70 text-dharma-muted hover:border-saffron-500/40 hover:text-dharma-text'
  }`;
}

/** Card tab: the numbered step tile (rounded-xl, left-aligned, mono numeral). */
export function studioCardTab(active: boolean): string {
  return `focus-ring flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
    active
      ? 'border-saffron-600/60 bg-saffron-500/15 text-dharma-text shadow-2xs dark:border-saffron-400/60 dark:bg-saffron-400/15'
      : 'border-dharma-border bg-dharma-bg/60 text-dharma-muted hover:border-saffron-500/40 hover:text-dharma-text'
  }`;
}

/** The mono step numeral inside a card tab. */
export function studioCardTabNum(active: boolean): string {
  return `font-mono text-[11px] font-bold tabular-nums ${
    active ? 'text-saffron-700 dark:text-saffron-300' : 'text-dharma-muted'
  }`;
}

/** Primary saffron action pill. */
export const STUDIO_BTN_PRIMARY =
  'focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-dharma-saffron px-4 text-xs font-semibold text-dharma-bg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40';

/** Secondary bordered pill. */
export const STUDIO_BTN_SECONDARY =
  'focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-dharma-border bg-dharma-card px-4 text-xs font-semibold text-dharma-text transition-colors hover:border-dharma-saffron/60 hover:text-dharma-saffron disabled:cursor-not-allowed disabled:opacity-40';

/** Round icon button (close, reset, mute). */
export const STUDIO_BTN_ICON =
  'focus-ring inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-dharma-border bg-dharma-bg/80 text-dharma-muted transition-colors hover:border-saffron-500/50 hover:text-dharma-text';

/** Stage progress bar: track + saffron fill that animates its width. */
export const STUDIO_PROGRESS_TRACK =
  'h-2 w-full overflow-hidden rounded-full border border-dharma-border/60 bg-dharma-bg';
export const STUDIO_PROGRESS_FILL =
  'h-full rounded-full bg-saffron-600 dark:bg-saffron-400 motion-safe:transition-[width] motion-safe:duration-standard';
