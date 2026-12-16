import type React from 'react';
import Link from '@/app/components/SiteLink';
import { SectionTitle } from '@/app/components/apple/PageHeader';
import { HomeLivePanchang } from './HomeLivePanchang';

const CARD =
  'apple-card group relative isolate flex flex-col justify-between overflow-hidden rounded-panel border border-separator-strong/80 bg-surface-raised/75 p-6 shadow-raised motion-safe:transition-shadow duration-standard ease-out-soft hover:shadow-lifted motion-reduce:transition-none sm:p-7';

const BUTTON =
  'focus-ring group/btn inline-flex min-h-[44px] items-center gap-1.5 rounded-pill bg-dharma-saffron px-4 py-2 text-caption font-semibold text-white transition-opacity duration-fast hover:opacity-90 dark:text-black';

/** Small quick-entry pills that fill a card's quiet middle with real ways in. */
const PILL =
  'glass-pill focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-3.5 py-2 text-caption text-label-primary motion-safe:transition-all duration-fast ease-out-soft hover:border-dharma-saffron/60 hover:text-tint motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 motion-reduce:transition-none motion-reduce:transform-none';

const ARROW = (
  <span
    aria-hidden="true"
    className="inline-block motion-safe:transition-transform duration-standard ease-standard motion-safe:group-hover/btn:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
  >
    ›
  </span>
);

function BentoIndexRow({
  index,
  kickerEn,
  kickerHi,
}: {
  index: string;
  kickerEn: string;
  kickerHi: string;
}) {
  return (
    <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-separator/70 pb-3">
      <span className="inline-flex items-center gap-2">
        <span
          aria-hidden="true"
          className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-pill bg-tint-fill px-2 font-sans text-caption-2 font-bold tabular-nums text-tint ring-1 ring-inset ring-dharma-saffron/25"
        >
          {index}
        </span>
        <span className="text-caption-2 font-semibold uppercase tracking-wider text-label-tertiary">
          {kickerEn}
        </span>
      </span>
      <span lang="hi" className="font-devanagari text-caption-2 font-medium text-label-tertiary">
        {kickerHi}
      </span>
    </div>
  );
}

