import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from '@/app/components/SiteLink';
import { Compass, Sparkles, ShieldCheck, ChevronRight, BookOpen } from 'lucide-react';
import { calculateEducationalPanchang, PRESET_LOCATIONS, todayForLocation } from '@/lib/panchang';
import { MUHURTA_FAQS } from '@/data/muhurta-data';
import { PanchangLimbSwitcher } from '@/app/panchang/components/PanchangLimbSwitcher';
import { MuhurtaMatrixClient } from './MuhurtaMatrixClient';
import { JsonLd } from '@/app/components/JsonLd';

const LIMB_GUIDE_LINKS = [
  { href: '/panchang/tithis/', hi: 'तिथि दर्शिका', en: '30 Tithi Archetypes', hue: 'var(--hue-indigo)' },
  { href: '/panchang/varas/', hi: 'वार दर्शिका', en: '7 Planetary Weekdays', hue: 'var(--hue-saffron)' },
  { href: '/panchang/nakshatras/', hi: 'नक्षत्र दर्शिका', en: '27 Lunar Mansions', hue: 'var(--hue-peacock)' },
  { href: '/panchang/karanas/', hi: 'करण दर्शिका', en: '11 Karana Energies', hue: 'var(--hue-tulsi)' },
  { href: '/panchang/yogas/', hi: 'योग दर्शिका', en: '27 Solar-Lunar Yogas', hue: 'var(--hue-lotus)', spanLast: true },
] as const;

export const metadata: Metadata = {
  title: 'मुहूर्त कैलेंडर · Muhurta Calendar | Dharma Granth',
  description:
    'तिथि और शहर चुनकर राहुकाल, अभिजीत मुहूर्त और पञ्चाङ्ग के पाँच अङ्ग देखें। पारम्परिक मुहूर्त नियमों का अध्ययन करें।',
  alternates: {
    canonical: 'https://dharmagranth.dev/panchang/muhurta/',
  },
  openGraph: {
    title: 'मुहूर्त कैलेंडर · Muhurta Calendar',
    description:
      'चुनी हुई तिथि और शहर के लिए अनुमानित राहुकाल, अभिजीत मुहूर्त और पारम्परिक पञ्चाङ्ग नियम देखें।',
    url: 'https://dharmagranth.dev/panchang/muhurta/',
    siteName: 'Dharma Granth',
    images: [
      {
        url: 'https://dharmagranth.dev/og/muhurta.png',
        width: 1200,
        height: 630,
        alt: 'Vedic Muhurta Decision Matrix',
      },
    ],
    locale: 'hi_IN',
    type: 'article',
  },
};

