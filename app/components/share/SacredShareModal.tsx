'use client';

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Share2,
  Download,
  Copy,
  Check,
  Smartphone,
  Square,
  Monitor,
  Sparkles,
  Loader2,
  Palette,
  Layers,
  RectangleVertical,
} from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useAccessibleModal } from '@/lib/useAccessibleModal';
import {
  SHARE_CARD_SIZE,
  VerseShareCard,
  type ShareCardFit,
  type ShareCardFormat,
  type ShareCardTone,
} from './VerseShareCard';

export type ShareFormat = 'story' | 'portrait' | 'post' | 'landscape';
export type ContentMode = 'full' | 'bilingual' | 'hindi' | 'quote';

export interface SacredShareData {
  title: string;
  reference: string;
  sanskrit: string;
  transliteration?: string;
  translation: string;
  hindi?: string;
  quote?: string;
  url: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: SacredShareData;
  /** The card shape to open on (Download image opens on the 4:5 portrait). */
  initialFormat?: ShareFormat;
  /** Window title; the verse page's own words when left out. */
  heading?: string;
  /** Hindi line under the title. */
  headingHi?: string;
  /** Shown above the card controls, e.g. a choice of which verse of a stotra to share. */
  picker?: React.ReactNode;
}

const TONES: Array<{ id: ShareCardTone; name: string; nameHi: string }> = [
  { id: 'day', name: 'Day', nameHi: 'दिन' },
  { id: 'night', name: 'Night', nameHi: 'रात्रि' },
];

const CARD_FORMAT: Record<ShareFormat, ShareCardFormat> = {
  story: 'story',
  portrait: 'portrait',
  post: 'square',
  landscape: 'landscape',
};

