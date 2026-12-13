// Share pictures (og:image) for festival pages: each page's own painting, cropped to 1200 x 630 JPEG
// around the same focus point the page uses (--photo-focus in app/styles/scene-photos.generated.css).
// JPEG because WhatsApp, the main way these pages are shared, does not reliably show WebP or AVIF previews.
// One file per picture, not per page, to spare the export's file budget (scripts/prune-export.mjs).
//
// Run: npm run og:photos   (writes public/og/photo/<photo>.jpg; commit the output)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = resolve(ROOT, 'public/og/photo');
const WIDTH = 1200;
const HEIGHT = 630;

const pagePhotos = readFileSync(resolve(ROOT, 'lib/page-photos.ts'), 'utf8');
const festivalBlock = pagePhotos.slice(pagePhotos.indexOf('FESTIVAL_PHOTOS'));
const photos = [...new Set([...festivalBlock.slice(0, festivalBlock.indexOf('};')).matchAll(/:\s*'([^']+)'/g)].map((m) => m[1]))];

const css = readFileSync(resolve(ROOT, 'app/styles/scene-photos.generated.css'), 'utf8');
const focusOf = (photo) => {
  const m = css.match(new RegExp(`\\[data-photo='${photo}'\\][^}]*--photo-focus:\\s*(\\d+)%\\s+(\\d+)%`));
  return m ? [Number(m[1]) / 100, Number(m[2]) / 100] : [0.5, 0.5];
};

mkdirSync(OUT, { recursive: true });
for (const photo of photos) {
  const src = resolve(ROOT, 'app/styles/photos', `${photo}.webp`);
  const { width, height } = await sharp(src).metadata();
  const scale = Math.max(WIDTH / width, HEIGHT / height);
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  const [fx, fy] = focusOf(photo);
  const left = Math.max(0, Math.min(w - WIDTH, Math.round((w - WIDTH) * fx)));
  const top = Math.max(0, Math.min(h - HEIGHT, Math.round((h - HEIGHT) * fy)));
  const jpg = await sharp(src)
    .resize(w, h)
    .extract({ left, top, width: WIDTH, height: HEIGHT })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();
  writeFileSync(resolve(OUT, `${photo}.jpg`), jpg);
}
console.log(`✓ ${photos.length} share pictures in public/og/photo/`);
