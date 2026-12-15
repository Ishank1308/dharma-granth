'use client';

import { useEffect, useRef, useState } from 'react';
import Link from '@/app/components/SiteLink';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Copy,
  ExternalLink,
  Flame,
  Languages,
  Sun,
} from 'lucide-react';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { ToolCard, localISODate, notifyPracticeSync } from './shared';

type PrayerWindow = 'all' | 'morning' | 'evening';

interface DailyPrayer {
  id: string;
  window: Exclude<PrayerWindow, 'all'>;
  titleEn: string;
  titleHi: string;
  sourceHi: string;
  sourceEn: string;
  sanskrit: string;
  iast: string;
  meaningHi: string;
  meaningEn: string;
  href?: string;
}

const PRAYERS: DailyPrayer[] = [
  {
    id: 'pratah-smaran',
    window: 'morning',
    titleEn: 'Pratah Smaran',
    titleHi: 'प्रातः स्मरणम्',
    sourceHi: 'प्रातः-स्मरण परम्परा',
    sourceEn: 'Dawn tradition',
    sanskrit: 'कराग्रे वसते लक्ष्मीः करमध्ये सरस्वती ।\nकरमूले तु गोविन्दः प्रभाते करदर्शनम् ॥',
    iast: 'karāgre vasate lakṣmīḥ karamadhye sarasvatī | karamūle tu govindaḥ prabhāte karadarśanam ||',
    meaningHi: 'हाथ के अग्रभाग में लक्ष्मी, मध्य में सरस्वती तथा मूल में गोविन्द का वास है; प्रातः कर-दर्शन कर अपने कर्म को ईश्वर को अर्पित करें।',
    meaningEn: 'Prosperity dwells at the fingertips, wisdom in the palm, and the Divine at the base; behold your hands at dawn and offer the day’s work.',
  },
  {
    id: 'gayatri',
    window: 'morning',
    titleEn: 'Gayatri Mantra',
    titleHi: 'गायत्री महामन्त्र',
    sourceHi: 'ऋग्वेद 3.62.10',
    sourceEn: 'Rigveda 3.62.10',
    sanskrit: 'ॐ भूर्भुवः स्वः । तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥',
    iast: 'oṁ bhūr bhuvaḥ svaḥ | tat savitur vareṇyaṁ bhargo devasya dhīmahi | dhiyo yo naḥ pracodayāt ||',
    meaningHi: 'हम उस सविता देव के वरेण्य तेज का ध्यान करते हैं, जो हमारी बुद्धि को सन्मार्ग में प्रेरित करें।',
    meaningEn: 'We meditate upon the radiant brilliance of the solar Divine; may that light awaken and guide our discernment.',
    href: '/scripture/rigveda/chapter/3/',
  },
  {
    id: 'asato-ma',
    window: 'morning',
    titleEn: 'Asato Ma Sadgamaya',
    titleHi: 'पवमान शान्ति मन्त्र',
    sourceHi: 'बृहदारण्यक उपनिषद् 1.3.28',
    sourceEn: 'Brihadaranyaka 1.3.28',
    sanskrit: 'ॐ असतो मा सद्गमय । तमसो मा ज्योतिर्गमय ।\nमृत्योर्माऽमृतं गमय ॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
    iast: 'oṁ asato mā sad gamaya | tamaso mā jyotir gamaya | mṛtyor mā’mṛtaṁ gamaya || oṁ śāntiḥ śāntiḥ śāntiḥ ||',
    meaningHi: 'हे प्रभु, हमें असत्य से सत्य की ओर, अन्धकार से प्रकाश की ओर तथा मृत्यु से अमृतत्व की ओर ले चलिए।',
    meaningEn: 'Lead us from the unreal to the Real, from darkness to light, and from mortality to immortality.',
    href: '/scripture/brihadaranyaka/chapter/1/',
  },
  {
    id: 'saha-navavatu',
    window: 'evening',
    titleEn: 'Saha Navavatu',
    titleHi: 'शान्ति पाठ',
    sourceHi: 'कठ एवं तैत्तिरीयोपनिषद्',
    sourceEn: 'Upanishad Shanti Path',
    sanskrit: 'ॐ सह नाववतु । सह नौ भुनक्तु । सह वीर्यं करवावहै ।\nतेजस्वि नावधीतमस्तु मा विद्विषावहै ॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
    iast: 'oṁ saha nāv avatu | saha nau bhunaktu | saha vīryaṁ karavāvahai | tejasvi nāv adhītam astu mā vidviṣāvahai || oṁ śāntiḥ śāntiḥ śāntiḥ ||',
    meaningHi: 'परमात्मा हम दोनों की साथ रक्षा करें, हमारा पोषण करें, हम मिलकर सामर्थ्य अर्जित करें; हमारा स्वाध्याय तेजस्वी हो और परस्पर द्वेष न हो।',
    meaningEn: 'May the Divine protect and nourish us together; may we work with shared vigour, may our study shine with clarity, and may we never harbour ill will.',
    href: '/scripture/katha/chapter/1/',
  },
  {
    id: 'deepa-prarthana',
    window: 'evening',
    titleEn: 'Evening Lamp Prayer',
    titleHi: 'सायं दीप प्रार्थना',
    sourceHi: 'सन्ध्या दीप परम्परा',
    sourceEn: 'Sandhya lamp tradition',
    sanskrit: 'शुभं करोति कल्याणमारोग्यं धनसम्पदा ।\nशत्रुबुद्धिविनाशाय दीपज्योतिर्नमोऽस्तु ते ॥',
    iast: 'śubhaṁ karoti kalyāṇam ārogyaṁ dhanasampadā | śatrubuddhivināśāya dīpajyotir namo’stu te ||',
    meaningHi: 'जो शुभ, कल्याण, आरोग्य और समृद्धि प्रदान करती है तथा भीतर की शत्रु-बुद्धि का नाश करती है, उस दीप-ज्योति को नमस्कार है।',
    meaningEn: 'Salutations to the lamp’s flame, which brings auspiciousness, well-being, and health, and dissolves the inner sense of enmity.',
  },
  {
    id: 'sarve-bhavantu',
    window: 'evening',
    titleEn: 'Sarve Bhavantu Sukhinah',
    titleHi: 'विश्व शान्ति प्रार्थना',
    sourceHi: 'शान्ति-प्रार्थना परम्परा',
    sourceEn: 'Universal Shanti Prayer',
    sanskrit: 'ॐ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ।\nसर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
    iast: 'oṁ sarve bhavantu sukhinaḥ sarve santu nirāmayāḥ | sarve bhadrāṇi paśyantu mā kaścid duḥkhabhāg bhavet || oṁ śāntiḥ śāntiḥ śāntiḥ ||',
    meaningHi: 'सभी सुखी हों, सभी निरोगी हों, सभी मंगलमय दर्शन करें और किसी को भी दुःख का भागी न होना पड़े।',
    meaningEn: 'May all beings be peaceful, may all be free from illness, may all behold what is auspicious, and may no one suffer sorrow.',
  },
];

