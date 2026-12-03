import type React from 'react';
import Link from '@/app/components/SiteLink';
import { Compass, Sparkles, Flame } from 'lucide-react';
import { SectionTitle } from '@/app/components/apple/PageHeader';
import { HomeLivePanchang } from './HomeLivePanchang';
import { HomeSadhanaPulse } from './HomeSadhanaPulse';

/** Popular ways in, shown as chips so the shorter cards hold something useful beside their taller
 *  neighbours instead of empty space. Plain server-rendered links: no script on the home page. */
const LIFE_PATHWAYS = [
  { href: '/wisdom-pathways/gita-on-fear/', hi: 'भय', en: 'Fear' },
  { href: '/wisdom-pathways/krishna-on-duty/', hi: 'कर्तव्य', en: 'Duty' },
  { href: '/wisdom-pathways/sanatan-on-grief/', hi: 'शोक', en: 'Grief' },
  { href: '/wisdom-pathways/yoga-on-mind/', hi: 'मन', en: 'The mind' },
  { href: '/wisdom-pathways/upanishads-on-self/', hi: 'आत्मा', en: 'The self' },
] as const;

const POPULAR_MANTRAS = [
  { href: '/mantras/gayatri-mantra/', hi: 'गायत्री', en: 'Gayatri' },
  { href: '/mantras/mahamrityunjaya/', hi: 'महामृत्युंजय', en: 'Mahamrityunjaya' },
  { href: '/mantras/hanuman-chalisa/', hi: 'हनुमान चालीसा', en: 'Hanuman Chalisa' },
  { href: '/mantras/shiva-tandava/', hi: 'शिव ताण्डव', en: 'Shiva Tandava' },
  { href: '/mantras/lalita-sahasranama/', hi: 'ललिता सहस्रनाम', en: 'Lalita Sahasranama' },
] as const;

