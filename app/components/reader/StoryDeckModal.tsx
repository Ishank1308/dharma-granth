'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  Bookmark,
  Check,
  Share2,
  Clock,
  HelpCircle,
  AlertCircle,
  Lightbulb,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { triggerTactileFeedback } from '@/lib/haptics';
import type { VerseEditorialLayer } from '@/lib/literary-commentary';
import { saveJournalEntry } from '@/lib/study/storage';
import type { JournalEntry } from '@/lib/study/types';
import { toAsciiDigits } from '@/lib/verse-format';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface StoryDeckData {
  scriptureTitle: string;
  chapterTitle?: string;
  verseRef: string; // e.g. "भगवद्गीता 2.47" or "Bhagavad Gita 2.47"
  sanskrit: string;
  transliteration?: string;
  hindi?: string;
  english?: string;
  meta: VerseEditorialLayer;
  chapterHref?: string;
  verseHref?: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: StoryDeckData;
  onOpenShare?: () => void;
}

/** Logical cards: 0 human question, 1 verse, 2 meaning, 3 misreading and deeper truth, 4 micro-practice. */
const CURATED_ORDER = [0, 1, 2, 3, 4];
/** Verses without hand-written editorial notes show only what the verse itself says. */
const PLAIN_ORDER = [1, 2];

