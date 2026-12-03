import { expect, test } from '@playwright/test';

test('the practice page hydrates when the client IST date differs from the static build date', async ({ page }) => {
  // Static-exported HTML was built at an earlier time. Simulate reading it
  // on a different Indian calendar day, the production case after midnight.
  await page.clock.install({ time: new Date('2030-01-01T12:00:00.000Z') });
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/practice/');
  await expect(page.getByRole('heading', { name: /Today.s sadhana/ })).toBeVisible();
  await expect(page.locator('[data-practice-state="japa"]')).toHaveText(/Not yet/);
  await page.waitForTimeout(300);

  expect(errors.filter((error) => /hydration|Minified React error #418|text content does not match/i.test(error)))
    .toEqual([]);
});