function ChipRow({ label, items }: { label: string; items: ReadonlyArray<{ href: string; hi: string; en: string }> }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-dharma-border/75 bg-dharma-bg/65 px-3 py-1.5 text-xs font-medium text-dharma-muted transition-colors hover:border-dharma-saffron/45 hover:text-dharma-text"
          >
            <span lang="hi" data-bi="hi" className="font-devanagari text-dharma-text">{item.hi}</span>{' '}
            <span data-bi="en-only">{item.en}</span>
          </Link>
        </li>
      ))}
    </ul>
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

      <p className="mb-6 mt-2 max-w-[62ch] text-sm leading-relaxed text-dharma-muted sm:text-base">
        A little reading, reflection or practice — choose a doorway into the living traditions.
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 sm:gap-5">
        {/* 1. Live Panchang & Muhurta */}
        <article
          style={{ '--chip': 'var(--hue-saffron)' } as React.CSSProperties}
          className="apple-card group relative isolate flex min-h-[220px] sm:min-h-[275px] flex-col justify-between overflow-hidden rounded-panel border border-dharma-saffron/35 bg-dharma-card/75 bg-gradient-to-br from-dharma-saffron/12 via-dharma-card/70 to-dharma-card/80 p-6 shadow-raised motion-safe:transition-transform motion-safe:duration-base motion-safe:hover:-translate-y-1 md:col-span-2 xl:col-span-7 sm:p-7"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full border border-dharma-saffron/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-12 size-52 rounded-full border border-dharma-saffron/10" />
          <div>
            <HomeLivePanchang />
          </div>

          <div className="mt-5 flex flex-wrap gap-2 pt-3 border-t border-dharma-border/60">
            <Link
              href="/panchang/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full bg-dharma-saffron px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-black"
            >
              <span lang="hi" className="font-devanagari">दैनिक पंचांग</span>
              <span aria-hidden="true">›</span>
            </Link>
            <Link
              href="/panchang/calendar/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-1.5 text-xs font-medium text-dharma-text/75 underline decoration-dharma-border underline-offset-4 transition-colors hover:text-dharma-saffron hover:decoration-dharma-saffron/50"
            >
              <span lang="hi" className="font-devanagari">मासिक कैलेंडर</span>
            </Link>
            <Link
              href="/panchang/muhurta/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-1.5 text-xs font-medium text-dharma-text/75 underline decoration-dharma-border underline-offset-4 transition-colors hover:text-dharma-saffron hover:decoration-dharma-saffron/50"
            >
              <span lang="hi" className="font-devanagari">मुहूर्त तालिका</span>
            </Link>
          </div>
        </article>

        {/* 2. Wisdom Pathways & Life Guidance */}
        <article
          style={{ '--chip': 'var(--hue-lotus)' } as React.CSSProperties}
          className="apple-card group relative isolate flex min-h-[220px] sm:min-h-[275px] flex-col justify-between overflow-hidden rounded-panel border border-dharma-border/80 bg-dharma-card/75 bg-gradient-to-br from-dharma-card/80 via-dharma-card/70 to-dharma-maroon/12 p-6 shadow-raised motion-safe:transition-transform motion-safe:duration-base motion-safe:hover:-translate-y-1 md:col-span-2 xl:col-span-5 sm:p-7"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-16 size-52 rounded-full border border-dharma-maroon/15" />
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-saffron-800 dark:text-saffron-300">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span data-bi="en" className="uppercase tracking-wider">Guided Inquiry</span>
              <span data-bi="sep" aria-hidden="true">·</span>
              <span lang="hi" data-bi="hi" className="font-devanagari">ज्ञान मार्ग</span>
            </span>

            <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-dharma-text sm:text-2xl">
              <Link href="/wisdom-pathways/" className="focus-ring rounded hover:text-dharma-saffron transition-colors">
                <span data-bi="en">Wisdom Pathways</span>{' '}
                <span data-bi="sep" aria-hidden="true" className="font-normal text-dharma-muted">· </span>
                <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-normal text-dharma-muted">
                  जीवन-मार्गदर्शन
                </span>
              </Link>
            </h3>

            <p lang="hi" className="mt-2.5 font-devanagari text-sm leading-relaxed text-dharma-muted">
              मानसिक तनाव, कर्तव्य-संकट, शोक, अहंकार और आत्म-जिज्ञासा — जीवन की वास्तविक परिस्थितियों से जुड़कर शास्त्रों का क्रमिक अध्ययन करें।
            </p>
            <ChipRow label="जीवन के प्रश्न · Start from a life question" items={LIFE_PATHWAYS} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2 pt-3 border-t border-dharma-border/60">
            <Link
              href="/wisdom-pathways/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full bg-dharma-saffron px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-black"
            >
              <span lang="hi" className="font-devanagari">ज्ञान मार्ग चुनें</span>
              <span aria-hidden="true">›</span>
            </Link>
            <Link
              href="/wisdom-for-life/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-1.5 text-xs font-medium text-dharma-text/75 underline decoration-dharma-border underline-offset-4 transition-colors hover:text-dharma-saffron hover:decoration-dharma-saffron/50"
            >
              <span lang="hi" className="font-devanagari">जीवन-समस्या समाधान</span>
            </Link>
            <Link
              href="/ask/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-1.5 text-xs font-medium text-dharma-text/75 underline decoration-dharma-border underline-offset-4 transition-colors hover:text-dharma-saffron hover:decoration-dharma-saffron/50"
            >
              <span lang="hi" className="font-devanagari">धर्म जिज्ञासा</span>
            </Link>
          </div>
        </article>

        {/* 3. Sacred Mantras & Pilgrimage */}
        <article
          style={{ '--chip': 'var(--hue-peacock)' } as React.CSSProperties}
          className="apple-card group relative isolate flex min-h-[200px] sm:min-h-[235px] flex-col justify-between overflow-hidden rounded-panel border border-dharma-border/80 bg-dharma-card/75 bg-gradient-to-br from-dharma-card/80 to-dharma-saffron/12 p-6 shadow-raised motion-safe:transition-transform motion-safe:duration-base motion-safe:hover:-translate-y-1 xl:col-span-6 sm:p-7"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 size-44 rounded-full border border-dharma-saffron/15" />
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-saffron-800 dark:text-saffron-300">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span data-bi="en" className="uppercase tracking-wider">Vedic Chants</span>
              <span data-bi="sep" aria-hidden="true">·</span>
              <span lang="hi" data-bi="hi" className="font-devanagari">मन्त्र व तीर्थ</span>
            </span>

            <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-dharma-text sm:text-2xl">
              <Link href="/mantras/" className="focus-ring rounded hover:text-dharma-saffron transition-colors">
                <span data-bi="en">Sacred Mantras</span>{' '}
                <span data-bi="sep" aria-hidden="true" className="font-normal text-dharma-muted">· </span>
                <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-normal text-dharma-muted">
                  मन्त्र व शान्ति पाठ
                </span>
              </Link>
            </h3>

            <p lang="hi" className="mt-2.5 font-devanagari text-sm leading-relaxed text-dharma-muted">
              गायत्री, महामृत्युंजय एवं औपनिषद शान्ति मन्त्रों का शुद्ध संस्कृत पाठ, पदच्छेद, ऋषि-छन्द परिचय और सरल हिन्दी भावार्थ।
            </p>
            <ChipRow label="लोकप्रिय पाठ · Most read" items={POPULAR_MANTRAS} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2 pt-3 border-t border-dharma-border/60">
            <Link
              href="/mantras/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full bg-dharma-saffron px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-black"
            >
              <span lang="hi" className="font-devanagari">मन्त्र संग्रह खोलें</span>
              <span aria-hidden="true">›</span>
            </Link>
            <Link
              href="/locations/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-1.5 text-xs font-medium text-dharma-text/75 underline decoration-dharma-border underline-offset-4 transition-colors hover:text-dharma-saffron hover:decoration-dharma-saffron/50"
            >
              <span lang="hi" className="font-devanagari">पवित्र स्थान</span>
            </Link>
          </div>
        </article>

        {/* 4. Daily Sadhana & Puja Vidhi */}
        <article
          style={{ '--chip': 'var(--hue-gold)' } as React.CSSProperties}
          className="apple-card group relative isolate flex min-h-[200px] sm:min-h-[235px] flex-col justify-between overflow-hidden rounded-panel border border-dharma-border/80 bg-dharma-card/75 bg-gradient-to-br from-dharma-card/80 to-dharma-gold/12 p-6 shadow-raised motion-safe:transition-transform motion-safe:duration-base motion-safe:hover:-translate-y-1 xl:col-span-6 sm:p-7"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -bottom-14 size-44 rounded-full border border-dharma-gold/15" />
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-saffron-800 dark:text-saffron-300">
              <Flame className="h-4 w-4" aria-hidden="true" />
              <span data-bi="en" className="uppercase tracking-wider">Daily Practice</span>
              <span data-bi="sep" aria-hidden="true">·</span>
              <span lang="hi" data-bi="hi" className="font-devanagari">दैनिक साधना</span>
            </span>

            <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-dharma-text sm:text-2xl">
              <Link href="/practice/" className="focus-ring rounded hover:text-dharma-saffron transition-colors">
                <span data-bi="en">Sadhana &amp; Rituals</span>{' '}
                <span data-bi="sep" aria-hidden="true" className="font-normal text-dharma-muted">· </span>
                <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-normal text-dharma-muted">
                  जप, ध्यान व पूजा विधि
                </span>
              </Link>
            </h3>

            <p lang="hi" className="mt-2.5 font-devanagari text-sm leading-relaxed text-dharma-muted">
              शांत 108-मनका जप माला, प्राणायाम श्वास-लय, 365-दिवसीय गीता स्वाध्याय संकल्प और पारम्परिक वैदिक पूजा विधान।
            </p>
            <HomeSadhanaPulse />
          </div>

          <div className="mt-5 flex flex-wrap gap-2 pt-3 border-t border-dharma-border/60">
            <Link
              href="/practice/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full bg-dharma-saffron px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-black"
            >
              <span lang="hi" className="font-devanagari">साधना कक्ष</span>
              <span aria-hidden="true">›</span>
            </Link>
            <Link
              href="/practice/gita-sankalpa/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-1.5 text-xs font-medium text-dharma-text/75 underline decoration-dharma-border underline-offset-4 transition-colors hover:text-dharma-saffron hover:decoration-dharma-saffron/50"
            >
              <span lang="hi" className="font-devanagari">गीता संकल्प (365 दिन)</span>
            </Link>
            <Link
              href="/rituals/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-lg px-1.5 text-xs font-medium text-dharma-text/75 underline decoration-dharma-border underline-offset-4 transition-colors hover:text-dharma-saffron hover:decoration-dharma-saffron/50"
            >
              <span lang="hi" className="font-devanagari">पूजा व संस्कार</span>
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
