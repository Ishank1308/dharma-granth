'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { VerseRouteLink } from './VerseRouteLink';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Copy,
  Focus,
  MoreHorizontal,
  Share2,
} from 'lucide-react';
import { toAsciiDigits } from '@/lib/verse-format';
import { triggerTactileFeedbackLazy as triggerTactileFeedback } from '@/lib/haptics-lazy';
import { useEverTrue } from '@/lib/use-ever-true';
import type { ReaderProvenance, ReaderVerseText } from '@/lib/reader-actions';
import type { ReaderSettings } from '@/lib/useReaderSettings';
import type { VerseInsight } from '@/lib/verse-insights';
import { ReaderLayers } from './ReaderLayers';
import { LITE_COMPAT, RAIL_CARD } from './verse-rail-styles';

const VerseMoreActions = dynamic(
  () => import('./VerseMoreActions').then((m) => m.VerseMoreActions),
  { ssr: false },
);
const ReaderShortcutsPanel = dynamic(
  () => import('./ReaderShortcutsPanel').then((m) => m.ReaderShortcutsPanel),
  { ssr: false },
);

export interface StageVerseLink {
  number: number | string;
  href: string;
}

export interface VerseStageCardProps {
  scriptureId: string;
  chapterId: number;
  chapterTitle: string;
  chapterHref: string;
  label: string;
  traditionBadge: 'sruti' | 'smriti';
  meterLabel?: { sa: string; en: string };
  verse: ReaderVerseText;
  provenance: ReaderProvenance;
  settings: ReaderSettings;
  onUpdateSetting: <K extends keyof ReaderSettings>(key: K, value: ReaderSettings[K]) => void;
  insight?: VerseInsight;
  sourceStatus?: ReactNode;
  prev?: StageVerseLink;
  next?: StageVerseLink;
  index: number;
  total: number;
  percent: number;
  focusMode: boolean;
  onToggleFocus: () => void;
  onOpenSettings: () => void;
  onToggleFullscreen: () => void;
  selectedWordIndex: number;
  onSelectWord: (index: number) => void;
  saved: boolean;
  onBookmark: () => void;
  onCopy: () => void;
  onShare: () => void;
  onDownloadImage: () => void;
  onDownload: () => void;
  pinnedShlokaBar?: ReactNode;
  children?: ReactNode;
}

const STAGE_WIDTH = {
  narrow: 'max-w-xl',
  standard: 'max-w-2xl',
  wide: 'max-w-3xl',
} as const;

const actionBtn =
  `focus-ring glass-pill inline-flex min-h-[44px] max-w-full shrink-0 items-center gap-2 whitespace-nowrap rounded-pill border border-separator-strong/70 bg-surface-raised/85 px-4 text-subhead font-medium text-label-primary shadow-hairline motion-safe:transition-all duration-fast ease-out-soft hover:border-tint/50 hover:bg-surface-elevated hover:text-label-primary motion-safe:active:scale-[0.985] motion-reduce:transition-none motion-reduce:transform-none ${LITE_COMPAT}`;

function otherChapter(href: string | undefined, currentChapterId: number): number | undefined {
  const match = href ? /\/chapter\/(\d+)(?:\/|$)/.exec(href) : null;
  if (!match) return undefined;
  const id = Number(match[1]);
  return id !== currentChapterId ? id : undefined;
}

/**
 * Center primary verse stage (`lg:col-span-6`, `max-w-2xl mx-auto w-full`).
 * Renders the tradition & meter header, Focus (`स्वाध्याय`) toggle,
 * Sanskrit shloka with interactive *padachheda* pills, bilingual translations, deeper layers, and prev/next footer.
 */
