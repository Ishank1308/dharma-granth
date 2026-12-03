'use client';

import React, { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * The picture people share from a verse: one illustrated manuscript leaf (pothī folio).
 *
 * A painted panel sits above the text the way a miniature sits in an illustrated manuscript,
 * the leaf keeps one ruled hairline from a hand-copied page, and the daṇḍas and verse
 * numbers are in red ink (rubrication). The foot of the leaf carries the site's mark and name.
 *
 * Everything is inline styles and inline SVG so html-to-image copies it exactly. The Sanskrit
 * is never cut (CLAUDE.md rule 4): the text is scaled to fit the leaf, and when a long verse
 * still does not fit, the meanings step aside before the verse gets any smaller.
 */

export type ShareCardFormat = 'story' | 'portrait' | 'square' | 'landscape';
export type ShareCardTone = 'day' | 'night';

export const SHARE_CARD_SIZE: Record<ShareCardFormat, { width: number; height: number }> = {
  story: { width: 440, height: 782 },
  portrait: { width: 440, height: 550 },
  square: { width: 440, height: 440 },
  landscape: { width: 580, height: 326 },
};

export interface ShareCardFit {
  /** The scale the text ended at; 1 is the designed size. */
  scale: number;
  /** Meanings left out so the whole verse fits. */
  dropped: Array<'transliteration' | 'translation' | 'hindi'>;
}

interface Props {
  format: ShareCardFormat;
  tone: ShareCardTone;
  reference: string;
  /** Pass only the layers to show; the card draws whatever it is given. */
  sanskrit?: string;
  transliteration?: string;
  hindi?: string;
  translation?: string;
  /** A short saying shown in a ruled box (the verse's core teaching). */
  quote?: string;
  /** Picture id (lib/scene-photos). Left out, the card takes the picture of the page it sits in. */
  photo?: string;
  onFit?: (fit: ShareCardFit) => void;
}

const TONES = {
  day: {
    paper: 'radial-gradient(120% 90% at 50% 38%, #fdf6e6 0%, #f8ecd4 58%, #efdcb8 100%)',
    ink: '#2a1709',
    meaning: '#4a321c',
    soft: '#7a5d42',
    rubric: '#a3341a',
    gold: '#b98a3c',
    hair: 'rgba(163, 52, 26, 0.55)',
    quoteBg: 'rgba(185, 138, 60, 0.13)',
    logoRing: '#b98a3c',
    paintingVeil: 'linear-gradient(180deg, rgba(253, 246, 230, 0) 62%, rgba(253, 246, 230, 0.28) 100%)',
  },
  night: {
    paper: 'radial-gradient(120% 90% at 50% 36%, #33211a 0%, #21140f 60%, #150c09 100%)',
    ink: '#f8e7bf',
    meaning: '#ead9bd',
    soft: '#bfa583',
    rubric: '#f0a04b',
    gold: '#c9974a',
    hair: 'rgba(240, 160, 75, 0.55)',
    quoteBg: 'rgba(201, 151, 74, 0.14)',
    logoRing: '#c9974a',
    paintingVeil: 'linear-gradient(180deg, rgba(21, 12, 9, 0.12) 0%, rgba(21, 12, 9, 0.42) 100%)',
  },
} as const;

const DEVANAGARI = /[ऀ-ॿ]/;
/** A daṇḍa run, with the verse number that may sit inside it: `।`, `॥`, `॥ २.४७ ॥`, `।।2.47।।`. */
const DANDA = /([।॥]+[ \t]*(?:[0-9०-९]+(?:[.\-–:][0-9०-९]+)*[ \t]*[।॥]+)?)/g;

/** One line per pāda; blank lines between them would waste the leaf. */
function tidy(text: string | undefined): string {
  return (text ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n')
    // A daṇḍa never starts a line: it stays with the word it closes.
    .replace(/[ \t]+(?=[।॥])/g, '\u00A0');
}

function Rubricated({ text, color }: { text: string; color: string }) {
  const parts = text.split(DANDA);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} style={{ color }}>
            {part}
          </span>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

/** The ruled border of a manuscript leaf, pared down to one gold hairline with notched corners. */
function LeafBorder({ w, h, gold }: { w: number; h: number; gold: string }) {
  const notched = (m: number, r: number) =>
    `M${m + r},${m} H${w - m - r} A${r},${r} 0 0 0 ${w - m},${m + r} V${h - m - r} A${r},${r} 0 0 0 ${w - m - r},${h - m} H${m + r} A${r},${r} 0 0 0 ${m},${h - m - r} V${m + r} A${r},${r} 0 0 0 ${m + r},${m} Z`;
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <path d={notched(10, 10)} fill="none" stroke={gold} strokeWidth={0.9} opacity={0.9} />
    </svg>
  );
}

/** A lotus bud between two rules: the break between the verse and its meaning. */
function LotusRule({ gold, rubric, width = 132 }: { gold: string; rubric: string; width?: number }) {
  const c = width / 2;
  return (
    <svg width={width} height={14} viewBox={`0 0 ${width} 14`} aria-hidden="true" style={{ display: 'block', flex: 'none' }}>
      <line x1={0} y1={7} x2={c - 15} y2={7} stroke={gold} strokeWidth={0.8} />
      <line x1={c + 15} y1={7} x2={width} y2={7} stroke={gold} strokeWidth={0.8} />
      <path d={`M${c},1.5 C${c + 4.2},5 ${c + 4.2},9 ${c},12.5 C${c - 4.2},9 ${c - 4.2},5 ${c},1.5 Z`} fill={rubric} />
      <path d={`M${c - 6},7 C${c - 9},4.2 ${c - 11.5},4.6 ${c - 12.5},7 C${c - 11.5},9.4 ${c - 9},9.8 ${c - 6},7 Z`} fill={gold} />
      <path d={`M${c + 6},7 C${c + 9},4.2 ${c + 11.5},4.6 ${c + 12.5},7 C${c + 11.5},9.4 ${c + 9},9.8 ${c + 6},7 Z`} fill={gold} />
    </svg>
  );
}

async function toDataUrl(url: string): Promise<string> {
  const blob = await (await fetch(url)).blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/** Pictures are held as data URLs so the exported PNG never waits on, or loses, a network image. */
function useInlineImage(url: string | undefined): string | undefined {
  const [state, setState] = useState<{ url: string; data: string } | undefined>();
  useEffect(() => {
    if (!url) return;
    let live = true;
    toDataUrl(url)
      .then((data) => live && setState({ url, data }))
      .catch(() => live && setState({ url, data: url }));
    return () => {
      live = false;
    };
  }, [url]);
  return state && state.url === url ? state.data : undefined;
}

export const VerseShareCard = forwardRef<HTMLDivElement, Props>(function VerseShareCard(
  { format, tone, reference, sanskrit, transliteration, hindi, translation, quote, photo, onFit },
  ref,
) {
  const t = TONES[tone];
  const { width, height } = SHARE_CARD_SIZE[format];
  const side = format === 'landscape';

  const rootRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const onFitRef = useRef(onFit);
  onFitRef.current = onFit;

  // The page's own picture: [data-photo] (scene-photos.generated.css) sets --photo and its focus.
  const [art, setArt] = useState<{ url: string; focus: string } | undefined>();
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const style = getComputedStyle(el);
    const value = style.getPropertyValue('--photo');
    const url = /url\(\s*["']?([^"')]+\.webp)["']?\s*\)/.exec(value)?.[1];
    setArt(url ? { url, focus: style.getPropertyValue('--photo-focus').trim() || '70% 50%' } : undefined);
  }, [photo]);
  const hasArt = Boolean(art);
  const artSrc = useInlineImage(art?.url);
  const logoSrc = useInlineImage('/logo-mark.webp');

  const verse = tidy(sanskrit);
  const translit = tidy(transliteration);
  const hi = (hindi ?? '').trim();
  const en = (translation ?? '').trim();
  const saying = (quote ?? '').trim();

  // Fit the text to the leaf: the largest size that fits, down to half; then the meanings step aside.
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    let live = true;
    document.fonts?.ready.then(() => live && setFontsReady(true));
    return () => {
      live = false;
    };
  }, []);
  useLayoutEffect(() => {
    const body = bodyRef.current;
    const inner = innerRef.current;
    if (!body || !inner) return;
    const layers = (name: string) => Array.from(inner.querySelectorAll<HTMLElement>(`[data-layer="${name}"]`));
    for (const el of inner.querySelectorAll<HTMLElement>('[data-layer]')) el.style.display = '';
    const fits = (k: number) => {
      body.style.setProperty('--k', String(k));
      return inner.offsetHeight <= body.clientHeight;
    };
    const best = (lo: number, hi: number) => {
      if (fits(hi)) return hi;
      if (!fits(lo)) return 0;
      for (let i = 0; i < 7; i += 1) {
        const mid = (lo + hi) / 2;
        if (fits(mid)) lo = mid;
        else hi = mid;
      }
      fits(lo);
      return lo;
    };
    const dropped: ShareCardFit['dropped'] = [];
    let scale = best(0.62, 1.18);
    if (verse) {
      for (const name of ['transliteration', 'translation', 'hindi'] as const) {
        if (scale) break;
        const els = layers(name);
        if (!els.length) continue;
        for (const el of els) el.style.display = 'none';
        dropped.push(name);
        // With no meaning left under it, the lotus rule goes too.
        const left = [...layers('hindi'), ...layers('translation')].some((el) => el.style.display !== 'none');
        if (!left) for (const el of layers('rule')) el.style.display = 'none';
        scale = best(0.62, 1.18);
      }
    }
    // A very long passage: smaller still, but whole.
    if (!scale) scale = best(0.2, 0.62) || 0.2;
    onFitRef.current?.({ scale, dropped });
  }, [format, verse, translit, hi, en, saying, reference, fontsReady, hasArt]);

  const k = (px: number) => `calc(${px}px * var(--k, 1))`;
  const pad = format === 'story' ? 32 : side ? 24 : 26;
  const artSize = !art ? 0 : format === 'story' ? 236 : format === 'portrait' ? 128 : format === 'square' ? 92 : 196;
  const base = format === 'story' ? 1.08 : format === 'square' ? 0.92 : side ? 0.9 : 1;
  const refIsDevanagari = DEVANAGARI.test(reference);

  const painting = art ? (
    <div
      style={{
        position: 'relative',
        flex: 'none',
        width: side ? artSize : '100%',
        height: side ? '100%' : artSize,
        borderRadius: 10,
        overflow: 'hidden',
        boxShadow: `0 0 0 1px ${t.hair}`,
      }}
    >
      <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: t.quoteBg }}>
        {artSrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={artSrc}
            alt=""
            style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: art.focus }}
          />
        )}
        <div style={{ position: 'absolute', inset: 0, background: t.paintingVeil }} />
      </div>
    </div>
  ) : null;

  const brand = (
    <div style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 10, width: '100%' }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, transparent, ${t.gold})`, opacity: 0.8 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span
          style={{
            display: 'block',
            width: 30,
            height: 30,
            borderRadius: '50%',
            overflow: 'hidden',
            background: '#fdf6ea',
            boxShadow: `0 0 0 1px ${t.logoRing}`,
            flex: 'none',
          }}
        >
          {logoSrc && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoSrc} alt="" width={30} height={30} style={{ display: 'block', width: 30, height: 30, objectFit: 'cover' }} />
          )}
        </span>
        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1 }}>
          <span
            style={{
              fontFamily: 'var(--font-inter), system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '-0.015em',
              lineHeight: '17px',
              color: t.ink,
              whiteSpace: 'nowrap',
            }}
          >
            Dharma Granth
          </span>
          <span
            style={{
              fontFamily: 'var(--font-inter), system-ui, sans-serif',
              fontSize: 8.5,
              fontWeight: 600,
              letterSpacing: '0.09em',
              lineHeight: '12px',
              color: t.soft,
              whiteSpace: 'nowrap',
            }}
          >
            dharmagranth.dev
          </span>
        </span>
      </div>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(270deg, transparent, ${t.gold})`, opacity: 0.8 }} />
    </div>
  );

  const text = (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: format === 'story' ? 14 : 9,
      }}
    >
      {/* Where the verse is from, in red ink like a manuscript's chapter heading. */}
      <div
        style={{
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          maxWidth: '100%',
          color: t.rubric,
          fontFamily: refIsDevanagari ? 'var(--font-noto-devanagari), sans-serif' : 'var(--font-inter), system-ui, sans-serif',
          fontSize: refIsDevanagari ? 12.5 : 10.5,
          fontWeight: 600,
          letterSpacing: refIsDevanagari ? 0 : '0.2em',
          textTransform: refIsDevanagari ? 'none' : 'uppercase',
          lineHeight: '18px',
        }}
      >
        <span aria-hidden="true" style={{ width: 4, height: 4, flex: 'none', transform: 'rotate(45deg)', background: t.gold }} />
        <span style={{ minWidth: 0 }}>{reference}</span>
        <span aria-hidden="true" style={{ width: 4, height: 4, flex: 'none', transform: 'rotate(45deg)', background: t.gold }} />
      </div>

      <div
        ref={bodyRef}
        style={{ flex: 1, minHeight: 0, width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', overflow: 'hidden', paddingBottom: 6, boxSizing: 'border-box' }}
      >
        <div ref={innerRef} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          {verse && (
            <p
              lang="sa"
              style={{
                margin: 0,
                fontFamily: 'var(--font-sanskrit), serif',
                fontSize: k(21.5 * base),
                lineHeight: 1.72,
                fontWeight: 400,
                whiteSpace: 'pre-line',
                textWrap: 'balance',
                color: t.ink,
              }}
            >
              <Rubricated text={verse} color={t.rubric} />
            </p>
          )}

          {translit && (
            <p
              lang="sa-Latn"
              data-layer="transliteration"
              style={{
                margin: `${k(8)} 0 0`,
                fontFamily: 'var(--font-serif), Georgia, serif',
                fontStyle: 'italic',
                fontSize: k(11.5 * base),
                lineHeight: 1.55,
                whiteSpace: 'pre-line',
                color: t.soft,
              }}
            >
              {translit}
            </p>
          )}

          {saying && (
            <p
              lang={DEVANAGARI.test(saying) ? 'hi' : undefined}
              style={{
                margin: verse ? `${k(12)} 0 0` : 0,
                padding: verse ? `${k(8)} ${k(12)}` : 0,
                borderTop: verse ? `1px solid ${t.hair}` : undefined,
                borderBottom: verse ? `1px solid ${t.hair}` : undefined,
                background: verse ? t.quoteBg : undefined,
                fontFamily: DEVANAGARI.test(saying) ? 'var(--font-noto-devanagari), sans-serif' : 'var(--font-serif), Georgia, serif',
                fontSize: k((verse ? 13 : 19) * base),
                lineHeight: 1.6,
                fontWeight: 500,
                color: verse ? t.meaning : t.ink,
              }}
            >
              {saying}
            </p>
          )}

          {verse && (hi || en) && (
            <div data-layer="rule" style={{ margin: `${k(13)} 0 ${k(11)}` }}>
              <LotusRule gold={t.gold} rubric={t.rubric} />
            </div>
          )}

          {hi && (
            <p
              lang="hi"
              data-layer="hindi"
              style={{
                margin: 0,
                fontFamily: 'var(--font-noto-devanagari), sans-serif',
                fontSize: k(13.5 * base),
                lineHeight: 1.62,
                fontWeight: 500,
                color: t.meaning,
              }}
            >
              {hi}
            </p>
          )}

          {en && (
            <p
              data-layer="translation"
              style={{
                margin: hi ? `${k(8)} 0 0` : 0,
                fontFamily: 'var(--font-serif), Georgia, serif',
                fontSize: k(13 * base),
                lineHeight: 1.5,
                color: t.meaning,
                opacity: hi ? 0.88 : 1,
              }}
            >
              {en}
            </p>
          )}
        </div>
      </div>

      {brand}
    </div>
  );

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      data-photo={photo || undefined}
      data-share-card={format}
      data-tone={tone}
      style={{
        position: 'relative',
        width,
        height,
        boxSizing: 'border-box',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: side ? 'row' : 'column',
        gap: side ? 18 : format === 'story' ? 18 : 12,
        padding: pad,
        background: t.paper,
        color: t.ink,
        // The export is a flat rectangle: WhatsApp and Instagram round or crop it themselves.
        borderRadius: 0,
      }}
    >
      <LeafBorder w={width} h={height} gold={t.gold} />
      {painting}
      {text}
    </div>
  );
});