const WINDOWS: Array<{ id: PrayerWindow; en: string; hi: string }> = [
  { id: 'all', en: 'All', hi: 'सभी' },
  { id: 'morning', en: 'Morning', hi: 'प्रातः' },
  { id: 'evening', en: 'Evening & Peace', hi: 'सायं व शान्ति' },
];

interface PrayersState {
  date: string;
  recitedIds: string[];
}

const INITIAL_STATE: PrayersState = {
  date: '',
  recitedIds: [],
};

/**
 * नित्य प्रार्थना · Daily Prayers & Shanti Path.
 *
 * Essential morning and evening Vedic and traditional prayers in un-truncated Sanskrit
 * with optional IAST, concise Hindi/English meanings, and a calm daily check-off stored
 * strictly in localStorage on this device.
 */
export function NityaPrarthana() {
  const [state, setState] = useLocalStorage<PrayersState>('dharma.practice.prayers', INITIAL_STATE);
  const [windowFilter, setWindowFilter] = useState<PrayerWindow>('all');
  const [activeId, setActiveId] = useState<string>(PRAYERS[0].id);
  const [showIast, setShowIast] = useState(false);
  const [suggestedWindow, setSuggestedWindow] = useState<'morning' | 'evening' | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setSuggestedWindow('morning');
    else if (hour >= 16) setSuggestedWindow('evening');
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const today = localISODate();
  const recitedToday = state.date === today ? state.recitedIds : [];
  const recitedSet = new Set(recitedToday);

  const visiblePrayers =
    windowFilter === 'all' ? PRAYERS : PRAYERS.filter((p) => p.window === windowFilter);

  const activeIndex = Math.max(
    0,
    visiblePrayers.findIndex((p) => p.id === activeId),
  );
  const activePrayer = visiblePrayers[activeIndex] ?? PRAYERS[0];

  function stepPrayer(delta: -1 | 1) {
    if (visiblePrayers.length <= 1) return;
    const nextIdx = (activeIndex + delta + visiblePrayers.length) % visiblePrayers.length;
    setActiveId(visiblePrayers[nextIdx].id);
  }

  function applySuggestedWindow(targetWindow: 'morning' | 'evening') {
    setWindowFilter(targetWindow);
    const matches = PRAYERS.filter((p) => p.window === targetWindow);
    const firstPending = matches.find((p) => !recitedSet.has(p.id)) ?? matches[0];
    if (firstPending) setActiveId(firstPending.id);
  }

  async function handleCopyPrayer() {
    const text = [
      `${activePrayer.titleEn} · ${activePrayer.titleHi} (${activePrayer.sourceEn})`,
      '',
      activePrayer.sanskrit,
      activePrayer.iast,
      '',
      activePrayer.meaningHi,
      activePrayer.meaningEn,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  }

  function toggleRecited(id: string) {
    const current = state.date === today ? state.recitedIds : [];
    const nextIds = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    const nextState: PrayersState = { date: today, recitedIds: nextIds };
    setState(nextState);
    notifyPracticeSync('dharma.practice.prayers', JSON.stringify(nextState));
  }

  const isActiveRecited = recitedSet.has(activePrayer.id);

  return (
    <ToolCard
      icon={<Flame className="h-5 w-5" />}
      title="Daily Prayers"
      titleHindi="नित्य प्रार्थना व शान्ति पाठ"
      accent="emerald"
    >
      <div className="flex h-full min-w-0 flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Prayer time filter">
            {WINDOWS.map((w) => {
              const selected = windowFilter === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => {
                    setWindowFilter(w.id);
                    const nextList =
                      w.id === 'all' ? PRAYERS : PRAYERS.filter((p) => p.window === w.id);
                    if (nextList.length > 0 && !nextList.some((p) => p.id === activeId)) {
                      setActiveId(nextList[0].id);
                    }
                  }}
                  aria-pressed={selected}
                  className={`focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 text-xs font-medium transition-colors duration-fast ${
                    selected
                      ? 'bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-800'
                      : 'bg-dharma-text/[0.06] text-dharma-text hover:bg-dharma-text/[0.11]'
                  }`}
                >
                  <span data-bi="en">{w.en}</span>{' '}
                  <span lang="hi" data-bi="hi" className="font-devanagari">
                    {w.hi}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium tabular-nums text-emerald-700 dark:text-emerald-400">
            <span data-bi="en">
              {recitedToday.length}/{PRAYERS.length} today
            </span>{' '}
            <span lang="hi" data-bi="hi" className="font-devanagari">
              आज {recitedToday.length}/{PRAYERS.length}
            </span>
          </span>
        </div>

        {suggestedWindow && windowFilter !== suggestedWindow && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.07] px-3 py-1.5 text-xs">
            <span className="flex min-w-0 flex-wrap items-center gap-1.5 text-dharma-text">
              <Sun className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <span data-bi="en">
                {suggestedWindow === 'morning' ? 'Morning window now' : 'Evening wind-down window'}
              </span>{' '}
              <span lang="hi" data-bi="hi" className="font-devanagari text-dharma-muted">
                {suggestedWindow === 'morning' ? 'प्रातः-स्मरण समय' : 'सायं व शान्ति-पाठ समय'}
              </span>
            </span>
            <button
              type="button"
              onClick={() => applySuggestedWindow(suggestedWindow)}
              className="focus-ring inline-flex min-h-[44px] items-center rounded-lg px-2.5 text-xs font-semibold text-emerald-800 hover:underline dark:text-emerald-300"
            >
              <span data-bi="en">Jump to suggested</span>{' '}
              <span lang="hi" data-bi="hi" className="font-devanagari">
                {suggestedWindow === 'morning' ? 'प्रातः पाठ खोलें' : 'सायं पाठ खोलें'}
              </span>
            </button>
          </div>
        )}

        <div className="min-w-0 rounded-xl border border-dharma-border/80 bg-dharma-bg/60 p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-dharma-text">
                <span data-bi="en">{activePrayer.titleEn}</span>{' '}
                <span data-bi="sep" aria-hidden="true">
                  ·{' '}
                </span>
                <span
                  lang="hi"
                  data-bi="hi"
                  className="font-devanagari font-normal text-dharma-muted"
                >
                  {activePrayer.titleHi}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-dharma-muted">
                <span data-bi="en">{activePrayer.sourceEn}</span>{' '}
                <span data-bi="sep" aria-hidden="true">
                  ·{' '}
                </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">
                  {activePrayer.sourceHi}
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopyPrayer}
                aria-label="प्रार्थना कॉपी करें · Copy prayer text"
                className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-dharma-border px-2.5 text-xs font-medium text-dharma-muted transition-colors hover:text-dharma-text"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                <span data-bi="en">{copied ? 'Copied' : 'Copy'}</span>{' '}
                <span lang="hi" data-bi="hi" className="hidden font-devanagari sm:inline">
                  {copied ? 'कॉपी हुआ' : 'कॉपी'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setShowIast((prev) => !prev)}
                aria-pressed={showIast}
                className={`focus-ring inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                  showIast
                    ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-dharma-border text-dharma-muted hover:text-dharma-text'
                }`}
                title="Toggle transliteration"
              >
                <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                <span>IAST</span>
              </button>
            </div>
          </div>

          <blockquote
            lang="sa"
            className="mt-3 whitespace-pre-line break-words font-devanagari text-base leading-relaxed text-dharma-text sm:text-body"
          >
            {activePrayer.sanskrit}
          </blockquote>

          {showIast && (
            <p className="mt-2 text-xs italic leading-relaxed text-dharma-muted">
              {activePrayer.iast}
            </p>
          )}

          <div className="mt-3 space-y-1.5 border-t border-dharma-border/60 pt-3 text-xs leading-relaxed text-dharma-muted">
            <p lang="hi" data-bi="hi" className="font-devanagari text-dharma-text/90">
              {activePrayer.meaningHi}
            </p>
            <p data-bi="en">{activePrayer.meaningEn}</p>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => toggleRecited(activePrayer.id)}
              aria-pressed={isActiveRecited}
              className={`focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors ${
                isActiveRecited
                  ? 'bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-800'
                  : 'border border-emerald-600/40 bg-emerald-500/10 text-emerald-800 hover:bg-emerald-500/20 dark:text-emerald-300'
              }`}
            >
              {isActiveRecited ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Circle className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                <span data-bi="en">
                  {isActiveRecited ? 'Recited today' : 'Mark recited'}
                </span>{' '}
                <span lang="hi" data-bi="hi" className="font-devanagari">
                  {isActiveRecited ? 'आज पाठ पूर्ण' : 'पाठ चिह्नित करें'}
                </span>
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepPrayer(-1)}
                disabled={visiblePrayers.length <= 1}
                aria-label="पिछली प्रार्थना · Previous prayer"
                className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full border border-dharma-border px-3 text-xs font-medium text-dharma-muted hover:text-dharma-text disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span data-bi="en">Prev</span>{' '}
                <span lang="hi" data-bi="hi" className="font-devanagari">
                  पिछली
                </span>
              </button>
              <button
                type="button"
                onClick={() => stepPrayer(1)}
                disabled={visiblePrayers.length <= 1}
                aria-label="अगली प्रार्थना · Next prayer"
                className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full border border-dharma-border px-3 text-xs font-medium text-dharma-muted hover:text-dharma-text disabled:opacity-40"
              >
                <span data-bi="en">Next</span>{' '}
                <span lang="hi" data-bi="hi" className="font-devanagari">
                  अगली
                </span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {activePrayer.href && (
                <Link
                  href={activePrayer.href}
                  className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2 text-xs font-medium text-dharma-muted hover:text-emerald-700 dark:hover:text-emerald-300"
                >
                  <span data-bi="en">Open scripture</span>{' '}
                  <span lang="hi" data-bi="hi" className="font-devanagari">
                    मूल ग्रन्थ देखें
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
          <p role="status" aria-live="polite" className="sr-only">
            {copied ? `${activePrayer.titleEn} copied to clipboard` : ''}
          </p>
        </div>

        <ul className="space-y-1" aria-label="Daily prayers list">
          {visiblePrayers.map((prayer) => {
            const isSelected = prayer.id === activePrayer.id;
            const isDone = recitedSet.has(prayer.id);
            return (
              <li key={prayer.id} className="flex min-w-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => toggleRecited(prayer.id)}
                  aria-pressed={isDone}
                  aria-label={`Mark ${prayer.titleEn} ${isDone ? 'not recited' : 'recited'}`}
                  className={`focus-ring inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg ${
                    isDone
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-dharma-muted hover:text-emerald-700 dark:hover:text-emerald-300'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Circle className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveId(prayer.id)}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`focus-ring flex min-h-[44px] min-w-0 flex-1 items-center justify-between gap-2 rounded-lg px-2.5 text-left text-sm transition-colors ${
                    isSelected
                      ? 'bg-emerald-500/12 font-semibold text-dharma-text'
                      : 'text-dharma-text/85 hover:bg-dharma-text/[0.05]'
                  }`}
                >
                  <span className="min-w-0 truncate">
                    <span data-bi="en">{prayer.titleEn}</span>{' '}
                    <span
                      lang="hi"
                      data-bi="hi"
                      className="font-devanagari text-xs font-normal text-dharma-muted"
                    >
                      {prayer.titleHi}
                    </span>
                  </span>
                  <span className="shrink-0 text-caption-2 text-dharma-muted">
                    <span data-bi="en">
                      {prayer.window === 'morning' ? 'Dawn' : 'Evening'}
                    </span>{' '}
                    <span lang="hi" data-bi="hi" className="font-devanagari">
                      {prayer.window === 'morning' ? 'प्रातः' : 'सायं'}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </ToolCard>
  );
}
