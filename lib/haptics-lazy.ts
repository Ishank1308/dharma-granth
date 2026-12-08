export type HapticPatternLazy = 'light' | 'medium' | 'heavy' | 'success' | 'malaBead' | 'celestial' | 'selection';
export type SoundEffectLazy = 'click' | 'softTap' | 'success' | 'malaBead' | 'templeChime' | 'omBowl';

type HapticsEngine = typeof import('./haptics');

/**
 * The vibration + Web Audio engine (lib/haptics.ts) stays out of every page's first scripts.
 * TactileLayer warms it once the page is idle; after that each call runs synchronously inside
 * the tap, which iOS needs for its switch haptic. A tap before it has loaded is felt a moment later.
 */
let engine: HapticsEngine | null = null;
let loading: Promise<HapticsEngine> | null = null;

export function loadHaptics(): Promise<HapticsEngine> {
  if (!loading) {
    loading = import('./haptics').then(
      (m) => (engine = m),
      (error) => {
        loading = null;
        throw error;
      },
    );
  }
  return loading;
}

function withEngine(run: (m: HapticsEngine) => void): void {
  if (typeof window === 'undefined') return;
  if (engine) {
    run(engine);
    return;
  }
  loadHaptics().then(run, () => {});
}

/** Same as lib/haptics triggerTactileFeedback: a haptic pattern plus a sound (when sound is on). */
export function triggerTactileFeedback(pattern: HapticPatternLazy = 'light', sound: SoundEffectLazy = 'click'): void {
  withEngine((m) => m.triggerTactileFeedback(pattern, sound));
}

/** Same as lib/haptics triggerHaptic: vibration only. */
export function triggerHaptic(pattern: HapticPatternLazy = 'light'): void {
  withEngine((m) => m.triggerHaptic(pattern));
}

export const triggerTactileFeedbackLazy = triggerTactileFeedback;
