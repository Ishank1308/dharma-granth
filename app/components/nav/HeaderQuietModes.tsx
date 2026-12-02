'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Gauge } from 'lucide-react';

// The panel and the performance-mode code load on the first press (or hover), never with the page.
const loadPanel = () => import('./QuietModesPanel');
const QuietModesPanel = dynamic(loadPanel, { ssr: false });

/**
 * Reading Lite, Data Saver and Low Energy, behind one header button. A disclosure, not a menu:
 * the panel holds three switches, Tab moves through them, Escape or a press outside closes it.
 */
export function HeaderQuietModes() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointer = (event: MouseEvent | TouchEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('touchstart', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('touchstart', onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        onPointerEnter={() => void loadPanel()}
        onFocus={() => void loadPanel()}
        aria-expanded={open}
        aria-controls="quiet-modes-panel"
        className="apple-icon-button h-11 w-11 min-h-[44px] min-w-[44px] lg:h-9 lg:w-9 lg:min-h-0 lg:min-w-0"
        aria-label="Reading comfort: Lite, Data Saver, Low Energy · पठन सुविधा"
        title="Reading comfort · पठन सुविधा"
        data-testid="quiet-modes-button"
      >
        <Gauge className="h-5 w-5 lg:h-4 lg:w-4" aria-hidden="true" />
      </button>
      {open && <QuietModesPanel />}
    </div>
  );
}
