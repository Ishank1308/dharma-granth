'use client';

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import Link from '@/app/components/SiteLink';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import type { CopilotAnswer } from '@/lib/copilot';
import { COPILOT_EXAMPLES } from '@/lib/copilot-examples';
import { matchQuestions, type QuestionMatch, type QuestionBankEntry } from '@/lib/granth-answers-match';
import { QuestionAnswerShareButton } from '@/app/components/share/QuestionAnswerShareButton';
import type { ShareExplanationSection } from '@/app/components/share/QuestionAnswerShareCard';
import { CREDENTIAL_KEYS } from '@/lib/own-data';

interface AskSlashCommand {
  id: string;
  slash: string;
  labelHi: string;
  labelEn: string;
  detailHi: string;
}

interface AskScriptureLens {
  id: 'all' | 'gita' | 'upanishad' | 'ramayana';
  token: string;
  labelHi: string;
  labelEn: string;
  matchRef: (text: string, href?: string) => boolean;
}

const ASK_COMMANDS: AskSlashCommand[] = [
  {
    id: 'studio',
    slash: '/manana',
    labelHi: 'त्रि-सोपान मनन स्टूडियो खोलें',
    labelEn: 'Open 3-Step Manana Studio',
    detailHi: 'श्लोक-दर्पण, 30-सेकंड मौन विराम व दैनिक संकल्प',
  },
  {
    id: 'random',
    slash: '/random',
    labelHi: 'कोई एक जीवन-प्रश्न चुनें',
    labelEn: 'Pick a Contemplative Question',
    detailHi: 'पुस्तकालय के 50 प्रश्नों में से एक प्रेरक जिज्ञासा',
  },
  {
    id: 'clear',
    slash: '/clear',
    labelHi: 'वर्तमान जिज्ञासा स्वच्छ करें',
    labelEn: 'Clear Current Question',
    detailHi: 'नया प्रश्न पूछने के लिए प्रपत्र रिक्त करें',
  },
];

const SCRIPTURE_LENSES: AskScriptureLens[] = [
  {
    id: 'all',
    token: '@all',
    labelHi: 'सभी शास्त्र',
    labelEn: 'All Scriptures',
    matchRef: () => true,
  },
  {
    id: 'gita',
    token: '@gita',
    labelHi: 'श्रीमद्भगवद्गीता',
    labelEn: 'Bhagavad Gita',
    matchRef: (t, h) => /गीता|gita/i.test(t) || Boolean(h?.includes('bhagavadgita')),
  },
  {
    id: 'upanishad',
    token: '@upanishad',
    labelHi: 'उपनिषद्',
    labelEn: 'Upanishads',
    matchRef: (t, h) =>
      /उपनिषद|upanishad|कठ|ईश|मुण्डक|माण्डूक्य|छान्दोग्य|बृहदारण्यक/i.test(t) ||
      Boolean(h && /(katha|ishavasya|mundaka|mandukya|chandogya|brihadaranyaka|taittiriya|prashna|shvetashvatara)/.test(h)),
  },
  {
    id: 'ramayana',
    token: '@manas',
    labelHi: 'रामायण व मानस',
    labelEn: 'Ramayana & Manas',
    matchRef: (t, h) =>
      /मानस|रामायण|ramcharitmanas|ramayana/i.test(t) ||
      Boolean(h && /(ramcharitmanas|ramayana)/.test(h)),
  },
];

const STUDIO_STAGES = [
  { num: '01', hi: 'शास्त्र-दर्पण', en: 'Scriptural Mirror' },
  { num: '02', hi: 'मौन व विवेक', en: 'Pause & Inquiry' },
  { num: '03', hi: 'आज का संकल्प', en: 'Daily Resolve' },
] as const;

// The answer engine carries the Wisdom for Life texts (about 500 KB gzip), so it loads when the
// reader first focuses the question box or asks, not with the page.
const loadCopilot = () => import('@/lib/copilot');

const MANANA_STORAGE_KEY = 'dharma.ask.manana.v1';

interface StoredMananaState {
  checked: number[];
  note: string;
}

/**
 * Full-page library guide. Every answer is assembled on the device from the library's own verses and
 * answer pages; nothing the reader types leaves the browser.
 */
