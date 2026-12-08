'use client';

import { useEffect } from 'react';
import { loadHaptics, triggerHaptic } from '@/lib/haptics-lazy';

const INTERACTIVE =
  'button, a[href], [role="button"], [role="option"], [role="tab"], [role="switch"], summary, label, select, input[type="checkbox"], input[type="radio"]';

/**
 * Site-wide tactile feedback: a light haptic on every tap of an interactive
 * element, so the whole UI feels physical without wiring each component.
 *
 * Listens in the bubble phase on document, which runs after React's own
 * handlers (attached at the root). Components that fire a richer pattern
 * (success, mala bead…) therefore win, and haptics.ts drops this duplicate.
 * The visual press is CSS (`scale` on :active in globals.css).
 */
export function TactileLayer() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      // Clicks synthesised on the hidden iOS haptic switch (lib/haptics.ts) are not taps.
      if (!(e.target instanceof Element) || e.target.closest('[data-haptic-switch]')) return;
      const el = e.target.closest(INTERACTIVE);
      if (!el || el.matches(':disabled, [aria-disabled="true"]')) return;
      triggerHaptic('light');
    }
    document.addEventListener('click', onClick);
    // Load the haptics engine once the page is idle, so the first tap is felt at once.
    const warm = () => void loadHaptics().catch(() => {});
    const idle = window.requestIdleCallback?.(warm, { timeout: 4000 });
    const timer = idle === undefined ? window.setTimeout(warm, 2000) : undefined;
    return () => {
      document.removeEventListener('click', onClick);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  return null;
}
