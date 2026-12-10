'use client';

import type { ReactNode } from 'react';
import { BookOpen, Gauge, Zap } from 'lucide-react';
import { usePerformanceMode } from '@/lib/performance-mode';

function Row({
  on,
  onToggle,
  icon,
  en,
  hi,
  hint,
  testId,
}: {
  on: boolean;
  onToggle: () => void;
  icon: ReactNode;
  en: string;
  hi: string;
  hint: string;
  testId: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      data-testid={testId}
      className="focus-ring flex min-h-11 w-full items-start gap-3 rounded-lg px-3 py-2 text-left transition-colors duration-fast hover:bg-fill-quaternary"
    >
      <span className="mt-0.5 shrink-0 text-saffron-600 dark:text-amber-400">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-dharma-text">
          <span data-bi="en">{en}</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari font-normal">{hi}</span>
        </span>
        <span className="mt-0.5 block text-footnote text-dharma-muted">{hint}</span>
      </span>
      <span aria-hidden="true" className={`quiet-switch mt-1 shrink-0${on ? ' is-on' : ''}`} />
    </button>
  );
}

/** The header's reading comfort panel (HeaderQuietModes loads it on the first press). */
export default function QuietModesPanel({ closing = false }: { closing?: boolean }) {
  const { isDataSaver, isLowPower, isReadingLite, setReadingLite, toggleDataSaver, toggleLowPower } = usePerformanceMode();
  return (
    <div
      id="quiet-modes-panel"
      role="group"
      aria-label="Reading comfort · पठन सुविधा"
      data-closing={closing || undefined}
      className="chrome-pop absolute right-0 top-full z-50 mt-2 w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-dharma-border/80 bg-surface-elevated p-1 shadow-xl max-sm:fixed max-sm:inset-x-3 max-sm:top-[4.25rem] max-sm:w-auto"
    >
      <Row
        on={isReadingLite}
        onToggle={() => setReadingLite(!isReadingLite)}
        icon={<BookOpen className="h-4 w-4" aria-hidden="true" />}
        en="Reading Lite"
        hi="विशुद्ध पाठ"
        hint="No 3D, animation or decorative pictures. All text and study tools stay."
        testId="quiet-reading-lite"
      />
      <Row
        on={isDataSaver}
        onToggle={toggleDataSaver}
        icon={<Gauge className="h-4 w-4" aria-hidden="true" />}
        en="Data Saver"
        hi="डेटा बचत"
        hint="Fewer downloads and effects, for a slow or metered connection."
        testId="quiet-data-saver"
      />
      <Row
        on={isLowPower}
        onToggle={toggleLowPower}
        icon={<Zap className="h-4 w-4" aria-hidden="true" />}
        en="Low Energy"
        hi="कम ऊर्जा"
        hint="Simpler drawing and no moving backgrounds, to save battery."
        testId="quiet-low-energy"
      />
    </div>
  );
}
