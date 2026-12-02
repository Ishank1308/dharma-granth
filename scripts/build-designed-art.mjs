#!/usr/bin/env node
/**
 * The site's pictures are designed, not photographed: each picture subject (lib/scene-photos.ts
 * PHOTO_IDS) is a deep ground in its own colour with a quiet pattern drawn from the subject, and,
 * where a picture stands on its own (page covers, banners, a book's frontispiece, the chapter
 * cards), one large Devanagari letter set over it in the site's own font. The same family as the
 * home library covers (app/components/home/showcase-covers.ts).
 *
 * Writes, with no network and no image files:
 *   lib/scene-photos.generated.ts           every subject is available; no credits are needed
 *   app/styles/scene-photos.generated.css   per subject: --photo (an inline SVG), --art-hue, --art-glyph
 *
 *   node scripts/build-designed-art.mjs
 */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT_TS = path.join(root, 'lib/scene-photos.generated.ts');
const OUT_CSS = path.join(root, 'app/styles/scene-photos.generated.css');

/** id: [colour, letter, pattern]. Letters are unique; patterns follow the subject. */
const ART = {
  kurukshetra: ['#9a3412', 'कु', 'stripes'], // arrows over the field
  'gita-chariot': ['#b45309', 'गी', 'rays'], // the light of the teaching
  vishvarupa: ['#4338ca', 'रू', 'rings'], // the form that holds the worlds
  yogi: ['#0f766e', 'यो', 'peaks'], // the Himalaya
  ashram: ['#4d7c0f', 'आ', 'arches'],
  yajna: ['#c2410c', 'य', 'flame'],
  dawn: ['#d97706', 'उ', 'rays'], // Usha
  ganga: ['#0e7490', 'गं', 'waves'],
  kailash: ['#334155', 'कै', 'peaks'],
  ocean: ['#1e40af', 'सा', 'waves'], // sagara
  forest: ['#166534', 'व', 'lattice'], // vana
  palace: ['#9f1239', 'प्रा', 'arches'], // prasada
  lanka: ['#7f1d1d', 'लं', 'flame'],
  vrindavan: ['#15803d', 'वृ', 'lotus'],
  devi: ['#be123c', 'दे', 'lotus'],
  cosmos: ['#312e81', 'ॐ', 'stars'],
  lotus: ['#be185d', 'प', 'lotus'], // padma
  temple: ['#92400e', 'मं', 'arches'], // mandira
  dusk: ['#9a3412', 'सं', 'bands'], // sandhya
  storm: ['#1f2937', 'इ', 'stripes'], // Indra
  stars: ['#1e1b4b', 'न', 'stars'], // nakshatra
  pillar: ['#78350f', 'स्त', 'bands'], // stambha
  manuscript: ['#854d0e', 'ग्र', 'bands'], // grantha
  kishkindha: ['#3f6212', 'कि', 'lattice'],
  setu: ['#155e75', 'से', 'waves'],
  lamp: ['#b45309', 'दी', 'flame'], // dipa
  krishna: ['#1d4ed8', 'कृ', 'lotus'],
  shiva: ['#334155', 'शि', 'bands'], // the tripundra
  vishnu: ['#1e3a8a', 'वि', 'rings'], // the chakra
  rama: ['#b45309', 'रा', 'arches'],
  gurukul: ['#4d7c0f', 'गु', 'dots'],
  vyasa: ['#78350f', 'व्या', 'bands'],
  palmleaf: ['#a16207', 'लि', 'bands'], // lipi
  stepwell: ['#9a3412', 'वा', 'steps'], // vapi
  corridor: ['#78350f', 'द्वा', 'arches'], // dvara
};

const INK = 'rgba(255,243,222,0.16)';
const INK_SOFT = 'rgba(255,243,222,0.09)';

/**
 * One pattern per subject, drawn in a 640 x 400 frame. Repeating ones are SVG <pattern> tiles, so
 * each picture stays a few hundred bytes; the fade masks keep the pattern to one side of the frame.
 */
