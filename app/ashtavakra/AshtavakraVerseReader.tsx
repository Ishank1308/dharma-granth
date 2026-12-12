'use client';

import { useState, useCallback, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { toAsciiDigits } from '@/lib/verse-format';
import { triggerTactileFeedback } from '@/lib/haptics-lazy';
import { useSwipeGesture } from '@/lib/useSwipeGesture';
import { MobileSwipeIndicator } from '@/app/components/reader/MobileSwipeIndicator';
import { MobileReadingProgress } from '@/app/components/reader/MobileReadingProgress';
import { MobileVerseCarousel, type CarouselVerseItem } from '@/app/components/reader/MobileVerseCarousel';
import type { AshtavakraVerse } from '@/lib/ashtavakra';

interface AshtavakraVerseReaderProps {
  verse: AshtavakraVerse;
  chapterNumber: number;
  chapterTitle: string;
  bookTitle: string;
  totalVerses: number;
  currentIndex: number;
  allVerses: CarouselVerseItem[];
  prev?: { verseNumber: string; href: string; crossesChapter?: boolean };
  next?: { verseNumber: string; href: string; crossesChapter?: boolean };
  children: ReactNode;
}

export function AshtavakraVerseReader({
  verse,
  chapterNumber,
  chapterTitle,
  bookTitle,
  totalVerses,
  currentIndex,
  allVerses,
  prev,
  next,
  children,
}: AshtavakraVerseReaderProps) {
  const router = useRouter();
  const [carouselOpen, setCarouselOpen] = useState(false);

  const prevVerseNum = prev ? prev.verseNumber.split('.')[1] : undefined;
  const nextVerseNum = next ? next.verseNumber.split('.')[1] : undefined;
  const currentVerseNum = verse.verseNumber.split('.')[1];

  // Touch Swipe Gesture Engine
  const { gestureState, handlers } = useSwipeGesture({
    onSwipeNext: () => {
      if (next) router.push(next.href);
    },
    onSwipePrev: () => {
      if (prev) router.push(prev.href);
    },
    canNext: Boolean(next),
    canPrev: Boolean(prev),
    disabled: carouselOpen,
  });

  const handleNavClick = useCallback(
    (href: string) => {
      triggerTactileFeedback('selection', 'click');
      router.push(href);
    },
    [router],
  );

  return (
    <div className="relative min-h-screen" {...handlers}>
      {/* Mobile Reading Progress Bar */}
      <MobileReadingProgress
        currentVerseNumber={currentVerseNum}
        totalVerses={totalVerses}
        currentIndex={currentIndex}
        chapterTitle={`प्रकरण ${chapterNumber}: ${bookTitle}`}
      />

      {/* Tactile Edge Swipe Visual Cue */}
      <MobileSwipeIndicator
        gestureState={gestureState}
        prevNumber={prev?.crossesChapter ? prev.verseNumber : prevVerseNum}
        nextNumber={next?.crossesChapter ? next.verseNumber : nextVerseNum}
      />

      {/* Main Content */}
      <div className="pb-28 sm:pb-16">{children}</div>

      {/* Mobile: Sticky One-Handed Bottom Navigation Bar */}
      <nav
        aria-label="अष्टावक्र श्लोक नेविगेशन"
        className="apple-bar phone-bar fixed z-40 border sm:hidden"
      >
        <div className="flex items-center justify-between gap-1.5 p-1">
          {prev ? (
            <button
              type="button"
              onClick={() => handleNavClick(prev.href)}
              aria-label={prev.crossesChapter ? `पिछला प्रकरण, श्लोक ${prev.verseNumber}` : `पिछला श्लोक ${prev.verseNumber}`}
              className="focus-ring flex min-h-[48px] items-center gap-1.5 rounded-pill border border-separator/60 bg-fill-quaternary px-3 font-semibold text-label-primary transition duration-fast hover:border-separator-strong hover:bg-fill-tertiary active:scale-97"
            >
              <ArrowLeft className="h-4 w-4 text-tint" aria-hidden="true" />
              <span className="font-devanagari text-subhead">
                {toAsciiDigits(prev.crossesChapter ? prev.verseNumber : (prevVerseNum ?? ''))}
              </span>
            </button>
          ) : (
            <span className="w-16" aria-hidden="true" />
          )}

          {/* Center Verse Picker Button */}
          <button
            type="button"
            onClick={() => {
              triggerTactileFeedback('selection', 'click');
              setCarouselOpen(true);
            }}
            aria-haspopup="dialog"
            aria-label="श्लोक माला खोलें"
            className="focus-ring flex min-h-[48px] min-w-0 flex-1 flex-col items-center justify-center rounded-control px-1 text-center transition active:scale-97"
          >
            <span lang="hi" className="max-w-full truncate font-devanagari text-subhead font-bold text-label-primary">
              श्लोक {toAsciiDigits(verse.verseNumber)}
            </span>
            <span className="max-w-full truncate text-caption tabular-nums text-tint">
              {currentIndex + 1} / {totalVerses} · माला खोलें
            </span>
          </button>

          {next ? (
            <button
              type="button"
              onClick={() => handleNavClick(next.href)}
              aria-label={next.crossesChapter ? `अगला प्रकरण, श्लोक ${next.verseNumber}` : `अगला श्लोक ${next.verseNumber}`}
              className="focus-ring flex min-h-[48px] items-center gap-1.5 rounded-pill border border-separator/60 bg-fill-quaternary px-3 font-semibold text-label-primary transition duration-fast hover:border-separator-strong hover:bg-fill-tertiary active:scale-97"
            >
              <span className="font-devanagari text-subhead">
                {toAsciiDigits(next.crossesChapter ? next.verseNumber : (nextVerseNum ?? ''))}
              </span>
              <ArrowRight className="h-4 w-4 text-tint" aria-hidden="true" />
            </button>
          ) : (
            <span className="w-16" aria-hidden="true" />
          )}
        </div>
      </nav>

      {/* Mobile Verse Carousel Bottom Sheet */}
      <MobileVerseCarousel
        isOpen={carouselOpen}
        onClose={() => setCarouselOpen(false)}
        verses={allVerses}
        currentVerseNumber={verse.verseNumber.split('.')[1]}
        chapterTitle={`प्रकरण ${chapterNumber} · ${bookTitle}`}
        scriptureTitle="अष्टावक्र गीता"
      />
    </div>
  );
}
