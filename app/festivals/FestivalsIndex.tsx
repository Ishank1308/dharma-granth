'use client';

import { FestivalIcon } from './FestivalIcon';
import { useMemo, useState, type CSSProperties } from 'react';
import type { Festival } from '@/data/festivals';

/** What the list needs of each festival; page.tsx trims the full records so their texts stay on the server. */
export type FestivalCard = Pick<
  Festival,
  'id' | 'name' | 'sanskrit' | 'transliteration' | 'shortDesc' | 'category' | 'relatedDeity' | 'gradient' | 'timing'
> & {
  /** One of its traditional practices is a vrata, fast or night vigil. */
  vrata: boolean;
};
import Link from '@/app/components/SiteLink';
import { RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { PageHeader, SectionTitle } from '@/app/components/apple/PageHeader';
import { PageCover } from '@/app/components/PagePhoto';
import { FestivalsOpening } from './FestivalsOpening';


const CATEGORY_EN: Record<string, string> = {
  'प्रकाश का त्योहार': 'Festival of Lights',
  'रंगों का त्योहार': 'Festival of Colours',
  'दुर्गा पूजा — नौ रातों का उत्सव': 'Nine Nights of Shakti',
  'कृष्ण जन्मोत्सव': 'Krishna Janmotsava',
  'शिव की रात्रि': 'Sacred Night of Shiva',
  'गणेश जन्मोत्सव': 'Ganesha Janmotsava',
  'राम जन्मोत्सव': 'Rama Janmotsava',
  'ज्ञान एवं शास्त्र पर्व': 'Scripture & Wisdom',
  'गुरु एवं ज्ञान पर्व': 'Guru & Tradition',
  'सूर्य का उत्तरायण पर्व': 'The Sun Turns North',
  'सरस्वती पूजा': 'Sarasvati Puja',
  'हनुमान जन्मोत्सव': 'Hanuman Janmotsava',
  'अक्षय पुण्य की तिथि': 'The Imperishable Day',
  'रक्षा सूत्र का पर्व': 'The Thread of Protection',
  'विजय का पर्व': 'Festival of Victory',
  'कोजागर पूर्णिमा': 'The Night of Kojagara',
  'दीपोत्सव का पहला दिन': 'First Day of Deepotsava',
  'गिरिराज और गोधन का पर्व': 'The Hill and the Herds',
  'भाई-बहन का पर्व': 'Brothers and Sisters',
  'दीपदान का पर्व': 'Festival of Lamps',
  'रथ उत्सव': 'Chariot Festival',
  'माघ स्नान का पर्व': 'The Magha Bath',
  'सूर्य उपासना का पर्व': 'Festival of the Sun',
  'नव संवत्सर का पर्व': 'The New Year',
  'सावित्री का व्रत': 'The Vow of Savitri',
  'गंगावतरण का पर्व': 'Descent of the Ganga',
  'नाग पूजन का पर्व': 'Honouring the Nagas',
  'गौरी-शंकर का व्रत': 'The Vow for Gauri and Shiva',
  'महाबलि और वामन का पर्व': 'Mahabali and Vamana',
  'पितरों के स्मरण का पक्ष': 'Fortnight of the Ancestors',
  'करक चतुर्थी का व्रत': 'The Karaka Chaturthi Fast',
  'सूर्य षष्ठी का महापर्व': 'The Great Sun Festival',
  'भगवान के जागने का दिन': 'The Day Vishnu Wakes',
  'बिना जल का उपवास': 'The Waterless Fast',
  'चातुर्मास का आरंभ': 'Start of Chaturmasya',
  'अनंत व्रत और गणेश विसर्जन': 'Ananta Vrata and Ganesh Visarjan',
  'नृसिंह अवतार का दिन': 'The Day Narasimha Appeared',
  'तुलसी और शालग्राम का विवाह': 'Wedding of Tulsi and Shaligram',
  'करुणा और जागरण का दिन': 'Day of Compassion and Awakening',
  'गणेश जी का मासिक व्रत': 'Monthly Fast for Ganesha',
  'शिव जी का पाक्षिक व्रत': 'Twice-monthly Fast for Shiva',
  'गुरु दत्तात्रेय का प्राकट्य दिवस': 'Appearance Day of Guru Dattatreya',
  'शिव जी का मासिक व्रत': 'Monthly Fast for Shiva',
  'वैकुंठ द्वार का उत्सव': 'Festival of the Vaikuntha Gate',
  'तमिल फसल उत्सव': 'Tamil Harvest Festival',
  'पंजाब का अलाव उत्सव': 'Bonfire Festival of Punjab',
  'भैरव अष्टमी': 'Bhairava Ashtami',
  'पितामह भीष्म का स्मरण दिवस': 'Day of Remembering Bhishma',
  'माघ स्नान की पूर्णता': 'Completion of the Magha Bath',
  'सावन का सौभाग्य पर्व': 'Shravana Festival of Good Fortune',
  'माँ नर्मदा का प्राकट्य दिवस': 'Appearance Day of the Narmada',
  'शीतला माता का पर्व (बसौड़ा)': 'Festival of Sheetala Mata (Basoda)',
  'राजस्थान का गौरी पर्व': 'Gauri Festival of Rajasthan',
  'सप्तर्षियों का पूजन': 'Worship of the Seven Sages',
  'आँवला नवमी': 'Amla Navami',
  'गंगा का पुनः प्राकट्य (जह्नु सप्तमी)': 'Ganga Released by Jahnu',
  'माता सीता का प्राकट्य दिवस (जानकी नवमी)': 'Appearance Day of Sita',
  'शनि देव का जन्म दिवस': 'Birth of Shani',
  'छोटी दीवाली (रूप चौदस)': 'Chhoti Diwali',
  'सोमवार की अमावस्या का व्रत': 'New Moon on a Monday',
  'सौर नववर्ष और फसल का पर्व': 'Solar New Year and Harvest',
  'श्री राधा का प्राकट्य दिवस': 'The Day Radha Appeared',
  'कार्तिकेय की विजय का पर्व': 'Victory of Kartikeya',
  'वामन अवतार का दिन': 'The Day Vamana Appeared',
};

type LensId = 'all' | 'vasanta' | 'varsha' | 'sharad' | 'vrata';

const PARVA_LENSES: Array<{
  id: LensId;
  hi: string;
  en: string;
  match: (festival: FestivalCard) => boolean;
}> = [
  { id: 'all', hi: 'संपूर्ण वर्ष', en: 'Full Year', match: () => true },
  {
    id: 'vasanta',
    hi: 'फाल्गुन–चैत्र (वसंत)',
    en: 'Phalguna–Chaitra · Spring',
    match: (f) => /(फाल्गुन|चैत्र)/.test(f.timing),
  },
  {
    id: 'varsha',
    hi: 'आषाढ़–भाद्रपद (चातुर्मास)',
    en: 'Ashadha–Bhadrapada · Chaturmas',
    match: (f) => /(आषाढ़|भाद्रपद)/.test(f.timing),
  },
  {
    id: 'sharad',
    hi: 'आश्विन–मार्गशीर्ष (शरद–हेमंत)',
    en: 'Ashwin–Margashirsha · Sharad',
    match: (f) => /(आश्विन|कार्तिक|मार्गशीर्ष)/.test(f.timing),
  },
  {
    id: 'vrata',
    hi: 'व्रत व रात्रि जागरण',
    en: 'Vrata & Night Vigil',
    match: (f) => f.vrata,
  },
];

const CARD_HUES = [
  'var(--hue-saffron)',
  'var(--hue-gold)',
  'var(--hue-lotus)',
  'var(--hue-peacock)',
  'var(--hue-indigo)',
  'var(--hue-tulsi)',
] as const;

function formatTimingKicker(timing: string): string {
  const head = timing.split(/\s*[—(]\s*/)[0]?.trim();
  return head || timing;
}

function normalizeLatin(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function matchesSearch(festival: FestivalCard, rawQuery: string): boolean {
  const q = rawQuery.trim();
  if (!q) return true;
  const qLower = q.toLowerCase();
  const qAscii = normalizeLatin(q);
  const fields = [
    festival.name,
    festival.sanskrit,
    festival.shortDesc,
    festival.category,
    festival.transliteration,
    festival.relatedDeity,
  ];
  return fields.some(
    (field) => field.toLowerCase().includes(qLower) || normalizeLatin(field).includes(qAscii),
  );
}

export function FestivalsIndex({ festivals }: { festivals: FestivalCard[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLens, setSelectedLens] = useState<LensId>('all');
  const [query, setQuery] = useState<string>('');
  const categories = useMemo(() => Array.from(new Set(festivals.map((f) => f.category))), [festivals]);

  const activeLens = PARVA_LENSES.find((lens) => lens.id === selectedLens) ?? PARVA_LENSES[0];
  const isFiltered = selectedCategory !== 'all' || selectedLens !== 'all' || query.trim().length > 0;

  const filteredFestivals = useMemo(() => {
    return festivals.filter((festival) => {
      if (selectedCategory !== 'all' && festival.category !== selectedCategory) return false;
      if (!activeLens.match(festival)) return false;
      return matchesSearch(festival, query);
    });
  }, [festivals, selectedCategory, activeLens, query]);

  const resetAll = () => {
    setSelectedCategory('all');
    setSelectedLens('all');
    setQuery('');
  };

  return (
    <main className="apple-scope min-h-screen bg-dharma-bg relative overflow-clip">
      {/* Festive Radiant Halos Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[500px] w-full max-w-6xl rounded-full bg-radial from-amber-400/22 via-saffron-500/12 to-transparent blur-3xl"
      />

      <div className="relative z-10">
        <PageHeader
          width="wide"
          eyebrow="Panchang & festivals"
          eyebrowHi="पंचांग व पर्व"
          title="Festivals"
          cover={<PageCover photo="deity-ram-darbar" />}
          titleHi="उत्सव ज्ञान केंद्र"
          lead={
            <p lang="hi" className="font-devanagari">
              {festivals.length} प्रमुख त्योहारों का विस्तृत ज्ञान — अर्थ, शास्त्रीय स्रोत, क्षेत्रीय परंपराएँ, संबंधित देवता, पारंपरिक अनुष्ठान, जप और प्रार्थना, भोजन परंपरा, पर्यावरणीय विचार, और शास्त्रीय बनाम सांस्कृतिक रिवाज़ों का भेद।
            </p>
          }
        />
      </div>

      {/* The next festival, large, beside the recurring vratas */}
      <FestivalsOpening festivalIds={festivals.map((f) => f.id)} />

      {/* Festival Grid */}
      <section aria-labelledby="festivals-all-heading" className="relative z-10 mx-auto max-w-wide px-gutter pb-20 pt-14">
        <SectionTitle
          id="festivals-all-heading"
          title="The festivals"
          titleHi="प्रमुख पर्व"
          sub={<span lang="hi" className="font-devanagari">हर पर्व का अर्थ, कथा, विधि और मंत्र।</span>}
        />

        {/* Interactive Parva-Chakra Filter & Search Explorer */}
        <div
          className="apple-card p-4 sm:p-5 mb-6 space-y-4"
          style={{ '--chip': 'var(--hue-saffron)' } as CSSProperties}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-footnote font-semibold text-tint">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span data-bi="en">Parva-Chakra Explorer</span>
              <span data-bi="sep" aria-hidden="true">·</span>
              <span lang="hi" data-bi="hi" className="font-devanagari">पर्व-चक्र अन्वेषक</span>
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-pill border border-separator bg-fill-quaternary px-3 py-1.5 text-footnote font-semibold text-label-primary tabular-nums">
                <span>{filteredFestivals.length} / {festivals.length}</span>
                <span lang="hi" data-bi="hi" className="font-devanagari font-normal text-label-secondary">पर्व</span>
                <span data-bi="en-only" className="font-normal text-label-secondary">festivals</span>
              </span>
              {isFiltered && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="focus-ring apple-pill apple-pill-tinted chrome-press min-h-[44px] px-3.5 py-2 text-footnote font-semibold"
                >
                  <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span data-bi="en">Reset</span>
                  <span data-bi="sep" aria-hidden="true">·</span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">रीसेट करें</span>
                </button>
              )}
            </div>
          </div>

          {/* Live Search Input */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-label-tertiary"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="पर्व, संस्कृत नाम या देवता खोजें — दीपावली, शिवरात्रि, गीता… · Search festivals…"
              aria-label="पर्व खोजें · Search festivals"
              className="apple-field focus-ring !pl-10 !pr-11 text-subhead sm:text-body"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="खोज हटाएँ · Clear search"
                className="focus-ring chrome-press absolute right-0.5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-pill text-label-secondary hover:bg-fill-tertiary hover:text-label-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label="पर्व श्रेणियाँ · Festival categories"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={
                selectedCategory === 'all'
                  ? 'focus-ring apple-pill chrome-press min-h-[44px] px-3.5 py-2 text-footnote font-semibold'
                  : 'focus-ring glass-pill chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-3.5 py-2 text-footnote font-medium text-label-primary hover:border-tint/45 hover:text-tint'
              }
            >
              <span data-bi="en">All</span>
              <span data-bi="sep" aria-hidden="true">·</span>
              <span lang="hi" data-bi="hi" className="font-devanagari">सभी</span>
              <span className="tabular-nums opacity-85">({festivals.length})</span>
            </button>

            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(active ? 'all' : category)}
                  className={
                    active
                      ? 'focus-ring apple-pill chrome-press min-h-[44px] px-3.5 py-2 text-left text-footnote font-semibold'
                      : 'focus-ring glass-pill chrome-press inline-flex min-h-[44px] items-center rounded-pill border px-3.5 py-2 text-left text-footnote font-medium text-label-primary hover:border-tint/45 hover:text-tint'
                  }
                >
                  <span lang="hi" data-bi="hi" className="font-devanagari">{category}</span>
                  <span data-bi="en-only">{CATEGORY_EN[category] ?? category}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Season / Masa & Ritual Aspect Lens Strip */}
          <div className="border-t border-separator pt-3">
            <div
              role="group"
              aria-label="ऋतु व मास चक्र · Season & ritual lens"
              className="flex flex-wrap items-center gap-2"
            >
              {PARVA_LENSES.map((lens) => {
                const active = selectedLens === lens.id;
                const lensCount = festivals.filter((f) => lens.match(f)).length;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedLens(active && lens.id !== 'all' ? 'all' : lens.id)}
                    className={`focus-ring chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-field border px-3 py-2 text-left text-footnote ${
                      active
                        ? 'border-tint/45 bg-tint-fill font-semibold text-label-primary shadow-hairline'
                        : 'glass-pill font-medium text-label-secondary hover:border-tint/35 hover:text-label-primary'
                    }`}
                  >
                    {lens.id === 'all' ? (
                      <>
                        <span data-bi="en">{lens.en}</span>
                        <span data-bi="sep" aria-hidden="true">·</span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">{lens.hi}</span>
                      </>
                    ) : (
                      <>
                        <span lang="hi" data-bi="hi" className="font-devanagari">{lens.hi}</span>
                        <span data-bi="en-only">{lens.en}</span>
                      </>
                    )}
                    <span className="tabular-nums text-footnote font-semibold text-tint">{lensCount}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {filteredFestivals.length} of {festivals.length} festivals shown.
        </p>

        {filteredFestivals.length === 0 ? (
          <div
            className="apple-card p-8 text-center space-y-3"
            style={{ '--chip': 'var(--hue-saffron)' } as CSSProperties}
          >
            <p lang="hi" className="font-devanagari text-callout font-semibold text-label-primary">
              इस चयन से मेल खाता कोई पर्व नहीं मिला।
            </p>
            <p className="text-subhead text-label-secondary">
              No festivals matched your active search or season filters.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="focus-ring apple-pill chrome-press min-h-[44px] px-4 py-2 text-footnote font-semibold"
            >
              <span data-bi="en">Show all festivals</span>
              <span data-bi="sep" aria-hidden="true">·</span>
              <span lang="hi" data-bi="hi" className="font-devanagari">सभी पर्व दिखाएँ</span>
            </button>
          </div>
        ) : (
          /* The cards cascade in as they scroll into view (.reveal-grid, motion.css); the HTML is never hidden. */
          <div className="reveal-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredFestivals.map((festival, idx) => (
              <div key={festival.id}>
                <Link
                  href={`/festivals/${festival.id}/`}
                  data-vt="open"
                  style={{ '--chip': CARD_HUES[idx % CARD_HUES.length] } as CSSProperties}
                  className="focus-ring apple-card group flex h-full flex-col justify-between relative overflow-hidden p-6 text-left"
                >
                  <div aria-hidden="true" className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${festival.gradient} opacity-85`} />
                  <div>
                    <div className="flex items-start gap-4 mb-3">
                      <div className={`w-14 h-14 rounded-field bg-gradient-to-br ${festival.gradient} flex items-center justify-center text-white shrink-0 shadow-raised ring-1 ring-inset ring-white/25 motion-safe:transition-transform motion-safe:duration-base motion-safe:ease-spring motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-105`}>
                        <FestivalIcon id={festival.id} className="h-7 w-7" />
                      </div>
                      <div className="flex-1 min-w-0">
                        {festival.timing && (
                          <p lang="hi" className="font-devanagari text-footnote font-medium text-tint line-clamp-1 mb-0.5">
                            {formatTimingKicker(festival.timing)}
                          </p>
                        )}
                        <h3 className="text-title-3 font-semibold text-label-primary group-hover:text-tint transition-colors duration-fast [overflow-wrap:anywhere]">
                          {festival.name}
                        </h3>
                        <p lang="sa" className="font-sanskrit text-subhead text-label-secondary font-semibold mt-0.5">
                          {festival.sanskrit}
                        </p>
                      </div>
                    </div>
                    <p className="text-subhead text-label-secondary leading-relaxed mb-4">{festival.shortDesc}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-2 text-footnote pt-3 border-t border-separator">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span lang="hi" className="font-devanagari text-label-secondary truncate">{festival.category}</span>
                      {festival.vrata && (
                        <span lang="hi" className="font-devanagari shrink-0 rounded-chip bg-tint-fill px-2 py-0.5 text-footnote font-medium text-tint">
                          व्रत
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 shrink-0 font-semibold text-tint">
                      <span lang="hi" className="font-devanagari">पूरा विवरण व मंत्र देखें</span>
                      <span aria-hidden="true" className="inline-block motion-safe:transition-transform motion-safe:duration-base motion-safe:ease-spring motion-safe:group-hover:translate-x-1">&rarr;</span>
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
