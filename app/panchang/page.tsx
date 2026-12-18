import React, { type CSSProperties } from 'react';
import Link from '@/app/components/SiteLink';
import { PanchangCalendar } from '@/app/components/PanchangCalendar';
import { InteractiveKalaStudio } from '@/app/components/panchang/InteractiveKalaStudio';
import { PanchangCosmos } from '@/app/components/cosmos/PanchangCosmos';
import { SectionTitle } from '@/app/components/apple/PageHeader';
import { ObservanceNotice } from '@/app/components/puja/ObservanceNotice';
import { Star, ArrowRight, Moon, Sun, Layers, Calendar, Clock, Compass } from 'lucide-react';

const WHY = [
  {
    title: 'Self-study',
    text: 'The mind moves between outward growth in the bright fortnight (Śukla) and quiet taking-in during the dark one (Kṛṣṇa). Reading plans that follow these rhythms come easier.',
  },
  {
    title: 'Scripture in context',
    text: 'The Mahabharata and the Ramayana name nakṣatras, tithis and muhūrtas for their great events. Knowing the calendar makes those passages vivid.',
  },
  {
    title: 'Honesty over fortune-telling',
    text: 'We share classical Pañcāṅga-Śuddhi principles transparently for study, never personal fortune-telling. Major family saṃskāras and temple rites belong to your sampradāya and a trusted ācārya.',
  },
];

const FAQ = [
  {
    q: 'Why does my paper calendar show a different tithi end time?',
    a: 'Printed almanacs such as Kalnirnay or the Jagannath Panjika are set for one city. A hundred kilometres east or west, sunrise moves by minutes, which can change the tithi on days with a tight morning boundary.',
  },
  {
    q: 'What is udaya tithi, and why does it name the day?',
    a: 'In the Smārta tradition the tithi current at local sunrise governs that solar day for fasts and vratas, even if it ends ten minutes later.',
  },
  {
    q: 'Why does sunrise say “Unavailable” for some places?',
    a: 'Without verified coordinates, or in polar regions where the sun does not rise or set, we show nothing rather than an invented time. Study rests on truthfulness (satya), not false precision.',
  },
];

const LUNAR_VRATAS = [
  {
    href: '/panchang/ekadashi/',
    title: 'एकादशी व्रत (Ekadashi)',
    titleEn: '11th Lunar Day',
    desc: 'पद्म पुराण अनुसार मन व इंद्रिय शुद्धि — 2026–2028 की समस्त तिथियाँ व पारण समय।',
    icon: '🌿',
    badge: 'हरि-वासर',
    hue: 'var(--hue-tulsi)',
  },
  {
    href: '/panchang/pradosh/',
    title: 'प्रदोष व्रत (Pradosh Vrat)',
    titleEn: '13th Twilight Japa',
    desc: 'त्रयोदशी तिथि पर शिव-पूजा — सोम, भौम व शनि प्रदोष के शुभ मुहूर्त व महात्म्य।',
    icon: '🔱',
    badge: 'शिव सायुज्य',
    hue: 'var(--hue-indigo)',
  },
  {
    href: '/panchang/purnima/',
    title: 'पूर्णिमा तिथियाँ (Purnima)',
    titleEn: 'Full Moon Calendar',
    desc: 'सत्यनारायण व्रत, शरद व कार्तिक पूर्णिमा, व्यास पूजा एवं चंद्र दर्शन की तिथियाँ।',
    icon: '🌕',
    badge: 'पूर्ण चंद्र',
    hue: 'var(--hue-gold)',
  },
  {
    href: '/panchang/amavasya/',
    title: 'अमावस्या तिथियाँ (Amavasya)',
    titleEn: 'New Moon Calendar',
    desc: 'पितृ तर्पण, मौनी व सोमवती अमावस्या, और अंतर्मुखी आत्म-चिंतन का विधान।',
    icon: '🌑',
    badge: 'पितृ कार्य',
    hue: 'var(--hue-lotus)',
  },
] as const;

