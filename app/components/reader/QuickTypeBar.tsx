'use client';

/**
 * The reader toolbar's quick type controls: the Devanagari size and the English size step on
 * their own, and Roman transliteration (IAST) turns on and off, without opening the Aa sheet.
 * The same settings live in the sheet (ReaderSettingsPanel); this is the one-tap way to them.
 */

import type { ReaderSettings, SizeStep } from '@/lib/useReaderSettings';
import { triggerTactileFeedbackLazy as triggerTactileFeedback } from '@/lib/haptics-lazy';

const STEPS: SizeStep[] = ['sm', 'md', 'lg', 'xl'];

type Update = <K extends keyof ReaderSettings>(key: K, value: ReaderSettings[K]) => void;

const btn =
  'focus-ring inline-flex h-9 min-w-9 items-center justify-center rounded-pill px-1.5 text-label-secondary transition-colors duration-fast hover:bg-fill-quaternary hover:text-label-primary disabled:pointer-events-none disabled:opacity-30';

function SizePair({
  glyph,
  glyphLang,
  name,
  nameHi,
  value,
  onChange,
  testId,
}: {
  glyph: string;
  glyphLang?: string;
  name: string;
  nameHi: string;
  value: SizeStep;
  onChange: (v: SizeStep) => void;
  testId: string;
}) {
  const index = STEPS.indexOf(value);
  const step = (by: number) => {
    const next = STEPS[index + by];
    if (!next) return;
    triggerTactileFeedback('selection', 'softTap');
    onChange(next);
  };
  return (
    <span className="inline-flex items-center" data-testid={testId} data-size={value}>
      <button type="button" className={btn} disabled={index <= 0} onClick={() => step(-1)} aria-label={`${glyph} − Smaller ${name} text · ${nameHi} छोटा`} title={`${name} smaller · ${nameHi} छोटा`}>
        <span aria-hidden="true" lang={glyphLang} className="text-footnote font-semibold">{glyph}</span>
        <span aria-hidden="true" className="text-caption-2">−</span>
      </button>
      <button type="button" className={btn} disabled={index >= STEPS.length - 1} onClick={() => step(1)} aria-label={`${glyph} + Larger ${name} text · ${nameHi} बड़ा`} title={`${name} larger · ${nameHi} बड़ा`}>
        <span aria-hidden="true" lang={glyphLang} className="text-callout font-semibold">{glyph}</span>
        <span aria-hidden="true" className="text-caption-2">+</span>
      </button>
    </span>
  );
}

export function QuickTypeBar({ settings, update, className = '' }: { settings: ReaderSettings; update: Update; className?: string }) {
  return (
    <div
      role="toolbar"
      aria-label="Text size and transliteration · अक्षर आकार व लिप्यंतरण"
      data-testid="quick-type-bar"
      className={`liquid-pill items-center gap-0.5 rounded-pill px-1 ${className}`}
    >
      <SizePair glyph="अ" glyphLang="hi" name="Devanagari" nameHi="देवनागरी" value={settings.sanskritSize} onChange={(v) => update('sanskritSize', v)} testId="quick-size-deva" />
      <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-separator" />
      <SizePair glyph="A" name="English" nameHi="अनुवाद" value={settings.translationSize} onChange={(v) => update('translationSize', v)} testId="quick-size-en" />
      <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-separator" />
      <button
        type="button"
        aria-pressed={settings.showTransliteration}
        onClick={() => {
          triggerTactileFeedback('selection', 'softTap');
          update('showTransliteration', !settings.showTransliteration);
        }}
        className={`${btn} px-2 text-caption-2 font-bold tracking-wide ${settings.showTransliteration ? '!bg-accent/15 !text-accent' : ''}`}
        title="Roman transliteration (IAST) · रोमन लिप्यंतरण"
        data-testid="quick-iast"
      >
        IAST
      </button>
    </div>
  );
}