export function SacredShareModal({
  isOpen,
  onClose,
  data,
  initialFormat = 'story',
  heading = 'Share this verse',
  headingHi = 'साझा करने हेतु सुंदर श्लोक चित्र बनाएं',
  picker,
}: Props) {
  const [format, setFormat] = useState<ShareFormat>(initialFormat);
  // Opened from "Download image" asks for a card format; each opening starts on the one asked for.
  useEffect(() => {
    if (isOpen) setFormat(initialFormat);
  }, [isOpen, initialFormat]);
  // The card opens on the day page; the night page is one tap away.
  const [tone, setTone] = useState<ShareCardTone>('day');
  const [fit, setFit] = useState<ShareCardFit | null>(null);
  const [contentMode, setContentMode] = useState<ContentMode>('full');
  // A text with no English or no Hindi meaning offers no mode that would show only the verse.
  const hasEnglish = Boolean(data.translation?.trim());
  const hasHindi = Boolean(data.hindi?.trim());
  useEffect(() => {
    if (
      (contentMode === 'bilingual' && !hasEnglish) ||
      (contentMode === 'hindi' && !hasHindi) ||
      (contentMode === 'quote' && !data.quote)
    ) {
      setContentMode('full');
    }
  }, [contentMode, hasEnglish, hasHindi, data.quote]);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 22, mass: 0.55 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 22, mass: 0.55 });

  function handleCardPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rotateX.set((0.5 - y) * 12);
    rotateY.set((x - 0.5) * 12);
    event.currentTarget.style.setProperty('--sheen-x', `${x * 100}%`);
    event.currentTarget.style.setProperty('--sheen-y', `${y * 100}%`);
  }

  function resetCardPointer(event: React.PointerEvent<HTMLDivElement>) {
    rotateX.set(0);
    rotateY.set(0);
    event.currentTarget.style.setProperty('--sheen-x', '50%');
    event.currentTarget.style.setProperty('--sheen-y', '35%');
  }

  useAccessibleModal(isOpen, dialogRef, onClose);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  if (!isOpen) return null;

  // WhatsApp rich formatted text message
  const whatsappText = [
    `🕉️ *${data.title} · ${data.reference}*`,
    '',
    data.sanskrit ? data.sanskrit.trim() : '',
    '',
    data.hindi ? `✨ *भावार्थ (Hindi):* ${data.hindi}` : '',
    data.translation ? `📖 *Meaning (English):* ${data.translation}` : '',
    data.quote ? `💡 *सूत्र:* ${data.quote}` : '',
    '',
    `🔗 *पूरा पाठ एवं अध्ययन:* ${data.url}`,
    '— *Dharma Granth* (dharmagranth.dev)',
  ]
    .filter(Boolean)
    .join('\n');

  function openWhatsApp() {
    const encoded = encodeURIComponent(whatsappText);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank', 'noopener,noreferrer');
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(whatsappText);
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
    }
  }

  async function downloadImage() {
    if (busy || !cardRef.current) return;
    setBusy(true);
    try {
      await document.fonts?.ready;
      const { toPng } = await import('html-to-image');
      // 2.5x of the 440px leaf: 1100px wide, enough for WhatsApp and Instagram.
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 2.5 });
      const a = document.createElement('a');
      a.href = dataUrl;
      const slugOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      let safeSlug = slugOf(data.reference || data.title);
      // A reference in Devanagari alone ("… · श्लोक 3") would leave only the number.
      if (!/[a-z]/.test(safeSlug)) safeSlug = slugOf(`${data.title} ${data.reference}`);
      a.download = `dharmagranth-${safeSlug}-${format}.png`;
      a.click();
    } catch (err) {
      console.error('Image capture failed:', err);
    } finally {
      setBusy(false);
    }
  }

  async function triggerNativeShare() {
    if (busy || !cardRef.current) return;
    setBusy(true);
    try {
      await document.fonts?.ready;
      const { toPng } = await import('html-to-image');
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 2.5 });
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], `${data.reference || 'verse'}.png`, { type: 'image/png' });

      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `${data.title} · ${data.reference}`,
          text: `${data.hindi || data.translation}\n${data.url}`,
        });
      } else if (navigator.share) {
        await navigator.share({
          title: `${data.title} · ${data.reference}`,
          text: whatsappText,
          url: data.url,
        });
      } else {
        await copyText();
      }
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        await copyText();
      }
    } finally {
      setBusy(false);
    }
  }

  const cardFormat = CARD_FORMAT[format];
  const { width: cardWidth, height: cardHeight } = SHARE_CARD_SIZE[cardFormat];
  const showMeaning = contentMode !== 'quote';

  const modal = (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 bg-stone-950/75 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sacred-share-dialog-title"
          tabIndex={-1}
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          className="relative z-10 w-full max-w-2xl rounded-3xl border border-dharma-border bg-dharma-card p-4 sm:p-6 shadow-2xl space-y-5 my-auto max-h-[92vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-dharma-border/60 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-saffron-500/10 text-saffron-700 dark:text-saffron-300" aria-hidden="true">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h3 id="sacred-share-dialog-title" className="font-serif text-lg font-bold text-dharma-text">
                  {heading}
                </h3>
                <p lang="hi" className="text-2xs text-dharma-muted">
                  {headingHi}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-dharma-muted hover:bg-dharma-panel hover:text-dharma-text transition"
              aria-label="Close"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Controls: Format, Theme, Content */}
          <div className="space-y-3 bg-dharma-panel/60 p-3.5 rounded-2xl border border-dharma-border/50 text-xs">
            {picker}
            {/* Aspect Ratio Format Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-dharma-muted flex items-center gap-1">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Format:</span>
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFormat('story')}
                  aria-pressed={format === 'story'}
                  className={`focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    format === 'story'
                      ? 'bg-saffron-600 text-white shadow-2xs'
                      : 'border border-dharma-border bg-dharma-card text-dharma-muted hover:text-dharma-text'
                  }`}
                >
                  <Smartphone className="h-3 w-3" aria-hidden="true" />
                  <span>9:16 WhatsApp / Story</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('portrait')}
                  aria-pressed={format === 'portrait'}
                  className={`focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    format === 'portrait'
                      ? 'bg-saffron-600 text-white shadow-2xs'
                      : 'border border-dharma-border bg-dharma-card text-dharma-muted hover:text-dharma-text'
                  }`}
                  data-testid="share-format-portrait"
                >
                  <RectangleVertical className="h-3 w-3" aria-hidden="true" />
                  <span>4:5 Portrait</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('post')}
                  aria-pressed={format === 'post'}
                  data-testid="share-format-square"
                  className={`focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    format === 'post'
                      ? 'bg-saffron-600 text-white shadow-2xs'
                      : 'border border-dharma-border bg-dharma-card text-dharma-muted hover:text-dharma-text'
                  }`}
                >
                  <Square className="h-3 w-3" aria-hidden="true" />
                  <span>1:1 Square</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('landscape')}
                  aria-pressed={format === 'landscape'}
                  className={`focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    format === 'landscape'
                      ? 'bg-saffron-600 text-white shadow-2xs'
                      : 'border border-dharma-border bg-dharma-card text-dharma-muted hover:text-dharma-text'
                  }`}
                >
                  <Monitor className="h-3 w-3" aria-hidden="true" />
                  <span>16:9 Banner</span>
                </button>
              </div>
            </div>

            {/* Aesthetic Theme Selection */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dharma-border/40 pt-2.5">
              <span className="font-bold text-dharma-muted flex items-center gap-1">
                <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Paper:</span>
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {TONES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTone(t.id)}
                    aria-pressed={tone === t.id}
                    data-testid={`share-tone-${t.id}`}
                    className={`focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 py-1 font-semibold transition ${
                      tone === t.id
                        ? 'border border-saffron-500 bg-saffron-500/15 text-saffron-900 dark:text-saffron-100 font-bold'
                        : 'border border-dharma-border bg-dharma-card text-dharma-muted hover:text-dharma-text'
                    }`}
                  >
                    <span>{t.name}</span>{' '}
                    <span lang="hi" className="font-devanagari font-medium">{t.nameHi}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Content Display Mode */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dharma-border/40 pt-2.5">
              <span className="font-bold text-dharma-muted flex items-center gap-1">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Text Details:</span>
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setContentMode('full')}
                  aria-pressed={contentMode === 'full'}
                  className={`focus-ring min-h-[44px] rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    contentMode === 'full'
                      ? 'bg-dharma-text text-dharma-bg'
                      : 'text-dharma-muted hover:text-dharma-text'
                  }`}
                >
                  Full (All)
                </button>
                {hasEnglish && (
                  <button
                    type="button"
                    onClick={() => setContentMode('bilingual')}
                    aria-pressed={contentMode === 'bilingual'}
                    className={`focus-ring min-h-[44px] rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      contentMode === 'bilingual'
                        ? 'bg-dharma-text text-dharma-bg'
                        : 'text-dharma-muted hover:text-dharma-text'
                    }`}
                  >
                    Sanskrit + English
                  </button>
                )}
                {hasHindi && (
                  <button
                    type="button"
                    onClick={() => setContentMode('hindi')}
                    aria-pressed={contentMode === 'hindi'}
                    className={`focus-ring min-h-[44px] rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      contentMode === 'hindi'
                        ? 'bg-dharma-text text-dharma-bg'
                        : 'text-dharma-muted hover:text-dharma-text'
                    }`}
                  >
                    Sanskrit + Hindi
                  </button>
                )}
                {data.quote && (
                  <button
                    type="button"
                    onClick={() => setContentMode('quote')}
                    aria-pressed={contentMode === 'quote'}
                    className={`focus-ring min-h-[44px] rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      contentMode === 'quote'
                        ? 'bg-dharma-text text-dharma-bg'
                        : 'text-dharma-muted hover:text-dharma-text'
                    }`}
                  >
                    Quote Focus
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Live Preview Container with Auto Scaling */}
          <div className="flex items-center justify-center bg-stone-900/10 dark:bg-black/30 rounded-2xl p-4 overflow-hidden border border-dharma-border/50 min-h-[300px]">
            <div
              style={{
                transform: format === 'story' ? 'scale(0.55)' : format === 'portrait' ? 'scale(0.62)' : format === 'post' ? 'scale(0.72)' : 'scale(0.65)',
                transformOrigin: 'center center',
                margin: format === 'story' ? '-140px 0' : format === 'portrait' ? '-90px 0' : format === 'post' ? '-50px 0' : '-40px 0',
              }}
            >
              {/* Tilt and sheen live outside the export node so PNGs stay flat and clean. */}
              <motion.div
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardPointer}
                style={{
                  position: 'relative',
                  width: cardWidth,
                  height: cardHeight,
                  perspective: 1000,
                  boxShadow: '0 20px 40px -12px rgba(0,0,0,0.35)',
                  rotateX: reduceMotion ? 0 : rotateX,
                  rotateY: reduceMotion ? 0 : rotateY,
                  transformStyle: 'preserve-3d',
                }}
              >
              {/* The card itself: this node is what html-to-image exports. */}
              <VerseShareCard
                ref={cardRef}
                format={cardFormat}
                tone={tone}
                reference={data.reference}
                sanskrit={showMeaning ? data.sanskrit : undefined}
                transliteration={contentMode === 'full' && format === 'story' ? data.transliteration : undefined}
                hindi={contentMode === 'full' || contentMode === 'hindi' ? data.hindi : undefined}
                translation={contentMode === 'full' || contentMode === 'bilingual' ? data.translation : undefined}
                quote={contentMode === 'quote' ? data.quote : undefined}
                onFit={setFit}
              />
              {!reduceMotion && (
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    background: 'radial-gradient(ellipse at var(--sheen-x, 50%) var(--sheen-y, 35%), rgba(255, 226, 160, 0.22), transparent 48%)',
                    mixBlendMode: 'screen',
                  }}
                />
              )}
              </motion.div>
            </div>
          </div>

          {fit && (fit.dropped.length > 0 || fit.scale < 0.62) && format !== 'story' && (
            <p className="text-2xs text-dharma-muted" role="status" data-testid="share-fit-hint">
              <span>This verse is long, so the whole verse is kept and the text is smaller. The 9:16 card has more room.</span>{' '}
              <span lang="hi" className="font-devanagari">यह श्लोक लंबा है; 9:16 आकार में अधिक स्थान मिलेगा।</span>
            </p>
          )}

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            {/* 1-Click WhatsApp Button */}
            <button
              type="button"
              onClick={openWhatsApp}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-700/20 transition active:scale-[0.98]"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.96.524 1.761.782 2.791.782 3.182 0 5.768-2.587 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm7.393 5.766c.001 4.124-3.349 7.476-7.424 7.476-1.303 0-2.339-.337-3.414-.949l-4.586 1.203 1.226-4.469c-.687-1.15-1.05-2.227-1.05-3.261 0-4.124 3.35-7.476 7.424-7.476 4.075 0 7.424 3.352 7.424 7.476z" />
              </svg>
              <span>WhatsApp पर शेयर करें</span>
            </button>

            {/* Download HD Image Button */}
            <button
              type="button"
              onClick={downloadImage}
              disabled={busy}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-saffron-600 hover:bg-saffron-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-saffron-700/20 transition active:scale-[0.98] disabled:opacity-60"
            >
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              <span>चित्र डाउनलोड करें (HD PNG)</span>
            </button>
          </div>

          {/* Secondary Actions */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-dharma-border/60">
            <button
              type="button"
              onClick={copyText}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-dharma-border bg-dharma-panel text-xs font-semibold text-dharma-text hover:border-saffron-300 transition"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-600 font-bold">कॉपी हो गया!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-dharma-muted" />
                  <span>टेक्स्ट कॉपी करें</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={triggerNativeShare}
              disabled={busy}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-dharma-border bg-dharma-panel text-xs font-semibold text-dharma-text hover:border-saffron-300 transition"
            >
              <Share2 className="h-3.5 w-3.5 text-dharma-muted" />
              <span>अन्य ऍप्स में शेयर</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : null;
}