export function VerseStageCard({
  scriptureId,
  chapterId,
  chapterTitle,
  chapterHref,
  label,
  traditionBadge,
  meterLabel,
  verse,
  provenance,
  settings,
  onUpdateSetting,
  insight,
  sourceStatus,
  prev,
  next,
  index,
  total,
  percent,
  focusMode,
  onToggleFocus,
  onOpenSettings,
  onToggleFullscreen,
  selectedWordIndex,
  onSelectWord,
  saved,
  onBookmark,
  onCopy,
  onShare,
  onDownloadImage,
  onDownload,
  pinnedShlokaBar,
  children,
}: VerseStageCardProps) {
  const [moreActions, setMoreActions] = useState(false);
  const moreActionsLoaded = useEverTrue(moreActions);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const shortcutsBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onToggleShortcuts = () => setShowShortcuts((v) => !v);
    window.addEventListener('dharma:toggle-shortcuts', onToggleShortcuts);
    return () => window.removeEventListener('dharma:toggle-shortcuts', onToggleShortcuts);
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const renderStepLink = (target: StageVerseLink | undefined, dir: 'prev' | 'next') => {
    const Icon = dir === 'prev' ? ArrowLeft : ArrowRight;
    const enLabel = dir === 'prev' ? 'Previous' : 'Next';
    const hiLabel = dir === 'prev' ? 'पिछला' : 'अगला';
    if (!target) {
      return <span className="hidden sm:block sm:w-36" aria-hidden="true" />;
    }
    const crosses = otherChapter(target.href, chapterId);
    const asciiNum = toAsciiDigits(target.number);
    const asciiCross = crosses != null ? toAsciiDigits(crosses) : null;
    const refText = asciiCross ? `Ch. ${asciiCross} · ${asciiCross}.${asciiNum}` : `श्लोक ${asciiNum}`;
    const aria = asciiCross
      ? `${enLabel} chapter, verse ${asciiCross}.${asciiNum}`
      : `${enLabel} verse, ${asciiNum}`;

    return (
      <VerseRouteLink
        href={target.href}
        rel={dir}
        onClick={() => triggerTactileFeedback('selection', 'click')}
        aria-label={aria}
        className={`group focus-ring inline-flex min-h-[52px] min-w-0 items-center gap-3 rounded-card border border-separator/80 bg-surface-raised/85 px-4 py-2.5 text-label-primary shadow-raised backdrop-blur-md motion-safe:transition-all duration-fast ease-out-soft hover:border-tint/50 hover:bg-surface-elevated hover:shadow-lifted motion-safe:active:scale-[0.985] motion-reduce:transition-none motion-reduce:transform-none ${LITE_COMPAT} ${
          dir === 'next' ? 'flex-row-reverse text-right ml-auto' : ''
        }`}
      >
        <Icon
          className={`h-4 w-4 shrink-0 text-tint motion-safe:transition-transform duration-fast ease-out-soft motion-reduce:transition-none motion-reduce:transform-none ${
            dir === 'prev' ? 'motion-safe:group-hover:-translate-x-1' : 'motion-safe:group-hover:translate-x-1'
          }`}
          aria-hidden="true"
        />
        <span className="min-w-0 leading-tight">
          <span className="block text-footnote font-medium text-label-tertiary">
            <span data-bi="en">{enLabel}</span>
            <span data-bi="sep" aria-hidden="true"> · </span>
            <span lang="hi" data-bi="hi" className="font-devanagari">{hiLabel}</span>
          </span>
          <span lang="hi" className="block truncate font-devanagari text-subhead font-semibold tabular-nums text-label-primary">
            {refText}
          </span>
        </span>
        <kbd
          className="hidden rounded-chip border border-separator-strong bg-fill-quaternary px-1.5 py-0.5 font-mono text-caption-2 font-semibold text-label-tertiary lg:inline-flex"
          aria-hidden="true"
        >
          {dir === 'prev' ? '←' : '→'}
        </kbd>
      </VerseRouteLink>
    );
  };

  return (
    <div className={`${STAGE_WIDTH[settings.readingWidth]} mx-auto w-full min-w-0`}>
      {pinnedShlokaBar}

      {/* Stage Header Card: Tradition badge, Chandas meter and the verse H1 */}
      <header className={`apple-card material-regular relative mb-3 overflow-hidden rounded-card border border-separator/70 p-3.5 sm:mb-4 sm:px-6 sm:py-5 ${LITE_COMPAT}`}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent dark:via-white/20 [[data-lite-mode=true]_&]:hidden"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-pill border border-tint/35 bg-tint-fill px-3 py-1 text-footnote font-semibold text-label-primary shadow-hairline">
              <span>{traditionBadge === 'sruti' ? 'Śruti' : 'Smṛti'}</span>{' '}
              <span aria-hidden="true" className="text-label-tertiary">·</span>{' '}
              <span lang="sa" className="font-devanagari">
                {traditionBadge === 'sruti' ? 'श्रुति' : 'स्मृति'}
              </span>
            </span>

            {meterLabel && (
              <span className="inline-flex items-center gap-1.5 rounded-pill border border-separator-strong/70 bg-fill-quaternary px-3 py-1 text-footnote font-medium text-label-primary shadow-hairline">
                <span lang="hi" className="font-devanagari text-label-tertiary">छन्द:</span>{' '}
                <span lang="sa" className="font-devanagari font-semibold">{meterLabel.sa}</span>{' '}
                <span className="hidden sm:inline text-label-tertiary">· {meterLabel.en}</span>
              </span>
            )}

          </div>

          <div className="flex items-center gap-1.5">
            <button
              ref={shortcutsBtnRef}
              type="button"
              onClick={() => setShowShortcuts((v) => !v)}
              aria-expanded={showShortcuts}
              aria-controls={showShortcuts ? 'reader-shortcuts-panel' : undefined}
              aria-label="कुंजीपटल संकेत · Keyboard shortcuts"
              title="कुंजीपटल संकेत · Keyboard shortcuts (?)"
              className={`focus-ring chrome-press hidden lg:inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill border text-footnote font-mono font-bold motion-safe:transition-all duration-fast ease-out-soft motion-reduce:transition-none motion-reduce:transform-none ${LITE_COMPAT} ${
                showShortcuts
                  ? 'border-tint bg-tint text-on-tint shadow-raised'
                  : 'border-separator-strong/70 bg-fill-quaternary text-label-secondary hover:border-tint/50 hover:bg-fill-tertiary hover:text-label-primary'
              }`}
            >
              ?
            </button>
          </div>
        </div>

        {showShortcuts && (
          <ReaderShortcutsPanel
            onClose={() => {
              setShowShortcuts(false);
              if (shortcutsBtnRef.current && shortcutsBtnRef.current.offsetParent !== null) {
                shortcutsBtnRef.current.focus({ preventScroll: true });
              }
            }}
          />
        )}

        <div className="mt-3 text-center">
          <p
            lang={/[\u0900-\u097F]/.test(chapterTitle) ? 'hi' : undefined}
            className={`hidden text-footnote font-semibold text-tint sm:block ${
              /[\u0900-\u097F]/.test(chapterTitle) ? 'font-devanagari' : 'uppercase tracking-wider'
            }`}
          >
            {chapterTitle}
          </p>
          <h1 className="text-title-2 font-semibold text-label-primary sm:mt-1 sm:text-title-1">
            {label}
          </h1>
        </div>
      </header>

      {focusMode && (
        <div
          role="region"
          aria-label="Focus mode controls"
          className={`apple-card material-regular mb-5 flex flex-wrap items-center gap-2 rounded-card border border-separator/70 p-2.5 text-footnote sm:p-3 ${LITE_COMPAT}`}
        >
          <button type="button" onClick={onToggleFocus} className={actionBtn}>
            <Focus className="h-4 w-4" aria-hidden="true" />
            <span data-bi="en">Exit focus mode</span>
            <span data-bi="sep" aria-hidden="true">·</span>
            <span lang="hi" data-bi="hi" className="font-devanagari">स्वाध्याय बंद करें</span>
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-haspopup="dialog"
            aria-label="Reader settings · पठन व्यवस्था"
            className={actionBtn}
          >
            <span aria-hidden="true" className="font-serif text-subhead font-semibold">Aa</span>
            <span className="hidden sm:inline">
              <span data-bi="en">Settings</span>
              <span data-bi="sep"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">पठन व्यवस्था</span>
            </span>
          </button>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-pressed={isFullscreen}
            aria-label={isFullscreen ? 'Exit full screen · पूर्ण स्क्रीन बंद करें' : 'Full screen · पूर्ण स्क्रीन'}
            className={actionBtn}
          >
            <span data-bi="en">{isFullscreen ? 'Exit full screen' : 'Full screen'}</span>
            <span data-bi="sep" aria-hidden="true">·</span>
            <span lang="hi" data-bi="hi" className="font-devanagari">{isFullscreen ? 'सामान्य दृश्य' : 'पूर्ण स्क्रीन'}</span>
          </button>
          <span role="status" className="ml-auto px-2 text-dharma-muted tabular-nums">
            Verse {toAsciiDigits(index + 1)} of {toAsciiDigits(total)} · {toAsciiDigits(percent)}%
          </span>
        </div>
      )}

      {/* Primary Scripture, Interactive Padachheda, Translations & Deeper Study Tree */}
      <ReaderLayers
        scriptureId={scriptureId}
        verse={verse}
        chapterId={chapterId}
        provenance={provenance}
        settings={settings}
        onUpdateSetting={onUpdateSetting}
        insight={insight}
        sourceStatus={sourceStatus}
        selectedWordIndex={selectedWordIndex}
        onSelectWord={onSelectWord}
      />

      {/* Verse Actions Toolbar */}
      <div
        role="toolbar"
        aria-label="Verse actions"
        data-focus-hide
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          onClick={onBookmark}
          aria-pressed={saved}
          className={`${actionBtn} ${saved ? 'border-tint/45 bg-tint-fill text-tint font-semibold' : ''}`}
        >
          {saved ? <BookmarkCheck className="h-4 w-4" aria-hidden="true" /> : <Bookmark className="h-4 w-4" aria-hidden="true" />}
          {saved ? 'Saved' : 'Save'}
        </button>
        <button type="button" onClick={onCopy} className={actionBtn}>
          <Copy className="h-4 w-4" aria-hidden="true" /> Copy
        </button>
        <button
          type="button"
          onClick={onShare}
          className={`focus-ring apple-pill font-semibold ${LITE_COMPAT}`}
          aria-label="Generate sacred verse card for WhatsApp / Instagram"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          <span>Share Card</span>
        </button>
        <button
          type="button"
          onClick={() => setMoreActions((v) => !v)}
          aria-expanded={moreActions}
          aria-controls="verse-more-actions"
          className={`${actionBtn} aria-expanded:border-tint/45 aria-expanded:bg-tint-fill aria-expanded:text-tint aria-expanded:font-semibold`}
        >
          <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
          {moreActions ? 'Less' : 'More'}
        </button>
      </div>

      {moreActionsLoaded && (
        <VerseMoreActions
          visible={moreActions}
          chapterHref={chapterHref}
          verseNumber={verse.number}
          onDownloadImage={onDownloadImage}
          onDownload={onDownload}
        />
      )}

      {/* Stage Footer: Previous and Next Verse Navigation */}
      <footer className="mt-7 border-t border-separator pt-5">
        <nav aria-label="Previous and next verse" className="flex flex-wrap items-center justify-between gap-3">
          {renderStepLink(prev, 'prev')}
          {renderStepLink(next, 'next')}
        </nav>
      </footer>

      <div data-focus-hide>{children}</div>
    </div>
  );
}
