'use client';

import dynamic from 'next/dynamic';
import { retryImport } from '@/lib/retry-import';
import { PageHeader } from '@/app/components/apple/PageHeader';
import { PageCover } from '@/app/components/PagePhoto';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { PracticeOpening } from './PracticeOpening';
import { PracticeSubNav } from '@/app/components/practice/PracticeSubNav';
import { ObservanceNotice } from '@/app/components/puja/ObservanceNotice';

const TodayVerseCard = dynamic(() => retryImport(() => import('@/app/components/home/TodayVerseCard').then((m) => m.TodayVerseCard)));
const NityaPrarthana = dynamic(() => retryImport(() => import('@/app/components/practice/NityaPrarthana').then((m) => m.NityaPrarthana)));
const JapaMala = dynamic(() => retryImport(() => import('@/app/components/practice/JapaMala').then((m) => m.JapaMala)));
const MeditationTimer = dynamic(() => retryImport(() => import('@/app/components/practice/MeditationTimer').then((m) => m.MeditationTimer)));
const PranayamaPacer = dynamic(() => retryImport(() => import('@/app/components/practice/PranayamaPacer').then((m) => m.PranayamaPacer)));
const DailyBhava = dynamic(() => retryImport(() => import('@/app/components/practice/DailyBhava').then((m) => m.DailyBhava)));
const SandhyaKala = dynamic(() => retryImport(() => import('@/app/components/practice/SandhyaKala').then((m) => m.SandhyaKala)));
const GuidedSadhanaSessionWidget = dynamic(() =>
  retryImport(() => import('@/app/components/practice/GuidedSadhanaSessionWidget').then((m) => m.GuidedSadhanaSessionWidget)),
);

/**
 * Streamlined, calm daily spiritual practice (साधना) sanctuary:
 * - Pure 108 Japa Mala counter with bead feedback
 * - Quiet meditation timer
 * - Rhythmic pranayama breath pacer
 * - Private, local-first on this device with zero tracking
 */

const TOOLS = [
  { id: 'japa', label: 'जप माला', sub: '108 Japa counter' },
  { id: 'meditation', label: 'ध्यान साधना', sub: 'Meditation timer' },
  { id: 'pranayama', label: 'प्राणायाम', sub: 'Breath pacer' },
  { id: 'prayers', label: 'नित्य प्रार्थना', sub: 'Daily prayers' },
  { id: 'verse', label: 'दैनिक श्लोक', sub: 'Daily verse' },
] as const;

type ToolId = (typeof TOOLS)[number]['id'];

/** The tools that sit in the two-column card grid (the daily verse sits above it). */
const GRID_TOOLS: ToolId[] = ['japa', 'meditation', 'pranayama', 'prayers'];

const DEFAULT_ENABLED: Record<ToolId, boolean> = {
  japa: true,
  meditation: true,
  pranayama: true,
  prayers: true,
  verse: false,
};

const TOOL_GROUPS: Array<{
  id: string;
  title: string;
  titleHi: string;
  toolIds: ToolId[];
}> = [
  { id: 'dhyana', title: 'Japa & Meditation', titleHi: 'जप, ध्यान व प्राण', toolIds: ['japa', 'meditation', 'pranayama'] },
  { id: 'svadhyaya', title: 'Prayers & Svadhyaya', titleHi: 'प्रार्थना व स्वाध्याय', toolIds: ['prayers', 'verse'] },
];

