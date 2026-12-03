import type React from 'react';
import Link from '@/app/components/SiteLink';
import { SectionTitle } from '@/app/components/apple/PageHeader';
import { HomeLivePanchang } from './HomeLivePanchang';

const CARD =
  'apple-card group relative isolate flex flex-col justify-between overflow-hidden rounded-panel border border-dharma-border/80 bg-dharma-card/75 p-6 shadow-raised sm:p-7';

const BUTTON =
  'focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full bg-dharma-saffron px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-black';

/** One card for each living tradition: a title, one line and one way in. Nothing else. */
function GatewayCard({
  className,
  href,
  title,
  titleHi,
  line,
  action,
}: {
  className: string;
  href: string;
  title: string;
  titleHi: string;
  line: string;
  action: string;
}) {
  return (
    <article className={`${CARD} ${className}`}>
      <div>
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-dharma-text sm:text-2xl">
          <Link href={href} className="focus-ring rounded transition-colors hover:text-dharma-saffron">
            <span data-bi="en">{title}</span>{' '}
            <span data-bi="sep" aria-hidden="true" className="font-normal text-dharma-muted">· </span>
            <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-normal text-dharma-muted">
              {titleHi}
            </span>
          </Link>
        </h3>
        <p lang="hi" className="mt-2.5 font-devanagari text-sm leading-relaxed text-dharma-muted">
          {line}
        </p>
      </div>
      <div className="mt-5">
        <Link href={href} className={BUTTON}>
          <span lang="hi" className="font-devanagari">{action}</span>
          <span aria-hidden="true">›</span>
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
            <HomeLivePanchang />
          </div>
          <div className="mt-5">
            <Link href="/panchang/" className={BUTTON}>
              <span lang="hi" className="font-devanagari">दैनिक पंचांग</span>
              <span aria-hidden="true">›</span>
            </Link>
          </div>
        </article>

        <GatewayCard
          className="md:col-span-2 xl:col-span-5"
          href="/wisdom-pathways/"
          title="Wisdom Pathways"
          titleHi="जीवन-मार्गदर्शन"
          line="भय, कर्तव्य, शोक और आत्म-जिज्ञासा जैसे जीवन के प्रश्नों से शास्त्रों का क्रमिक अध्ययन।"
          action="ज्ञान मार्ग चुनें"
        />
        <GatewayCard
          className="xl:col-span-6"
          href="/mantras/"
          title="Sacred Mantras"
          titleHi="मन्त्र व शान्ति पाठ"
          line="गायत्री, महामृत्युंजय एवं शान्ति मन्त्रों का शुद्ध पाठ और सरल हिन्दी भावार्थ।"
          action="मन्त्र संग्रह खोलें"
        />
        <GatewayCard
          className="xl:col-span-6"
          href="/practice/"
          title="Sadhana & Rituals"
          titleHi="जप, ध्यान व पूजा विधि"
          line="जप माला, प्राणायाम, गीता स्वाध्याय संकल्प और पूजा विधि।"
          action="साधना कक्ष"
        />
      </div>
    </section>
  );
}
