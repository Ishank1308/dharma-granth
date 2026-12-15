import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PHONE = { width: 390, height: 844 };

test.describe('Daily Prayers in Sadhana (/practice/)', () => {
  test('filters morning/evening prayers, navigates prev/next, persists recited state, and passes a11y', async ({ page }) => {
    await page.setViewportSize(PHONE);
    await page.goto('/practice/');

    const card = page.locator('#practice-prayers');
    await expect(card).toBeVisible();

    // Filter Morning (retrying click if client hydration is still attaching handlers)
    const morningBtn = card.getByRole('button', { name: /^Morning/i });
    await expect(async () => {
      await morningBtn.click();
      await expect(morningBtn).toHaveAttribute('aria-pressed', 'true');
    }).toPass();
    await expect(card.locator('blockquote[lang="sa"]')).toContainText('कराग्रे वसते लक्ष्मीः');

    await card.getByRole('button', { name: /Next prayer/i }).click();
    await expect(card.locator('blockquote[lang="sa"]')).toContainText('तत्सवितुर्वरेण्यं');

    // Toggle IAST transliteration
    const iastBtn = card.getByRole('button', { name: /IAST/i });
    await iastBtn.click();
    await expect(iastBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(card.getByText(/tat savitur vareṇyaṁ/)).toBeVisible();

    // Mark recited and verify persistence across reload
    const markBtn = card.getByRole('button', { name: /Mark recited|Recited today/i });
    await markBtn.click();
    await expect(card.getByText('1/6 today')).toBeVisible();

    await page.reload();
    await expect(page.locator('#practice-prayers').getByText('1/6 today')).toBeVisible();

    // Filter Evening & verify prayer switches
    await page.locator('#practice-prayers').getByRole('button', { name: /Evening & Peace/ }).click();
    await expect(page.locator('#practice-prayers').locator('blockquote[lang="sa"]')).toContainText('सह नाववतु');

    // WCAG 2.1 AA check on /practice/ in sunset and night themes
    for (const theme of ['sunset', 'night'] as const) {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.evaluate((t) => {
        localStorage.setItem('dharma-theme', t);
        localStorage.setItem('dharma-theme-chosen', '1');
      }, theme);
      await page.reload();
      await page.waitForLoadState('networkidle');
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious, `${theme} /practice/ WCAG serious/critical violations`).toEqual([]);
    }
  });
});

test.describe('Full-explanation Q&A Share Card (/ask/[slug]/)', () => {
  test('opens full explanation card, switches Day/Ivory/Night & languages with 0 phone overflow, and closes on Escape', async ({ page }) => {
    await page.setViewportSize(PHONE);
    await page.goto('/ask/worry-about-future/');

    const trigger = page.getByRole('button', { name: /Share Q&A Card|संपूर्ण उत्तर-कार्ड/i }).first();
    await expect(trigger).toBeVisible();
    await expect(async () => {
      await trigger.click();
      await expect(page.getByRole('dialog')).toBeVisible({ timeout: 2000 });
    }).toPass();

    const dialog = page.getByRole('dialog');

    const card = dialog.locator('[data-qa-share-card="true"]').first();
    await expect(card).toBeVisible();
    await expect(card).toHaveAttribute('data-tone', 'day');

    // Verify full Sanskrit and explanation content render inside the card
    await expect(card).toContainText('कर्मण्येवाधिकारस्ते');

    // Switch tones Day -> Ivory -> Night
    await dialog.getByRole('button', { name: /Ivory/i }).click();
    await expect(card).toHaveAttribute('data-tone', 'ivory');
    await dialog.getByRole('button', { name: /Night/i }).click();
    await expect(card).toHaveAttribute('data-tone', 'night');

    // Switch languages Hindi -> English -> Bilingual
    await dialog.getByRole('button', { name: /^Hindi/i }).click();
    await expect(dialog.getByRole('button', { name: /^Hindi/i })).toHaveAttribute('aria-pressed', 'true');
    await dialog.getByRole('button', { name: /^English/i }).click();
    await expect(dialog.getByRole('button', { name: /^English/i })).toHaveAttribute('aria-pressed', 'true');
    await dialog.getByRole('button', { name: /^Bilingual/i }).click();

    // Verify no horizontal overflow on 390px phone viewport
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);

    // Escape closes dialog cleanly
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });
});

test.describe('Rituals detail modal quick-jump and step checklist (/rituals/)', () => {
  test('supports quick jump pills, persistent step check-off across reload, reset, and Escape close', async ({ page }) => {
    await page.setViewportSize(PHONE);
    await page.goto('/rituals/?ritual=puja');

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    // Quick-jump pill to steps section
    const jumpSteps = dialog.getByRole('button', { name: /विधि चरण/i });
    await expect(jumpSteps).toBeVisible();
    await jumpSteps.click();

    // Step checklist persists across reload
    const step1 = dialog.locator('#ritual-sec-steps button[aria-pressed]').first();
    await expect(step1).toHaveAttribute('aria-pressed', 'false');
    await step1.click();
    await expect(step1).toHaveAttribute('aria-pressed', 'true');
    await expect(dialog.locator('#ritual-sec-steps')).toContainText('1 /');

    await page.reload();
    const dialogAfter = page.getByRole('dialog');
    await expect(dialogAfter).toBeVisible();
    await expect(dialogAfter.locator('#ritual-sec-steps button[aria-pressed]').first()).toHaveAttribute('aria-pressed', 'true');

    // Closing modal shows checklist progress badge on the ritual grid card
    await page.keyboard.press('Escape');
    await expect(dialogAfter).toBeHidden();
    const pujaCard = page.locator('.reveal-grid > button.apple-card').filter({ hasText: /Pūjā|पूजा/ }).first();
    await expect(pujaCard).toContainText('1 /');

    // Reopen card and reset checklist progress
    await pujaCard.click();
    const dialogReopened = page.getByRole('dialog');
    await expect(dialogReopened).toBeVisible();
    await dialogReopened.getByRole('button', { name: /Reset/i }).click();
    await expect(dialogReopened.locator('#ritual-sec-steps button[aria-pressed]').first()).toHaveAttribute('aria-pressed', 'false');

    // Escape closes modal
    await page.keyboard.press('Escape');
    await expect(dialogReopened).toBeHidden();
  });
});
