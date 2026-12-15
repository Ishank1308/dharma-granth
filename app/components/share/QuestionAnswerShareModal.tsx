'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Download, Share2, Copy, Check, Loader2 } from 'lucide-react';
import { useAccessibleModal } from '@/lib/useAccessibleModal';
import {
  QuestionAnswerShareCard,
  type QAShareLang,
  type QAShareTone,
  type QuestionAnswerShareData,
} from './QuestionAnswerShareCard';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: QuestionAnswerShareData;
}

const TONE_OPTIONS: Array<{ id: QAShareTone; en: string; hi: string }> = [
  { id: 'day', en: 'Day', hi: 'पत्रा' },
  { id: 'ivory', en: 'Ivory', hi: 'श्वेतपत्र' },
  { id: 'night', en: 'Night', hi: 'रात्रि' },
];

const LANG_OPTIONS: Array<{ id: QAShareLang; en: string; hi: string }> = [
  { id: 'bilingual', en: 'Bilingual', hi: 'द्विभाषी' },
  { id: 'hi', en: 'Hindi', hi: 'हिन्दी' },
  { id: 'en', en: 'English', hi: 'अंग्रेजी' },
];

function buildShareText(
  data: QuestionAnswerShareData,
  langMode: QAShareLang,
  includeVerses: boolean,
  includeFullExplanation: boolean,
  includePractice: boolean,
): string {
  const showHi = langMode === 'bilingual' || langMode === 'hi';
  const showEn = langMode === 'bilingual' || langMode === 'en';
  const parts: string[] = [];
  if (showHi && data.questionHi) parts.push(data.questionHi);
  if (showEn && data.questionEn) parts.push(data.questionEn);
  parts.push('');
  if (showHi && data.summaryHi) parts.push(`सार: ${data.summaryHi}`);
  if (showEn && data.summaryEn) parts.push(data.summaryEn);

  if (includeVerses || includeFullExplanation) {
    for (const v of data.verses) {
      const heading =
        showHi && showEn
          ? `${v.labelHi} (${v.labelEn})`
          : showHi
            ? v.labelHi
            : v.labelEn;
      parts.push('', heading, v.sanskrit);
      if (includeVerses) {
        if (showHi && v.hindi) parts.push(v.hindi);
        if (showEn && v.english) parts.push(v.english);
      }
      if (includeFullExplanation) {
        if (showHi && v.whyHi) parts.push(v.whyHi);
        if (showEn && v.whyEn) parts.push(v.whyEn);
        if (showHi && v.vyakhya) parts.push(`पूरी व्याख्या: ${v.vyakhya}`);
      }
    }
  }

  if (includeFullExplanation) {
    for (const s of data.explanationSections ?? []) {
      const heading =
        showHi && showEn
          ? `${s.headingHi}${s.headingEn ? ` · ${s.headingEn}` : ''}`
          : showHi
            ? s.headingHi
            : s.headingEn || s.headingHi;
      parts.push('', heading);
      if (showHi && s.bodyHi) parts.push(s.bodyHi);
      if (showEn && s.bodyEn) parts.push(s.bodyEn);
    }
  }

  if (includePractice) {
    if (showHi && data.practiceHi) parts.push('', `आज का अभ्यास: ${data.practiceHi}`);
    if (showEn && data.practiceEn) parts.push(data.practiceEn);
  }
  parts.push('', data.url);
  return parts.join('\n');
}