const LIMB_DIRECTORY = [
  {
    num: '1.',
    hi: 'तिथि',
    sub: '16 Lunar Days',
    titleEn: '16 Tithis',
    titleHi: 'पंच-तिथि वर्ग',
    desc: 'Pratipada to Purnima & Amavasya — Nanda, Bhadra, Jaya, Rikta, and Poorna classes.',
    href: '/panchang/tithis/',
    cta: 'Explore Tithis',
    hue: 'var(--hue-indigo)',
    Icon: Moon,
  },
  {
    num: '2.',
    hi: 'वार',
    sub: '7 Weekdays',
    titleEn: '7 Varas',
    titleHi: 'सप्त वासर',
    desc: 'Ravivara to Shanivara — presiding Graha lords, Hora cycles, elements, and sacred fasts.',
    href: '/panchang/varas/',
    cta: 'Explore Varas',
    hue: 'var(--hue-saffron)',
    Icon: Clock,
  },
  {
    num: '3.',
    hi: 'नक्षत्र',
    sub: '27 Asterisms',
    titleEn: '27 Nakshatras',
    titleHi: '27 नक्षत्र',
    desc: 'From Ashwini to Revati — presiding Vedic deities, Sukta citations, and contemplation.',
    href: '/panchang/nakshatras/',
    cta: 'Explore Nakshatras',
    hue: 'var(--hue-peacock)',
    Icon: Star,
  },
  {
    num: '4.',
    hi: 'योग',
    sub: '27 Nitya Yogas',
    titleEn: '27 Yogas',
    titleHi: '27 नित्य योग',
    desc: 'Additive solar-lunar arcs (Vishkambha to Vaidhriti) — auspicious and reflective states.',
    href: '/panchang/yogas/',
    cta: 'Explore Yogas',
    hue: 'var(--hue-lotus)',
    Icon: Sun,
  },
  {
    num: '5.',
    hi: 'करण',
    sub: '11 Half-Tithis',
    titleEn: '11 Karanas',
    titleHi: '11 करण',
    desc: '7 Movable (Chara) & 4 Fixed (Sthira) half-tithis, including the rules of Vishti (Bhadra).',
    href: '/panchang/karanas/',
    cta: 'Explore Karanas',
    hue: 'var(--hue-tulsi)',
    Icon: Layers,
  },
] as const;

