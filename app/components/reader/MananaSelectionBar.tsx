'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import Link from '@/app/components/SiteLink';
import { Check, Copy, Sparkles } from 'lucide-react';
import { triggerTactileFeedback } from '@/lib/haptics-lazy';

export const MANANA_COLLECTION_KEY = 'dharma_manana_collection';
export const MANANA_CHANGED_EVENT = 'dharma-manana-updated';

interface SelectionCoords {
  top: number;
  left: number;
}

interface ToastState {
  messageEn: string;
  messageHi: string;
  showSavedLink?: boolean;
}

const EXCLUDED_SELECTION_ANCESTOR =
  'input, textarea, select, button, nav, [contenteditable="true"], [role="dialog"]';

function isNodeInExcludedContext(node: Node | null): boolean {
  if (!node) return false;
  const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
  return Boolean(el?.closest(EXCLUDED_SELECTION_ANCESTOR));
}

export function MananaSelectionBar() {
  const [selectedText, setSelectedText] = useState('');
  const [coords, setCoords] = useState<SelectionCoords | null>(null);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const selectionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((nextToast: ToastState) => {
    setToast(nextToast);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const handleSelection = useCallback(() => {
    if (typeof window === 'undefined') return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) {
      setCoords(null);
      setSelectedText('');
      return;
    }

    if (isNodeInExcludedContext(sel.anchorNode) || isNodeInExcludedContext(sel.focusNode)) {
      setCoords(null);
      setSelectedText('');
      return;
    }

    const text = sel.toString().trim();
    if (text.length < 2) {
      setCoords(null);
      setSelectedText('');
      return;
    }

    try {
      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      if (
        (rect.width === 0 && rect.height === 0) ||
        rect.bottom < 0 ||
        rect.top > window.innerHeight
      ) {
        setCoords(null);
        setSelectedText('');
        return;
      }

      const pillWidth = barRef.current?.offsetWidth ?? 260;
      const x = Math.max(
        12,
        Math.min(window.innerWidth - pillWidth - 12, rect.left + rect.width / 2 - pillWidth / 2),
      );
      const y =
        rect.top < 68
          ? Math.min(window.innerHeight - 60, rect.bottom + 10)
          : Math.max(60, rect.top - 52);

      setSelectedText(text);
      setCoords({ top: y, left: x });
    } catch {
      setCoords(null);
      setSelectedText('');
    }
  }, []);

  useEffect(() => {
    const scheduleSelectionCheck = () => {
      if (selectionTimerRef.current) clearTimeout(selectionTimerRef.current);
      selectionTimerRef.current = setTimeout(handleSelection, 60);
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Shift' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        scheduleSelectionCheck();
      }
    };
    const onSelectionChange = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        setCoords(null);
        setSelectedText('');
      }
    };

    document.addEventListener('mouseup', scheduleSelectionCheck);
    document.addEventListener('touchend', scheduleSelectionCheck);
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('selectionchange', onSelectionChange);

    return () => {
      document.removeEventListener('mouseup', scheduleSelectionCheck);
      document.removeEventListener('touchend', scheduleSelectionCheck);
      document.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('selectionchange', onSelectionChange);
      if (selectionTimerRef.current) clearTimeout(selectionTimerRef.current);
    };
  }, [handleSelection]);

  const hasFloatingBar = coords !== null;

  useEffect(() => {
    if (!hasFloatingBar) return;
    const onScrollOrResize = () => handleSelection();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCoords(null);
        setSelectedText('');
      }
    };
    window.addEventListener('scroll', onScrollOrResize, { passive: true, capture: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScrollOrResize, { capture: true });
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [hasFloatingBar, handleSelection]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (selectionTimerRef.current) clearTimeout(selectionTimerRef.current);
    };
  }, []);

  const handleAddToManana = (e: ReactMouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    triggerTactileFeedback('success');
    try {
      const raw = localStorage.getItem(MANANA_COLLECTION_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(parsed) ? parsed : [];
      list.push({
        text: selectedText,
        savedAt: new Date().toISOString(),
        url: window.location.pathname,
      });
      localStorage.setItem(MANANA_COLLECTION_KEY, JSON.stringify(list));
      window.dispatchEvent(new Event(MANANA_CHANGED_EVENT));
      showToast({
        messageEn: 'Saved to notes & reflections',
        messageHi: 'मनन संग्रह में सहेजा गया',
        showSavedLink: true,
      });
    } catch {
      showToast({
        messageEn: 'Could not save right now',
        messageHi: 'क्षमा करें, अभी सहेजा नहीं जा सका',
      });
    }
    window.getSelection()?.removeAllRanges();
    setCoords(null);
  };

  const handleCopyQuote = async (e: ReactMouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    triggerTactileFeedback('selection');
    const quote = `> "${selectedText}"\n— dharmagranth.dev (${window.location.pathname})`;
    try {
      await navigator.clipboard.writeText(quote);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
      showToast({
        messageEn: 'Quote copied to clipboard',
        messageHi: 'उद्धरण क्लिपबोर्ड में कॉपी किया गया',
      });
      window.getSelection()?.removeAllRanges();
      setCoords(null);
    } catch {
      showToast({
        messageEn: 'Could not copy quote',
        messageHi: 'क्षमा करें, कॉपी नहीं हो सका',
      });
    }
  };

  return (
    <>
      {coords && selectedText && (
        <div
          ref={barRef}
          role="toolbar"
          aria-label="Selection actions · चयन क्रियाएँ"
          style={{
            position: 'fixed',
            top: `${coords.top}px`,
            left: `${coords.left}px`,
            zIndex: 90,
          }}
          className="flex items-center gap-1 rounded-pill border border-amber-500/35 bg-stone-950/95 px-2 py-1 text-xs font-medium text-stone-100 shadow-overlay backdrop-blur-md select-none dark:bg-stone-900/95"
        >
          <button
            type="button"
            onClick={handleAddToManana}
            title="Save quote · चिंतन में सहेजें"
            aria-label="Save quote · चिंतन में सहेजें"
            className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-pill px-3.5 text-xs font-semibold text-stone-200 transition-colors hover:bg-stone-800/80 hover:text-amber-300"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span>
              <span data-bi="en">Save quote</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">चिंतन</span>
            </span>
          </button>

          <div className="h-4 w-px bg-stone-700/60" aria-hidden="true" />

          <button
            type="button"
            onClick={handleCopyQuote}
            title="Copy quote · उद्धरण कॉपी करें"
            aria-label="Copy quote · उद्धरण कॉपी करें"
            className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-pill px-3.5 text-xs font-semibold text-stone-200 transition-colors hover:bg-stone-800/80 hover:text-amber-300"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-stone-400" aria-hidden="true" />
            )}
            <span>
              <span data-bi="en">{copied ? 'Copied' : 'Copy quote'}</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">{copied ? 'कॉपी हुआ' : 'उद्धरण'}</span>
            </span>
          </button>
        </div>
      )}

      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+5rem)] z-[90] flex justify-center px-4 lg:bottom-6"
      >
        {toast && (
          <div className="pointer-events-auto inline-flex items-center gap-3 rounded-pill border border-dharma-border bg-dharma-card px-4 py-2 text-footnote font-medium text-dharma-text shadow-overlay">
            <span>
              <span data-bi="en">{toast.messageEn}</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">{toast.messageHi}</span>
            </span>
            {toast.showSavedLink && (
              <Link
                href="/practice/bookmarks/"
                onClick={() => setToast(null)}
                className="focus-ring inline-flex min-h-[36px] items-center font-semibold text-dharma-saffron underline underline-offset-2"
              >
                <span data-bi="en">View</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">देखें</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </>
  );
}
