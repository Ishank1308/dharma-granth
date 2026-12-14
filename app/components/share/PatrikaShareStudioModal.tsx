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
  Layers,
  Sparkles,
  Loader2,
  Palette,
  CheckSquare,
  MessageCircle,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useAccessibleModal } from '@/lib/useAccessibleModal';
import { triggerTactileFeedback } from '@/lib/haptics-lazy';
import { SHARE_CARD_SIZE, VerseShareCard, type ShareCardFit, type ShareCardTone } from './VerseShareCard';

export type AspectRatio = 'story' | 'portrait' | 'square';

export interface PatrikaShareData {
  scriptureTitle: string;
  chapterTitle?: string;
  reference: string; // e.g. "भगवद्गीता 2.47"
  sanskrit: string;
  transliteration?: string;
  hindi?: string;
  translation?: string;
  coreShift?: string;
  url: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: PatrikaShareData;
}

interface LayerOptions {
  sanskrit: boolean;
  transliteration: boolean;
  hindi: boolean;
  translation: boolean;
  coreShift: boolean;
}

export function PatrikaShareStudioModal({ isOpen, onClose, data }: Props) {
  // Opens on the 4:5 portrait, which suits WhatsApp and Instagram posts; story and square are a tap away.
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('portrait');
  // The card opens on the day page; the night page is one tap away.
  const [tone, setTone] = useState<ShareCardTone>('day');
  const [fit, setFit] = useState<ShareCardFit | null>(null);
  // The picture of the page the card was opened from (the nearest [data-photo] around the Share button).
  const [photo, setPhoto] = useState<string | undefined>();
  const [busy, setBusy] = useState(false);
  const [exportError, setExportError] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 22, mass: 0.55 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 22, mass: 0.55 });

  function handleCardPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType === 'touch') return;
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

  const [layers, setLayers] = useState<LayerOptions>({
    sanskrit: true,
    transliteration: false,
    hindi: true,
    translation: true,
    coreShift: true,
  });

  useAccessibleModal(isOpen, dialogRef, onClose);

  // Capture photo token and clean up copy timer.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setPhoto(previous?.closest('[data-photo]')?.getAttribute('data-photo') ?? undefined);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  if (!isOpen) return null;

  const toggleLayer = (key: keyof LayerOptions) => {
    triggerTactileFeedback('selection', 'softTap');
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const whatsappMessage = [
    `🕉️ *${data.scriptureTitle} · ${data.reference}*`,
    '',
    layers.sanskrit && data.sanskrit ? data.sanskrit.trim() : '',
    '',
    layers.hindi && data.hindi ? `✨ *भावार्थ (Hindi):* ${data.hindi}` : '',
    layers.translation && data.translation ? `📖 *Meaning (English):* ${data.translation}` : '',
    layers.coreShift && data.coreShift ? `💡 *मर्म:* ${data.coreShift}` : '',
    '',
    `🔗 *पूरा पाठ एवं अध्ययन:* ${data.url}`,
    '— *Dharma Granth* (dharmagranth.dev)',
  ]
    .filter(Boolean)
    .join('\n');

  const fullSanskrit = data.sanskrit ? data.sanskrit.trim() : '';
  const tweetParts = [
    `🕉️ ${data.scriptureTitle} ${data.reference ? `· ${data.reference}` : ''}`,
    // Rule 4: never slice Sanskrit mid-shloka; include only if complete verse fits comfortably with meaning.
    fullSanskrit && fullSanskrit.length <= 140 ? fullSanskrit : '',
    data.hindi ? data.hindi.trim() : '',
  ].filter(Boolean);
  const tweetText = tweetParts.join('\n\n');

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(data.url)}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(data.url)}&text=${encodeURIComponent(whatsappMessage)}`;

  async function copyText() {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      triggerTactileFeedback('light', 'softTap');
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
    }
  }

  async function downloadPatrikaPng() {
    if (busy || !cardRef.current) return;
    setBusy(true);
    setExportError('');
    triggerTactileFeedback('selection', 'softTap');
    try {
      await document.fonts?.ready;
      const { toPng } = await import('html-to-image');
      const pixelRatio = 2.5; // 1100px wide: enough for WhatsApp and Instagram
      // A capture that never finishes would leave the button disabled; give up after 20 seconds.
      const dataUrl = await Promise.race([
        toPng(cardRef.current, { pixelRatio }),
        new Promise<never>((_, reject) => window.setTimeout(() => reject(new Error('timeout')), 20000)),
      ]);

      const a = document.createElement('a');
      a.href = dataUrl;
      const safeSlug = (data.reference || data.scriptureTitle)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');
      a.download = `patrika-${safeSlug}-${aspectRatio}.png`;
      a.click();
    } catch (err) {
      console.error('Patrikā capture failed:', err);
      setExportError('चित्र नहीं बन सका। पुनः प्रयास करें, या "टेक्स्ट कॉपी" चुनें। (Could not create the image. Try again, or copy the text.)');
    } finally {
      setBusy(false);
    }
  }

  async function triggerShare() {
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
          title: `${data.scriptureTitle} · ${data.reference}`,
          text: `${data.hindi || data.translation}\n${data.url}`,
        });
      } else if (navigator.share) {
        await navigator.share({
          title: `${data.scriptureTitle} · ${data.reference}`,
          text: whatsappMessage,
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

  // The card is laid out at its full size and shown at four fifths, so the export is never the scaled copy.
  const PREVIEW_SCALE = 0.8;
  const cardSize = SHARE_CARD_SIZE[aspectRatio];
  const previewDimensions = { width: cardSize.width * PREVIEW_SCALE, height: cardSize.height * PREVIEW_SCALE };

  const modal = (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-5 overflow-y-auto">
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-stone-950/80 backdrop-blur-md"
          onClick={onClose}
        />
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="पत्रिका कोट स्टूडियो"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
          className="relative z-10 flex flex-col w-full max-w-4xl max-h-[94dvh] rounded-3xl border border-stone-700/60 bg-stone-900 text-stone-100 shadow-2xl overflow-hidden"
        >
          {/* Sticky Studio Top Bar (Always Reachable on Mobile & Desktop) */}
          <div className="flex shrink-0 items-center justify-between border-b border-stone-800 bg-stone-900/95 px-4 py-2.5 sm:px-6">
            <h3 className="font-serif font-bold text-sm sm:text-base text-white flex items-center gap-2">
              <Palette className="w-4 h-4 text-saffron-500 shrink-0" />
              <span><span data-bi="en">Share Card Studio</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">पत्रिका कोट स्टूडियो</span></span>
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="स्टूडियो बंद करें (Close Share Studio)"
              className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-stone-300 hover:text-white hover:bg-stone-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-1 min-h-0 flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
          {/* Left / Top Studio Canvas Workspace */}
          <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 bg-stone-950/60 lg:overflow-y-auto">
            <div className="mb-3 text-[11px] font-bold text-stone-400 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span>
                <span lang="hi" className="font-devanagari">पत्रिका पूर्वावलोकन</span>{' '}
                <span className="uppercase tracking-widest">(Live 2x Preview)</span>
              </span>
            </div>

            {/* Responsive Preview Frame (scales cleanly on 320px-375px phones while keeping full capture dimensions) */}
            <div className="flex w-full justify-center overflow-x-hidden py-1">
            <motion.div
              onPointerMove={handleCardPointerMove}
              onPointerLeave={resetCardPointer}
              className="origin-top max-[380px]:scale-[0.82] max-[340px]:scale-[0.74]"
              style={{
                position: 'relative',
                width: previewDimensions.width,
                height: previewDimensions.height,
                boxShadow: '0 20px 40px -12px rgba(0,0,0,0.5)',
                perspective: 1000,
                rotateX: reduce ? 0 : rotateX,
                rotateY: reduce ? 0 : rotateY,
                transformStyle: 'preserve-3d',
              }}
            >
            <div style={{ width: cardSize.width, height: cardSize.height, transform: `scale(${PREVIEW_SCALE})`, transformOrigin: 'top left' }}>
              <VerseShareCard
                ref={cardRef}
                format={aspectRatio}
                tone={tone}
                photo={photo}
                reference={data.reference.includes(data.scriptureTitle) ? data.reference : `${data.scriptureTitle} · ${data.reference}`}
                sanskrit={layers.sanskrit ? data.sanskrit : undefined}
                transliteration={layers.transliteration ? data.transliteration : undefined}
                hindi={layers.hindi ? data.hindi : undefined}
                translation={layers.translation ? data.translation : undefined}
                quote={layers.coreShift ? data.coreShift : undefined}
                onFit={setFit}
              />
            </div>
            {!reduce && (
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  background: 'radial-gradient(ellipse at var(--sheen-x, 50%) var(--sheen-y, 35%), rgba(255, 226, 160, 0.2), transparent 48%)',
                  mixBlendMode: 'screen',
                }}
              />
            )}
            </motion.div>
            </div>
          </div>

          {/* Right / Bottom Studio Control Panel */}
          <div className="w-full lg:w-80 p-5 sm:p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-stone-800 bg-stone-900/90 lg:overflow-y-auto">
            <div className="space-y-5">
              {/* 1. Aspect Ratio Selector */}
              <div>
                <span className="text-[11px] font-bold text-stone-400 block mb-2">
                  <span lang="hi" className="font-devanagari">आकार</span>{' '}
                  <span className="uppercase tracking-wider">(Aspect Ratio):</span>
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setAspectRatio('story')}
                    aria-pressed={aspectRatio === 'story'}
                    className={`focus-ring flex min-h-[44px] flex-col items-center justify-center gap-1.5 p-2 rounded-xl text-xs font-semibold border transition ${
                      aspectRatio === 'story'
                        ? 'border-saffron-500 bg-saffron-500/15 text-white'
                        : 'border-stone-800 bg-stone-950 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" aria-hidden="true" />
                    <span>9:16 Story</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAspectRatio('portrait')}
                    aria-pressed={aspectRatio === 'portrait'}
                    className={`focus-ring flex min-h-[44px] flex-col items-center justify-center gap-1.5 p-2 rounded-xl text-xs font-semibold border transition ${
                      aspectRatio === 'portrait'
                        ? 'border-saffron-500 bg-saffron-500/15 text-white'
                        : 'border-stone-800 bg-stone-950 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <Layers className="w-4 h-4" aria-hidden="true" />
                    <span>4:5 Portrait</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAspectRatio('square')}
                    aria-pressed={aspectRatio === 'square'}
                    className={`focus-ring flex min-h-[44px] flex-col items-center justify-center gap-1.5 p-2 rounded-xl text-xs font-semibold border transition ${
                      aspectRatio === 'square'
                        ? 'border-saffron-500 bg-saffron-500/15 text-white'
                        : 'border-stone-800 bg-stone-950 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <Square className="w-4 h-4" aria-hidden="true" />
                    <span>1:1 Square</span>
                  </button>
                </div>
              </div>

              {/* 2. Paper: day or night */}
              <div>
                <span className="text-[11px] font-bold text-stone-400 block mb-2">
                  <span lang="hi" className="font-devanagari">पत्र</span>{' '}
                  <span className="uppercase tracking-wider">(Paper):</span>
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'day', label: 'Day', labelHi: 'दिन', swatch: 'bg-[#f8ecd4] border-[#b98a3c] text-[#2a1709]' },
                      { id: 'night', label: 'Night', labelHi: 'रात्रि', swatch: 'bg-[#21140f] border-[#c9974a] text-[#f8e7bf]' },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTone(t.id)}
                      aria-pressed={tone === t.id}
                      className={`focus-ring flex min-h-[44px] items-center gap-2 p-2 rounded-xl text-xs font-medium border transition ${t.swatch} ${
                        tone === t.id ? 'ring-2 ring-saffron-500 font-bold' : 'opacity-85'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-current" aria-hidden="true" />
                      <span>{t.label}</span>{' '}
                      <span lang="hi" className="font-devanagari">{t.labelHi}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Layer Toggles */}
              <div>
                <span className="text-[11px] font-bold text-stone-400 block mb-2">
                  <span lang="hi" className="font-devanagari">सामग्री परतें</span>{' '}
                  <span className="uppercase tracking-wider">(Layer Controls):</span>
                </span>
                <div className="space-y-1.5">
                  {(
                    [
                      { key: 'sanskrit', label: 'संस्कृत श्लोक (Sanskrit)' },
                      { key: 'transliteration', label: 'IAST रोमन लिपि' },
                      { key: 'coreShift', label: 'मर्म सूत्र (Core Shift)' },
                      { key: 'hindi', label: 'सरल हिंदी भावार्थ' },
                      { key: 'translation', label: 'English Meaning' },
                    ] as const
                  ).map((layer) => (
                    <button
                      key={layer.key}
                      type="button"
                      aria-pressed={layers[layer.key]}
                      onClick={() => toggleLayer(layer.key)}
                      className="focus-ring w-full flex min-h-[44px] items-center justify-between p-2 rounded-lg bg-stone-950/70 border border-stone-800 text-xs text-stone-300 hover:text-white transition"
                    >
                      <span>{layer.label}</span>
                      <CheckSquare
                        aria-hidden="true"
                        className={`w-4 h-4 ${
                          layers[layer.key] ? 'text-saffron-500' : 'text-stone-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Export Actions */}
            <div className="pt-5 space-y-2 border-t border-stone-800">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={downloadPatrikaPng}
                  disabled={busy}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-saffron-600 hover:bg-saffron-500 text-white font-bold text-xs shadow-lg transition cursor-pointer disabled:opacity-50"
                >
                  {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                  <span>PNG डाउनलोड करें (2x HD)</span>
                </button>
                <button
                  type="button"
                  onClick={triggerShare}
                  disabled={busy}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-saffron-500/40 bg-saffron-500/10 hover:bg-saffron-500/20 text-amber-200 font-bold text-xs transition cursor-pointer disabled:opacity-50"
                >
                  <Share2 className="w-4 h-4" />
                  <span>चित्र सहित साझा करें · Share</span>
                </button>
              </div>
              {fit && (fit.dropped.length > 0 || fit.scale < 0.62) && aspectRatio !== 'story' ? (
                <p role="status" className="text-xs text-stone-400">
                  यह श्लोक लंबा है; 9:16 आकार में अधिक स्थान मिलेगा। (This verse is long; the 9:16 card has more room.)
                </p>
              ) : null}
              {exportError ? (
                <p role="alert" className="text-xs text-amber-300">
                  {exportError}
                </p>
              ) : null}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border border-emerald-600/40 bg-emerald-950/40 hover:bg-emerald-900/50 text-emerald-300 text-xs font-semibold transition"
                  title="WhatsApp पर साझा करें"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">WhatsApp</span>
                </a>

                <a
                  href={twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border border-stone-700 bg-stone-900 hover:bg-stone-800 text-stone-200 text-xs font-semibold transition"
                  title="X (Twitter) पर साझा करें"
                >
                  <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span className="truncate">X</span>
                </a>

                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border border-sky-600/40 bg-sky-950/40 hover:bg-sky-900/50 text-sky-300 text-xs font-semibold transition"
                  title="Telegram पर साझा करें"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Telegram</span>
                </a>

                <button
                  type="button"
                  onClick={copyText}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border border-stone-700 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold transition cursor-pointer"
                  title="श्लोक व लिंक कॉपी करें"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
                  <span className="truncate">{copied ? 'कॉपी!' : 'कॉपी'}</span>
                </button>
              </div>
            </div>
          </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : null;
}
