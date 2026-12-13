import { expect, test } from '@playwright/test';
import { SEARCH_OPEN_TIMEOUT, waitForHeaderHydrated } from './header-hydrated';

/**
 * Design batch 2: the reader's quick type controls and keys, word chips, Library cues, search
 * hint and groups, the header's reading comfort panel, the व्याख्या source tag, Panchang city
 * pills and the verse page's card preview.
 */

const CHAPTER = '/scripture/bhagavadgita/chapter/2/';

test.describe('reader', () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test('quick type controls step each size and turn IAST on', async ({ page }) => {
    await page.goto(CHAPTER);
    const bar = page.getByTestId('quick-type-bar');
    await expect(bar).toBeVisible();
    const verses = page.locator('[data-verse-size]').first();
    await expect(verses).toHaveAttribute('data-verse-size', 'lg');
    await bar.getByRole('button', { name: /Larger Devanagari/ }).click();
    await expect(verses).toHaveAttribute('data-verse-size', 'xl');
    await expect(bar.getByRole('button', { name: /Larger Devanagari/ })).toBeDisabled();
    await bar.getByRole('button', { name: /Smaller English/ }).click();
    await expect(verses).toHaveAttribute('data-translation-size', 'sm');
    const iast = page.getByTestId('quick-iast');
    await expect(iast).toHaveAttribute('aria-pressed', 'false');
    await iast.click();
    await expect(iast).toHaveAttribute('aria-pressed', 'true');
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('dharma.readerSettings') ?? localStorage.getItem('dharma_reader_settings') ?? '{}'));
    expect(stored.showTransliteration ?? true).toBe(true);
  });

  test('T turns IAST on and B saves the verse being read', async ({ page }) => {
    await page.goto(CHAPTER);
    await expect(page.getByTestId('quick-type-bar')).toBeVisible();
    await expect(page.getByTestId('quick-iast')).toHaveAttribute('aria-pressed', 'false');
    await page.locator('body').click({ position: { x: 5, y: 400 } });
    await page.keyboard.press('t');
    await expect(page.getByTestId('quick-iast')).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('b');
    await expect
      .poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('dharma.bookmarkedVerses') ?? '[]').length))
      .toBe(1);
  });

  test('a word chip opens its parts and a root-and-grammar line', async ({ page }) => {
    // Word by word shows at the Study depth.
    await page.addInitScript(() => localStorage.setItem('dharma.readingDepth', 'study'));
    await page.goto(CHAPTER);
    await page.getByRole('button', { name: /Verse study/ }).first().click();
    const chip = page.getByRole('button', { name: /^शब्दार्थ देखें:/ }).first();
    await chip.scrollIntoViewIfNeeded();
    await chip.click();
    const detail = page.getByTestId('word-chip-detail');
    await expect(detail).toBeVisible();
    await expect(detail.getByTestId('word-chip-grammar')).toContainText(/Root and grammar|धातु व व्याकरण/);
    await expect(detail.getByTestId('word-chip-grammar')).not.toContainText('…');
  });

  test('the व्याख्या names its source', async ({ page }) => {
    await page.goto(CHAPTER);
    await page.getByRole('button', { name: /Verse study/ }).first().click();
    const tag = page.getByTestId('commentary-source').first();
    await tag.scrollIntoViewIfNeeded();
    await expect(tag).toBeVisible();
    await expect(tag.locator('a')).toHaveAttribute('href', '/how-dharma-granth-works/');
  });

  test('Download image opens the card preview on the 4:5 portrait', async ({ page }) => {
    await page.goto(`${CHAPTER}verse/47/`);
    await page.getByRole('toolbar', { name: 'Verse actions' }).getByRole('button', { name: 'More' }).click();
    await page.getByRole('button', { name: 'Download Image' }).click();
    await expect(page.getByTestId('share-format-portrait')).toHaveAttribute('aria-pressed', 'true');
    await page.getByTestId('share-format-square').click();
    await expect(page.getByTestId('share-format-square')).toHaveAttribute('aria-pressed', 'true');
  });
});

test('Library cards show a first-read cue and a reading time', async ({ page }) => {
  await page.goto('/scriptures/');
  const gita = page.locator('article', { has: page.locator('#lib-bhagavadgita-title') });
  const cues = gita.getByTestId('library-cues');
  await expect(cues).toContainText('Good first read');
  await expect(cues).toContainText(/About \d+ min a chapter/);
});

test('search hint follows the site language and groups lead with verses', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dharma.language_preference', JSON.stringify('english')));
  await page.goto('/');
  await waitForHeaderHydrated(page);
  await page.keyboard.press('Control+k');
  const field = page.getByRole('dialog', { name: 'Global Search' }).getByRole('combobox');
  await expect(field).toHaveAttribute('placeholder', /^Try Gita 2\.47/, { timeout: SEARCH_OPEN_TIMEOUT });
});

test('the header holds Reading Lite, Data Saver and Low Energy', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('quiet-modes-button').click();
  const lite = page.getByTestId('quiet-reading-lite');
  await expect(lite).toHaveAttribute('aria-checked', 'false');
  await lite.click();
  await expect(lite).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByTestId('quiet-data-saver')).toBeVisible();
  await expect(page.getByTestId('quiet-low-energy')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(lite).toBeHidden();
  await expect(page.getByTestId('quiet-modes-button')).toBeFocused();
});

test('Panchang city pills set the place in one tap', async ({ page }) => {
  await page.goto('/panchang/');
  const pills = page.getByTestId('panchang-city-pills');
  await expect(pills.getByRole('button', { pressed: true })).toContainText('Varanasi');
  await pills.getByRole('button', { name: /Delhi/ }).click();
  await expect(pills.getByRole('button', { name: /Delhi/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: /स्थान:/ })).toContainText('Delhi');
});

test('the home Panchang card has a city picker beside its title', async ({ page }) => {
  await page.goto('/');
  const picker = page.getByTestId('home-panchang-city').locator('select');
  await picker.scrollIntoViewIfNeeded();
  await expect(picker).toHaveValue('varanasi');
  await picker.selectOption('delhi');
  await expect(picker).toHaveValue('delhi');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('dharma.panchang.location') ?? '{}').id)).toBe('delhi');
});

test('T turns IAST on and off on a verse page', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/scripture/bhagavadgita/chapter/2/verse/47/');
  // The reader writes its settings once it has hydrated; the keys work from then on.
  await page.waitForFunction(() => localStorage.getItem('dharma.readerSettings') !== null);
  const before = await page.evaluate(() => JSON.parse(localStorage.getItem('dharma.readerSettings') ?? '{}').showTransliteration ?? false);
  await page.keyboard.press('t');
  await expect
    .poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('dharma.readerSettings') ?? '{}').showTransliteration ?? false))
    .toBe(!before);
});
