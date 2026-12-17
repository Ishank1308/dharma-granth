'use client';

import { useState, useEffect, useCallback, useMemo, type CSSProperties } from 'react';
import Link from '@/app/components/SiteLink';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import type { LearningPath, LearningFormat } from '@/data/learning-paths';
import { ManuscriptDivider, PalmLeafBorder } from '@/app/components/ManuscriptDivider';
import { CalmProgress } from '@/app/components/CalmProgress';
import { ConceptRelationshipGraph } from '@/app/components/ConceptRelationshipGraph';
import type { FlashCardData } from '@/app/components/FlashCard';
import { useStudyProgress } from '@/lib/useStudyProgress';
import {
  BookOpen,
  Brain,
  Clock,
  Sparkles,
  Trophy,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  HelpCircle,
  RotateCcw,
  BookMarked,
  Layers,
  ChevronRight,
  Bookmark,
  Share2,
  ListOrdered,
  KeyRound,
  FileText,
  Compass,
} from 'lucide-react';

// The study tabs and the certificate use the animation library; they load
// once the page is idle (or when a reader reaches for a tab), not up front.
const loadFlashCard = () => import('@/app/components/FlashCard');
const loadMindMap = () => import('@/app/components/MindMap');
const loadTimeline = () => import('@/app/components/Timeline');
const loadQuizRunner = () => import('@/app/components/QuizRunner');
const FlashCard = dynamic(() => loadFlashCard().then((m) => m.FlashCard), { ssr: false });
const MindMap = dynamic(() => loadMindMap().then((m) => m.MindMap), { ssr: false });
const Timeline = dynamic(() => loadTimeline().then((m) => m.Timeline), { ssr: false });
const QuizRunner = dynamic(() => loadQuizRunner().then((m) => m.QuizRunner), { ssr: false });
const CourseCertificate = dynamic(() => import('./CourseCertificate').then((m) => m.CourseCertificate), {
  ssr: false,
});
const warmStudyTabs = () => {
  void loadFlashCard();
  void loadMindMap();
  void loadTimeline();
  void loadQuizRunner();
};

interface CoursePageClientProps {
  course: LearningPath;
  /** Every path's id and title for the switcher; the full paths stay on the server. */
  pathOptions: { id: string; title: string }[];
}

