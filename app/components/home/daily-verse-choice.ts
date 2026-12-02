'use client';

/**
 * Which daily verse the home page shows. The hero card (HeroTodayVerse) shows the verse and the
 * study card below it (TodayVerseCard, study mode) shows its meanings and steps; both read this,
 * so the previous and next buttons move the two together.
 *
 * The server renders the verse of the build day; once the page loads, it moves to today's verse
 * (in IST). Both halves render the same seed on the server and on the first client render, so
 * hydration matches.
 */

import { useEffect, useSyncExternalStore } from 'react';
import { DAILY_WISDOM_REGISTRY, getTodayWisdom, type DailyWisdomItem } from '@/data/daily-wisdom-engine';

let chosen: number | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const indexOf = (item?: DailyWisdomItem) => {
  const i = item ? DAILY_WISDOM_REGISTRY.findIndex((x) => x.id === item.id) : -1;
  return i >= 0 ? i : 0;
};

export function setDailyVerseIndex(index: number) {
  const n = DAILY_WISDOM_REGISTRY.length;
  chosen = ((index % n) + n) % n;
  listeners.forEach((listener) => listener());
}

/** The index into DAILY_WISDOM_REGISTRY to show, starting from the server's seed item. */
export function useDailyVerseIndex(seed?: DailyWisdomItem): number {
  const value = useSyncExternalStore(subscribe, () => chosen ?? -1, () => -1);
  useEffect(() => {
    if (chosen === null) setDailyVerseIndex(indexOf(getTodayWisdom()));
  }, []);
  return value >= 0 ? value : indexOf(seed);
}
