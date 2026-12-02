import { expect, test, type Page } from '@playwright/test';

// Designed pictures on pages outside the reader (lib/page-photos.ts, app/components/PagePhoto.tsx):
// a deep ground in the subject's colour with a quiet pattern (an inline SVG from
// scene-photos.generated.css) and one large Devanagari letter. They need no image file and no
// credit, and Data Saver and print show none. CI runs these specs with only tests/ checked out, so
// they read the pages, not lib/.

/** The picture a cover or hero shows, as the browser resolved it ('' when hidden). */
function shownPicture(page: Page, selector: string, pseudo: '::before' | null) {
  return page.locator(selector).first().evaluate((el, p) => {
    if (getComputedStyle(el).display === 'none') return '';
    return getComputedStyle(el, p).backgroundImage;
  }, pseudo);
}

/** The letter drawn over a cover. */
const coverLetter = (page: Page) =>
  page.locator('.page-cover-art .art-glyph').first().evaluate((el) => getComputedStyle(el, '::after').content.replace(/"/g, ''));

test('each kind of page shows its designed picture, with no image request', async ({ page }) => {
  const images: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'image') images.push(request.url());
  });
  for (const [route, selector, pseudo] of [
    ['/festivals/shivaratri/', '.hero-photo', '::before'],
    ['/characters/prahlada/', '.hero-photo', '::before'],
    ['/mantras/hanuman-chalisa/', '.page-cover-art', null],
    ['/learn/', '.page-cover-art', null],
  ] as const) {
    await page.goto(route);
    expect(await shownPicture(page, selector, pseudo), route).toContain('data:image/svg+xml');
  }
  // The site logo is the only picture file these pages load.
  expect(images.filter((url) => /\/_next\/static\/media\/.+\.(avif|webp|jpe?g|png)/.test(url))).toEqual([]);
});

test('a festival hero keeps its colour band over the picture, and carries no credit', async ({ page }) => {
  await page.goto('/festivals/diwali/');
  await expect(page.locator('.hero-photo').first()).toHaveAttribute('data-photo', 'lamp');
  expect(await shownPicture(page, '.hero-photo', '::before')).toContain('data:image/svg+xml');
  await expect(page.locator('.hero-photo').first()).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('a.hero-photo-credit')).toHaveCount(0);
});

test('section and mantra pages open with a cover: the subject pattern and its letter', async ({ page }) => {
  for (const [route, photo, letter] of [
    ['/scriptures/', 'manuscript', 'ग्र'],
    ['/mantras/gayatri-mantra/', 'dawn', 'उ'],
  ] as const) {
    await page.goto(route);
    await expect(page.locator('.page-cover').first()).toHaveAttribute('data-photo', photo);
    expect(await shownPicture(page, '.page-cover-art', null), route).toContain('data:image/svg+xml');
    await expect(page.locator('.page-cover-art').first()).toHaveAttribute('aria-hidden', 'true');
    expect(await coverLetter(page), route).toBe(letter);
    await expect(page.locator('a.page-cover-credit')).toHaveCount(0);
  }
});

test('Data Saver shows no page picture', async ({ page }) => {
  // The early script in app/layout.tsx sets Data Saver before first paint.
  await page.addInitScript(() => localStorage.setItem('dharma.perf.dataSaver', 'true'));
  await page.goto('/characters/hanuman/', { waitUntil: 'load' });
  await expect(page.locator('html')).toHaveAttribute('data-data-saver', 'true');
  expect(await shownPicture(page, '.hero-photo', '::before')).toBe('');
  await page.goto('/scriptures/', { waitUntil: 'load' });
  await expect(page.locator('.page-cover').first()).toBeHidden();
});

test('print shows no page picture', async ({ page }) => {
  await page.goto('/scriptures/');
  await expect(page.locator('.page-cover').first()).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.page-cover').first()).toBeHidden();
});