export default function MuhurtaPage() {
  const panchang = calculateEducationalPanchang(todayForLocation(PRESET_LOCATIONS[0]), PRESET_LOCATIONS[0]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://dharmagranth.dev/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Panchang',
            item: 'https://dharmagranth.dev/panchang/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Muhurta Decision Matrix',
            item: 'https://dharmagranth.dev/panchang/muhurta/',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: MUHURTA_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.questionHi,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answerHi,
          },
        })),
      },
    ],
  };

  return (
    <main className="apple-scope panchang-scope panchang-limb min-h-screen bg-dharma-bg text-dharma-text pb-20 relative overflow-hidden" data-limb="muhurta">
      {/* Radiant Muhurta Gold Aura Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[460px] w-full max-w-5xl rounded-full bg-radial from-amber-400/22 via-saffron-500/12 to-transparent blur-3xl"
      />

      <JsonLd data={jsonLd} />

      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-separator bg-gradient-to-b from-saffron-500/10 via-amber-500/5 to-transparent pt-10 pb-12 z-10">
        <div className="max-w-content mx-auto px-gutter">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-footnote text-label-secondary mb-4">
            <Link href="/" className="tap-target inline-flex items-center hover:text-tint transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <Link href="/panchang/" className="tap-target inline-flex items-center hover:text-tint transition">
              <span data-bi="en">Panchang</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">पञ्चाङ्ग</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="text-label-primary font-medium">
              <span data-bi="en">Muhurta Matrix</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">मुहूर्त निर्णय</span>
            </span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saffron-500/10 border border-saffron-500/20 text-footnote font-semibold text-saffron-700 dark:text-saffron-300 mb-3">
              <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                <span lang="hi" data-bi="hi" className="font-devanagari">पञ्चाङ्ग शुद्धि एवं काल-विज्ञान</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span data-bi="en">Vedic Timing Shastra</span>
              </span>
            </div>

            <h1 className="text-large-title font-semibold text-label-primary leading-tight mb-4">
              <span lang="hi" data-bi="hi" className="font-devanagari">मुहूर्त कैलेंडर</span>
              <span data-bi="en" className="block text-title-2 text-saffron-700 dark:text-saffron-400 font-normal mt-1">
                Muhurta Calendar &amp; Panchang Study
              </span>
            </h1>

            <p lang="hi" className="font-devanagari text-subhead sm:text-callout text-label-secondary leading-relaxed mb-6">
              आप तिथि और शहर चुनकर राहुकाल, अभिजीत मुहूर्त और उस दिन के पञ्चाङ्ग को एक साथ देख सकते हैं। विद्यारम्भ, गृहप्रवेश, यात्रा, नवीन कार्य और साधना से जुड़े पारम्परिक नियमों को उदाहरणों के साथ समझें।
            </p>

            <div className="flex flex-wrap items-center gap-3 text-footnote text-label-secondary">
              <span className="glass-pill inline-flex items-center gap-1.5 px-3.5 py-2 rounded-field border">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span lang="hi" className="font-devanagari">पञ्चाङ्ग शुद्धि सिद्धान्त</span>
              </span>
              <span className="glass-pill inline-flex items-center gap-1.5 px-3.5 py-2 rounded-field border tabular-nums">
                <Sparkles className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span lang="hi" className="font-devanagari">5 पारम्परिक कार्य-श्रेणियाँ</span>
              </span>
              <span className="glass-pill inline-flex items-center gap-1.5 px-3.5 py-2 rounded-field border">
                <BookOpen className="w-4 h-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                <span lang="hi" className="font-devanagari">संवादात्मक सिम्युलेटर</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <PanchangLimbSwitcher activeLimb="muhurta" />

      {/* Main Interactive Matrix */}
      <section className="max-w-content mx-auto px-gutter pt-8 relative z-10" aria-label="Muhurta Decision Matrix">
        <MuhurtaMatrixClient
          initialPanchang={{
            isoDate: panchang.isoDate,
            dayOfWeekIndex: panchang.date.getDay(),
            dayOfWeek: panchang.dayOfWeek,
            dayOfWeekHi: panchang.dayOfWeekHi,
            tithiNumber: panchang.tithi.number,
            tithiName: panchang.tithi.name,
            tithiNameHi: panchang.tithi.nameHi,
            paksha: panchang.paksha.name,
            pakshaHi: panchang.paksha.nameHi,
            nakshatraIndex: panchang.nakshatra.index,
            nakshatraName: panchang.nakshatra.name,
            nakshatraNameHi: panchang.nakshatra.nameHi,
            karanaName: panchang.karana.name,
            karanaNameHi: panchang.karana.nameHi,
            yogaIndex: panchang.yoga.index,
            yogaName: panchang.yoga.name,
            yogaNameHi: panchang.yoga.nameHi,
            solarTimes: panchang.solarTimes,
          }}
        />

        {/* Educational Disclaimer */}
        <div className="apple-card mt-12 p-5 rounded-card text-footnote text-label-secondary leading-relaxed">
          <p lang="hi" className="font-devanagari">
            <strong className="text-label-primary">अध्ययन और गणना · Study and calculation</strong>। इस पृष्ठ पर समय अनुमानित हैं और अनुकूलता अंक पारम्परिक नियमों के अध्ययन के लिए हैं। विवाह, मन्दिर प्रतिष्ठा और अन्य संस्कारों के लिए स्थानीय दृक-पञ्चाङ्ग और अपने आचार्य से समय की पुष्टि करें।
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
            <a className="tap-target inline-flex items-center underline underline-offset-2 hover:text-label-primary" href="https://www.drikpanchang.com/panchang/rahu-kaal.html">
              <span lang="hi" className="font-devanagari">राहुकाल की गणना</span>&nbsp;· Rahu Kalam method
            </a>
            <span aria-hidden="true"> · </span>
            <a className="tap-target inline-flex items-center underline underline-offset-2 hover:text-label-primary" href="https://www.drikpanchang.com/muhurat/daily/abhijit-muhurat.html">
              <span lang="hi" className="font-devanagari">अभिजीत की गणना</span>&nbsp;· Abhijit method
            </a>
            <span aria-hidden="true"> · </span>
            <a className="tap-target inline-flex items-center underline underline-offset-2 hover:text-label-primary" href="https://gml.noaa.gov/grad/solcalc/solareqns.PDF">
              <span lang="hi" className="font-devanagari">सौर गणना</span>&nbsp;· NOAA solar equations
            </a>
          </p>
        </div>

        {/* Cross Links to Panchang Limbs */}
        <div className="mt-8 pt-8 border-t border-separator">
          <h4 lang="hi" className="font-devanagari text-title-3 font-semibold text-label-primary mb-3">
            पञ्चाङ्ग के पाँचों अङ्गों का विस्तृत अध्ययन करें:
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {LIMB_GUIDE_LINKS.map((limb) => (
              <Link
                key={limb.href}
                href={limb.href}
                style={{ '--chip': limb.hue } as CSSProperties}
                className={`apple-card apple-card-link chevron-nudge flex min-h-[44px] flex-col items-center justify-center rounded-card p-4 text-center ${
                  'spanLast' in limb && limb.spanLast ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <strong lang="hi" className="block font-devanagari text-subhead font-semibold text-label-primary">
                  {limb.hi}
                </strong>
                <span className="mt-0.5 block text-caption-1 tabular-nums text-label-secondary">
                  {limb.en}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