export function StoryDeckModal({ isOpen, onClose, data, onOpenShare }: Props) {
  const [currentCard, setCurrentCard] = useState(0);
  const order = data.meta.isCurated ? CURATED_ORDER : PLAIN_ORDER;
  const TOTAL_CARDS = order.length;
  const logical = order[currentCard] ?? order[0];
  const [savedToJournal, setSavedToJournal] = useState(false);
  const reduce = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  // Reset to first card when opened
  useEffect(() => {
    if (isOpen) {
      setCurrentCard(0);
      setSavedToJournal(false);
      triggerTactileFeedback('selection', 'softTap');
    }
  }, [isOpen]);

  const handleNext = useCallback(() => {
    if (currentCard < TOTAL_CARDS - 1) {
      setCurrentCard((c) => c + 1);
      triggerTactileFeedback('selection', 'softTap');
    }
  }, [currentCard, TOTAL_CARDS]);

  const handlePrev = useCallback(() => {
    if (currentCard > 0) {
      setCurrentCard((c) => c - 1);
      triggerTactileFeedback('selection', 'softTap');
    }
  }, [currentCard]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === 'Tab' && modalRef.current) {
        const items = Array.from(modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (el) => el.offsetParent !== null,
        );
        if (items.length === 0) {
          e.preventDefault();
          modalRef.current.focus();
          return;
        }
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || active === modalRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !modalRef.current.contains(active))) {
          e.preventDefault();
          first.focus();
        }
      } else if (e.key === 'ArrowRight' || (e.key === ' ' && !(e.target instanceof HTMLElement && e.target.closest('button, a, input, textarea')))) {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleNext, handlePrev, onClose]);

  // Move focus into the dialog, lock page scroll behind it, and give focus back on close.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => modalRef.current?.querySelector<HTMLElement>('button')?.focus(), 60);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [isOpen]);

  // Touch Swipe gestures
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    const diffY = touchStartY.current - e.changedTouches[0].clientY;

    // Detect horizontal swipe if larger than vertical scroll
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
      if (diffX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const handleSaveToJournal = () => {
    triggerTactileFeedback('selection', 'softTap');
    try {
      const raw = localStorage.getItem('dharma.userMananaNotes') || '[]';
      const notes = JSON.parse(raw);
      notes.push({
        id: `story-note-${Date.now()}`,
        reference: data.verseRef,
        prompt: data.meta.microPracticeHi || data.meta.microPracticeEn,
        date: new Date().toISOString(),
      });
      localStorage.setItem('dharma.userMananaNotes', JSON.stringify(notes));
      setSavedToJournal(true);
      setTimeout(() => setSavedToJournal(false), 2500);
    } catch {
      setSavedToJournal(true);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`60-सेकंड सार · ${toAsciiDigits(data.verseRef)}`}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/80 backdrop-blur-md overflow-hidden"
      >
        <motion.div
          ref={modalRef}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          tabIndex={-1}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative flex flex-col w-full max-w-lg h-[640px] max-h-[90vh] rounded-3xl border border-stone-700/60 bg-gradient-to-b from-stone-900 via-stone-900 to-stone-950 text-white shadow-2xl overflow-hidden"
        >
          {/* Header Progress Bars */}
          <div className="p-4 pb-2">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-saffron-500/20 text-saffron-300 text-[11px] font-bold border border-saffron-500/30">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  <span lang="hi" className="font-devanagari">60-सेकंड सार</span>
                </span>
                <span className="text-xs text-stone-400 font-medium">
                  {toAsciiDigits(data.verseRef)}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="कथा डेक बंद करें"
                className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-stone-300 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* 5-Segment Story Progress Bar */}
            <div className="grid gap-1.5 h-1" style={{ gridTemplateColumns: `repeat(${TOTAL_CARDS}, minmax(0, 1fr))` }}>
              {Array.from({ length: TOTAL_CARDS }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentCard(idx)}
                  aria-label={`कार्ड ${idx + 1} पर जाएँ`}
                  className={`h-full rounded-full transition-all duration-standard ${idx === currentCard
                    ? 'bg-saffron-500 shadow-sm'
                    : idx < currentCard
                      ? 'bg-amber-400/60'
                      : 'bg-white/15'
                    }`}
                />
              ))}
            </div>
          </div>

          {/* Card Body Area */}
          <div className="flex-1 flex flex-col justify-between p-6 sm:p-8 overflow-y-auto">
            <AnimatePresence mode="wait">
              {/* ── CARD 1: THE HUMAN QUESTION ── */}
              {logical === 0 && (
                <motion.div
                  key="card-1"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 flex flex-col justify-center space-y-6"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400">
                    <HelpCircle className="w-4 h-4" aria-hidden="true" />
                    <span lang="hi" className="font-devanagari">कार्ड 1 · आधुनिक द्वंद्व</span>
                    <span className="uppercase tracking-widest">(The Human Struggle)</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug">
                    &ldquo;{data.meta.humanQuestionEn}&rdquo;
                  </h3>

                  <p lang="hi" className="font-devanagari text-lg sm:text-xl text-amber-100/90 leading-relaxed">
                    {data.meta.humanQuestionHi}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-3">
                    {data.meta.situationalMoments.map((m) => (
                      <span
                        key={m.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-stone-200 border border-white/10"
                      >
                        <span>{m.emoji}</span>
                        <span>{m.labelHi}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* ── CARD 2: THE SACRED VERSE ── */}
              {logical === 1 && (
                <motion.div
                  key="card-2"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 flex flex-col justify-center space-y-5 text-center"
                >
                  <div className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-saffron-400">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span lang="hi" className="font-devanagari">कार्ड 2 · मूल श्लोक</span>
                    <span className="uppercase tracking-widest">(Canonical Sanskrit)</span>
                  </div>

                  <div className="relative rounded-2xl border border-amber-500/30 bg-amber-950/20 p-6 sm:p-8 backdrop-blur-sm shadow-inner">
                    <p lang="sa" className="font-devanagari text-xl sm:text-2xl font-bold text-amber-100 leading-loose">
                      {data.sanskrit}
                    </p>
                    {data.transliteration && (
                      <p lang="sa-Latn" className="font-serif text-xs sm:text-sm text-stone-300/80 italic mt-3">
                        {data.transliteration}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}

              {/* ── CARD 3: THE LITERARY MEANING ── */}
              {logical === 2 && (
                <motion.div
                  key="card-3"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 flex flex-col justify-center space-y-5"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span lang="hi" className="font-devanagari">कार्ड 3 · साहित्यिक भावार्थ</span>
                    <span className="uppercase tracking-widest">(Writerly Meaning)</span>
                  </div>

                  {data.hindi && (
                    <div className="space-y-1">
                      <p lang="hi" className="font-devanagari text-[11px] font-bold text-saffron-400">
                        सरल हिंदी भावार्थ:
                      </p>
                      <p lang="hi" className="font-devanagari text-base sm:text-lg text-stone-100 leading-relaxed">
                        {data.hindi}
                      </p>
                    </div>
                  )}

                  {data.english && (
                    <div className="space-y-1 pt-1 border-t border-white/10">
                      <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                        English Translation:
                      </p>
                      <p className="font-serif text-sm sm:text-base text-stone-200 leading-relaxed">
                        {data.english}
                      </p>
                    </div>
                  )}

                  {data.meta.dhatuAnalysis && (
                    <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-xs text-amber-200">
                      <strong className="text-amber-300 font-devanagari">{data.meta.dhatuAnalysis.rootWord}:</strong>{' '}
                      {data.meta.dhatuAnalysis.breakdownHi || data.meta.dhatuAnalysis.breakdownEn}
                    </div>
                  )}
                </motion.div>
              )}

              {/* ── CARD 4: WHAT IT MEANS VS DOESN'T MEAN ── */}
              {logical === 3 && (
                <motion.div
                  key="card-4"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 flex flex-col justify-center space-y-4"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-rose-400">
                    <AlertCircle className="w-4 h-4" aria-hidden="true" />
                    <span lang="hi" className="font-devanagari">कार्ड 4 · भ्रम निवारण</span>
                    <span className="uppercase tracking-widest">(Misreading vs Truth)</span>
                  </div>

                  {/* Misreading Box */}
                  <div className="rounded-2xl border border-rose-500/30 bg-rose-950/30 p-4 space-y-1.5">
                    <p className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                      <span aria-hidden="true">❌</span>
                      <span lang="hi" className="font-devanagari">सामान्य भ्रम</span>
                      <span className="uppercase tracking-wider">(What It Does NOT Mean)</span>
                    </p>
                    <p lang="hi" className="font-devanagari text-sm text-stone-200 leading-relaxed">
                      {data.meta.misreadingHi}
                    </p>
                    <p className="text-xs text-stone-300/80 italic font-serif">
                      &ldquo;{data.meta.misreadingEn}&rdquo;
                    </p>
                  </div>

                  {/* Deeper Truth Box */}
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-4 space-y-1.5">
                    <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                      <span aria-hidden="true">✓</span>
                      <span lang="hi" className="font-devanagari">वास्तविक दृष्टि</span>
                      <span className="uppercase tracking-wider">(The Deeper Truth)</span>
                    </p>
                    <p lang="hi" className="font-devanagari text-sm text-stone-100 leading-relaxed font-medium">
                      {data.meta.deeperTruthHi}
                    </p>
                    <p className="text-xs text-stone-300/90 font-serif">
                      {data.meta.deeperTruthEn}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* ── CARD 5: TODAY'S MICRO-PRACTICE ── */}
              {logical === 4 && (
                <motion.div
                  key="card-5"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 flex flex-col justify-center space-y-6"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300">
                    <Lightbulb className="w-4 h-4" aria-hidden="true" />
                    <span lang="hi" className="font-devanagari">कार्ड 5 · आज का सूक्ष्म अभ्यास</span>
                    <span className="uppercase tracking-widest">(Micro-Practice)</span>
                  </div>

                  <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/15 via-saffron-500/10 to-transparent p-5 space-y-3">
                    <p lang="hi" className="font-devanagari text-xs font-bold text-amber-300">
                      1-मिनट आत्म-चिंतन · Editorial Practice:
                    </p>
                    <p lang="hi" className="font-devanagari text-base sm:text-lg text-white font-medium leading-relaxed">
                      {data.meta.microPracticeHi}
                    </p>
                    <p className="font-serif text-xs sm:text-sm text-stone-300 leading-relaxed">
                      {data.meta.microPracticeEn}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handleSaveToJournal}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-stone-600 bg-stone-800 text-stone-100 hover:bg-stone-700 text-xs font-bold transition shadow"
                    >
                      {savedToJournal ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">चिंतन सहेजा गया!</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-3.5 h-3.5" />
                          <span>डायरी में सहेजें (Save)</span>
                        </>
                      )}
                    </button>

                    {data.chapterHref && (
                      <a
                        href={data.chapterHref}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-saffron-600 hover:bg-saffron-500 text-white text-xs font-bold transition shadow"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>पूरा अध्याय पढ़ें</span>
                      </a>
                    )}

                    {onOpenShare && (
                      <button
                        type="button"
                        onClick={onOpenShare}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-stone-600 text-stone-200 hover:bg-white/10 text-xs font-bold transition"
                        title="पत्रिका कोट शेयर करें"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">पत्रिका</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Controls */}
          <div className="p-4 pt-2 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentCard === 0}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-stone-300 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> पिछला
            </button>

            <span className="text-xs text-stone-400 font-mono">
              {currentCard + 1} / {TOTAL_CARDS}
            </span>

            {currentCard < TOTAL_CARDS - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition cursor-pointer"
              >
                आगे बढ़ें <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-saffron-600 hover:bg-saffron-500 text-white text-xs font-bold transition cursor-pointer"
              >
                समाप्त <Check className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