/** One card for each living tradition: a title, one line, a few quick ways in and one main action. */
function GatewayCard({
  className,
  chip,
  index,
  kickerEn,
  kickerHi,
  href,
  title,
  titleHi,
  line,
  action,
  glyph,
  pills,
}: {
  className: string;
  chip: string;
  index: string;
  kickerEn: string;
  kickerHi: string;
  href: string;
  title: string;
  titleHi: string;
  line: string;
  action: string;
  /** A large, quiet Devanagari watermark in the corner. */
  glyph: string;
  pills?: Array<{ href: string; hi: string; en: string }>;
}) {
  return (
    <article
      style={{ '--chip': chip } as React.CSSProperties}
      className={`${CARD} ${className}`}
    >
      <span
        aria-hidden="true"
        lang="sa"
        className="pointer-events-none absolute -bottom-6 right-3 -z-10 select-none font-devanagari text-9xl font-bold leading-none text-dharma-saffron/[0.07] motion-safe:transition-transform duration-deliberate ease-out-soft motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
      >
        {glyph}
      </span>
      <div>
        <BentoIndexRow index={index} kickerEn={kickerEn} kickerHi={kickerHi} />
        <h3 className="text-title-3 font-semibold tracking-[-0.02em] text-label-primary sm:text-title-2">
          <Link href={href} className="focus-ring rounded-control transition-colors duration-fast hover:text-tint">
            <span data-bi="en">{title}</span>{' '}
            <span data-bi="sep" aria-hidden="true" className="font-normal text-label-tertiary">· </span>
            <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-normal text-label-tertiary">
              {titleHi}
            </span>
          </Link>
        </h3>
        <p lang="hi" className="mt-2.5 font-devanagari text-subhead leading-relaxed text-label-secondary">
          {line}
        </p>
        {pills && pills.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${title}: quick links`}>
            {pills.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={PILL}>
                  <span lang="hi" className="font-devanagari font-medium">{p.hi}</span>
                  <span className="text-label-tertiary">{p.en}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-5 border-t border-separator/60 pt-4">
        <Link href={href} className={BUTTON}>
          <span lang="hi" className="font-devanagari">{action}</span>
          {ARROW}
        </Link>
      </div>
    </article>
  );
}

export function HomeSanctuaryGateway() {
  return (
    <section aria-labelledby="home-sanctuary-heading" className="mx-auto max-w-content px-gutter pb-10 2xl:max-w-wide sm:pb-12">
      <SectionTitle
        id="home-sanctuary-heading"
        size="title-1"
        title="Living sanctuary"
        titleHi="पंचांग, साधना व जीवन-दर्शन"
      />

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 sm:gap-5">
        {/* 1. Live Panchang: today's tithi for the reader's city */}
        <article
          style={{ '--chip': 'var(--hue-saffron)' } as React.CSSProperties}
          className={`${CARD} md:col-span-2 xl:col-span-7`}
        >
          <div>
            <BentoIndexRow index="01" kickerEn="Living Time" kickerHi="काल-चक्र" />
            <HomeLivePanchang />
          </div>
          <div className="mt-5 border-t border-separator/60 pt-4">
            <Link href="/panchang/" className={BUTTON}>
              <span lang="hi" className="font-devanagari">दैनिक पंचांग</span>
              {ARROW}
            </Link>
          </div>
        </article>

        <GatewayCard
          className="md:col-span-2 xl:col-span-5"
          chip="var(--hue-peacock)"
          index="02"
          kickerEn="Inquiry"
          kickerHi="ज्ञान-पथ"
          href="/wisdom-pathways/"
          title="Wisdom Pathways"
          titleHi="जीवन-मार्गदर्शन"
          line="भय, कर्तव्य, शोक और आत्म-जिज्ञासा जैसे जीवन के प्रश्नों से शास्त्रों का क्रमिक अध्ययन।"
          action="ज्ञान मार्ग चुनें"
          glyph="ज्ञा"
          pills={[
            { href: '/wisdom-pathways/gita-on-fear/', hi: 'भय', en: 'Fear' },
            { href: '/wisdom-pathways/krishna-on-duty/', hi: 'कर्तव्य', en: 'Duty' },
            { href: '/wisdom-pathways/sanatan-on-grief/', hi: 'शोक', en: 'Grief' },
            { href: '/wisdom-pathways/yoga-on-mind/', hi: 'मन', en: 'Mind' },
            { href: '/wisdom-pathways/upanishads-on-self/', hi: 'आत्मा', en: 'Self' },
          ]}
        />
        <GatewayCard
          className="xl:col-span-6"
          chip="var(--hue-indigo)"
          index="03"
          kickerEn="Chants"
          kickerHi="मन्त्र-संग्रह"
          href="/mantras/"
          title="Sacred Mantras"
          titleHi="मन्त्र व शान्ति पाठ"
          line="गायत्री, महामृत्युंजय एवं शान्ति मन्त्रों का शुद्ध पाठ और सरल हिन्दी भावार्थ।"
          action="मन्त्र संग्रह खोलें"
          glyph="ॐ"
          pills={[
            { href: '/mantras/gayatri-mantra/', hi: 'गायत्री', en: 'Gayatri' },
            { href: '/mantras/mahamrityunjaya/', hi: 'महामृत्युंजय', en: 'Mahamrityunjaya' },
            { href: '/mantras/asato-ma-sadgamaya/', hi: 'असतो मा', en: 'Asato ma' },
          ]}
        />
        <GatewayCard
          className="xl:col-span-6"
          chip="var(--hue-lotus)"
          index="04"
          kickerEn="Practice"
          kickerHi="दैनिक साधना"
          href="/practice/"
          title="Sadhana & Rituals"
          titleHi="जप, ध्यान व पूजा विधि"
          line="जप माला, प्राणायाम, गीता स्वाध्याय संकल्प और पूजा विधि।"
          action="साधना कक्ष"
          glyph="जप"
          pills={[
            { href: '/practice/#practice-japa', hi: 'जप माला', en: 'Japa' },
            { href: '/practice/#practice-meditation', hi: 'ध्यान', en: 'Meditation' },
            { href: '/practice/#practice-pranayama', hi: 'प्राणायाम', en: 'Breath' },
            { href: '/rituals/', hi: 'पूजा विधि', en: 'Rituals' },
          ]}
        />
      </div>
    </section>
  );
}