export function CoursePageClient({ course, pathOptions }: CoursePageClientProps) {
  const router = useRouter();
  const progress = useStudyProgress();

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    idle(warmStudyTabs);
  }, []);

  // Active tab in Course View
  const [activeTab, setActiveTab] = useState<
    'overview' | 'concepts' | 'flashcards' | 'mindmap' | 'timeline' | 'quiz' | 'revision'
  >('overview');

  // Flashcards state
  const [cardIndex, setCardIndex] = useState(0);
  const [deck, setDeck] = useState<FlashCardData[]>(course.flashcards);
  const [spacedMode, setSpacedMode] = useState(false);

  // Active selected lesson in overview
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    course.lessons[0]?.id || ''
  );

  // Course progress tracking via useStudyProgress
  const pathwayProgress = progress.getPathwayProgress(course.id);
  const completedSteps = pathwayProgress?.completedSteps ?? [];
  const completedCount = course.lessons.filter((lesson) => completedSteps.includes(lesson.id)).length;
  const isAllComplete = course.lessons.length > 0 && completedCount === course.lessons.length;

  const isLessonComplete = (lessonId: string) => completedSteps.includes(lessonId);

  const toggleLesson = (lessonId: string) => {
    const had = completedSteps.includes(lessonId);
    progress.togglePathwayStep(course.id, lessonId);
    if (!had) {
      const done = new Set(completedSteps);
      done.add(lessonId);
      if (course.lessons.every((lesson) => done.has(lesson.id))) {
        progress.completePathway(course.id);
      }
    }
  };

  // completePathway is a stable useCallback; taking it out of `progress` lets the hook rule see that.
  const { hydrated: progressHydrated, completePathway } = progress;
  useEffect(() => {
    if (!progressHydrated || !isAllComplete || pathwayProgress?.completedAt) return;
    completePathway(course.id);
  }, [progressHydrated, isAllComplete, pathwayProgress?.completedAt, course.id, completePathway]);

  const handleNextCard = () => {
    setCardIndex((prev) => (prev + 1) % deck.length);
  };

  const handlePreviousCard = () => {
    setCardIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const handleResetCards = () => {
    setCardIndex(0);
  };

  const handleShuffleCards = () => {
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCardIndex(0);
  };

  // ARIA tab keyboard pattern: roving focus, Arrow Left/Right and Home/End.
  const handleTabKeyDown = (event: React.KeyboardEvent, tab: typeof activeTab) => {
    const tabs: (typeof activeTab)[] = [
      'overview', 'concepts', 'flashcards', 'mindmap', 'timeline', 'quiz', 'revision',
    ];
    const current = tabs.indexOf(tab);
    let next = current;
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    const nextTab = tabs[next];
    setActiveTab(nextTab);
    requestAnimationFrame(() => document.getElementById(`tab-${nextTab}`)?.focus());
  };

  const activeLesson =
    course.lessons.find((l) => l.id === selectedLessonId) || course.lessons[0];

  return (
    <main className="apple-scope min-h-screen bg-dharma-bg text-dharma-text pb-20 selection:bg-saffron-200 selection:text-saffron-900">
      {/* ── Sacred Header Banner ────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-sanctuary-ink-deep via-sanctuary-panel to-stone-950 text-sanctuary-cream pt-8 pb-10 sm:pb-14 border-b border-saffron-900/40">
        <PalmLeafBorder className="absolute top-0 inset-x-0 opacity-25" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-saffron-500/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-36 bottom-0 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="max-w-content mx-auto px-4 sm:px-6 relative z-10">
          {/* Back to Hub Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7 text-footnote">
            <Link
              href="/learn/"
              className="focus-ring chrome-press group inline-flex min-h-[44px] items-center gap-1.5 text-saffron-300/90 hover:text-saffron-200"
            >
              <ArrowLeft className="w-4 h-4 motion-safe:transition-transform motion-safe:duration-base motion-safe:ease-spring motion-safe:group-hover:-translate-x-1" aria-hidden="true" />
              <span data-bi="en">Return to Learning Hub</span>
              <span data-bi="sep" aria-hidden="true">·</span>
              <span lang="hi" data-bi="hi" className="font-devanagari">ज्ञान पीठ</span>
            </Link>

            {/* Other Courses Switcher */}
            <div className="flex items-center gap-2 text-sanctuary-sand-muted">
              <span className="hidden sm:inline">Pathways:</span>
              <select
                value={course.id}
                onChange={(e) => router.push(`/learn/${e.target.value}/`)}
                className="min-h-[44px] max-w-[min(13rem,78vw)] rounded-field border border-white/15 bg-white/10 backdrop-blur-md px-3 py-2 text-footnote text-sanctuary-cream focus-ring"
                aria-label="Switch learning path"
              >
                {pathOptions.map((p) => (
                  <option key={p.id} value={p.id} className="bg-stone-900 text-stone-100">
                    {p.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-8">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2.5 mb-3 text-footnote">
                <span lang="sa" className="font-devanagari px-3 py-1 rounded-pill font-semibold bg-saffron-500/20 text-saffron-300 border border-saffron-400/30">
                  {course.difficultySanskrit}
                </span>
                <span className="text-sanctuary-sand flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-saffron-400" aria-hidden="true" />
                  {course.estimatedTime}
                </span>
                <span className="text-sanctuary-sand flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-saffron-400" aria-hidden="true" />
                  <span className="apple-stat">{course.lessons.length} structured lessons</span>
                </span>
              </div>

              {/* Title & Devanagari */}
              <p
                lang="sa"
                className="font-devanagari text-title-3 sm:text-title-2 leading-relaxed text-saffron-300 mb-2 font-semibold [overflow-wrap:anywhere]"
              >
                {course.titleSanskrit}
              </p>
              <h1 className="max-w-[20ch] text-large-title font-semibold text-white mb-4 [overflow-wrap:anywhere]">
                {course.title}
              </h1>
              <p className="text-callout sm:text-body text-sanctuary-sand max-w-[60ch] leading-relaxed mb-5">
                {course.subtitle}
              </p>

              {/* Compact progress cue before the long explanation on small screens. */}
              <div className="mb-7 max-w-xl" role="group" aria-label="Learning path completion">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-footnote font-semibold">
                  <span className="text-sanctuary-cream">
                    <span data-bi="en">Study progress</span>
                    <span data-bi="sep" aria-hidden="true"> · </span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">स्वाध्याय प्रगति</span>
                  </span>
                  <span className="tabular-nums apple-stat text-saffron-300">{completedCount} / {course.lessons.length} lessons</span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Lessons completed"
                  aria-valuemin={0}
                  aria-valuemax={course.lessons.length}
                  aria-valuenow={completedCount}
                  className="h-2 overflow-hidden rounded-pill bg-white/15 ring-1 ring-inset ring-white/10"
                >
                  <div
                    aria-hidden="true"
                    className="h-full rounded-pill bg-[image:var(--gradient-action)] motion-safe:transition-[width] motion-safe:duration-base motion-safe:ease-out-soft"
                    style={{ width: `${course.lessons.length ? (completedCount / course.lessons.length) * 100 : 0}%` }}
                  />
                </div>
              </div>

              {/* Mangalacharan / Invocatory Shloka */}
              <div className="rounded-card border border-saffron-400/25 bg-stone-950/55 backdrop-blur-md p-4 md:p-5 relative ring-1 ring-inset ring-white/10 shadow-raised">
                <div className="flex flex-wrap items-center gap-2 text-saffron-400 text-footnote font-semibold mb-2">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span><span data-bi="en">Invocatory Verse</span><span data-bi="sep" aria-hidden="true"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">मङ्गलाचरणम्</span></span>
                  <span className="text-sanctuary-sand-muted font-normal">
                    — {course.overview.mangalCharan.source}
                  </span>
                </div>
                <p
                  lang="sa"
                  className="font-devanagari text-callout md:text-body text-saffron-200 leading-relaxed mb-1"
                >
                  {course.overview.mangalCharan.sanskrit}
                </p>
                <p className="text-footnote text-sanctuary-sand-muted italic mb-2">
                  {course.overview.mangalCharan.transliteration}
                </p>
                <p className="text-footnote sm:text-subhead text-sanctuary-cream/90 leading-relaxed border-t border-white/10 pt-2">
                  &ldquo;{course.overview.mangalCharan.meaning}&rdquo;
                </p>
              </div>
            </div>

            {/* Right: Calm Progress & Course Summary Card */}
            <div
              data-theme="night"
              style={
                {
                  '--dharma-text': 'var(--sanctuary-cream)',
                  '--dharma-muted': 'var(--sanctuary-sand-muted)',
                } as CSSProperties
              }
              className="lg:col-span-4 min-w-0 rounded-card border border-white/15 bg-stone-900/65 backdrop-blur-xl p-5 shadow-lifted ring-1 ring-inset ring-white/10"
            >
              <span className="text-footnote font-semibold text-saffron-300 block mb-3">
                <span data-bi="en">Contemplative Progress</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">अध्ययन संस्थिति</span>
              </span>

              <CalmProgress
                completed={completedCount}
                total={course.lessons.length}
                variant="ring"
                size="md"
                label={course.titleSanskrit}
                className="mb-4"
              />

              <div className="space-y-2 text-footnote border-t border-white/10 pt-3">
                <div className="flex justify-between py-1">
                  <span className="text-sanctuary-sand-muted">Included Formats:</span>
                  <span className="text-sanctuary-cream font-semibold apple-stat">
                    {course.includedFormats.length} study modes
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-sanctuary-sand-muted">Key Concepts:</span>
                  <span className="text-sanctuary-cream font-semibold apple-stat">
                    {course.keyConcepts.length} linked axioms
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-sanctuary-sand-muted">Flashcards in Deck:</span>
                  <span className="text-sanctuary-cream font-semibold apple-stat">
                    {course.flashcards.length} cards
                  </span>
                </div>
              </div>

              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Reset progress for this pathway?')) {
                      course.lessons.forEach((l) => {
                        if (completedSteps.includes(l.id)) {
                          progress.togglePathwayStep(course.id, l.id);
                        }
                      });
                    }
                  }}
                  className="focus-ring chrome-press w-full mt-4 flex min-h-[44px] items-center justify-center gap-1.5 py-2 px-3 rounded-field text-footnote text-sanctuary-sand hover:text-saffron-300 hover:bg-white/10 border border-white/15"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Study Record</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {progress.hydrated && isAllComplete && (
        <CourseCertificate
          courseId={course.id}
          title={course.title}
          titleSanskrit={course.titleSanskrit}
          completedAt={pathwayProgress?.completedAt}
        />
      )}

      {/* ── Tabbed Navigation Bar ───────────────────────────────────────── */}
      <section className="sticky top-[52px] z-30 material-regular border-b border-separator">
        <div className="max-w-content mx-auto px-4 sm:px-6 overflow-x-auto scrollbar-none">
          <div
            role="tablist"
            aria-label="Course Sections"
            onPointerEnter={warmStudyTabs}
            onPointerDown={warmStudyTabs}
            onFocus={warmStudyTabs}
            className="flex items-center gap-1.5 py-2 min-w-max"
          >
            {[
              {
                id: 'overview' as const,
                label: 'Overview & Lessons',
                labelHi: 'पाठ्यक्रम',
                icon: <ListOrdered className="w-4 h-4" />,
              },
              {
                id: 'concepts' as const,
                label: 'Key Concepts',
                labelHi: 'मूल तत्त्व',
                icon: <Brain className="w-4 h-4" />,
              },
              {
                id: 'flashcards' as const,
                label: 'Flashcards',
                labelHi: 'स्मृति पत्र',
                icon: <BookOpen className="w-4 h-4" />,
              },
              {
                id: 'mindmap' as const,
                label: 'Mind Map',
                labelHi: 'ज्ञान मानचित्र',
                icon: <Layers className="w-4 h-4" />,
              },
              {
                id: 'timeline' as const,
                label: 'Timeline',
                labelHi: 'कालक्रम',
                icon: <Clock className="w-4 h-4" />,
              },
              {
                id: 'quiz' as const,
                label: 'Knowledge Check',
                labelHi: 'ज्ञान परीक्षा',
                icon: <Trophy className="w-4 h-4" />,
              },
              {
                id: 'revision' as const,
                label: 'Revision',
                labelHi: 'पुनरावृत्ति',
                icon: <RotateCcw className="w-4 h-4" />,
              },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, tab.id)}
                  className={`focus-ring chrome-press flex min-h-[44px] shrink-0 items-center gap-2 px-4 py-2 rounded-pill text-footnote md:text-subhead select-none ${
                    isActive
                      ? 'apple-pill font-semibold'
                      : 'text-label-primary hover:bg-fill-tertiary hover:text-tint font-medium'
                  }`}
                >
                  <span className={isActive ? 'text-on-tint' : 'text-tint'} aria-hidden="true">
                    {tab.icon}
                  </span>
                  <span data-bi="en">{tab.label}</span>
                  <span data-bi="sep" aria-hidden="true" className="hidden sm:inline opacity-60">·</span>
                  <span lang="hi" data-bi="hi" className="font-devanagari text-footnote opacity-85 hidden sm:inline">
                    {tab.labelHi}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Main Tab Content Panels ─────────────────────────────────────── */}
      <div className="max-w-content mx-auto px-4 sm:px-6 pt-8">
        {/* TAB 1: OVERVIEW & LESSONS */}
        {activeTab === 'overview' && (
          <div id="panel-overview" role="tabpanel" aria-labelledby="tab-overview" className="space-y-10">
            {/* Philosophical Premise */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="text-title-2 font-semibold text-label-primary mb-2">
                    Philosophical Objective & Scope
                  </h2>
                  <p className="text-subhead md:text-callout text-label-primary leading-relaxed">
                    {course.overview.philosophicalPremise}
                  </p>
                </div>

                <div
                  className="apple-card p-5"
                  style={{ '--chip': 'var(--hue-gold)' } as CSSProperties}
                >
                  <h3 className="font-semibold text-footnote text-tint mb-1.5">
                    Scholarly Lineage & Canonical Context
                  </h3>
                  <p className="text-footnote md:text-subhead text-label-secondary leading-relaxed">
                    {course.overview.scholarlyContext}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-footnote text-label-secondary mb-2.5">
                    <span data-bi="en">Core Learning Outcomes</span>
                    <span data-bi="sep" aria-hidden="true"> · </span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">प्राप्ति</span>
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-footnote md:text-subhead text-label-primary">
                    {course.overview.learningOutcomes.map((outcome, idx) => (
                      <li
                        key={idx}
                        className="apple-card flex items-start gap-2.5 rounded-field p-3"
                      >
                        <span className="text-tint font-bold mt-0.5" aria-hidden="true">✦</span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Study Method & Prerequisites Card */}
              <div
                className="lg:col-span-5 apple-card p-6 space-y-4"
                style={{ '--chip': 'var(--hue-saffron)' } as CSSProperties}
              >
                <div>
                  <span className="font-semibold text-footnote text-tint block mb-1">
                    <span data-bi="en">Contemplative Method</span>
                    <span data-bi="sep" aria-hidden="true"> · </span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">स्वाध्याय पद्धति</span>
                  </span>
                  <p className="text-footnote sm:text-subhead text-label-secondary leading-relaxed">
                    {course.overview.studyMethodology}
                  </p>
                </div>

                <div className="border-t border-separator pt-3">
                  <span className="font-semibold text-footnote text-tint block mb-1">
                    <span data-bi="en">Prerequisites</span>
                    <span data-bi="sep" aria-hidden="true"> · </span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">पूर्व पीठिका</span>
                  </span>
                  <p className="text-footnote sm:text-subhead text-label-secondary">
                    {course.overview.prerequisites}
                  </p>
                </div>

                <div className="border-t border-separator pt-3">
                  <span className="font-semibold text-footnote text-tint block mb-1">
                    Primary Objective
                  </span>
                  <p className="text-footnote sm:text-subhead text-label-primary leading-relaxed italic">
                    &ldquo;{course.learningObjective}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <ManuscriptDivider label="Structured Lessons" labelSanskrit="पाठ्यक्रम सोपान" ornament="lotus" />

            {/* Interactive Lesson List */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-title-3 font-semibold text-label-primary">
                    Lessons in this Pathway ({course.lessons.length})
                  </h3>
                  <p className="text-footnote text-label-secondary">
                    Toggle completion as you read. Open any lesson to review key verses and concepts.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      course.lessons.forEach((l) => {
                        if (!completedSteps.includes(l.id)) {
                          progress.togglePathwayStep(course.id, l.id);
                        }
                      });
                    }}
                    className="focus-ring apple-pill apple-pill-tinted chrome-press min-h-[44px] px-4 py-2 text-footnote font-semibold"
                  >
                    Mark All Completed
                  </button>
                </div>
              </div>

              <div className="space-y-3.5">
                {course.lessons.map((lesson) => {
                  const done = isLessonComplete(lesson.id);
                  const isSelected = selectedLessonId === lesson.id;

                  return (
                    <div
                      key={lesson.id}
                      style={{ '--chip': done ? 'var(--hue-tulsi)' : 'var(--hue-saffron)' } as CSSProperties}
                      className={`apple-card overflow-hidden transition-shadow duration-fast ${
                        isSelected && !done ? 'ring-1 ring-inset ring-tint/45' : ''
                      }`}
                    >
                      <div className="p-4 md:p-5">
                        <div className="flex items-start gap-3.5">
                          {/* Completion Toggle + Editorial Lesson Index */}
                          <div className="flex flex-col items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleLesson(lesson.id)}
                              className="focus-ring chrome-press flex h-11 w-11 items-center justify-center rounded-pill border border-separator bg-fill-quaternary hover:border-tint/45"
                              title={done ? 'Mark as incomplete' : 'Mark as complete'}
                              aria-label={`Mark lesson ${lesson.order} as ${done ? 'incomplete' : 'complete'}`}
                            >
                              {done ? (
                                <CheckCircle2 className="w-5 h-5 text-[color:var(--hue-tulsi)]" />
                              ) : (
                                <Circle className="w-5 h-5 text-label-tertiary hover:text-tint transition-colors duration-fast" />
                              )}
                            </button>
                            <span
                              aria-hidden="true"
                              className="apple-stat rounded-chip bg-fill-tertiary px-2 py-0.5 text-footnote font-semibold text-label-secondary"
                            >
                              {String(lesson.order).padStart(2, '0')}
                            </span>
                          </div>

                          {/* Lesson Information */}
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-footnote font-semibold text-tint">
                                  Lesson {lesson.order}
                                </span>
                                {lesson.titleSanskrit && (
                                  <span
                                    lang="sa"
                                    className="font-devanagari text-footnote text-label-secondary"
                                  >
                                    • {lesson.titleSanskrit}
                                  </span>
                                )}
                              </div>
                              <span className="text-footnote text-label-secondary flex items-center gap-1 apple-stat">
                                <Clock className="w-3.5 h-3.5 text-tint" aria-hidden="true" />
                                {lesson.estimatedMinutes} mins
                              </span>
                            </div>

                            <h4 className="text-callout sm:text-title-3 font-semibold text-label-primary mb-1 [overflow-wrap:anywhere]">
                              {lesson.title}
                            </h4>
                            <p className="text-footnote md:text-subhead text-label-secondary leading-relaxed mb-3">
                              {lesson.description}
                            </p>

                            {/* Key Verse Quote (if provided) */}
                            {lesson.keyVerse && (
                              <div className="my-3 p-3.5 rounded-field bg-fill-quaternary border border-separator">
                                <p
                                  lang="sa"
                                  className="font-devanagari text-subhead md:text-callout text-label-primary font-semibold mb-1"
                                >
                                  {lesson.keyVerse.sanskrit}
                                </p>
                                <p className="text-footnote sm:text-subhead text-label-secondary italic mb-1">
                                  &ldquo;{lesson.keyVerse.translation}&rdquo;
                                </p>
                                <span className="text-footnote text-label-tertiary">
                                  — {lesson.keyVerse.reference}
                                </span>
                              </div>
                            )}

                            {/* Concepts & Action Links */}
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-separator text-footnote">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-footnote text-label-tertiary">
                                  Focus:
                                </span>
                                {lesson.conceptsCovered.map((c, i) => (
                                  <span
                                    key={i}
                                    className="px-2.5 py-0.5 rounded-chip bg-fill-tertiary border border-separator text-label-secondary text-footnote"
                                  >
                                    {c}
                                  </span>
                                ))}
                              </div>

                              <Link
                                href={lesson.scriptureHref}
                                className="focus-ring apple-pill apple-pill-tinted chrome-press chevron-nudge min-h-[44px] px-4 py-2 text-footnote font-semibold"
                              >
                                <span>Study in Scripture Reader</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: KEY CONCEPTS & RELATED SCRIPTURES */}
        {activeTab === 'concepts' && (
          <div id="panel-concepts" role="tabpanel" aria-labelledby="tab-concepts" className="space-y-10">
            {/* Interactive Concept Relationship Graph */}
            <ConceptRelationshipGraph
              concepts={course.keyConcepts}
              title={`Concept Relationships: ${course.title}`}
            />

            <ManuscriptDivider label="Canonical Scriptures" labelSanskrit="सम्बद्ध शास्त्र" ornament="om" />

            {/* Related Scriptures Shelf */}
            <div>
              <div className="mb-4">
                <h3 className="text-title-3 font-semibold text-label-primary">
                  Primary Textual Sources
                </h3>
                <p className="text-footnote text-label-secondary">
                  These authoritative scriptures form the textual foundation of this learning path. Read their full Sanskrit verses in Dharma Granth.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {course.relatedScriptures.map((scrip, idx) => (
                  <div
                    key={scrip.id}
                    style={{ '--chip': idx % 2 === 0 ? 'var(--hue-peacock)' : 'var(--hue-indigo)' } as CSSProperties}
                    className="apple-card p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <p
                            lang="sa"
                            className="font-devanagari text-subhead text-tint font-semibold"
                          >
                            {scrip.titleSanskrit}
                          </p>
                          <h4 className="text-title-3 font-semibold text-label-primary">
                            {scrip.title}
                          </h4>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-pill text-footnote font-semibold bg-fill-tertiary border border-separator text-label-secondary shrink-0">
                          {scrip.category}
                        </span>
                      </div>

                      <p className="text-footnote md:text-subhead text-label-secondary leading-relaxed mb-4">
                        {scrip.description}
                      </p>

                      {scrip.sampleVerse && (
                        <div className="p-3.5 rounded-field bg-fill-quaternary border border-separator mb-4">
                          <p
                            lang="sa"
                            className="font-devanagari text-subhead md:text-callout text-label-primary mb-1"
                          >
                            {scrip.sampleVerse.sanskrit}
                          </p>
                          <p className="text-footnote sm:text-subhead text-label-secondary italic">
                            &ldquo;{scrip.sampleVerse.translation}&rdquo;
                          </p>
                          <span className="text-footnote text-label-tertiary mt-1 block">
                            — {scrip.sampleVerse.reference}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-separator flex flex-wrap items-center justify-between gap-2 text-footnote">
                      <span className="text-label-secondary apple-stat">
                        {scrip.totalChapters} Chapters • {scrip.totalVerses} Verses
                      </span>
                      <Link
                        href={scrip.href}
                        className="focus-ring apple-pill apple-pill-tinted chrome-press chevron-nudge min-h-[44px] px-4 py-2 text-footnote font-semibold"
                      >
                        <span>Open Scripture</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FLASHCARDS */}
        {activeTab === 'flashcards' && (
          <div id="panel-flashcards" role="tabpanel" aria-labelledby="tab-flashcards" className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-separator pb-3">
              <div>
                <h3 className="text-title-3 font-semibold text-label-primary">
                  Sacred Recall Flashcards ({deck.length} cards)
                </h3>
                <p className="text-footnote text-label-secondary">
                  Flip to inspect Sanskrit verses, transliterations, and core philosophical teachings.
                </p>
              </div>

              {/* Accessible Keyboard Controls Banner */}
              <div className="flex flex-wrap items-center gap-2 text-footnote text-label-secondary bg-fill-quaternary px-3.5 py-2 rounded-field border border-separator">
                <span className="font-semibold text-tint">Controls:</span>
                <span>[Space] / [Enter] Flip</span>
                <span aria-hidden="true">•</span>
                <span>[←] [→] Navigate</span>
                <span aria-hidden="true">•</span>
                <span>[S] Shuffle</span>
              </div>
            </div>

            {deck.length > 0 ? (
              <div className="py-4">
                <FlashCard
                  data={deck[cardIndex]}
                  currentIndex={cardIndex}
                  total={deck.length}
                  onNext={handleNextCard}
                  onPrevious={handlePreviousCard}
                  onReset={handleResetCards}
                  onShuffle={handleShuffleCards}
                  spacedRepetitionMode={spacedMode}
                />
              </div>
            ) : (
              <p className="text-center py-12 text-label-secondary">Flashcards for this path are not ready yet.</p>
            )}
          </div>
        )}

        {/* TAB 4: MIND MAP */}
        {activeTab === 'mindmap' && (
          <div id="panel-mindmap" role="tabpanel" aria-labelledby="tab-mindmap" className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-separator pb-3">
              <div>
                <h3 className="text-title-3 font-semibold text-label-primary">
                  Hierarchical Philosophical Mind Map
                </h3>
                <p className="text-footnote text-label-secondary">
                  Explore how concepts, texts, and practices interconnect in this tradition.
                </p>
              </div>
            </div>

            <div className="apple-card p-4 sm:p-5">
              <MindMap data={course.mindmap} />
            </div>
          </div>
        )}

        {/* TAB 5: TIMELINE */}
        {activeTab === 'timeline' && (
          <div id="panel-timeline" role="tabpanel" aria-labelledby="tab-timeline" className="space-y-6">
            <div className="border-b border-separator pb-3">
              <h3 className="text-title-3 font-semibold text-label-primary">
                Chronological & Narrative Lineage
              </h3>
              <p className="text-footnote text-label-secondary">
                Milestones across traditional epochs, textual revelations, and saintly lineages.
              </p>
            </div>

            <div className="apple-card p-6">
              <Timeline events={course.timeline} />
            </div>
          </div>
        )}

        {/* TAB 6: KNOWLEDGE CHECK */}
        {activeTab === 'quiz' && (
          <div id="panel-quiz" role="tabpanel" aria-labelledby="tab-quiz" className="space-y-6">
            <div className="border-b border-separator pb-3">
              <h3 className="text-title-3 font-semibold text-label-primary">
                <span data-bi="en">Knowledge Check</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">ज्ञान परीक्षा</span>
              </h3>
              <p className="text-footnote text-label-secondary">
                Review your comprehension with instantaneous scholarly citations and explanations.
              </p>
            </div>

            <div className="apple-card p-6 max-w-3xl mx-auto">
              <QuizRunner
                quiz={course.quiz}
                onComplete={(score, total) => {
                  progress.recordQuizResult(course.quiz.id, score, total);
                }}
              />
            </div>
          </div>
        )}

        {/* TAB 7: REVISION RECOMMENDATIONS */}
        {activeTab === 'revision' && (
          <div id="panel-revision" role="tabpanel" aria-labelledby="tab-revision" className="space-y-8">
            <div className="border-b border-separator pb-3">
              <h3 className="text-title-3 font-semibold text-label-primary">
                <span data-bi="en">Spaced Revision &amp; Contemplation Guide</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">मनन एवं निदिध्यासन</span>
              </h3>
              <p className="text-footnote text-label-secondary">
                Classical Indian study (Svādhyāya) emphasizes three stages: Śravaṇa (listening/reading), Manana (reflective pondering), and Nididhyāsana (deep meditative absorption).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contemplative Meditation Prompt */}
              <div
                className="apple-card p-6"
                style={{ '--chip': 'var(--hue-saffron)' } as CSSProperties}
              >
                <span className="text-footnote font-semibold text-tint block mb-1.5">
                  <span data-bi="en">Today&apos;s Contemplative Focus</span>
                  <span data-bi="sep" aria-hidden="true"> · </span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">निदिध्यासन सूत्र</span>
                </span>
                <p
                  lang="sa"
                  className="font-devanagari text-title-3 text-label-primary font-semibold mb-2"
                >
                  {course.revisionRecommendations.contemplativeReflection.sanskritFocus}
                </p>
                <h4 className="text-callout font-semibold text-label-primary mb-2">
                  {course.revisionRecommendations.contemplativeReflection.title}
                </h4>
                <p className="text-footnote md:text-subhead text-label-secondary leading-relaxed mb-4">
                  {course.revisionRecommendations.contemplativeReflection.prompt}
                </p>
                <div className="p-3.5 rounded-field bg-fill-quaternary border border-separator text-footnote sm:text-subhead text-label-primary">
                  <span className="font-semibold text-tint">
                    Practical Application:
                  </span>{' '}
                  {course.revisionRecommendations.contemplativeReflection.practicalApplication}
                </div>
              </div>

              {/* Recommended Study Cadence & Recall Checklist */}
              <div className="space-y-6">
                <div
                  className="apple-card p-6"
                  style={{ '--chip': 'var(--hue-peacock)' } as CSSProperties}
                >
                  <h4 className="font-semibold text-subhead text-label-primary mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-tint" aria-hidden="true" />
                    <span>Recommended Rhythm</span>
                  </h4>
                  <p className="text-footnote text-label-secondary mb-3">
                    {course.revisionRecommendations.cadence}
                  </p>
                  <div className="space-y-2 text-footnote">
                    <span className="font-semibold text-label-primary block">
                      Recommended for review today:
                    </span>
                    {course.revisionRecommendations.recommendedReviewToday.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 p-2.5 rounded-field bg-fill-quaternary border border-separator text-label-primary"
                      >
                        <span className="text-tint" aria-hidden="true">•</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Active Recall Checklist */}
                <div
                  className="apple-card p-6"
                  style={{ '--chip': 'var(--hue-indigo)' } as CSSProperties}
                >
                  <h4 className="font-semibold text-subhead text-label-primary mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-tint" aria-hidden="true" />
                    <span>Active Recall Self-Assessment</span>
                  </h4>
                  <p className="text-footnote text-label-secondary mb-3">
                    Without looking at notes, can you answer these foundational questions?
                  </p>
                  <ul className="space-y-2 text-footnote">
                    {course.revisionRecommendations.activeRecallChecklist.map((question, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 p-2.5 rounded-field bg-fill-quaternary border border-separator text-label-primary"
                      >
                        <span className="text-tint font-semibold apple-stat">{i + 1}.</span>
                        <span>{question}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Core Verses to Memorize */}
            <div>
              <h4 className="font-semibold text-title-3 text-label-primary mb-3">
                <span data-bi="en">Core Verses to Memorize</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">कण्ठस्थ श्लोक</span>
              </h4>
              <div className="space-y-3">
                {course.revisionRecommendations.coreVersesToMemorize.map((v, idx) => (
                  <div
                    key={idx}
                    style={{ '--chip': idx % 2 === 0 ? 'var(--hue-gold)' : 'var(--hue-lotus)' } as CSSProperties}
                    className="apple-card p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-footnote font-semibold text-tint">
                        {v.reference}
                      </span>
                      <span className="text-footnote text-label-secondary italic">
                        {v.philosophicalKey}
                      </span>
                    </div>
                    <p
                      lang="sa"
                      className="font-devanagari text-callout md:text-title-3 text-label-primary font-semibold mb-1"
                    >
                      {v.sanskrit}
                    </p>
                    <p className="text-footnote text-label-secondary italic mb-2">
                      {v.transliteration}
                    </p>
                    <p className="text-footnote md:text-subhead text-label-primary leading-relaxed">
                      &ldquo;{v.translation}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
