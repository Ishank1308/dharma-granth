import { expect, test } from '@playwright/test';

// The scripture book (app/components/vibe/ScriptureBook.tsx, book-cover.css): a foil-stamped cover that
// opens on a frontispiece facing the title page. The frontispiece is the scripture's designed picture
// (an inline SVG pattern with one large letter), so it needs no image file and no credit; Data Saver
// shows the emblem in its place.

test('the Gita book opens on its frontispiece: the designed picture and its letter', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/scripture/bhagavadgita/');

  const book = page.locator('.sbook-wrap');
  await expect(book.locator('.sbook-cover-title')).toHaveText('श्रीमद्भगवद्गीता');
  const art = book.locator('.sbook-frontis-art');
  await expect(art).toHaveAttribute('data-photo', 'gita-chariot');
  const image = await art.evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(image).toContain('data:image/svg+xml');
  const letter = await art.locator('.art-glyph').evaluate((el) => getComputedStyle(el, '::after').content);
  expect(letter.replace(/"/g, '')).toBe('गी');

  // Reduce Motion shows the book already open: the cover lies back past the spine.
  const cover = await book.locator('.sbook-cover').evaluate((el) => getComputedStyle(el).transform);
  expect(cover).not.toBe('none');

  await expect(book.getByRole('link', { name: /Picture credit/ })).toHaveCount(0);
});

test('Data Saver shows the emblem in place of the picture', async ({ page }) => {
  // The saved choice, read by the early script in app/layout.tsx; setting the attribute by hand
  // is undone when the app applies its performance mode.
  await page.addInitScript(() => localStorage.setItem('dharma.perf.dataSaver', 'true'));
  await page.goto('/scripture/katha/');
  await expect(page.locator('html')).toHaveAttribute('data-data-saver', 'true');
  await expect(page.locator('.sbook-wrap .sbook-frontis-art')).toBeHidden();
});
