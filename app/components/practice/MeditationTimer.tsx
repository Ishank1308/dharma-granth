'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  Wind,
  CheckCircle2,
} from 'lucide-react';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { useReducedMotionPreference } from '@/lib/useReducedMotionPreference';
import { ToolCard, localISODate, notifyPracticeSync } from './shared';
import { DiyaPullCord } from './DiyaPullCord';
import { triggerHaptic } from '@/lib/haptics-lazy';
import { updateSadhanaSession } from '@/lib/prana-capsule-store';

interface MeditationStats {
  /** Completed sessions, all time. */
  sessions: number;
  /** Total completed minutes, all time. */
  minutes: number;
  /** Log of completed sessions by date. */
  history?: Record<string, number>;
}

const PRESETS = [5, 10, 15, 20, 30];

const CONTEMPLATION_QUOTES = [
  { sa: 'शान्तं शिवमद्वैतम्', en: 'Peaceful, auspicious, and non-dual is the Self.', src: 'Mandukya Upanishad' },
  { sa: 'प्रशान्तमनसं ह्येनं योगिनं सुखमुत्तमम्', en: 'Supreme joy comes to the yogi whose mind is peaceful.', src: 'Bhagavad Gita 6.27' },
  { sa: 'यदा पञ्चावतिष्ठन्ते ज्ञानानि मनसा सह', en: 'When the five senses are quieted together with the mind, that is the highest state.', src: 'Katha Upanishad 2.3.10' },
  { sa: 'चित्तवृत्तिनिरोधः', en: 'Yoga is the settling of the mind into silence.', src: 'Yoga Sutras 1.2' },
];

/**
 * Peaceful silent countdown meditation timer with Diya flame focus,
 * custom duration, wake-lock, haptic completion, and session summary.
 */
