'use client';

import { useState, type CSSProperties } from 'react';
import Link from '@/app/components/SiteLink';
import {
  Sun,
  Sunrise,
  Sunset,
  Clock,
  Compass,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
  Calendar,
  ShieldCheck,
} from 'lucide-react';
import { SOLAR_VRATAS } from '@/data/solar-vratas-data';
import { useTodayPanchang } from '@/lib/useTodayPanchang';
import { SITE_URL } from '@/lib/jsonld';
import { ShareImageButton } from '@/app/components/share/ShareImageButton';

const VRATA_HUES = [
  'var(--hue-saffron)',
  'var(--hue-gold)',
  'var(--hue-vermilion)',
  'var(--hue-peacock)',
] as const;

interface SolarClientProps {
  /** Times for the day the site was built: shown only until the browser has today's. */
  initialSolarTimes: {
    sunrise: string;
    sunset: string;
    solarNoon: string;
    dayLength: string;
  };
}

export function SolarVratasClient({ initialSolarTimes }: SolarClientProps) {
  const solarTimes = useTodayPanchang()?.solarTimes ?? initialSolarTimes;
  const [selectedVrataId, setSelectedVrataId] = useState<string>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore
    }
  };

  const displayedVratas = selectedVrataId === 'all'
    ? SOLAR_VRATAS
    : SOLAR_VRATAS.filter((v) => v.id === selectedVrataId);

  const solarMetrics = [
    {
      key: 'sunrise',
      en: 'Sunrise',
      hi: 'सूर्योदय',
      value: solarTimes.sunrise,
      caption: 'Udaya Arghya window',
      hue: 'var(--hue-gold)',
      Icon: Sunrise,
      iconClass: 'text-amber-600 dark:text-amber-400',
    },
    {
      key: 'sunset',
      en: 'Sunset',
      hi: 'सूर्यास्त',
      value: solarTimes.sunset,
      caption: 'Sandhya Arghya window',
      hue: 'var(--hue-vermilion)',
      Icon: Sunset,
      iconClass: 'text-rose-600 dark:text-rose-400',
    },
    {
      key: 'noon',
      en: 'Solar Noon',
      hi: 'मध्याह्न',
      value: solarTimes.solarNoon,
      caption: 'Maximum solar altitude',
      hue: 'var(--hue-indigo)',
      Icon: Compass,
      iconClass: 'text-indigo-600 dark:text-indigo-400',
    },
    {
      key: 'length',
      en: 'Day Length',
      hi: 'दिनमान',
      value: solarTimes.dayLength,
      caption: 'Surya active radiation',
      hue: 'var(--hue-tulsi)',
      Icon: Clock,
      iconClass: 'text-emerald-600 dark:text-emerald-400',
    },
  ] as const;

  return (
    <div className="space-y-12">
      {/* ─── 1. REAL-TIME SOLAR ASTRONOMICAL DIAL ───────────────────────── */}
      <section
        aria-label="Solar Astronomical Parameters"
        style={{ '--chip': 'var(--hue-gold)' } as CSSProperties}
        className="apple-card rounded-panel p-6 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-separator pb-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-footnote font-semibold text-tint">
              <Sun className="w-4 h-4 shrink-0 motion-safe:animate-spin-slow motion-reduce:animate-none" aria-hidden="true" />
              <span>
                <span data-bi="en">Surya Siddhanta Astronomical Coordinates</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">सौर स्थिति</span>
              </span>
            </div>
            <h2 className="text-title-2 font-semibold text-label-primary mt-1">
              Today’s Sacred Solar Arc &amp; Daylight Hours
            </h2>
          </div>

          <Link
            href="/panchang/varas/ravivara/"
            className="focus-ring glass-pill chrome-press chevron-nudge inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-3.5 text-footnote font-semibold text-tint shrink-0"
          >
            <span>Ravivara (Sunday) Vrata Guide</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {solarMetrics.map(({ key, en, hi, value, caption, hue, Icon, iconClass }) => (
            <div
              key={key}
              data-solar-metric={key}
              style={{ '--chip': hue } as CSSProperties}
              className="apple-card rounded-card p-4 space-y-1"
            >
              <div className="flex items-center gap-1.5 text-footnote text-label-secondary">
                <Icon className={`w-4 h-4 shrink-0 ${iconClass}`} aria-hidden="true" />
                <span>
                  <span data-bi="en">{en}</span>
                  <span data-bi="sep" aria-hidden="true"> · </span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">{hi}</span>
                </span>
              </div>
              <p data-solar-value className="apple-stat text-title-2 font-semibold text-label-primary tabular-nums">
                {value}
              </p>
              <p className="text-caption-1 text-label-tertiary">{caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 2. VRATAS FILTER PILLS ─────────────────────────────────────── */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-footnote font-semibold text-label-secondary">
            <span data-bi="en">Select Solar Observance</span>
            <span data-bi="sep" aria-hidden="true"> · </span>
            <span lang="hi" data-bi="hi" className="font-devanagari">सौर व्रत चयन</span>
          </p>
        </div>

        <div role="group" aria-label="सौर व्रत चयन · Select solar observance" className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={selectedVrataId === 'all'}
            onClick={() => setSelectedVrataId('all')}
            className={
              selectedVrataId === 'all'
                ? 'focus-ring apple-pill chrome-press min-h-[44px] px-4 py-2 text-footnote font-semibold'
                : 'focus-ring glass-pill chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-4 py-2 text-footnote font-medium text-label-primary hover:border-tint/45 hover:text-tint'
            }
          >
            <span data-bi="en">All Solar Vratas</span>
            <span data-bi="sep" aria-hidden="true"> · </span>
            <span lang="hi" data-bi="hi" className="font-devanagari">सम्पूर्ण</span>
          </button>
          {SOLAR_VRATAS.map((v) => {
            const active = selectedVrataId === v.id;
            return (
              <button
                key={v.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedVrataId(v.id)}
                className={
                  active
                    ? 'focus-ring apple-pill chrome-press min-h-[44px] px-4 py-2 text-footnote font-semibold'
                    : 'focus-ring glass-pill chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-4 py-2 text-footnote font-medium text-label-primary hover:border-tint/45 hover:text-tint'
                }
              >
                <span data-bi="en">{v.name.split(' (')[0]}</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">{v.nameHi.split(' (')[0]}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ─── 3. VRATAS LISTING ───────────────────────────────────────────── */}
      <section className="space-y-10">
        {displayedVratas.map((vrata, vIdx) => (
          <article
            key={vrata.id}
            id={vrata.slug}
            style={{ '--chip': VRATA_HUES[vIdx % VRATA_HUES.length] } as CSSProperties}
            className="apple-card rounded-panel p-6 sm:p-8 space-y-6"
          >
            {/* Header */}
            <div className="border-b border-separator pb-5 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="glass-pill inline-flex items-center gap-1 rounded-pill border px-3 py-1 text-footnote font-semibold text-tint tabular-nums">
                  {vrata.timing}
                </span>
                <span className="glass-pill inline-flex items-center rounded-pill border px-3 py-1 text-footnote text-label-secondary">
                  Deity: {vrata.deity}
                </span>
              </div>

              <h3 className="text-title-1 font-semibold text-label-primary">
                {vrata.name}
              </h3>
              <p lang="sa" className="font-devanagari text-title-3 font-semibold text-tint">
                {vrata.nameHi}
              </p>
            </div>

            {/* Significance & Astronomy */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-card border border-separator bg-fill-quaternary p-4 sm:p-5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-footnote font-semibold text-tint">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    <span data-bi="en">Significance</span>
                    <span data-bi="sep" aria-hidden="true"> · </span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">धार्मिक व आध्यात्मिक रहस्य</span>
                  </span>
                </div>
                <p lang="hi" className="font-devanagari text-subhead text-label-primary leading-relaxed">
                  {vrata.significanceHi}
                </p>
                <p className="font-serif text-footnote text-label-secondary italic leading-relaxed pt-1">
                  {vrata.significance}
                </p>
              </div>

              <div className="rounded-card border border-separator bg-fill-quaternary p-4 sm:p-5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-footnote font-semibold text-tint">
                  <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    <span data-bi="en">Astronomical Basis</span>
                    <span data-bi="sep" aria-hidden="true"> · </span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">खगोलीय एवं वैज्ञानिक आधार</span>
                  </span>
                </div>
                <p lang="hi" className="font-devanagari text-subhead text-label-primary leading-relaxed">
                  {vrata.astronomyHi}
                </p>
                <p className="font-serif text-footnote text-label-secondary italic leading-relaxed pt-1">
                  {vrata.astronomy}
                </p>
              </div>
            </div>

            {/* 4-Day Timeline Stepper (if Chhath Puja) */}
            {vrata.days && (
              <div className="space-y-4 pt-2">
                <h4 className="text-title-3 font-semibold text-label-primary flex items-center gap-2">
                  <Calendar className="w-4 h-4 shrink-0 text-tint" aria-hidden="true" />
                  <span>
                    <span data-bi="en">The 4-Day Sacred Chronology</span>
                    <span data-bi="sep"> (</span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">चार दिवसीय अनुष्ठान क्रम</span>
                    <span data-bi="sep">)</span>
                  </span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {vrata.days.map((day) => (
                    <div
                      key={day.dayNumber}
                      className="apple-card rounded-card p-4 sm:p-5 space-y-2 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-pill bg-tint-fill text-footnote font-bold text-tint tabular-nums">
                            {day.dayNumber}
                          </span>
                          <span lang="hi" className="font-devanagari text-footnote font-medium text-label-secondary">
                            {day.tithiHi}
                          </span>
                        </div>

                        <h5 className="text-callout font-semibold text-label-primary tabular-nums">
                          Day {day.dayNumber}: {day.name}
                        </h5>
                        <p lang="hi" className="font-devanagari text-footnote text-tint font-semibold mb-2">
                          {day.nameHi}
                        </p>

                        <p lang="hi" className="font-devanagari text-footnote text-label-primary leading-relaxed mb-3">
                          {day.descriptionHi}
                        </p>

                        <ul className="space-y-1.5 text-footnote text-label-secondary border-t border-separator pt-2.5">
                          {day.ritualsHi.map((r, rIdx) => (
                            <li key={rIdx} className="flex items-start gap-1.5">
                              <span className="text-tint font-bold" aria-hidden="true">•</span>
                              <span lang="hi" className="font-devanagari">{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div lang="hi" className="mt-3 pt-2.5 border-t border-separator font-devanagari text-footnote text-label-secondary">
                        प्रसाद: <strong className="text-label-primary font-semibold">{day.prasadHi}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sacred Mantras */}
            <div className="space-y-4 pt-2">
              <h4 className="text-title-3 font-semibold text-label-primary flex items-center gap-2">
                <Sun className="w-4 h-4 shrink-0 text-tint" aria-hidden="true" />
                <span>
                  <span data-bi="en">Sacred Arghya &amp; Dhyana Mantras</span>
                  <span data-bi="sep"> (</span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">अर्घ्य एवं ध्यान मन्त्र</span>
                  <span data-bi="sep">)</span>
                </span>
              </h4>

              <div className="space-y-3">
                {vrata.mantras.map((m, mIdx) => {
                  const mantraKey = `${vrata.id}-m-${mIdx}`;
                  const shareText = `${m.titleHi} (${m.title})\n\n${m.sanskrit}\n\nभावार्थ: ${m.hindi}\n\nEnglish: ${m.english}`;

                  return (
                    <div
                      key={mIdx}
                      className="rounded-card border border-separator bg-fill-quaternary p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-separator pb-2.5">
                        <span className="text-footnote font-semibold text-tint">
                          <span lang="hi" className="font-devanagari">{m.titleHi}</span> · {m.title}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => copyText(shareText, mantraKey)}
                            className="focus-ring glass-pill chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-field border px-3 text-footnote font-semibold text-label-primary hover:border-tint/45 hover:text-tint"
                            aria-label={`Copy ${m.title}`}
                          >
                            {copiedKey === mantraKey ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                          <ShareImageButton
                            passages={[
                              {
                                id: mantraKey,
                                label: m.titleHi,
                                data: {
                                  title: vrata.name,
                                  reference: `${vrata.nameHi} · ${m.titleHi}`,
                                  sanskrit: m.sanskrit,
                                  transliteration: m.iast,
                                  hindi: m.hindi,
                                  translation: m.english,
                                  url: `${SITE_URL}/panchang/solar-vratas/#${vrata.slug}`,
                                },
                              },
                            ]}
                            label={`Share ${m.title} as an image`}
                            heading="Share this mantra"
                            headingHi="साझा करने हेतु सुंदर मन्त्र चित्र बनाएं"
                            compact
                            className="focus-ring glass-pill chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-field border px-3 text-footnote font-semibold text-label-primary hover:border-tint/45 hover:text-tint"
                          />
                        </div>
                      </div>

                      <p
                        lang="sa"
                        className="font-devanagari text-callout sm:text-title-3 font-bold text-label-primary text-center whitespace-pre-line leading-relaxed"
                      >
                        {m.sanskrit}
                      </p>
                      <p className="font-serif text-footnote italic text-label-secondary text-center whitespace-pre-line">
                        {m.iast}
                      </p>

                      <div className="pt-2.5 border-t border-separator text-footnote sm:text-subhead text-label-primary space-y-1.5">
                        <p lang="hi" className="font-devanagari">
                          <strong>भावार्थ:</strong> {m.hindi}
                        </p>
                        <p className="font-serif text-footnote text-label-secondary italic">
                          <strong>English:</strong> {m.english}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Guidelines & Purity Rules */}
            <div className="rounded-card border border-separator bg-fill-quaternary p-4 sm:p-5 space-y-2">
              <div className="flex items-center gap-1.5 text-footnote font-semibold text-label-secondary">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">पवित्रता एवं व्रत नियम</span>
                  <span data-bi="sep" aria-hidden="true"> · </span>
                  <span data-bi="en">Purity &amp; Liturgical Rules</span>
                </span>
              </div>
              <ul className="space-y-1.5 text-footnote text-label-primary">
                {vrata.guidelinesHi.map((g, gIdx) => (
                  <li key={gIdx} className="flex items-start gap-1.5">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold" aria-hidden="true">✓</span>
                    <span lang="hi" className="font-devanagari">{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cross Links */}
            <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-separator text-footnote">
              <span className="text-label-secondary">Related Panchang &amp; Hymn Links:</span>
              <div className="flex flex-wrap items-center gap-2.5">
                {vrata.crossLinks.map((link, lIdx) => (
                  <Link
                    key={lIdx}
                    href={link.href}
                    className="focus-ring glass-pill chrome-press chevron-nudge inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-3.5 text-footnote font-semibold text-tint"
                  >
                    <span lang="hi" className="font-devanagari">{link.labelHi}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
