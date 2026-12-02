'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useReaderSettings } from '@/lib/useReaderSettings';

interface Props {
  prevHref?: string;
  nextHref?: string;
}

function shouldIgnore(e: KeyboardEvent): boolean {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return true;
  const target = e.target;
  if (
    target instanceof HTMLElement &&
    (target.isContentEditable || Boolean(target.closest('input, textarea, select, button, a, summary, [role="combobox"], [role="listbox"], [role="menu"], [role="slider"], [contenteditable="true"]')))
  ) {
    return true;
  }
  // Interactive controls use arrow keys for their own navigation.
  // Search modal, mobile menu, share sheets… own the arrow keys while open.
  return document.querySelector('[role="dialog"][aria-modal="true"]') !== null;
}

/**
 * Reader keys on a chapter page: ← / → move between chapters, T turns Roman transliteration (IAST) on or off, and
 * B saves the verse being read (FullChapterVerses listens for dharma:bookmark-active).
 * Renders nothing; the chapter page loads it after hydration, so it is never on home.
 */
export function ChapterKeyboardNav({ prevHref, nextHref }: Props) {
  const router = useRouter();
  const { settings, update } = useReaderSettings();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (shouldIgnore(e)) return;
      if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        update('showTransliteration', !settings.showTransliteration);
        return;
      }
      if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent('dharma:bookmark-active'));
        return;
      }
      const href = e.key === 'ArrowLeft' ? prevHref : e.key === 'ArrowRight' ? nextHref : undefined;
      if (!href) return;
      e.preventDefault();
      router.push(href);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prevHref, nextHref, router, settings.showTransliteration, update]);

  return null;
}