export function PracticeDashboard() {
  const [enabled, setEnabled] = useLocalStorage<Record<ToolId, boolean>>(
    'dharma.practice.tools',
    DEFAULT_ENABLED,
  );

  function toggle(id: ToolId) {
    setEnabled((prev) => ({ ...prev, [id]: prev[id] === false }));
  }

  const on = (id: ToolId) => enabled[id] !== false;

  return (
    <main data-deva-labels className="apple-scope min-h-screen bg-dharma-bg pb-16 text-dharma-text">
      <PageHeader
        eyebrow="Sadhana"
        eyebrowHi="साधना"
        title="Daily practice"
        cover={<PageCover photo="deity-dattatreya" />}
        titleHi="शान्त मन, पवित्र अभ्यास"
        lead={
          <p>
            <span data-bi="en">108-bead japa counter, quiet meditation and sacred pranayama.</span>{' '}
            <span lang="hi" data-bi="hi" className="font-devanagari">108 मनका जप, शान्त ध्यान व प्राणायाम।</span>
          </p>
        }
      >
      </PageHeader>

      <div className="mx-auto max-w-content space-y-10 px-gutter pt-8">
        <PracticeSubNav />
        <ObservanceNotice className="-mb-4" />
        {/* Today's sadhana, large, beside the reader's own spaces: Gita Sankalpa, Saved verses, Journal */}
        <nav aria-label="Today and your practice spaces">
          <PracticeOpening active={on} />
        </nav>

        <SandhyaKala />

        <DailyBhava />

        <GuidedSadhanaSessionWidget />

        {/* If PIN is set and dashboard is locked, hide private practices */}
            {/* Streamlined Tool Picker */}
            <section
              aria-labelledby="practice-tools-heading"
              className="apple-card min-w-0 rounded-card p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-separator/70 pb-4">
                <div className="min-w-0">
                  <h2 id="practice-tools-heading" className="text-title-2 font-semibold text-dharma-text">
                    <span data-bi="en">Core practices</span>{' '}
                    <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari text-callout font-normal text-dharma-muted sm:text-title-3">दैनिक साधन</span>
                  </h2>
                  <p className="mt-1 text-subhead text-dharma-muted">
                    <span data-bi="en">Choose which practices to keep active.</span>{' '}
                    <span lang="hi" data-bi="hi" className="font-devanagari">आवश्यकतानुसार साधन सक्रिय करें।</span>
                  </p>
                </div>
                <span aria-hidden="true" className="section-rule mt-0 hidden sm:block" />
              </div>
              <div className="mt-5 grid gap-6 sm:grid-cols-2 sm:gap-8">
                {TOOL_GROUPS.map((group, idx) => (
                  <fieldset
                    key={group.id}
                    className={`min-w-0 ${idx > 0 ? 'border-t border-separator/60 pt-5 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0' : ''}`}
                  >
                    <legend className="mb-3 text-footnote font-medium text-label-secondary">
                      <span data-bi="en">{group.title}</span> <span data-bi="sep" aria-hidden="true">· </span><span lang="hi" data-bi="hi" className="font-devanagari">{group.titleHi}</span>
                    </legend>
                    <div className="flex flex-wrap gap-2.5">
                      {group.toolIds.map((toolId) => {
                        const tool = TOOLS.find((item) => item.id === toolId);
                        if (!tool) return null;
                        const active = on(tool.id);
                        return (
                          <button
                            key={tool.id}
                            type="button"
                            onClick={() => toggle(tool.id)}
                            aria-pressed={active}
                            className={`practice-tool-chip chrome-press group inline-flex min-h-[44px] items-center gap-2 rounded-pill py-1.5 pl-2.5 pr-4 text-footnote sm:text-subhead motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dharma-saffron focus-visible:ring-offset-2 ${
                              active
                                ? 'practice-tool-chip-on bg-dharma-saffron text-on-tint font-medium'
                                : 'glass-pill border border-separator/80 text-label-primary hover:border-tint/50'
                            }`}
                          >
                            {/* Toggle indicator: an empty ring when off, a filled tick when on. */}
                            <span
                              aria-hidden="true"
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-pill transition-colors duration-standard ease-standard motion-reduce:transition-none ${
                                active
                                  ? 'bg-white/25 dark:bg-black/15'
                                  : 'ring-1 ring-inset ring-label-tertiary/50 group-hover:ring-tint'
                              }`}
                            >
                              <svg
                                viewBox="0 0 16 16"
                                className={`h-3.5 w-3.5 transition-all duration-standard ease-standard motion-reduce:transition-none ${active ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2.4}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M3.5 8.5l3 3 6-7" />
                              </svg>
                            </span>
                            <span>
                              <span data-bi="en">{tool.sub}</span>{' '}
                              <span lang="hi" data-bi="hi" className="font-devanagari">{tool.label}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}
              </div>
            </section>

            {/* Parent heading for the tool cards' h3s. */}
            <h2 className="sr-only"><span data-bi="en">Practice tools</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">साधन</span></h2>

            {/* Daily verse (if enabled) — unified with Homepage 3-step Sankalpa Bento */}
            {on('verse') && (
              <div id="practice-verse" className="scroll-mt-24">
                <TodayVerseCard />
              </div>
            )}

            {/* Core Practice Grid: Japa, Meditation, Pranayama, Daily Prayers */}
            <div className="reveal-grid grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
              {/* Each tool sits in a named cell, so a row of today's tile above can jump to it. */}
              {on('japa') && <div id="practice-japa" className="grid min-w-0 scroll-mt-24"><JapaMala /></div>}
              {on('meditation') && <div id="practice-meditation" className="grid min-w-0 scroll-mt-24"><MeditationTimer /></div>}
              {on('pranayama') && <div id="practice-pranayama" className="grid min-w-0 scroll-mt-24"><PranayamaPacer /></div>}
              {on('prayers') && <div id="practice-prayers" className="grid min-w-0 scroll-mt-24"><NityaPrarthana /></div>}
              {/* An odd number of tools leaves a hole beside the last card; offer the ones that are off instead. */}
              {GRID_TOOLS.filter(on).length % 2 === 1 && (() => {
                const off = TOOLS.filter((t) => GRID_TOOLS.includes(t.id) && !on(t.id));
                if (off.length === 0) return null;
                return (
                  <div className="hidden min-w-0 md:grid">
                    <div className="glass-card flex flex-col items-center justify-center gap-4 rounded-card border-2 border-dashed border-separator-strong/80 p-8 text-center">
                      <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-field border border-tint/20 bg-tint-fill text-title-2 text-tint shadow-hairline">+</span>
                      <p className="text-subhead font-semibold text-dharma-text">
                        <span data-bi="en">Add a practice</span>{' '}
                        <span lang="hi" data-bi="hi" className="mt-0.5 block font-devanagari text-footnote font-normal text-dharma-muted">एक और साधन जोड़ें</span>
                      </p>
                      <div className="flex flex-wrap justify-center gap-2.5 border-t border-separator/60 pt-4">
                        {off.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => toggle(t.id)}
                            className="apple-pill apple-pill-tinted chrome-press font-medium motion-reduce:transform-none motion-reduce:transition-none"
                          >
                            <span aria-hidden="true">+</span>
                            <span data-bi="en">{t.sub}</span>{' '}
                            <span lang="hi" data-bi="hi" className="font-devanagari">{t.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
      </div>
    </main>
  );
}
