import { expect, test } from '@playwright/test';

// 10 January (IST) is day 10 of the year, which picks the first daily verse, Gita 2.47.
const GITA_247_DAY = new Date('2026-01-10T06:00:00.000Z');

test('editorial homepage has an honest headline, searchable entry point and today\'s verse in full', async ({ page }) => {
  await page.clock.install({ time: GITA_247_DAY });
  await page.goto('/');

  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toHaveText(/Ancient words\.\s*Living wisdom\./);
  await expect(heading).not.toContainText('Complete');

  await expect(page.getByRole('button', { name: /Search scriptures/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Explore the library/ })).toHaveAttribute('href', '/scriptures/');

  const featured = page.getByRole('complementary', { name: 'Verse of the day' });
  const verseLink = featured.getByTestId('hero-today-verse');
  await expect(verseLink).toContainText(/Verse of the day/);
  await expect(verseLink).toContainText(/Read the verse/);
  await expect(verseLink).toHaveAttribute('href', '/scripture/bhagavadgita/chapter/2/verse/47/');
  await expect(verseLink).toContainText('कर्मण्येवाधिकारस्ते मा फलेषु कदाचन');
  await expect(verseLink).toContainText('मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि');
});

test('editorial homepage keeps the main actions usable on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('button', { name: /Search scriptures/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Start with the Gita/ })).toBeVisible();
});