export function AskDharmaClient({ questionBank = [] }: { questionBank?: QuestionBankEntry[] }) {
  const router = useRouter();
  const baseId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const studioTriggerRef = useRef<HTMLButtonElement>(null);
  const studioSectionRef = useRef<HTMLElement>(null);
  const stageTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [queryInput, setQueryInput] = useState('');
  const [asked, setAsked] = useState('');
  const [answer, setAnswer] = useState<CopilotAnswer | null>(null);
  // Only the latest question may fill the answer, even if an earlier one finishes loading later.
  const askSeq = useRef(0);
  const [matches, setMatches] = useState<QuestionMatch[] | null>(null);
  const [activeLens, setActiveLens] = useState<AskScriptureLens['id']>('all');
  const [popoverIndex, setPopoverIndex] = useState(-1);

  // Interactive 3-Step Dharma Manana Studio state
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioStage, setStudioStage] = useState<0 | 1 | 2>(0);
  const [pauseSeconds, setPauseSeconds] = useState(30);
  const [pauseRunning, setPauseRunning] = useState(false);
  const [timerStatus, setTimerStatus] = useState('');
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const [privateNote, setPrivateNote] = useState('');

  // This page once had an AI helper that kept the reader's own API key in the browser. Forget it.
  useEffect(() => {
    try {
      for (const key of CREDENTIAL_KEYS) window.localStorage.removeItem(key);
    } catch {
      // Storage can be unavailable (private mode); there is nothing to remove then.
    }
  }, []);

  // Load local-only Manana checklist & private reflection note
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(MANANA_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<StoredMananaState>;
      if (Array.isArray(parsed.checked)) {
        setCheckedSteps(parsed.checked.filter((n): n is number => typeof n === 'number'));
      }
      if (typeof parsed.note === 'string') {
        setPrivateNote(parsed.note);
      }
    } catch {
      // Ignore private-mode storage restrictions
    }
  }, []);

  // 30-second calm contemplation timer
  useEffect(() => {
    if (!pauseRunning) return undefined;
    const id = window.setInterval(() => {
      setPauseSeconds((prev) => {
        if (prev <= 1) {
          setPauseRunning(false);
          setTimerStatus('30 सेकंड मौन विराम पूर्ण हुआ · 30s contemplation complete');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [pauseRunning]);

  const persistManana = (nextChecked: number[], nextNote: string) => {
    try {
      if (nextChecked.length === 0 && !nextNote.trim()) {
        window.localStorage.removeItem(MANANA_STORAGE_KEY);
      } else {
        window.localStorage.setItem(
          MANANA_STORAGE_KEY,
          JSON.stringify({ checked: nextChecked, note: nextNote }),
        );
      }
    } catch {
      // Keep session state when storage is unavailable
    }
  };

  const toggleMananaCheck = (idx: number) => {
    const next = checkedSteps.includes(idx)
      ? checkedSteps.filter((i) => i !== idx)
      : [...checkedSteps, idx].sort((a, b) => a - b);
    setCheckedSteps(next);
    persistManana(next, privateNote);
  };

  const handleNoteChange = (val: string) => {
    setPrivateNote(val);
    persistManana(checkedSteps, val);
  };

  const extractLensFromQuery = (raw: string): { cleanText: string; lensId: AskScriptureLens['id'] | null } => {
    const m = raw.trim().match(/^@(all|gita|bg|गीता|upanishads?|उपनिषद्?|manas|ramayana|मानस|रामायण)(?=\s|$)\s*(.*)$/i);
    if (!m) return { cleanText: raw.trim(), lensId: null };
    const tag = m[1].toLowerCase();
    const rest = m[2].trim();
    if (tag === 'gita' || tag === 'bg' || tag === 'गीता') return { cleanText: rest, lensId: 'gita' };
    if (tag.startsWith('upanishad') || tag.startsWith('उपनिषद')) return { cleanText: rest, lensId: 'upanishad' };
    if (tag === 'manas' || tag === 'ramayana' || tag === 'मानस' || tag === 'रामायण') {
      return { cleanText: rest, lensId: 'ramayana' };
    }
    return { cleanText: rest, lensId: 'all' };
  };

  const closeStudio = () => {
    setStudioOpen(false);
    requestAnimationFrame(() => studioTriggerRef.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    if (!studioOpen) return undefined;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (!studioSectionRef.current?.contains(document.activeElement)) return;
      e.preventDefault();
      closeStudio();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [studioOpen]);

  const runSlashCommand = (cmdId: string) => {
    if (cmdId === 'studio') {
      setStudioOpen(true);
      setStudioStage(0);
      setQueryInput('');
      setPopoverIndex(-1);
      return;
    }
    if (cmdId === 'random') {
      const pool = questionBank.length > 0 ? questionBank.map((q) => q.questionHi) : COPILOT_EXAMPLES.map((e) => e.hi);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) ask(pick);
      return;
    }
    if (cmdId === 'clear') {
      askSeq.current++;
      setQueryInput('');
      setAsked('');
      setAnswer(null);
      setMatches(null);
      setPopoverIndex(-1);
    }
  };

  const ask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    if (trimmed.startsWith('/')) {
      const q = trimmed.slice(1).toLowerCase();
      const matchedCmd = ASK_COMMANDS.find(
        (c) => c.slash.slice(1).startsWith(q) || c.id.startsWith(q),
      );
      if (matchedCmd) {
        runSlashCommand(matchedCmd.id);
        return;
      }
    }

    const { cleanText, lensId } = extractLensFromQuery(trimmed);
    if (lensId) {
      setActiveLens(lensId);
      if (!cleanText) {
        setQueryInput('');
        setPopoverIndex(-1);
        inputRef.current?.focus();
        return;
      }
    }
    const effective = cleanText || COPILOT_EXAMPLES[0]?.hi || 'कर्मयोग क्या है?';
    setQueryInput(effective);
    setAsked(effective);
    setPopoverIndex(-1);
    const seq = ++askSeq.current;
    const show = (answerFor?: (q: string) => CopilotAnswer) => {
      if (seq !== askSeq.current) return;
      setMatches(matchQuestions(effective, questionBank));
      setAnswer(answerFor ? answerFor(effective) : null);
    };
    loadCopilot().then((m) => show(m.answerQuestion), () => show());
  };

  const trimmedInput = queryInput.trim();
  const isSlashMode = trimmedInput.startsWith('/');
  const slashFilter = isSlashMode ? trimmedInput.slice(1).toLowerCase() : '';
  const visibleCommands = useMemo(() => {
    if (!isSlashMode) return [];
    if (!slashFilter) return ASK_COMMANDS;
    return ASK_COMMANDS.filter(
      (c) =>
        c.slash.toLowerCase().includes(slashFilter) ||
        c.labelHi.includes(slashFilter) ||
        c.labelEn.toLowerCase().includes(slashFilter),
    );
  }, [isSlashMode, slashFilter]);

  const isMentionMode = trimmedInput.startsWith('@') && !trimmedInput.includes(' ');
  const mentionFilter = isMentionMode ? trimmedInput.slice(1).toLowerCase() : '';
  const visibleLenses = useMemo(() => {
    if (!isMentionMode) return [];
    if (!mentionFilter) return SCRIPTURE_LENSES;
    return SCRIPTURE_LENSES.filter(
      (l) =>
        l.token.toLowerCase().includes(mentionFilter) ||
        l.id.includes(mentionFilter) ||
        l.labelEn.toLowerCase().includes(mentionFilter) ||
        l.labelHi.includes(mentionFilter),
    );
  }, [isMentionMode, mentionFilter]);

  const activePopover = isSlashMode && visibleCommands.length > 0
    ? 'slash'
    : isMentionMode && visibleLenses.length > 0
      ? 'mention'
      : null;
  const slashListId = `${baseId}-slash-list`;
  const mentionListId = `${baseId}-mention-list`;

  useEffect(() => {
    setPopoverIndex(-1);
  }, [queryInput]);

  const selectLensFromPopover = (lens: AskScriptureLens) => {
    setActiveLens(lens.id);
    setQueryInput('');
    setPopoverIndex(-1);
    inputRef.current?.focus();
  };

  const onInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (!activePopover) return;
    const count = activePopover === 'slash' ? visibleCommands.length : visibleLenses.length;
    if (count === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setPopoverIndex((i) => (i + 1) % count);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setPopoverIndex((i) => (i < 0 ? count - 1 : (i - 1 + count) % count));
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setQueryInput('');
      setPopoverIndex(-1);
    } else if (e.key === 'Tab' && !e.shiftKey && activePopover === 'mention') {
      e.preventDefault();
      const chosen = visibleLenses[popoverIndex >= 0 ? popoverIndex % count : 0];
      if (chosen) selectLensFromPopover(chosen);
    } else if (e.key === 'Enter') {
      if (activePopover === 'slash') {
        e.preventDefault();
        const chosen = visibleCommands[popoverIndex >= 0 ? popoverIndex % count : 0];
        if (chosen) runSlashCommand(chosen.id);
      } else if (activePopover === 'mention') {
        e.preventDefault();
        const chosen = visibleLenses[popoverIndex >= 0 ? popoverIndex % count : 0];
        if (chosen) selectLensFromPopover(chosen);
      }
    }
  };

  const handleStageKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = STUDIO_STAGES.length - 1;
    let next: number;
    if (e.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    else if (e.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;
    e.preventDefault();
    setStudioStage(next as 0 | 1 | 2);
    stageTabRefs.current[next]?.focus();
  };
  const currentLensObj = SCRIPTURE_LENSES.find((l) => l.id === activeLens) ?? SCRIPTURE_LENSES[0];

  const scopedVerses = useMemo(() => {
    if (!answer?.verses) return [];
    if (activeLens === 'all') return answer.verses;
    const filtered = answer.verses.filter((v) =>
      currentLensObj.matchRef(`${v.refHi} ${v.refEn}`, v.href),
    );
    return filtered.length > 0 ? filtered : answer.verses;
  }, [answer, activeLens, currentLensObj]);

  const topMatch = matches && matches.length > 0 ? matches[0].entry : null;
  const studioResolves = useMemo(() => {
    const items: string[] = [];
    if (answer?.dailyHi) items.push(answer.dailyHi);
    items.push('प्रतिक्रिया देने से पूर्व 3 शांत श्वास लेकर अपने साक्षी भाव में ठहरें।');
    items.push('आज के एक कर्तव्य को फल की आसक्ति से मुक्त होकर पूर्ण निष्ठा से निभाएँ।');
    return items.slice(0, 3);
  }, [answer?.dailyHi]);

  const pauseRingR = 30;
  const pauseRingC = 2 * Math.PI * pauseRingR;
  const pauseDashOffset = pauseRingC * (pauseSeconds / 30);

  return (
    <div className="grid gap-8">
      <form
        style={{ '--chip': 'var(--hue-saffron)' } as CSSProperties}
        className="apple-card grid grid-cols-1 gap-4 p-5 sm:p-7"
        onSubmit={(event) => {
          event.preventDefault();
          ask(queryInput);
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="ask-dharma-q" className="text-subhead font-semibold text-label-primary">
            <span data-bi="en">Write your question</span>
            <span data-bi="sep"> · </span>
            <span lang="hi" data-bi="hi" className="font-devanagari">अपना प्रश्न लिखें</span>
          </label>
          <span className="text-footnote text-label-secondary font-mono">
            <kbd className="rounded-chip border border-separator bg-fill-quaternary px-1.5 py-0.5 text-caption">/</kbd>{' '}
            <span lang="hi" className="font-devanagari text-footnote">क्रियाएँ</span> ·{' '}
            <kbd className="rounded-chip border border-separator bg-fill-quaternary px-1.5 py-0.5 text-caption">@</kbd>{' '}
            <span lang="hi" className="font-devanagari text-footnote">शास्त्र-चयन</span>
          </span>
        </div>

        {/* @ Scripture Lens Selector Strip */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="शास्त्र परिप्रेक्ष्य · Scripture scope">
          <span className="mr-1 text-footnote font-semibold text-label-secondary">
            <Compass className="mr-1 inline h-3.5 w-3.5 text-tint" aria-hidden="true" />
            <span lang="hi" data-bi="hi" className="font-devanagari">शास्त्र दृष्टि:</span>
            <span data-bi="en-only">Scope:</span>
          </span>
          {SCRIPTURE_LENSES.map((lens) => {
            const selected = activeLens === lens.id;
            return (
              <button
                key={lens.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveLens(lens.id)}
                className={
                  selected
                    ? 'focus-ring apple-pill chrome-press min-h-tap px-3.5 text-footnote font-semibold'
                    : 'focus-ring glass-pill chrome-press inline-flex min-h-tap items-center gap-1.5 rounded-pill border px-3.5 text-footnote font-medium text-label-primary hover:border-tint/45 hover:text-tint'
                }
              >
                <span className="font-mono text-caption opacity-80">{lens.token}</span>
                <span lang="hi" data-bi="hi" className="font-devanagari">{lens.labelHi}</span>
                <span data-bi="en-only">{lens.labelEn}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            ref={inputRef}
            id="ask-dharma-q"
            value={queryInput}
            onChange={(event) => setQueryInput(event.target.value)}
            onFocus={() => void loadCopilot().catch(() => {})}
            onKeyDown={onInputKeyDown}
            placeholder="उदाहरण: क्रोध कैसे संभालें? · /manana · @gita कर्तव्य"
            lang="hi"
            role="combobox"
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-expanded={activePopover !== null}
            aria-controls={
              activePopover === 'slash'
                ? slashListId
                : activePopover === 'mention'
                  ? mentionListId
                  : undefined
            }
            aria-activedescendant={
              popoverIndex >= 0 && activePopover
                ? `ask-${activePopover}-opt-${popoverIndex}`
                : undefined
            }
            className="apple-field focus-ring"
          />
          <button type="submit" className="apple-pill chrome-press shrink-0 min-h-tap">
            <span lang="hi" data-bi="hi">उत्तर देखें</span>
            <span data-bi="en-only">See answer</span>
          </button>
        </div>

        {/* Inline Slash Command Menu (Antigravity '/' UX) */}
        {isSlashMode && visibleCommands.length > 0 && (
          <div
            role="region"
            aria-label="त्वरित निर्देश · Quick commands"
            className="material-regular rounded-card border border-separator p-3 space-y-2"
          >
            <div className="flex items-center justify-between px-2 text-footnote font-semibold text-tint">
              <span>
                <span data-bi="en">Slash Commands</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">त्वरित निर्देश</span>
              </span>
              <span className="font-mono text-caption text-label-secondary">↑↓ · Enter</span>
            </div>
            <div id={slashListId} role="listbox" aria-label="Slash commands" className="grid gap-2 sm:grid-cols-2">
              {visibleCommands.map((cmd, idx) => {
                const highlighted = popoverIndex >= 0 && idx === popoverIndex % visibleCommands.length;
                return (
                <button
                  key={cmd.id}
                  id={`ask-slash-opt-${idx}`}
                  type="button"
                  role="option"
                  aria-selected={highlighted}
                  onClick={() => runSlashCommand(cmd.id)}
                  onMouseMove={() => {
                    if (popoverIndex !== idx) setPopoverIndex(idx);
                  }}
                  className={`focus-ring chrome-press flex min-h-tap items-center justify-between gap-2 rounded-field border px-3.5 py-2.5 text-left transition-colors duration-fast ${
                    highlighted
                      ? 'border-tint bg-tint-fill ring-1 ring-tint/30'
                      : 'glass-pill hover:border-tint/45'
                  }`}
                >
                  <span className="min-w-0">
                    <span lang="hi" className="block truncate font-devanagari text-subhead font-semibold text-label-primary">
                      {cmd.labelHi}
                    </span>
                    <span lang="hi" className="block truncate font-devanagari text-footnote text-label-secondary">
                      {cmd.detailHi}
                    </span>
                  </span>
                  <code className="shrink-0 rounded-chip border border-separator bg-fill-quaternary px-2 py-0.5 font-mono text-caption text-tint">
                    {cmd.slash}
                  </code>
                </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Inline '@' Scripture Mention Autocomplete */}
        {isMentionMode && (
          <div
            role="region"
            aria-label="शास्त्र चुनें · Select scripture lens"
            className="material-regular rounded-card border border-separator p-3 space-y-2"
          >
            <div className="flex items-center justify-between px-1 text-footnote font-semibold text-label-secondary">
              <span lang="hi" className="font-devanagari">शास्त्र चुनें:</span>
              <span className="font-mono text-caption">↑↓ · Tab / Enter</span>
            </div>
            {visibleLenses.length === 0 ? (
              <p className="px-1 text-footnote text-label-secondary">
                <span lang="hi" className="font-devanagari">कोई मेल नहीं — </span>
                <code className="text-tint">@gita</code>,{' '}
                <code className="text-tint">@upanishad</code>,{' '}
                <code className="text-tint">@manas</code>
              </p>
            ) : (
              <div id={mentionListId} role="listbox" aria-label="Scripture scope options" className="flex flex-wrap items-center gap-2">
                {visibleLenses.map((lens, idx) => {
                  const highlighted = popoverIndex >= 0 && idx === popoverIndex % visibleLenses.length;
                  return (
                  <button
                    key={lens.id}
                    id={`ask-mention-opt-${idx}`}
                    type="button"
                    role="option"
                    aria-selected={highlighted}
                    onClick={() => selectLensFromPopover(lens)}
                    onMouseMove={() => {
                      if (popoverIndex !== idx) setPopoverIndex(idx);
                    }}
                    className={`focus-ring chrome-press inline-flex min-h-tap items-center gap-1.5 rounded-pill border px-3.5 text-footnote font-semibold text-label-primary transition-colors duration-fast ${
                      highlighted
                        ? 'border-tint bg-tint-fill ring-1 ring-tint/30'
                        : 'glass-pill hover:border-tint/45'
                    }`}
                  >
                    <span className="font-mono text-tint">{lens.token}</span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">{lens.labelHi}</span>
                    <span data-bi="en-only">{lens.labelEn}</span>
                  </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap gap-2">
            {COPILOT_EXAMPLES.map((example) => (
              <button
                key={example.en}
                type="button"
                onClick={() => ask(example.hi)}
                className="focus-ring glass-pill chrome-press min-h-tap rounded-pill border px-3.5 py-2 text-left text-subhead text-label-primary hover:border-tint/45 hover:text-tint"
              >
                <span lang="hi" className="font-devanagari">{example.hi}</span>
              </button>
            ))}
          </div>

          <button
            ref={studioTriggerRef}
            type="button"
            aria-expanded={studioOpen}
            aria-controls={studioOpen ? 'ask-manana-studio' : undefined}
            onClick={() => setStudioOpen((v) => !v)}
            className="focus-ring apple-pill apple-pill-tinted chrome-press min-h-tap shrink-0 px-4 text-footnote font-semibold"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span data-bi="en">3-Step Studio</span>
            <span data-bi="sep"> · </span>
            <span lang="hi" data-bi="hi" className="font-devanagari">मनन स्टूडियो</span>
          </button>
        </div>
      </form>

      {/* Interactive 3-Step Dharma Manana Studio */}
      {studioOpen && (
        <section
          ref={studioSectionRef}
          id="ask-manana-studio"
          aria-labelledby="ask-manana-heading"
          style={{ '--chip': 'var(--hue-gold)' } as CSSProperties}
          className="apple-card overflow-hidden p-5 sm:p-7 space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-separator pb-4">
            <div>
              <p className="text-footnote font-semibold text-tint">
                <span data-bi="en">Editorial Application · Not Scripture</span>
                <span data-bi="sep"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">संपादकीय अभ्यास · मूल शास्त्र नहीं</span>
              </p>
              <h2 id="ask-manana-heading" className="mt-1 text-title-3 font-semibold text-label-primary">
                <span data-bi="en">3-Step Dharma Reflection Studio</span>
                <span data-bi="sep"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">त्रि-सोपान धर्म मनन स्टूडियो</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={closeStudio}
              aria-label="मनन स्टूडियो बंद करें · Close Reflection Studio"
              className="focus-ring glass-pill chrome-press inline-flex min-h-tap min-w-[44px] items-center justify-center rounded-pill border text-label-secondary hover:text-label-primary"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div role="tablist" aria-label="मनन चरण · Studio stages" className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {STUDIO_STAGES.map((s, idx) => {
              const active = studioStage === idx;
              return (
                <button
                  key={s.num}
                  ref={(el) => {
                    stageTabRefs.current[idx] = el;
                  }}
                  id={`${baseId}-stage-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`${baseId}-stage-panel`}
                  tabIndex={active ? 0 : -1}
                  onKeyDown={(e) => handleStageKeyDown(e, idx)}
                  onClick={() => setStudioStage(idx as 0 | 1 | 2)}
                  className={`focus-ring chrome-press flex min-h-tap items-center gap-2 rounded-field border px-3.5 py-2 text-left text-footnote font-semibold transition-colors duration-fast ${
                    active
                      ? 'border-tint/45 bg-tint-fill text-label-primary shadow-hairline'
                      : 'glass-pill text-label-secondary hover:border-tint/35 hover:text-label-primary'
                  }`}
                >
                  <span className="font-mono text-caption font-bold tabular-nums text-tint">{s.num}</span>
                  <span>
                    <span data-bi="en">{s.en}</span>
                    <span data-bi="sep"> · </span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">{s.hi}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-stage-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-stage-tab-${studioStage}`}
          >

          {studioStage === 0 && (
            <div className="space-y-4">
              {topMatch ? (
                <div className="rounded-card border border-separator bg-fill-quaternary p-4 sm:p-5 space-y-2.5">
                  <p className="text-footnote font-semibold text-tint">
                    <span lang="hi" data-bi="hi" className="font-devanagari">चयनित प्रश्न-सार</span>
                    <span data-bi="sep" aria-hidden="true"> · </span>
                    <span data-bi="en">Matched Guidance</span>
                  </p>
                  <p lang="hi" className="font-devanagari text-title-3 font-semibold text-label-primary">
                    {topMatch.questionHi}
                  </p>
                  <p lang="hi" className="font-devanagari text-callout leading-relaxed text-label-primary">
                    {topMatch.sarHi}
                  </p>
                  <Link
                    href={`/ask/${topMatch.slug}/`}
                    className="focus-ring chevron-nudge inline-flex min-h-tap items-center gap-1.5 text-subhead font-semibold text-tint hover:underline"
                  >
                    <span lang="hi" className="font-devanagari">पूर्ण श्लोक-उत्तर खोलें</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              ) : scopedVerses[0] ? (
                <div className="rounded-card border border-separator bg-fill-quaternary p-4 sm:p-5 space-y-2.5">
                  <p lang="hi" className="font-devanagari text-footnote font-semibold text-tint">{scopedVerses[0].refHi}</p>
                  <p lang="sa" className="shloka-text whitespace-pre-line font-sanskrit text-title-3 font-normal leading-[var(--leading-devanagari)] text-label-primary">
                    {scopedVerses[0].sanskrit}
                  </p>
                  <p lang="hi" className="font-devanagari text-subhead leading-relaxed text-label-primary">
                    {scopedVerses[0].hindi}
                  </p>
                  <Link
                    href={scopedVerses[0].href}
                    className="focus-ring chevron-nudge inline-flex min-h-tap items-center gap-1.5 text-subhead font-semibold text-tint hover:underline"
                  >
                    <span lang="hi" className="font-devanagari">ग्रन्थालय में श्लोक पढ़ें</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <div className="rounded-card border border-separator bg-fill-quaternary p-4 sm:p-5 space-y-2.5">
                  <p lang="sa" className="shloka-text font-sanskrit text-title-3 font-normal leading-[var(--leading-devanagari)] text-label-primary">
                    कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ॥ (श्रीमद्भगवद्गीता 2.47)
                  </p>
                  <p lang="hi" className="font-devanagari text-subhead leading-relaxed text-label-secondary">
                    ऊपर कोई भी जीवन-प्रश्न पूछें — उससे जुड़े प्रमाणित श्लोक यहाँ मनन के लिए स्वतः आ जाएँगे।
                  </p>
                </div>
              )}
            </div>
          )}

          {studioStage === 1 && (
            <div className="grid gap-4 sm:grid-cols-12 items-center rounded-card border border-separator bg-fill-quaternary p-4 sm:p-5">
              <div className="sm:col-span-5 flex flex-col items-center gap-3">
                <div className="relative flex h-24 w-24 items-center justify-center">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 76 76" aria-hidden="true">
                    <circle
                      cx="38"
                      cy="38"
                      r={pauseRingR}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                      className="text-separator"
                    />
                    <circle
                      cx="38"
                      cy="38"
                      r={pauseRingR}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeDasharray={pauseRingC}
                      strokeDashoffset={pauseDashOffset}
                      strokeLinecap="round"
                      className="text-tint transition-[stroke-dashoffset] duration-standard"
                    />
                  </svg>
                  <span className="absolute font-mono text-title-3 font-bold tabular-nums text-label-primary">
                    {pauseSeconds}s
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (pauseSeconds === 0) setPauseSeconds(30);
                      setTimerStatus(pauseRunning ? '' : '30 सेकंड मौन विराम प्रारंभ · Contemplation timer started');
                      setPauseRunning((r) => !r);
                    }}
                    className="focus-ring apple-pill chrome-press min-h-tap px-4 text-footnote font-semibold"
                  >
                    {pauseRunning ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span lang="hi" className="font-devanagari">{pauseRunning ? 'विराम' : '30s मौन'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPauseRunning(false);
                      setPauseSeconds(30);
                      setTimerStatus('');
                    }}
                    aria-label="समय पुनः 30 सेकंड करें · Reset 30s timer"
                    className="focus-ring glass-pill chrome-press inline-flex min-h-tap min-w-[44px] items-center justify-center rounded-pill border text-label-primary hover:border-tint/45 hover:text-tint"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <p role="status" aria-live="polite" className="sr-only">
                  {timerStatus}
                </p>
              </div>
              <div className="sm:col-span-7 space-y-2">
                <p className="text-footnote font-semibold text-tint">
                  <span data-bi="en">Self-Inquiry</span>
                  <span data-bi="sep" aria-hidden="true"> · </span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">आत्म-विवेक प्रश्न</span>
                </p>
                <p lang="hi" className="font-devanagari text-callout leading-relaxed text-label-primary">
                  {asked
                    ? `“${asked}” — इस परिस्थिति में कौन-सा भाग आपके प्रत्यक्ष कर्तव्य में है, और कौन-सी अनावश्यक चिन्ता आप शांत भाव से छोड़ सकते हैं?`
                    : 'आज की परिस्थिति में कौन-सा एक कर्तव्य आपके हाथ में है जिसे आप शांत और स्थिर मन से पूर्ण कर सकते हैं?'}
                </p>
                <p className="text-footnote text-label-secondary">
                  Take 30 quiet seconds to separate your present duty from anxious attachment to outcomes.
                </p>
              </div>
            </div>
          )}

          {studioStage === 2 && (
            <div className="space-y-4">
              <ul className="space-y-2">
                {studioResolves.map((stepText, idx) => {
                  const done = checkedSteps.includes(idx);
                  return (
                    <li key={idx}>
                      <button
                        type="button"
                        aria-pressed={done}
                        onClick={() => toggleMananaCheck(idx)}
                        className={`focus-ring chrome-press flex min-h-[48px] w-full items-center gap-3 rounded-field border p-3.5 text-left transition-colors duration-fast ${
                          done
                            ? 'border-dharma-success/45 bg-dharma-success/10 text-label-primary'
                            : 'glass-pill text-label-primary hover:border-tint/45'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-chip border ${
                            done ? 'border-dharma-success bg-dharma-success text-white' : 'border-separator-strong bg-surface-raised'
                          }`}
                        >
                          {done && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <span lang="hi" className="font-devanagari text-subhead leading-relaxed">
                          {stepText}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="space-y-1.5">
                <label htmlFor="ask-private-note" className="flex items-center justify-between text-footnote font-semibold text-label-secondary">
                  <span>
                    <Lock className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                    <span lang="hi" className="font-devanagari">निजी संकल्प नोट (केवल आपके उपकरण पर सुरक्षित)</span>
                  </span>
                  <span className="font-mono text-caption">Local-only</span>
                </label>
                <textarea
                  id="ask-private-note"
                  rows={2}
                  value={privateNote}
                  onChange={(e) => handleNoteChange(e.target.value)}
                  placeholder="आज का एक शांत संकल्प लिखें..."
                  lang="hi"
                  className="apple-field focus-ring min-h-[68px] py-2.5 text-subhead"
                />
              </div>
            </div>
          )}
          </div>
        </section>
      )}

      {matches && matches.length > 0 && (
        <section className="grid gap-4" aria-labelledby="granth-matches">
          <Link
            href={`/ask/${matches[0].entry.slug}/`}
            style={{ '--chip': 'var(--hue-peacock)' } as CSSProperties}
            className="apple-card chrome-press chevron-nudge grid gap-2 p-5 sm:p-7"
          >
            <span id="granth-matches" className="text-footnote font-semibold text-tint">
              <span data-bi="en">Your answer</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">आपका उत्तर</span>
            </span>
            <span lang="hi" className="font-devanagari text-title-2 font-semibold text-label-primary">{matches[0].entry.questionHi}</span>
            <span className="text-subhead text-label-secondary">{matches[0].entry.questionEn}</span>
            <span lang="hi" className="font-devanagari text-callout leading-relaxed text-label-primary">{matches[0].entry.sarHi}</span>
            <span className="mt-1 inline-flex items-center gap-1.5 text-subhead font-semibold text-tint">
              <span data-bi="en">Read the answer</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">पूरा उत्तर पढ़ें</span>{' '}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </span>
          </Link>
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <QuestionAnswerShareButton
              compact
              data={{
                slug: matches[0].entry.slug,
                questionHi: matches[0].entry.questionHi,
                questionEn: matches[0].entry.questionEn,
                summaryHi: matches[0].entry.sarHi,
                verses: [],
                url: `https://dharmagranth.dev/ask/${matches[0].entry.slug}/`,
              }}
            />
          </div>
          {matches.length > 1 && (
            <p className="px-1 text-subhead text-label-secondary">
              <span data-bi="en">Close questions:</span>
              <span data-bi="sep" aria-hidden="true"> </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">मिलते‑जुलते प्रश्न:</span>{' '}
              {matches.slice(1, 3).map(({ entry }, i) => (
                <span key={entry.slug}>
                  {i > 0 && ' · '}
                  <Link href={`/ask/${entry.slug}/`} lang="hi" className="font-devanagari text-tint hover:underline">
                    {entry.questionHi}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </section>
      )}

      {matches && matches.length === 0 && !answer && (
        <p className="apple-card p-5 text-subhead text-label-secondary">
          <span lang="hi" className="font-devanagari">इस प्रश्न का उत्तर‑पृष्ठ अभी नहीं बना। नीचे की सूची में मिलता‑जुलता प्रश्न देखें।</span>{' '}
          <span>No answer page for this yet. Look for a close question in the list below.</span>
        </p>
      )}

      {answer && !(matches && matches.length > 0) && (
        <article
          style={{ '--chip': 'var(--hue-saffron)' } as CSSProperties}
          className="apple-card grid gap-6 p-5 sm:p-8"
          lang="hi"
        >
          <header className="grid gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-subhead text-label-secondary">{asked}</p>
              <div className="flex flex-wrap items-center gap-2">
                {activeLens !== 'all' && (
                  <span className="glass-pill rounded-pill border px-3 py-0.5 text-footnote font-semibold text-tint">
                    {currentLensObj.token} · {currentLensObj.labelHi}
                  </span>
                )}
                <QuestionAnswerShareButton
                  compact
                  data={{
                    questionHi: asked || answer.titleHi,
                    questionEn: answer.titleEn !== answer.titleHi ? answer.titleEn : undefined,
                    summaryHi: answer.simpleHi || answer.titleHi,
                    verses: scopedVerses.map((v) => ({
                      labelHi: v.refHi,
                      labelEn: v.refEn,
                      sanskrit: v.sanskrit,
                      hindi: v.hindi,
                      english: v.english,
                      whyHi: v.noteHi,
                    })),
                    explanationSections: [
                      ...(answer.contextHi
                        ? [{ headingHi: 'पुस्तकालय में दर्ज संदर्भ', bodyHi: answer.contextHi }]
                        : []),
                      ...(answer.applicationHi
                        ? [{ headingHi: 'आज के जीवन में', bodyHi: answer.applicationHi }]
                        : []),
                    ] satisfies ShareExplanationSection[],
                    practiceHi: answer.dailyHi,
                    url: 'https://dharmagranth.dev/ask/',
                  }}
                />
              </div>
            </div>
            <h2 className="text-title-2 font-semibold text-label-primary">{answer.titleHi}</h2>
            {answer.titleEn !== answer.titleHi && <p className="text-label-secondary">{answer.titleEn}</p>}
            <p className="flex items-start gap-2 text-subhead text-label-secondary">
              <Shield className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>यह उत्तर पुस्तकालय के श्लोकों और विषय-पृष्ठों से जोड़ा गया है। नई टीका नहीं लिखी जाती। यह दैवीय आदेश नहीं है।</span>
            </p>
          </header>

          {scopedVerses.length > 0 && (
            <section className="grid gap-4">
              <h3 className="flex items-center gap-2 text-title-3 font-semibold text-label-primary">
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" /> संबंधित श्लोक
              </h3>
              {scopedVerses.map((verse) => (
                <div key={verse.href + verse.refEn} className="grid gap-2 rounded-field border border-separator bg-fill-quaternary p-4">
                  <p className="text-subhead font-semibold text-label-primary">{verse.refHi}</p>
                  <p lang="sa" className="shloka-text whitespace-pre-line font-sanskrit text-title-3 leading-[var(--leading-devanagari)] text-label-primary">{verse.sanskrit}</p>
                  <p className="text-callout leading-relaxed text-label-primary">{verse.hindi}</p>
                  <p className="text-subhead text-label-secondary" lang="en">{verse.english}</p>
                  {verse.noteHi && <p className="text-subhead text-label-secondary">{verse.noteHi}</p>}
                  <Link href={verse.href} className="focus-ring chevron-nudge inline-flex min-h-tap items-center font-semibold text-tint hover:underline">
                    श्लोक पृष्ठ खोलें
                  </Link>
                </div>
              ))}
            </section>
          )}

          {answer.simpleHi && (
            <section>
              <h3 className="text-title-3 font-semibold text-label-primary">सरल अर्थ</h3>
              <p className="mt-1 text-callout leading-relaxed text-label-primary">{answer.simpleHi}</p>
            </section>
          )}
          {answer.contextHi && (
            <section>
              <h3 className="text-title-3 font-semibold text-label-primary">पुस्तकालय में दर्ज संदर्भ</h3>
              <p className="mt-1 text-callout leading-relaxed text-label-primary">{answer.contextHi}</p>
            </section>
          )}
          {answer.applicationHi && (
            <section>
              <h3 className="text-title-3 font-semibold text-label-primary">आज के जीवन में</h3>
              <p className="mt-1 text-callout leading-relaxed text-label-primary">{answer.applicationHi}</p>
            </section>
          )}
          {answer.dailyHi && (
            <section>
              <h3 className="text-title-3 font-semibold text-label-primary">आज का एक कदम</h3>
              <p className="mt-1 text-callout leading-relaxed text-label-primary">{answer.dailyHi}</p>
            </section>
          )}
          {answer.related.length > 0 && (
            <section>
              <h3 className="text-title-3 font-semibold text-label-primary">आगे पढ़ें</h3>
              <ul className="mt-1 grid gap-1">
                {answer.related.map((link) => (
                  <li key={link.href + link.labelEn}>
                    <Link href={link.href} className="focus-ring chevron-nudge inline-flex min-h-tap items-center font-semibold text-tint hover:underline">
                      {link.labelHi}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {answer.disclaimerHi && <p className="text-subhead text-label-secondary">{answer.disclaimerHi}</p>}
        </article>
      )}
    </div>
  );
}
