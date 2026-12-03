import { preload } from 'react-dom';

/** Tiro Devanagari Sanskrit, the face of every lang="sa" shloka (@font-face in app/globals.css). */
export const SHLOKA_FONT_URL = '/fonts/tiro-devanagari-sanskrit-400.woff2';

/**
 * On verse and chapter pages the shloka is the largest text, so it is the page's LCP, and it
 * waited for this font until the stylesheet had been parsed (PageSpeed: ~0.7 s of "resource
 * load delay" on a phone). Preloading it from those pages only starts the download with the
 * HTML; other pages do not pay for it.
 */
export function preloadShlokaFont(): void {
  preload(SHLOKA_FONT_URL, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
}
