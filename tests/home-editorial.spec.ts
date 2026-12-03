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

  const featured = page.getByRole('complementary', { name: 'Featured paths into the library' });
  const verseLink = featured.getByTestId('hero-today-verse');
  await expect(verseLink).toContainText(/Verse of the day/);
  await expect(verseLink).toContainText(/Read the verse/);
  await expect(verseLink).toHaveAttribute('href', '/scripture/bhagavadgita/chapter/2/verse/47/');
  await expect(verseLink).toContainText('कर्मण्येवाधिकारस्ते मा फलेषु कदाचन');
  await expect(verseLink).toContainText('मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि');
  await expect(featured.getByRole('link', { name: /Discover the Upanishads/ })).toHaveAttribute('href', '/scripture/ishavasya/');
  await expect(featured.getByRole('link', { name: /Contemplate today's verse/ })).toHaveAttribute('href', '#today-verse');
});

test('the hero verse and its study card below show one verse and move together', async ({ page }) => {
  await page.clock.install({ time: GITA_247_DAY });
  await page.goto('/');
  const verseLink = page.getByTestId('hero-today-verse');
  const study = page.locator('#today-verse');
  await expect(study).toContainText(/Contemplate today's verse/);
  // The study card leaves the shloka to the hero card: the two together show the verse once.
  // The Library tabs further down quote the opening of 2.47 on the Gita's book card, so the count
  // covers only the hero and the study card.
  await expect(page.locator('[data-testid="hero-today-verse"], #today-verse').getByText('कर्मण्येवाधिकारस्ते', { exact: false })).toHaveCount(1);
  await expect(study.locator('.verse-ref')).toHaveAttribute('href', '/scripture/bhagavadgita/chapter/2/verse/47/');

  await study.getByRole('button', { name: 'Next daily verse' }).click();
  await expect(verseLink).not.toHaveAttribute('href', '/scripture/bhagavadgita/chapter/2/verse/47/');
  const next = await study.locator('.verse-ref').getAttribute('href');
  await expect(verseLink).toHaveAttribute('href', next!);
});

test('editorial homepage keeps the main actions and four discovery paths usable on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('button', { name: /Search scriptures/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Start with the Gita/ })).toBeVisible();

  for (const title of [/Life & reflection/]) {
    const links = page.getByRole('navigation', { name: title }).getByRole('link');
    await expect(links).toHaveCount(4);
    for (const link of await links.all()) {
      const box = await link.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(321);
    }
  }
});
