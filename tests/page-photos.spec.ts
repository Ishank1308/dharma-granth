import { expect, test, type Page } from '@playwright/test';

// Pictures on pages outside the reader (lib/page-photos.ts, app/components/PagePhoto.tsx). They
// reuse the chapter pictures in app/styles/photos/; the picture each page shows must load, and Data
// Saver loads none. CI runs these specs with
// only tests/ checked out, so they read the pages, not lib/.

/** The picture a cover or hero shows, as the browser resolved it ('' when hidden). */
function shownPicture(page: Page, selector: string, pseudo: '::before' | null) {
  return page.locator(selector).first().evaluate((el, p) => {
    if (getComputedStyle(el).display === 'none') return '';
    return getComputedStyle(el, p).backgroundImage;
  }, pseudo);
}

test('the picture each kind of page shows loads', async ({ page, request }) => {
  for (const [route, selector, pseudo] of [
    ['/festivals/shivaratri/', '.page-cover-art', null],
    ['/characters/prahlada/', '.hero-photo', '::before'],
    ['/mantras/hanuman-chalisa/', '.page-cover-art', null],
    ['/learn/', '.page-cover-art', null],
  ] as const) {
    await page.goto(route);
    const background = await shownPicture(page, selector, pseudo);
    const url = background.match(/url\(["']?([^"')]+)/)?.[1];
    expect(url, `${route}: ${background}`).toBeTruthy();
    const response = await request.get(new URL(url!, page.url()).toString());
    expect(response.status(), `${route}: ${url}`).toBe(200);
    expect(response.headers()['content-type'], `${route}: ${url}`).toMatch(/^image\/(avif|webp)/);
  }
});

test('a festival page shows its picture whole in the header, and a character hero under its colour band', async ({ page }) => {
  await page.goto('/festivals/diwali/');
  expect(await shownPicture(page, '.page-cover-art', null)).toContain('/_next/static/media/lamp.');
  await page.goto('/characters/hanuman/');
  expect(await shownPicture(page, '.hero-photo', '::before')).toContain('/_next/static/media/setu.');
});

test('section and mantra pages open with a cover picture', async ({ page }) => {
  for (const [route, photo] of [
    ['/scriptures/', 'manuscript'],
    ['/mantras/gayatri-mantra/', 'dawn'],
  ] as const) {
    await page.goto(route);
    expect(await shownPicture(page, '.page-cover-art', null), route).toContain(`/_next/static/media/${photo}.`);
    await expect(page.locator('.page-cover-art').first()).toHaveAttribute('aria-hidden', 'true');
  }
});

test('Data Saver loads no page picture', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dharma.perf.dataSaver', 'true'));
  // The early script in app/layout.tsx sets Data Saver before first paint, so not even the
  // moment before hydration starts a photo download.
  const photos: string[] = [];
  page.on('request', (request) => {
    if (/\/_next\/static\/media\/[^/]+\.(avif|webp)/.test(request.url())) photos.push(request.url());
  });
  await page.goto('/characters/hanuman/', { waitUntil: 'load' });
  await expect(page.locator('html')).toHaveAttribute('data-data-saver', 'true');
  expect(await shownPicture(page, '.hero-photo', '::before')).toBe('');
  await expect(page.locator('a.hero-photo-credit')).toBeHidden();
  await page.goto('/scriptures/', { waitUntil: 'load' });
  await expect(page.locator('.page-cover').first()).toBeHidden();
  expect(photos).toEqual([]);
});

test('print shows no page picture', async ({ page }) => {
  await page.goto('/scriptures/');
  await expect(page.locator('.page-cover').first()).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.page-cover').first()).toBeHidden();
});