export function QuestionAnswerShareModal({ isOpen, onClose, data }: Props) {
  const [tone, setTone] = useState<QAShareTone>('day');
  const [langMode, setLangMode] = useState<QAShareLang>('bilingual');
  const [includeVerses, setIncludeVerses] = useState(true);
  const [includeFullExplanation, setIncludeFullExplanation] = useState(true);
  const [includePractice, setIncludePractice] = useState(true);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const dialogRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  // Capture from a dedicated unscaled 540px element so responsive preview scaling never clips/shrinks the PNG.
  const exportRef = useRef<HTMLDivElement>(null);
  const shareText = useMemo(
    () => buildShareText(data, langMode, includeVerses, includeFullExplanation, includePractice),
    [data, langMode, includeVerses, includeFullExplanation, includePractice],
  );

  useAccessibleModal(isOpen, dialogRef, onClose);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  if (!isOpen) return null;

  async function renderPngDataUrl(): Promise<string> {
    if (!exportRef.current) throw new Error('Card element unavailable');
    await document.fonts?.ready;
    const { toPng } = await import('html-to-image');
    return toPng(exportRef.current, { pixelRatio: 2, cacheBust: true });
  }

  async function handleDownload() {
    if (busy) return;
    setBusy(true);
    setErrorMsg('');
    try {
      const dataUrl = await renderPngDataUrl();
      const safeSlug =
        (data.slug || 'answer').toLowerCase().replace(/[^a-z0-9-]+/g, '-') || 'answer';
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `dharmagranth-qa-${safeSlug}.png`;
      a.click();
    } catch (err) {
      console.error('Q&A image capture failed:', err);
      setErrorMsg('Could not render PNG image in this browser. Try Copy Q&A text.');
    } finally {
      setBusy(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setErrorMsg('Clipboard access was denied.');
    }
  }

  async function handleNativeShare() {
    if (busy) return;
    setBusy(true);
    setErrorMsg('');
    try {
      const dataUrl = await renderPngDataUrl();
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], `dharmagranth-qa-${data.slug || 'answer'}.png`, {
        type: 'image/png',
      });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: data.questionHi,
          text: `${data.summaryHi}\n${data.url}`,
        });
      } else if (navigator.share) {
        await navigator.share({
          title: data.questionHi,
          text: shareText,
          url: data.url,
        });
      } else {
        await handleCopy();
      }
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        await handleCopy();
      }
    } finally {
      setBusy(false);
    }
  }

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qa-share-modal-title"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-stone-950/75 backdrop-blur-sm"
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-dharma-border bg-dharma-card shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-dharma-border px-5 py-4">
          <div className="min-w-0">
            <h2
              id="qa-share-modal-title"
              className="text-lg font-bold text-dharma-text sm:text-xl"
            >
              <span data-bi="en">Share Q&amp;A with Full Explanation</span>{' '}
              <span data-bi="sep" aria-hidden="true">
                ·{' '}
              </span>
              <span lang="hi" data-bi="hi" className="font-devanagari font-semibold text-dharma-muted">
                संपूर्ण व्याख्या सहित प्रश्न-उत्तर कार्ड
              </span>
            </h2>
            <p className="mt-0.5 text-xs text-dharma-muted">
              <span data-bi="en">Card height expands automatically so nothing is cut off.</span>{' '}
              <span lang="hi" data-bi="hi" className="font-devanagari">
                पूरी व्याख्या समाहित करने हेतु कार्ड स्वतः विस्तारित होता है।
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="focus-ring inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-dharma-border text-dharma-muted hover:text-dharma-text"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body: Controls + Scrollable Full Preview */}
        <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[260px_1fr]">
          {/* Controls Sidebar */}
          <div className="space-y-5 border-b border-dharma-border p-4 sm:p-5 md:border-b-0 md:border-r">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-dharma-muted">
                <span>Tone</span> · <span lang="hi" className="normal-case tracking-normal font-devanagari">पृष्ठभूमि</span>
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {TONE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTone(opt.id)}
                    aria-pressed={tone === opt.id}
                    className={`focus-ring min-h-[44px] rounded-xl border px-2 text-xs font-semibold transition ${
                      tone === opt.id
                        ? 'border-dharma-saffron bg-dharma-saffron/15 text-dharma-text'
                        : 'border-dharma-border text-dharma-muted hover:text-dharma-text'
                    }`}
                  >
                    <span className="block">{opt.en}</span>
                    <span lang="hi" className="block font-devanagari text-caption-2 font-normal">
                      {opt.hi}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-dharma-muted">
                <span>Language</span> · <span lang="hi" className="normal-case tracking-normal font-devanagari">भाषा</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLangMode(opt.id)}
                    aria-pressed={langMode === opt.id}
                    className={`focus-ring min-h-[44px] rounded-full border px-3 text-xs font-semibold transition ${
                      langMode === opt.id
                        ? 'border-dharma-saffron bg-dharma-saffron/15 text-dharma-text'
                        : 'border-dharma-border text-dharma-muted hover:text-dharma-text'
                    }`}
                  >
                    <span>{opt.en}</span>{' '}
                    <span lang="hi" className="font-devanagari">
                      {opt.hi}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-dharma-muted">
                <span>Sections</span> · <span lang="hi" className="normal-case tracking-normal font-devanagari">अंश</span>
              </p>
              {[
                {
                  id: 'verses',
                  checked: includeVerses,
                  set: setIncludeVerses,
                  en: 'Sanskrit & meaning',
                  hi: 'मूल श्लोक व अर्थ',
                },
                {
                  id: 'explanation',
                  checked: includeFullExplanation,
                  set: setIncludeFullExplanation,
                  en: 'Full explanation',
                  hi: 'पूरी व्याख्या',
                },
                {
                  id: 'practice',
                  checked: includePractice,
                  set: setIncludePractice,
                  en: "Today's step",
                  hi: 'आज का अभ्यास',
                },
              ].map((item) => (
                <label
                  key={item.id}
                  className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-dharma-border px-3 py-2 text-xs font-medium text-dharma-text hover:bg-dharma-text/[0.04]"
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={(e) => item.set(e.target.checked)}
                    className="h-4 w-4 accent-saffron-600"
                  />
                  <span>
                    <span>{item.en}</span>{' '}
                    <span lang="hi" className="font-devanagari text-dharma-muted">
                      {item.hi}
                    </span>
                  </span>
                </label>
              ))}
            </div>

            {errorMsg && (
              <p className="rounded-xl border border-rose-300 bg-rose-50 p-2.5 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">
                {errorMsg}
              </p>
            )}

            <div className="grid gap-2 pt-1">
              <button
                type="button"
                onClick={handleDownload}
                disabled={busy}
                className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-dharma-saffron px-4 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
              >
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
                <span>Download PNG</span>{' '}
                <span lang="hi" className="font-devanagari font-normal">
                  डाउनलोड
                </span>
              </button>

              <button
                type="button"
                onClick={handleNativeShare}
                disabled={busy}
                className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-dharma-border bg-dharma-bg px-4 text-sm font-semibold text-dharma-text transition hover:border-dharma-saffron disabled:opacity-60"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>Share</span>{' '}
                <span lang="hi" className="font-devanagari font-normal text-dharma-muted">
                  साझा करें
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-dharma-border bg-dharma-bg px-4 text-sm font-semibold text-dharma-text transition hover:border-dharma-saffron"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy Q&A text'}</span>
              </button>
            </div>
          </div>

          {/* Scrollable Card Preview */}
          <div className="overflow-x-auto overflow-y-auto bg-dharma-bg/70 p-4 sm:p-6">
            <div className="mx-auto h-fit w-fit shadow-xl">
              <QuestionAnswerShareCard
                data={data}
                tone={tone}
                langMode={langMode}
                includeVerses={includeVerses}
                includeFullExplanation={includeFullExplanation}
                includePractice={includePractice}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Offscreen unscaled export node */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: -10000,
          top: 0,
          pointerEvents: 'none',
          opacity: 1,
        }}
      >
        <QuestionAnswerShareCard
          ref={exportRef}
          data={data}
          tone={tone}
          langMode={langMode}
          includeVerses={includeVerses}
          includeFullExplanation={includeFullExplanation}
          includePractice={includePractice}
        />
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
}
