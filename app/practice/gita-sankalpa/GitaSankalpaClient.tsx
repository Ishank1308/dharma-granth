'use client';

import { useEffect, useRef, useState } from 'react';
import Link from '@/app/components/SiteLink';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Flame,
  Download,
  Calendar,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Check,
  Loader2,
  HardDriveDownload,
  ScrollText,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { PracticeSubNav } from '@/app/components/practice/PracticeSubNav';
import {
  GITA_CHAPTERS,
  type GitaChapterMeta,
  type GitaSankalpaState,
  type SankalpaMode,
  getDefaultSankalpaState,
  loadSankalpaState,
  saveSankalpaState,
  activateSankalpa,
  getTodayISODate,
  getTodayAssignment,
  fulfillTodayAssignment,
  toggleChapterInCycle,
  getTraditionalSankalpaInvocation,
} from '@/lib/gita-sankalpa';
import { calculateEducationalPanchang, PRESET_LOCATIONS } from '@/lib/panchang';
import { triggerHaptic } from '@/lib/haptics-lazy';
import {
  formatBytes,
  offlineSupported,
  readManifest,
  removeScripture,
  saveScripture,
  type OfflineEntry,
} from '@/lib/offline-scriptures';

export function GitaSankalpaClient() {
  const [state, setState] = useState<GitaSankalpaState>(() => getDefaultSankalpaState());
  const [showInvocation, setShowInvocation] = useState(false);
  const [selectedMode, setSelectedMode] = useState<SankalpaMode>('18-days');
  const [targetChapter, setTargetChapter] = useState(12); // default Ch 12 Bhakti Yoga
  const [celebrate, setCelebrate] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [liveKala, setLiveKala] = useState<{ varaHi: string; tithiHi: string }>({
    varaHi: 'शुभ वार',
    tithiHi: 'पावन तिथौ',
  });

  // Offline Gita caching state
  const [offlineEntry, setOfflineEntry] = useState<OfflineEntry | null>(null);
  const [savingOffline, setSavingOffline] = useState<{ done: number; total: number } | null>(null);
  const [offlineError, setOfflineError] = useState('');
  const [canOffline, setCanOffline] = useState(false);

  const [todayStr, setTodayStr] = useState('');
  const celebrateTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setTodayStr(getTodayISODate());
    const loaded = loadSankalpaState();
    setState(loaded);
    setSelectedMode(loaded.mode);
    setTargetChapter(loaded.targetChapter);
    const p = calculateEducationalPanchang(new Date(), PRESET_LOCATIONS[0]);
    setLiveKala({
      varaHi: p.dayOfWeekHi,
      tithiHi: `${p.paksha.nameHi} ${p.tithi.nameHi} तिथौ`,
    });
    setCanOffline(offlineSupported());
    const refreshOffline = () => {
      setOfflineEntry(readManifest()['bhagavadgita'] ?? null);
    };
    refreshOffline();
    window.addEventListener('dharma-offline-changed', refreshOffline);
    return () => {
      window.removeEventListener('dharma-offline-changed', refreshOffline);
      if (celebrateTimerRef.current !== null) window.clearTimeout(celebrateTimerRef.current);
    };
  }, []);

  const effectiveToday = todayStr || '2026-01-01';
  const { chapters: todayChapters, isFulfilledToday, dayIndexInCycle, isReviewDay } = getTodayAssignment(state, effectiveToday);
  const activeChapter = todayChapters[0] ?? GITA_CHAPTERS[0];

  const handleStartSankalpa = () => {
    triggerHaptic('medium');
    const nextState = activateSankalpa(state, selectedMode, targetChapter, todayStr || getTodayISODate());
    setState(nextState);
    setConfirmingReset(false);
  };

  const handleMarkFulfilled = () => {
    triggerHaptic('success');
    setCelebrate(true);
    if (celebrateTimerRef.current !== null) window.clearTimeout(celebrateTimerRef.current);
    celebrateTimerRef.current = window.setTimeout(() => setCelebrate(false), 3000);
    const nextState = fulfillTodayAssignment(state, todayStr || getTodayISODate());
    setState(nextState);
  };

  const handleToggleChapter = (chapterNum: number) => {
    triggerHaptic('light');
    const nextState = toggleChapterInCycle(state, chapterNum, todayStr || getTodayISODate());
    setState(nextState);
  };

  const handleConfirmResetSankalpa = () => {
    triggerHaptic('medium');
    const nextState: GitaSankalpaState = {
      ...state,
      isActive: false,
      cycleChapters: [],
    };
    setState(nextState);
    saveSankalpaState(nextState);
    setConfirmingReset(false);
  };

  const handleSaveGitaOffline = async () => {
    setOfflineError('');
    try {
      if (offlineEntry) {
        await removeScripture('bhagavadgita');
        setOfflineEntry(null);
      } else {
        setSavingOffline({ done: 0, total: 1 });
        const entry = await saveScripture('bhagavadgita', 'Bhagavad Gita', (done, total) => {
          setSavingOffline({ done, total });
        });
        setOfflineEntry(entry);
      }
    } catch (err) {
      setOfflineError(err instanceof Error ? err.message : 'ऑफ़लाइन सहेजने में त्रुटि हुई।');
    } finally {
      setSavingOffline(null);
    }
  };

  const invocation = getTraditionalSankalpaInvocation(
    liveKala.varaHi,
    liveKala.tithiHi,
    isReviewDay ? 'श्रीमद्भगवद्गीता (पुनरावलोकन)' : activeChapter.nameHi,
  );

  const renderMalaCard = (ch: GitaChapterMeta) => {
    const done = state.cycleChapters.includes(ch.number);
    return (
      <div
        key={ch.number}
        className={`flex flex-col justify-between rounded-2xl border transition-all duration-fast ease-standard ${
          done
            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
            : 'glass-pill text-dharma-text hover:-translate-y-0.5 hover:border-saffron-400/60 motion-reduce:hover:translate-y-0'
        }`}
      >
        <button
          type="button"
          onClick={() => handleToggleChapter(ch.number)}
          aria-pressed={done}
          aria-label={`अध्याय ${ch.number} ${ch.nameHi} — ${done ? 'पूर्ण चिह्नित' : 'पूर्ण चिह्नित करें'}`}
          className="flex flex-col items-center justify-center p-3 pb-2 text-center w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500 rounded-t-2xl"
        >
          <span className="text-xs font-bold">Adhyaya {ch.number}</span>
          <span className="font-devanagari text-xs truncate max-w-full mt-0.5">{ch.nameHi}</span>
          {done ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-1" />
          ) : (
            <Circle className="h-4 w-4 text-dharma-muted mt-1" />
          )}
        </button>
        <Link
          href={`/scripture/bhagavadgita/chapter/${ch.number}/`}
          className="border-t border-dharma-border/50 py-1.5 px-2 text-center text-[11px] font-semibold text-saffron-700 dark:text-saffron-300 hover:bg-saffron-500/10 transition rounded-b-2xl"
        >
          पाठ करें →
        </Link>
      </div>
    );
  };

  // Group chapters by Shatka
  const karmaChapters = GITA_CHAPTERS.slice(0, 6);
  const bhaktiChapters = GITA_CHAPTERS.slice(6, 12);
  const jnanaChapters = GITA_CHAPTERS.slice(12, 18);

  const cycleProgressPercent = Math.round((state.cycleChapters.length / 18) * 100);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      {/* ── Breadcrumb ── */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-dharma-muted">
          <li>
            <Link href="/" className="hover:text-saffron-700">Home</Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/practice/" className="hover:text-saffron-700"><span data-bi="en">Practice</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">साधना</span></Link>
          </li>
          <li>/</li>
          <li className="text-saffron-700 dark:text-saffron-400">गीता संकल्प</li>
        </ol>
      </nav>

      <PracticeSubNav className="mb-6" />

      {/* ── Sacred Header ── */}
      <div className="relative overflow-hidden rounded-3xl border border-saffron-500/30 bg-gradient-to-br from-saffron-500/15 via-amber-500/10 to-transparent p-6 sm:p-10 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron-500/40 bg-saffron-500/20 px-3 py-1 text-xs font-bold text-saffron-900 dark:text-saffron-200">
              <ScrollText className="h-3.5 w-3.5" />
              <span>नित्य स्वाध्याय एवं पारायण संकल्प</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-dharma-text tracking-tight">
              श्रीमद्भगवद्गीता संकल्प
            </h1>
            <p className="font-serif text-base text-dharma-muted">
              Bhagavad Gita Daily Recitation &amp; Contemplation Pledge
            </p>
          </div>

          {/* Streak Badge */}
          {state.isActive && (
            <div className="glass-card flex items-center gap-3 rounded-2xl border border-amber-500/40 p-3 sm:px-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-600 to-orange-500 text-white shadow-xs">
                <Flame className="h-6 w-6 motion-safe:animate-pulse" />
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-dharma-text">{state.currentStreak}</span>
                  <span className="text-xs font-semibold text-dharma-muted">दिन अखंड</span>
                </div>
                <p className="text-[11px] text-amber-700 dark:text-amber-400 font-medium">
                  श्रेष्ठ: {state.bestStreak} दिन · चक्र {state.currentCycle}
                </p>
              </div>
            </div>
          )}
        </div>

        <p className="mt-4 max-w-2xl text-xs sm:text-sm text-dharma-muted leading-relaxed">
          भगवद्गीता का नित्य पठन अन्तःकरण की शुद्धि, मानसिक शान्ति और कर्मयोग की प्रतिष्ठा करता है। यहाँ अपना नित्य संकल्प चुनें, प्रगति देखें, और पूर्ण गीता को ऑफ़लाइन सहेजकर बिना इंटरनेट कभी भी पाठ करें।
        </p>
      </div>

      {/* ── NOT ACTIVE: SANKALPA INTAKE CARD ── */}
      {!state.isActive ? (
        <section aria-label="Sankalpa Selection" className="apple-card mt-8 rounded-3xl border p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-dharma-text flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-saffron-600" />
            <span>अपना पावन स्वाध्याय संकल्प चुनें</span>
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-dharma-muted">
            Choose your daily commitment. You can complete the 18 chapters sequentially, recite a daily favorite chapter, or read 3 chapters daily.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {/* Mode 1: 18-Day Sequential */}
            <button
              type="button"
              onClick={() => {
                triggerHaptic('selection');
                setSelectedMode('18-days');
              }}
              className={`rounded-2xl border p-5 text-left transition-all duration-fast ease-standard ${
                selectedMode === '18-days'
                  ? 'glass-card border-saffron-600 ring-2 ring-saffron-500/30'
                  : 'glass-pill hover:-translate-y-0.5 hover:border-saffron-400/50 motion-reduce:hover:translate-y-0'
              }`}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400"><span data-bi="en">Recommended</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="normal-case tracking-normal font-devanagari">अनुशंसित</span></span>
              <h3 className="mt-1 font-serif text-lg font-bold text-dharma-text">18-दिवसीय पारायण</h3>
              <p className="text-xs text-dharma-muted mt-0.5">18-Day Sequential Parayana</p>
              <p className="mt-3 text-xs leading-relaxed text-dharma-muted">
                प्रतिदिन 1 अध्याय का सम्पूर्ण पाठ। 18 दिनों में सम्पूर्ण गीता सम्पन्न होती है।
              </p>
            </button>

            {/* Mode 2: Daily Chapter */}
            <button
              type="button"
              onClick={() => {
                triggerHaptic('selection');
                setSelectedMode('daily-chapter');
              }}
              className={`rounded-2xl border p-5 text-left transition-all duration-fast ease-standard ${
                selectedMode === 'daily-chapter'
                  ? 'glass-card border-saffron-600 ring-2 ring-saffron-500/30'
                  : 'glass-pill hover:-translate-y-0.5 hover:border-saffron-400/50 motion-reduce:hover:translate-y-0'
              }`}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400"><span data-bi="en">Daily Chapter</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="normal-case tracking-normal font-devanagari">नित्य नियम</span></span>
              <h3 className="mt-1 font-serif text-lg font-bold text-dharma-text">नित्य प्रिय अध्याय</h3>
              <p className="text-xs text-dharma-muted mt-0.5">Single Chapter Daily</p>
              <p className="mt-3 text-xs leading-relaxed text-dharma-muted">
                एक विशिष्ट अध्याय (जैसे द्वादश भक्तियोग या पञ्चदश पुरुषोत्तमयोग) का प्रतिदिन पठन।
              </p>
            </button>

            {/* Mode 3: Weekly Parayana */}
            <button
              type="button"
              onClick={() => {
                triggerHaptic('selection');
                setSelectedMode('weekly-parayana');
              }}
              className={`rounded-2xl border p-5 text-left transition-all duration-fast ease-standard ${
                selectedMode === 'weekly-parayana'
                  ? 'glass-card border-saffron-600 ring-2 ring-saffron-500/30'
                  : 'glass-pill hover:-translate-y-0.5 hover:border-saffron-400/50 motion-reduce:hover:translate-y-0'
              }`}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400"><span data-bi="en">Weekly</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="normal-case tracking-normal font-devanagari">साप्ताहिक</span></span>
              <h3 className="mt-1 font-serif text-lg font-bold text-dharma-text">साप्ताहिक पारायण</h3>
              <p className="text-xs text-dharma-muted mt-0.5">3 Chapters / Day</p>
              <p className="mt-3 text-xs leading-relaxed text-dharma-muted">
                सोमवार से शनिवार प्रतिदिन 3 अध्याय, रविवार को मनन व पुनरावलोकन।
              </p>
            </button>
          </div>

          {/* If daily-chapter chosen, chapter picker dropdown */}
          {selectedMode === 'daily-chapter' && (
            <div className="mt-6 rounded-2xl border border-dharma-border bg-dharma-panel p-4">
              <label htmlFor="target-chapter-select" className="block text-xs font-semibold text-dharma-text mb-2">
                नित्य पाठ के लिए अध्याय चुनें (Select Your Daily Chapter):
              </label>
              <select
                id="target-chapter-select"
                value={targetChapter}
                onChange={(e) => setTargetChapter(Number(e.target.value))}
                className="glass-pill w-full rounded-xl border px-4 py-2.5 text-sm text-dharma-text outline-none focus:border-saffron-600 focus:ring-2 focus:ring-saffron-600/20"
              >
                {GITA_CHAPTERS.map((c) => (
                  <option key={c.number} value={c.number}>
                    अध्याय {c.number}: {c.nameHi} ({c.name}) — {c.verses} श्लोक
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={handleStartSankalpa}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-saffron-700 hover:bg-saffron-800 text-white px-8 py-3.5 text-sm font-bold shadow-xs transition"
            >
              <span>संकल्प आरम्भ करें · Begin Daily Sankalpa</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      ) : (
        /* ── ACTIVE SANKALPA DASHBOARD ── */
        <div className="mt-8 space-y-8">
          {/* 1. Today's Assignment Card */}
          <section aria-labelledby="today-assignment-h" className="apple-card relative overflow-hidden rounded-3xl border border-saffron-500/40 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dharma-border pb-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-saffron-600" />
                <h2 id="today-assignment-h" className="font-serif text-lg font-bold text-dharma-text">
                  <span data-bi="en">Today’s Reading</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">आज का स्वाध्याय</span>
                </h2>
              </div>
              <span className="rounded-full bg-saffron-500/10 px-3 py-1 text-xs font-bold text-saffron-700 dark:text-saffron-300">
                {state.mode === '18-days'
                  ? `चक्र ${state.currentCycle} · दिवस ${dayIndexInCycle} of 18`
                  : state.mode === 'weekly-parayana'
                  ? `साप्ताहिक पारायण दिवस ${dayIndexInCycle}`
                  : 'नित्य अध्याय संकल्प'}
              </span>
            </div>

            {isReviewDay ? (
              <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
                    रविवार · सप्ताह का विश्राम एवं मनन दिवस
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-dharma-text">
                    मनन व पुनरावलोकन (Contemplation &amp; Review)
                  </h3>
                  <p className="text-xs sm:text-sm text-dharma-muted max-w-xl leading-relaxed mt-1">
                    आज का दिन पूरे सप्ताह में पढ़े अध्यायों के मुख्य श्लोकों के स्मरण, मनन और स्वाध्याय-टिप्पणी लिखने के लिए समर्पित है।
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
                  <Link
                    href="/scripture/bhagavadgita/"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-saffron-700 hover:bg-saffron-800 text-white px-6 py-3.5 text-sm font-bold shadow-xs transition"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>गीता पुनरावलोकन · Review Gita</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleMarkFulfilled}
                    disabled={isFulfilledToday}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold transition border ${
                      isFulfilledToday
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 cursor-default'
                        : 'border-dharma-border bg-dharma-panel hover:bg-emerald-500/10 hover:border-emerald-500/40 text-dharma-text'
                    }`}
                  >
                    {isFulfilledToday ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span>आज का मनन सम्पन्न · Done Today</span>
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4 text-dharma-muted" />
                        <span>आज का मनन पूर्ण चिह्नित करें</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : todayChapters.length > 1 ? (
              <div className="mt-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-dharma-text">
                      आज के {todayChapters.length} निर्धारित अध्याय (Today&apos;s {todayChapters.length} Assigned Chapters)
                    </h3>
                    <p className="text-xs sm:text-sm text-dharma-muted mt-0.5">
                      साप्ताहिक पारायण क्रम के अनुसार आज अध्याय {todayChapters[0].number} से {todayChapters[todayChapters.length - 1].number} का पाठ निर्धारित है।
                    </p>
                  </div>
                </div>

                <ul className="grid gap-3 sm:grid-cols-3">
                  {todayChapters.map((ch) => {
                    const chDone = state.cycleChapters.includes(ch.number) || isFulfilledToday;
                    return (
                      <li
                        key={ch.number}
                        className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                          chDone
                            ? 'border-emerald-500/40 bg-emerald-500/5'
                            : 'border-dharma-border bg-dharma-panel/60'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
                              अध्याय {ch.number}
                            </span>
                            {chDone && <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-label="पूर्ण" />}
                          </div>
                          <p className="mt-1 font-serif text-lg font-bold text-dharma-text">{ch.nameHi}</p>
                          <p className="text-xs text-dharma-muted">
                            {ch.name} · {ch.verses} श्लोक
                          </p>
                        </div>
                        <Link
                          href={`/scripture/bhagavadgita/chapter/${ch.number}/`}
                          className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-saffron-700 hover:bg-saffron-800 px-3 py-2 text-xs font-bold text-white shadow-xs transition"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>अध्याय {ch.number} पढ़ें</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleMarkFulfilled}
                    disabled={isFulfilledToday}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold transition border ${
                      isFulfilledToday
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 cursor-default'
                        : 'border-dharma-border bg-dharma-panel hover:bg-emerald-500/10 hover:border-emerald-500/40 text-dharma-text'
                    }`}
                  >
                    {isFulfilledToday ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span>आज का पाठ सम्पन्न · Done Today</span>
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4 text-dharma-muted" />
                        <span>तीनों अध्याय पूर्ण हुए चिह्नित करें</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
                    {activeChapter.shatkaHi} ({activeChapter.shatka} Shatka)
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-dharma-text">
                    अध्याय {activeChapter.number}: {activeChapter.nameHi}
                  </h3>
                  <p className="font-serif text-sm italic text-dharma-muted">
                    {activeChapter.name} · {activeChapter.verses} श्लोक
                  </p>
                  <p className="text-xs sm:text-sm text-dharma-muted max-w-xl leading-relaxed mt-1">
                    {activeChapter.themeHi}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
                  <Link
                    href={`/scripture/bhagavadgita/chapter/${activeChapter.number}/`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-saffron-700 hover:bg-saffron-800 text-white px-6 py-3.5 text-sm font-bold shadow-xs transition"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>अध्याय पढ़ें · Read Chapter</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleMarkFulfilled}
                    disabled={isFulfilledToday}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold transition border ${
                      isFulfilledToday
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 cursor-default'
                        : 'border-dharma-border bg-dharma-panel hover:bg-emerald-500/10 hover:border-emerald-500/40 text-dharma-text'
                    }`}
                  >
                    {isFulfilledToday ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span>आज का पाठ सम्पन्न · Done Today</span>
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4 text-dharma-muted" />
                        <span>पाठ पूर्ण हुआ चिह्नित करें</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Celebration banner */}
            {celebrate && (
              <div className="mt-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 p-4 text-center text-sm font-bold text-emerald-900 dark:text-emerald-200 animate-in fade-in duration-standard">
                🎉 साधु! आज का गीता स्वाध्याय सम्पन्न हुआ। भगवान् श्रीकृष्ण की कृपा आप पर बनी रहे।
              </div>
            )}
          </section>

          {/* 2. Traditional Sankalpa Invocation Panel (Expandable) */}
          <section aria-labelledby="invocation-h" className="apple-card rounded-3xl border overflow-hidden">
            <button
              type="button"
              onClick={() => {
                triggerHaptic('selection');
                setShowInvocation(!showInvocation);
              }}
              className="w-full flex items-center justify-between p-5 sm:p-6 text-left hover:bg-dharma-panel transition"
            >
              <div className="flex items-center gap-2.5">
                <ScrollText className="h-5 w-5 text-saffron-600" />
                <div>
                  <h3 id="invocation-h" className="font-serif text-base sm:text-lg font-bold text-dharma-text">
                    पारम्परिक संकल्प मन्त्र एवं पाठ विधि
                  </h3>
                  <p className="text-xs text-dharma-muted">
                    Traditional Vedic &amp; Puranic Sankalpa Invocation Text
                  </p>
                </div>
              </div>
              {showInvocation ? <ChevronUp className="h-5 w-5 text-dharma-muted" /> : <ChevronDown className="h-5 w-5 text-dharma-muted" />}
            </button>

            {showInvocation && (
              <div className="border-t border-dharma-border p-5 sm:p-6 bg-dharma-panel/40 space-y-4">
                <div className="glass-pill rounded-2xl border border-saffron-500/30 p-4 sm:p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
                    संस्कृत मूल संकल्प
                  </span>
                  <p className="font-devanagari text-base sm:text-lg leading-relaxed text-dharma-text mt-2 whitespace-pre-line font-medium">
                    {invocation.sanskrit}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="glass-pill rounded-2xl border p-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-dharma-muted">
                      हिंदी भावार्थ
                    </span>
                    <p className="text-xs sm:text-sm text-dharma-text leading-relaxed mt-1">
                      {invocation.hindi}
                    </p>
                  </div>
                  <div className="glass-pill rounded-2xl border p-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-dharma-muted">
                      English Contemplation
                    </span>
                    <p className="text-xs sm:text-sm text-dharma-text leading-relaxed mt-1">
                      {invocation.english}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* 3. 18-Chapter Bead Mala / Progress Wheel */}
          <section aria-labelledby="parayana-mala-h" className="apple-card rounded-3xl border p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dharma-border pb-4">
              <div>
                <h3 id="parayana-mala-h" className="font-serif text-xl font-bold text-dharma-text">
                  <span data-bi="en">18 Chapters Mala</span><span data-bi="sep"> (</span><span lang="hi" data-bi="hi">अष्टादश अध्याय माला</span><span data-bi="sep">)</span>
                </h3>
                <p className="text-xs text-dharma-muted mt-0.5">
                  Tap any chapter to read or check off in your active cycle.
                </p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-saffron-600">
                  {state.cycleChapters.length} / 18 अध्याय ({cycleProgressPercent}%)
                </span>
                <div className="w-36 h-2 rounded-full bg-dharma-border mt-1 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-saffron-500 to-amber-500 transition-all duration-base"
                    style={{ width: `${cycleProgressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Shatka 1: Karma */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-bold text-amber-800 dark:text-amber-200">
                  कर्म षट्क (Karma Shatka) · Chapters 1–6
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                {karmaChapters.map(renderMalaCard)}
              </div>
            </div>

            {/* Shatka 2: Bhakti */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-saffron-500/15 px-2 py-0.5 text-xs font-bold text-saffron-800 dark:text-saffron-200">
                  भक्ति षट्क (Bhakti Shatka) · Chapters 7–12
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                {bhaktiChapters.map(renderMalaCard)}
              </div>
            </div>

            {/* Shatka 3: Jnana */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-purple-500/15 px-2 py-0.5 text-xs font-bold text-purple-800 dark:text-purple-200">
                  ज्ञान षट्क (Jnana Shatka) · Chapters 13–18
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                {jnanaChapters.map(renderMalaCard)}
              </div>
            </div>
          </section>

          {/* 4. Offline Bhagavad Gita Download & Storage */}
          <section aria-labelledby="offline-gita-h" className="apple-card rounded-3xl border bg-gradient-to-br from-amber-500/10 via-dharma-card to-transparent p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <HardDriveDownload className="h-5 w-5 text-saffron-600" />
                  <h3 id="offline-gita-h" className="font-serif text-xl font-bold text-dharma-text">
                    सम्पूर्ण गीता ऑफ़लाइन सुरक्षित करें
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-dharma-muted max-w-xl leading-relaxed">
                  Download all 18 chapters with Sanskrit shlokas, padaccheda, Hindi and English meanings to your device cache for reading during travel, in flights, or at temples without internet.
                </p>
              </div>

              {canOffline && (
                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={handleSaveGitaOffline}
                    disabled={Boolean(savingOffline)}
                    className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-xs sm:text-sm font-bold shadow-xs transition ${
                      savingOffline
                        ? 'bg-dharma-border text-dharma-muted cursor-wait'
                        : offlineEntry
                        ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-500/25'
                        : 'bg-saffron-600 hover:bg-saffron-700 text-white'
                    }`}
                  >
                    {savingOffline ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>सहेजा जा रहा है {Math.round((savingOffline.done / savingOffline.total) * 100)}%</span>
                      </>
                    ) : offlineEntry ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" />
                        <span>ऑफ़लाइन सुरक्षित ({formatBytes(offlineEntry.bytes)}) · हटाएं</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" />
                        <span><span data-bi="en">Save Offline</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">संपूर्ण 18 अध्याय सहेजें</span></span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {offlineError && (
              <p className="mt-3 text-xs text-rose-600 dark:text-rose-400 font-semibold">{offlineError}</p>
            )}
          </section>

          {/* 5. Reset & Cycle Statistics */}
          <section className="glass-card rounded-3xl border p-6 space-y-3 text-xs text-dharma-muted">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <span>आरम्भ तिथि: <strong className="text-dharma-text">{state.startDate}</strong></span>
                <span>•</span>
                <span>कुल पूर्ण अध्याय: <strong className="text-dharma-text">{state.totalChaptersRead}</strong></span>
                <span>•</span>
                <span>पूर्ण चक्र: <strong className="text-dharma-text">{state.cyclesCompleted}</strong></span>
              </div>

              {!confirmingReset && (
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  className="inline-flex items-center gap-1.5 text-dharma-muted hover:text-rose-600 transition font-medium"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span><span data-bi="en">Change / Reset</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">नया संकल्प चुनें</span></span>
                </button>
              )}
            </div>

            {confirmingReset && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-dharma-text">
                <span>
                  क्या आप वर्तमान चक्र को बदलकर नया संकल्प चुनना चाहते हैं? (आपका पूर्ण इतिहास और अखंड शृंखला सुरक्षित रहेगी।)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleConfirmResetSankalpa}
                    className="rounded-xl bg-saffron-600 hover:bg-saffron-700 px-3 py-1.5 font-semibold text-white transition"
                  >
                    हाँ, नया संकल्प चुनें
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="glass-pill rounded-xl border px-3 py-1.5 font-medium text-dharma-text transition"
                  >
                    रद्द करें
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