const tile = (id, w, h, inner, extra = '') => `<pattern id='${id}' width='${w}' height='${h}' patternUnits='userSpaceOnUse'${extra}>${inner}</pattern>`;
const fade = (id, x1, y1, x2, y2) =>
  `<linearGradient id='${id}g' x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}'><stop offset='0' stop-color='%23fff'/><stop offset='0.7' stop-color='%23fff' stop-opacity='0'/></linearGradient><mask id='${id}m'><rect width='640' height='400' fill='url(%23${id}g)'/></mask>`;
const tiled = (defs, maskDir) => `<defs>${defs}${fade('f', ...maskDir)}</defs><rect width='640' height='400' fill='url(%23p)' mask='url(%23fm)'/>`;
const MOTIF = {
  rays: () =>
    Array.from({ length: 22 }, (_, i) => {
      const a = (-78 + i * 7.4) * (Math.PI / 180);
      return `<path d='M96 470L${(96 + Math.cos(a) * 900).toFixed(0)} ${(470 - Math.sin(a) * 900).toFixed(0)}'/>`;
    }).join('').replace(/^/, `<g stroke='${INK}' stroke-width='1.6'>`) + `</g><circle cx='96' cy='470' r='120' fill='${INK_SOFT}'/>`,
  rings: () =>
    `<g fill='none' stroke='${INK_SOFT}' stroke-width='1.2'>` + Array.from({ length: 13 }, (_, i) => `<circle cx='500' cy='130' r='${24 + i * 22}'/>`).join('') + `</g>`,
  bands: () =>
    tiled(tile('p', 640, 12, `<rect width='640' height='1' fill='${INK_SOFT}'/>`), [0, 0, 1, 0]) +
    [0.58, 0.66, 0.74].map((y, i) => `<rect x='36' y='${y * 400}' width='${120 - i * 30}' height='2' fill='${INK}'/>`).join(''),
  arches: () => tiled(tile('p', 44, 34, `<path d='M2 34v-12a20 20 0 0 1 40 0v12' fill='none' stroke='${INK}' stroke-width='1.3'/>`), [0, 1, 0.3, 0.25]),
  lotus: () =>
    `<g fill='none' stroke='${INK}' stroke-width='1.2'>` +
    Array.from({ length: 12 }, (_, i) => `<ellipse cx='500' cy='250' rx='26' ry='120' transform='rotate(${i * 15} 500 250)'/>`).join('') +
    `</g><g fill='none' stroke='${INK_SOFT}' stroke-width='1.2'><circle cx='500' cy='250' r='40'/><circle cx='500' cy='250' r='150'/></g>`,
  waves: () => tiled(tile('p', 40, 20, `<path d='M0 10q10-9 20 0t20 0' fill='none' stroke='${INK}' stroke-width='1.3'/>`), [0, 1, 0.5, 0.2]),
  lattice: () => tiled(tile('p', 22, 22, `<path d='M0 0L22 22M22 0L0 22' stroke='${INK_SOFT}' stroke-width='1'/>`), [1, 0, 0.2, 0]),
  dots: () => tiled(tile('p', 16, 16, `<circle cx='8' cy='8' r='1.5' fill='${INK}'/>`), [1, 0, 0.3, 0.8]),
  stripes: () => tiled(tile('p', 16, 16, `<rect width='1.2' height='16' fill='${INK}'/>`, ` patternTransform='rotate(28)'`), [1, 0, 0.25, 0]),
  peaks: () =>
    `<path d='M0 330L120 210L190 270L320 120L430 250L520 170L640 290V400H0Z' fill='${INK_SOFT}'/>` +
    `<path d='M0 360L150 260L260 330L380 220L500 320L640 250V400H0Z' fill='${INK_SOFT}'/>` +
    `<path d='M320 120L350 150L330 150L345 172L300 150Z' fill='${INK}'/>`,
  flame: () =>
    `<g fill='none' stroke='${INK}' stroke-width='1.3'>` +
    Array.from({ length: 5 }, (_, i) => {
      const k = 1 - i * 0.17;
      const f = (n) => n.toFixed(0);
      return `<path d='M500 ${f(380 - 300 * k)}C${f(500 + 90 * k)} ${f(380 - 170 * k)} ${f(500 + 70 * k)} 380 500 380C${f(500 - 70 * k)} 380 ${f(500 - 90 * k)} ${f(380 - 170 * k)} 500 ${f(380 - 300 * k)}Z'/>`;
    }).join('') + `</g>`,
  stars: () => {
    let seed = 7;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    let inner = '';
    for (let i = 0; i < 12; i++) inner += `<circle cx='${(rnd() * 160).toFixed(0)}' cy='${(rnd() * 100).toFixed(0)}' r='${(0.6 + rnd() * 1.4).toFixed(1)}'/>`;
    return `<defs>${tile('p', 160, 100, `<g fill='rgba(255,243,222,0.45)'>${inner}</g>`)}</defs><rect width='640' height='400' fill='url(%23p)'/>`;
  },
  steps: () =>
    `<g fill='${INK_SOFT}'>` +
    Array.from({ length: 8 }, (_, i) => `<rect x='${40 + i * 28}' y='${120 + i * 28}' width='${560 - i * 56}' height='2'/>`).join('') + `</g>`,
};