export function MeditationTimer() {
  const [stats, setStats] = useLocalStorage<MeditationStats>('dharma.practice.meditation', {
    sessions: 0,
    minutes: 0,
  });
  const [reducedMotionManual, setReducedMotionManual] = useLocalStorage<boolean>(
    'dharma.practice.meditation.reduced_motion',
    false,
  );

  const [minutes, setMinutes] = useState(10);
  const [customMinutes, setCustomMinutes] = useState('12');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(10 * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [summaryQuote, setSummaryQuote] = useState(CONTEMPLATION_QUOTES[0]);

  // Read after mount: the exported HTML cannot know the device's setting, and the label below
  // depends on it, so reading it during the first render would break hydration.
  const systemReduced = useReducedMotionPreference();
  const isReducedMotion = systemReduced || reducedMotionManual;

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const endTimeRef = useRef<number | null>(null);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const secondsLeftRef = useRef(secondsLeft);
  const didMountSyncRef = useRef(false);
  const [liveStatus, setLiveStatus] = useState('');
  secondsLeftRef.current = secondsLeft;

  useEffect(() => {
    if (!didMountSyncRef.current) {
      didMountSyncRef.current = true;
      return;
    }
    notifyPracticeSync();
  }, [stats]);

  const releaseWakeLock = useCallback(async () => {
    if (wakeLockRef.current) {
      try {
        await wakeLockRef.current.release();
      } catch {}
      wakeLockRef.current = null;
    }
  }, []);

  const requestWakeLock = useCallback(async () => {
    if (typeof navigator !== 'undefined' && 'wakeLock' in navigator) {
      try {
        const sentinel = await navigator.wakeLock.request('screen');
        wakeLockRef.current = sentinel;
        sentinel.addEventListener('release', () => {
          wakeLockRef.current = null;
        });
      } catch {}
    }
  }, []);

  // Tick while running; calculate delta timestamp so background tabs never drift.
  useEffect(() => {
    if (!running) {
      endTimeRef.current = null;
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    if (!endTimeRef.current) {
      endTimeRef.current = Date.now() + secondsLeftRef.current * 1000;
    }

    const checkTime = () => {
      if (!endTimeRef.current) return;
      const now = Date.now();
      const remaining = Math.max(0, Math.ceil((endTimeRef.current - now) / 1000));
      setSecondsLeft(remaining);
      updateSadhanaSession({
        type: 'meditation',
        title: 'ध्यान साधना',
        value: remaining,
        total: minutes * 60,
        running: remaining > 0,
      });

      if (remaining <= 0) {
        setRunning(false);
        setDone(true);
        setLiveStatus(`सत्र पूर्ण · ${minutes} minute meditation complete`);
        endTimeRef.current = null;
        updateSadhanaSession({
          type: 'meditation',
          title: 'ध्यान पूर्ण',
          value: 0,
          total: minutes * 60,
          running: false,
        });
        const today = localISODate();
        releaseWakeLock();
        triggerHaptic('success');
        setSummaryQuote(CONTEMPLATION_QUOTES[Math.floor(Math.random() * CONTEMPLATION_QUOTES.length)]);

        setStats((prev) => {
          const hist = { ...(prev.history ?? {}) };
          hist[today] = (hist[today] ?? 0) + minutes;
          return {
            sessions: prev.sessions + 1,
            minutes: prev.minutes + minutes,
            history: hist,
          };
        });
      }
    };

    intervalRef.current = setInterval(checkTime, 500);

    const handleVisibility = () => {
      if (!document.hidden && running) {
        checkTime();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [running, minutes, setStats, releaseWakeLock]);

  // Clean up wake lock and capsule session on unmount
  useEffect(() => {
    return () => {
      releaseWakeLock();
      updateSadhanaSession(null);
    };
  }, [releaseWakeLock]);

  function pick(m: number) {
    setMinutes(m);
    setSecondsLeft(m * 60);
    endTimeRef.current = null;
    setRunning(false);
    setDone(false);
    setShowCustomInput(false);
    releaseWakeLock();
    updateSadhanaSession(null);
  }

  function applyCustom() {
    const val = parseInt(customMinutes, 10);
    if (!isNaN(val) && val > 0 && val <= 180) {
      pick(val);
    }
  }

  function handleStart() {
    triggerHaptic('medium');
    requestWakeLock();
    endTimeRef.current = Date.now() + secondsLeft * 1000;
    setRunning(true);
    setLiveStatus(`ध्यान प्रारंभ · Meditation started for ${minutes} minutes`);
  }

  function handlePause() {
    triggerHaptic('light');
    releaseWakeLock();
    let rem = secondsLeftRef.current;
    if (endTimeRef.current) {
      rem = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
      setSecondsLeft(rem);
    }
    endTimeRef.current = null;
    setRunning(false);
    updateSadhanaSession({
      type: 'meditation',
      title: 'ध्यान विराम',
      value: rem,
      total: minutes * 60,
      running: false,
    });
    setLiveStatus('ध्यान विराम · Meditation paused');
  }

  function reset() {
    releaseWakeLock();
    setSecondsLeft(minutes * 60);
    endTimeRef.current = null;
    setRunning(false);
    setDone(false);
    updateSadhanaSession(null);
    setLiveStatus('ध्यान टाइमर रीसेट · Timer reset');
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const pct = 100 - Math.round((secondsLeft / (minutes * 60)) * 100);

  return (
    <ToolCard
      icon={<Timer className="w-5 h-5 text-indigo-600" />}
      title="Meditation Timer"
      titleHindi="ध्यान साधना"
      accent="indigo"
    >
      <div className="flex flex-col items-center gap-4 h-full">
        {/* Controls Bar: Custom duration & Motion */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 w-full px-2.5 py-1.5 bg-dharma-panel-muted rounded-xl border border-dharma-border/60 text-xs">
          <span lang="hi" className="font-devanagari text-[11px] font-medium text-dharma-muted">
            मौन ध्यान · Silent Sadhana
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              aria-expanded={showCustomInput}
              onClick={() => setShowCustomInput(!showCustomInput)}
              className={`focus-ring inline-flex min-h-[44px] items-center gap-1 px-3 py-1 rounded-lg font-medium transition ${
                showCustomInput
                  ? 'bg-indigo-100 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300'
                  : 'text-dharma-muted hover:text-dharma-text'
              }`}
              title="कस्टम समय सेट करें · Custom duration"
            >
              <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
              <span lang="hi" className="font-devanagari">कस्टम</span>
            </button>

            <button
              type="button"
              aria-pressed={reducedMotionManual}
              onClick={() => setReducedMotionManual(!reducedMotionManual)}
              className={`focus-ring inline-flex min-h-[44px] items-center gap-1 px-3 py-1 rounded-lg font-medium transition ${
                isReducedMotion
                  ? 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                  : 'text-dharma-muted hover:text-dharma-text'
              }`}
              title="गति कम करें · Reduced motion"
            >
              <Wind className="w-3.5 h-3.5" aria-hidden="true" />
              <span lang="hi" className="hidden font-devanagari sm:inline">{isReducedMotion ? 'शांत' : 'गति'}</span>
            </button>
          </div>
        </div>

        {/* Custom duration input box */}
        <AnimatePresence>
          {showCustomInput && !running && !done && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full flex flex-wrap items-center justify-center gap-2 p-2.5 bg-indigo-50/60 dark:bg-indigo-950/20 rounded-xl border border-indigo-200 dark:border-indigo-900/40 text-xs"
            >
              <label htmlFor="meditation-custom-min" className="text-dharma-muted">
                अवधि (मिनट):
              </label>
              <input
                id="meditation-custom-min"
                type="number"
                min="1"
                max="180"
                value={customMinutes}
                onChange={(e) => setCustomMinutes(e.target.value)}
                className="min-h-[44px] w-16 px-2 py-1 rounded-lg border border-dharma-border bg-white dark:bg-stone-900 text-center font-bold text-dharma-text text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={applyCustom}
                className="focus-ring min-h-[44px] px-4 py-1.5 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
              >
                लागू करें · Set
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Presets */}
        {!running && !done && (
          <div className="flex flex-wrap justify-center gap-2">
            {PRESETS.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={m === minutes && !showCustomInput}
                onClick={() => pick(m)}
                className={`focus-ring min-h-[44px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                  m === minutes && !showCustomInput
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : 'border-dharma-border text-dharma-muted hover:border-indigo-300 hover:text-indigo-700 dark:hover:text-indigo-300'
                }`}
              >
                {m} min
              </button>
            ))}
          </div>
        )}

        {/* Timer Display or Session Summary */}
        {done ? (
          /* Session Summary Card */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center gap-3 p-4 bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/50 rounded-2xl w-full text-center"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>

            <div>
              <h4 className="font-serif text-base font-bold text-dharma-text">
                <span data-bi="en">Session Complete</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">सत्र पूर्ण</span>
              </h4>
              <p className="text-xs text-dharma-muted mt-0.5">
                आपने {minutes} मिनट का ध्यान पूर्ण किया।
              </p>
            </div>

            {/* Contemplation quote */}
            <div className="border-t border-indigo-200/60 dark:border-indigo-900/40 pt-2.5 mt-1 w-full">
              <p className="font-devanagari text-sm font-semibold text-indigo-900 dark:text-indigo-200">
                « {summaryQuote.sa} »
              </p>
              <p className="text-xs text-dharma-muted mt-0.5 italic">
                {summaryQuote.en}
              </p>
              <span className="text-[10px] text-indigo-700 dark:text-indigo-300 mt-1 block">
                — {summaryQuote.src}
              </span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={reset}
                className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> पुनः ध्यान करें · Meditate Again
              </button>
            </div>
          </motion.div>
        ) : (
          /* Active Countdown Display */
          <div className="relative flex flex-col items-center justify-center py-4 select-none">
            <DiyaPullCord
              lit={running}
              onPull={running ? handlePause : handleStart}
              label={running ? 'Pull the cord to pause the meditation' : 'Pull the cord to light the diya and begin'}
              still={isReducedMotion}
            />
            {/* The flame's warmth breathing slowly on the space round the lamp (CSS loop, sadhana-objects.css) */}
            {running && !isReducedMotion && (
              <div aria-hidden="true" className="diya-room-glow absolute w-44 h-44 rounded-full pointer-events-none blur-xl" />
            )}

            <span className="text-5xl md:text-6xl font-bold tabular-nums text-dharma-text tracking-tight relative z-10">
              {mm}:{ss}
            </span>

            {running && (
              <span className="text-[11px] font-medium text-indigo-700 dark:text-indigo-300 mt-2 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-pulse" aria-hidden="true" />
                <span lang="hi" className="font-devanagari">श्वास पर ध्यान केंद्रित रखें</span>
                <span aria-hidden="true">·</span>
                <span className="tracking-wide">Gentle awareness</span>
              </span>
            )}
          </div>
        )}

        <p role="status" aria-live="polite" className="sr-only">
          {liveStatus}
        </p>

        {/* Progress bar */}
        {!done && (
          <div className="w-full h-1.5 rounded-full bg-dharma-border overflow-hidden" aria-hidden>
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-indigo-600 to-blue-500 transition-[width] duration-slow"
              style={{ width: `${pct}%` }}
            />
          </div>
        )}

        {/* Actions: Start, Pause, Reset */}
        {!done && (
          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={running ? handlePause : handleStart}
              className="apple-pill focus-ring gap-1.5 px-6 text-sm font-bold"
            >
              {running ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" /> विराम · Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" /> प्रारंभ · Start
                </>
              )}
            </button>

            {secondsLeft !== minutes * 60 && (
              <button
                type="button"
                onClick={reset}
                className="focus-ring inline-flex min-h-[44px] items-center gap-1 px-4 py-2 rounded-full text-xs font-semibold border border-dharma-border text-dharma-muted hover:text-indigo-700 dark:hover:text-indigo-300 hover:border-indigo-300 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> रीसेट · Reset
              </button>
            )}
          </div>
        )}

        {/* Stats summary footer */}
        <div className="mt-auto w-full pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-dharma-muted border-t border-dharma-border/60">
          <span>कुल सत्र: <strong className="text-dharma-text">{stats.sessions}</strong></span>
          <span>कुल समय: <strong className="text-dharma-text">{stats.minutes} मिनट</strong></span>
        </div>
      </div>
    </ToolCard>
  );
}
