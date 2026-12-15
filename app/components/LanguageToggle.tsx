'use client';

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Check, Globe } from 'lucide-react';
import { triggerTactileFeedback } from '@/lib/haptics-lazy';
import {
  LANGUAGE_OPTIONS,
  type LanguagePreference,
} from '@/lib/useLanguagePreference';
import { usePresence } from '@/app/components/motion/usePresence';

/**
 * The header's language menu. SiteNav owns the choice and passes it in, so this menu and the
 * phone drawer's copy of the setting always agree.
 */
export function LanguageToggle({
  className = '',
  preference,
  setPreference,
}: {
  className?: string;
  preference: LanguagePreference;
  setPreference: (next: LanguagePreference) => void;
}) {
  const options = LANGUAGE_OPTIONS;
  const currentOption = options.find((opt) => opt.id === preference) ?? options[0];
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menu = usePresence(open, 140);

  useEffect(() => {
    if (!open) return;
    const selectedIdx = Math.max(
      0,
      options.findIndex((o) => o.id === preference),
    );
    const frame = requestAnimationFrame(() => optionRefs.current[selectedIdx]?.focus());

    function handlePointerOutside(e: MouseEvent | TouchEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener('mousedown', handlePointerOutside);
    document.addEventListener('touchstart', handlePointerOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('mousedown', handlePointerOutside);
      document.removeEventListener('touchstart', handlePointerOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, options, preference]);

  const handleListboxKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const activeEl = document.activeElement as HTMLButtonElement | null;
    const currentIdx = optionRefs.current.indexOf(activeEl);
    let nextIdx = currentIdx >= 0 ? currentIdx : 0;

    if (e.key === 'ArrowDown') nextIdx = (nextIdx + 1) % options.length;
    else if (e.key === 'ArrowUp') nextIdx = (nextIdx - 1 + options.length) % options.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = options.length - 1;
    else return;

    e.preventDefault();
    optionRefs.current[nextIdx]?.focus();
  };

  return (
    <div
      className={`relative ${className}`}
      ref={containerRef}
      onBlur={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          triggerTactileFeedback('light', 'softTap');
        }}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`भाषा प्राथमिकता — ${currentOption.shortLabel} — ${currentOption.label}`}
        title={`भाषा प्राथमिकता: ${currentOption.label}`}
        className="apple-icon-button h-9 gap-1.5 px-2.5 text-footnote"
      >
        <Globe className="h-4 w-4" aria-hidden="true" />
        <span className="max-w-[70px] truncate sm:max-w-none">
          {currentOption.shortLabel}
        </span>
      </button>

      {menu.mounted && (
        <div
          role="listbox"
          tabIndex={-1}
          aria-label="भाषा प्राथमिकता चुनें"
          data-closing={menu.closing || undefined}
          onKeyDown={handleListboxKeyDown}
          className="chrome-pop absolute right-0 top-[calc(100%+0.5rem)] z-50 w-56 rounded-2xl border border-dharma-border bg-dharma-card p-2 shadow-2xl backdrop-blur-xl"
        >
          <div className="px-2.5 py-1.5 text-[11px] font-bold text-dharma-muted">
            <span lang="hi" className="font-devanagari">भाषा प्राथमिकता</span>{' '}
            <span className="uppercase tracking-wider">(Language)</span>
          </div>
          <div className="space-y-1">
            {options.map((option, idx) => {
              const isSelected = option.id === preference;
              return (
                <button
                  key={option.id}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => {
                    setPreference(option.id as LanguagePreference);
                    setOpen(false);
                    triggerTactileFeedback('light', 'softTap');
                    triggerRef.current?.focus();
                  }}
                  className={`focus-ring flex min-h-[44px] w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition ${
                    isSelected
                      ? 'bg-saffron-500/10 font-bold text-saffron-700 dark:text-saffron-300'
                      : 'text-dharma-text hover:bg-dharma-bg hover:text-saffron-700'
                  }`}
                >
                  <div>
                    <div className="font-semibold">{option.label}</div>
                    <div className="text-[10px] text-dharma-muted">
                      {option.sub}
                    </div>
                  </div>
                  {isSelected && (
                    <Check
                      className="h-4 w-4 shrink-0 text-saffron-600"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