export default function PanchangPage() {
  return (
    <main data-cosmos data-deva-labels className="apple-scope min-h-screen bg-dharma-bg">
      {/* ─── THE NIGHT SKY: Kāla-chakra and the five limbs of time ───────── */}
      <PanchangCosmos />

      {/* ─── MAIN CALENDAR INTERFACE ──────────────────────────────────────── */}
      <section className="relative mx-auto max-w-content px-gutter -mt-6 sm:-mt-8 pb-10 sm:pb-16 z-10">
        <ObservanceNotice className="mb-4 material-regular" />
        <PanchangCalendar />
        <InteractiveKalaStudio />

        {/* ─── FULL MONTHLY FESTIVAL CALENDAR BANNER ─────────────────────── */}
        <div
          className="apple-card mt-5 sm:mt-8 rounded-panel p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6"
          style={{ '--chip': 'var(--hue-saffron)' } as CSSProperties}
        >
          <div className="space-y-2 max-w-2xl">
            <span className="glass-pill inline-flex flex-wrap items-center gap-1.5 rounded-pill border px-3 py-1 text-footnote font-semibold text-tint tabular-nums">
              <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                <span lang="hi" className="font-devanagari">मासिक पंचांग व पर्व कैलेंडर</span> · 2026–2028
              </span>
            </span>
            <h3 className="text-title-2 font-semibold text-label-primary">
              Interactive Solar &amp; Lunar Festival Calendar
            </h3>
            <p className="text-subhead text-label-secondary leading-relaxed">
              Explore month-by-month calendar grids for 2026, 2027, and 2028 with daily Udaya Tithis, Nakshatras, sacred Ekadashis, Pradosha fasts, Purnima, Amavasya, and major Hindu festivals.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              href="/panchang/calendar/"
              className="focus-ring apple-pill chrome-press chevron-nudge min-h-[44px] px-5 py-3 text-footnote font-semibold"
            >
              <span lang="hi" className="font-devanagari">मासिक कैलेंडर खोलें</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* ─── SACRED LUNAR OBSERVANCES & VRATAS ──────────────────────────── */}
        <section aria-labelledby="panchang-vratas" className="mt-16">
          <SectionTitle
            id="panchang-vratas"
            size="title-2"
            eyebrow="Tithi & Vrata Observances"
            eyebrowHi="पवित्र तिथियाँ व व्रत"
            title="Sacred Lunar Observances"
          />
          <p className="max-w-text text-body leading-relaxed text-label-secondary">
            Classical scriptural guidelines, authentic astronomical dates, and spiritual contemplation for key lunar days.
          </p>

          <div className="reveal-grid fluid-grid-xs mt-6">
            {LUNAR_VRATAS.map((v) => (
              <Link
                key={v.href}
                href={v.href}
                style={{ '--chip': v.hue } as CSSProperties}
                className="apple-card apple-card-link chevron-nudge group flex flex-col justify-between rounded-card p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-field border border-separator bg-fill-quaternary text-callout"
                    >
                      {v.icon}
                    </span>
                    <span
                      lang="hi"
                      className="glass-pill rounded-pill border px-2.5 py-0.5 font-devanagari text-footnote font-semibold text-tint"
                    >
                      {v.badge}
                    </span>
                  </div>
                  <h3 className="text-title-3 font-semibold text-label-primary group-hover:text-tint transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-footnote text-tint font-semibold mb-1.5">
                    {v.titleEn}
                  </p>
                  <p lang="hi" className="font-devanagari text-footnote text-label-secondary leading-relaxed">
                    {v.desc}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-end gap-1.5 text-footnote font-semibold text-tint">
                  <span lang="hi" className="font-devanagari">तिथियाँ देखें</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          <div className="reveal-grid fluid-grid-xs fluid-grid-five mt-5 sm:mt-8">
            {LIMB_DIRECTORY.map(({ num, hi, sub, titleEn, titleHi, desc, href, cta, hue, Icon }) => (
              <div
                key={href}
                style={{ '--chip': hue } as CSSProperties}
                className="apple-card rounded-card p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <span className="inline-flex flex-wrap items-center gap-1.5 text-footnote font-semibold text-tint tabular-nums">
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {num} <span lang="hi" className="font-devanagari">{hi}</span> · {sub}
                    </span>
                  </span>
                  <h3 className="text-title-3 font-semibold text-label-primary">
                    <span data-bi="en">{titleEn}</span>
                    <span data-bi="sep"> (</span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">{titleHi}</span>
                    <span data-bi="sep">)</span>
                  </h3>
                  <p className="text-footnote text-label-secondary leading-relaxed">
                    {desc}
                  </p>
                </div>
                <div>
                  <Link
                    href={href}
                    className="focus-ring apple-pill chrome-press chevron-nudge min-h-[44px] px-4 py-2 text-footnote font-semibold"
                  >
                    <span>{cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* ─── SOLAR VRATAS & SAURAMANA FEATURE CARD ─────────────────────── */}
          <div
            className="apple-card mt-5 sm:mt-8 rounded-panel p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
            style={{ '--chip': 'var(--hue-gold)' } as CSSProperties}
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="glass-pill inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-footnote font-semibold text-tint">
                  <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    <span data-bi="en">Sauramana Liturgy</span>
                    <span data-bi="sep"> · </span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">सौर व्रत एवं अर्घ्य विधान</span>
                  </span>
                </span>
                <span className="text-footnote text-label-secondary">
                  Chhath Puja · Ratha Saptami · Makar Sankranti · Bhanu Saptami
                </span>
              </div>
              <h3 className="text-title-2 font-semibold text-label-primary">
                Sacred Solar Vratas &amp; Arghya Vidhi
              </h3>
              <p className="text-subhead text-label-secondary max-w-2xl leading-relaxed">
                Explore liturgical guides, Vedic Arghya mantras, and astronomical coordinates for the Sun-god’s greatest festivals, including the four-day Chhath Puja sequence.
              </p>
            </div>
            <div className="shrink-0 self-start md:self-center">
              <Link
                href="/panchang/solar-vratas/"
                className="focus-ring apple-pill chrome-press chevron-nudge min-h-[44px] px-5 py-3 text-subhead font-semibold"
              >
                <span>Explore Solar Vratas</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* ─── MUHURTA DECISION MATRIX FEATURE CARD ─────────────────────── */}
          <div
            className="apple-card mt-6 rounded-panel p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
            style={{ '--chip': 'var(--hue-indigo)' } as CSSProperties}
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="glass-pill inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-footnote font-semibold text-tint">
                  <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    <span data-bi="en">Panchanga-Shuddhi</span>
                    <span data-bi="sep"> · </span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">मुहूर्त निर्णय तालिका</span>
                  </span>
                </span>
                <span className="text-footnote text-label-secondary">
                  Vidya-Arambha · Griha-Pravesha · Yatra · Vrata · Nutan Karya · Aushadha
                </span>
              </div>
              <h3 className="text-title-2 font-semibold text-label-primary">
                Muhurta Calendar &amp; Study
              </h3>
              <p className="text-subhead text-label-secondary max-w-2xl leading-relaxed">
                Choose a date and city to see approximate Rahu Kalam and Abhijit windows. Explore the five Panchang limbs and compare traditional rules for common activities.
              </p>
            </div>
            <div className="shrink-0 self-start md:self-center">
              <Link
                href="/panchang/muhurta/"
                className="focus-ring apple-pill chrome-press chevron-nudge min-h-[44px] px-5 py-3 text-subhead font-semibold"
              >
                <span>Open Muhurta Calendar</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ─── WHY THE FIVE LIMBS ─────────────────────────────────────────── */}
        <section aria-labelledby="panchang-why" className="mt-20">
          <SectionTitle
            id="panchang-why"
            size="title-1"
            eyebrow="The Vedic view of time"
            eyebrowHi="पञ्चाङ्ग तत्त्व दर्शन"
            title="Why learn the five limbs of time"
          />
          <p className="max-w-text text-body leading-relaxed text-label-secondary">
            In Vedic thought time (<em>Kāla</em>) is a rhythm, not a ticker: the play between the Sun (vitality,{' '}
            <em>Prāṇa</em>) and the Moon (reflective mind, <em>Manas</em>).
          </p>

          <ol className="reveal-grid mt-6 sm:mt-10 grid gap-4 sm:gap-6 md:grid-cols-3">
            {WHY.map((w, i) => (
              <li key={w.title} className="apple-card rounded-card p-5 sm:p-6">
                <p className="apple-stat glass-pill inline-flex h-7 min-w-7 items-center justify-center rounded-pill border px-2.5 text-footnote font-semibold text-tint tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 text-title-3 font-semibold text-label-primary">{w.title}</h3>
                <p className="mt-1.5 text-subhead leading-relaxed text-label-secondary">{w.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ─── QUESTIONS ───────────────────────────────────────────────────── */}
        <section aria-labelledby="panchang-faq" className="mt-20">
          <SectionTitle id="panchang-faq" title="Questions" titleHi="जिज्ञासा" />
          <div className="apple-group">
            {FAQ.map((f) => (
              <details key={f.q} className="fold-ease apple-row group block !py-0 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-3 text-callout text-label-primary">
                  <span>{f.q}</span>
                  <span aria-hidden="true" className="apple-chevron transition group-open:rotate-90">›</span>
                </summary>
                <p className="pb-4 text-subhead leading-relaxed text-label-secondary">{f.a}</p>
              </details>
            ))}
          </div>

          <p className="mt-8 flex flex-wrap gap-3 text-body">
            <Link
              href="/festivals/"
              className="focus-ring glass-pill chrome-press chevron-nudge inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-4 text-subhead font-medium text-tint"
            >
              <span data-bi="en">Festivals</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">उत्सव</span>
              <span aria-hidden="true">›</span>
            </Link>
            <Link
              href="/panchang/solar-vratas/"
              className="focus-ring glass-pill chrome-press chevron-nudge inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-4 text-subhead font-medium text-tint"
            >
              <span data-bi="en">Solar Vratas</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">सौर व्रत</span>
              <span aria-hidden="true">›</span>
            </Link>
            <Link
              href="/practice/"
              className="focus-ring glass-pill chrome-press chevron-nudge inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-4 text-subhead font-medium text-tint"
            >
              <span data-bi="en">Daily practice</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">साधना</span>
              <span aria-hidden="true">›</span>
            </Link>
          </p>
        </section>
      </section>
    </main>
  );
}
