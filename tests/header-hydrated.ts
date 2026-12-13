import type { Page } from '@playwright/test';

/**
 * How long a test waits for the search dialog after the shortcut. The dialog's code loads on the
 * first open, and the verse index (about 29 MB) starts loading at the same moment, so on a busy
 * test machine the dialog can take longer than the default five seconds to appear.
 */
export const SEARCH_OPEN_TIMEOUT = 20_000;

/**
 * Wait until React has taken over the header, so a global shortcut (Ctrl+K, "/") reaches its
 * listener. On a cold first page, "networkidle" can arrive while React is still hydrating, and a
 * key pressed then reaches no listener yet. The header's own button carries React's handle once
 * its listeners are attached.
 */
export async function waitForHeaderHydrated(page: Page) {
  await page.locator('[data-site-header="true"] button').first().evaluate((el) => new Promise<void>((resolve) => {
    const hydrated = () => Object.keys(el).some((k) => k.startsWith('__reactFiber'));
    const check = () => (hydrated() ? requestAnimationFrame(() => resolve()) : setTimeout(check, 50));
    check();
  }));
}