const mix = (hex, other, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [a, b] = [p(hex), p(other)];
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
};

function svg(hue, motif) {
  const light = mix(hue, '#fff3de', 0.35);
  const deep = mix(hue, '#0c0a14', 0.55);
  const body =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400' preserveAspectRatio='xMidYMid slice'>` +
    `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${hue}'/><stop offset='0.6' stop-color='${mix(hue, '#0c0a14', 0.3)}'/><stop offset='1' stop-color='${deep}'/></linearGradient>` +
    `<radialGradient id='glow' cx='0' cy='0' r='0.9'><stop offset='0' stop-color='${light}' stop-opacity='0.85'/><stop offset='1' stop-color='${light}' stop-opacity='0'/></radialGradient>` +
    `<linearGradient id='lit' x1='0' x2='1'><stop offset='0' stop-color='${hue}' stop-opacity='0.6'/><stop offset='1' stop-color='${hue}' stop-opacity='0'/></linearGradient></defs>` +
    `<rect width='640' height='400' fill='url(%23g)'/><rect width='640' height='400' fill='url(%23glow)'/>` +
    MOTIF[motif]() +
    `</svg>`;
  return body.replace(/#(?=[0-9a-f]{6})/gi, '%23').replace(/</g, '%3C').replace(/>/g, '%3E').replace(/"/g, "'");
}

const ids = Object.keys(ART);
const glyphs = new Set(ids.map((id) => ART[id][1]));
if (glyphs.size !== ids.length) throw new Error('two subjects share a letter');

const rules = ids.map((id) => {
  const [hue, glyph, motif] = ART[id];
  return `[data-photo='${id}'] { --art-hue: ${hue}; --art-glyph: '${glyph}'; --photo: url("data:image/svg+xml,${svg(hue, motif)}"); --photo-focus: 50% 50%; --photo-fx: var(--fx-none); }`;
});

await writeFile(
  OUT_CSS,
  `/* Generated by scripts/build-designed-art.mjs. Do not edit. One designed picture per subject; scene-photos.css and page-photos.css draw them. */\n${rules.join('\n')}\n`,
);
await writeFile(
  OUT_TS,
  `// Generated by scripts/build-designed-art.mjs. Do not edit.\n// Every picture subject is drawn in CSS (app/styles/scene-photos.generated.css), so all are available and none needs a credit.\n\n` +
    `export const AVAILABLE_PHOTOS: readonly string[] = ${JSON.stringify(ids)};\n\n` +
    `export const PHOTO_FX: Readonly<Record<string, string>> = ${JSON.stringify(Object.fromEntries(ids.map((id) => [id, 'none'])))};\n\n` +
    `export const PHOTO_CREDITS: Readonly<Record<string, { title: string; author: string; license: string; source: string }>> = {};\n`,
);
console.log(`designed art: ${ids.length} subjects`);
