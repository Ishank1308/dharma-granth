import type React from 'react';
import Link from '@/app/components/SiteLink';
import { SectionTitle } from '@/app/components/apple/PageHeader';
import { getWisdomTopic } from '@/data/wisdom-for-life';
import { wisdomLifeStages } from '@/data/wisdom-life-questions';

const CARD =
  'apple-card group relative isolate flex flex-col justify-between overflow-hidden rounded-panel border border-dharma-border/80 bg-dharma-card/75 p-5 shadow-raised transition-transform duration-standard hover:-translate-y-0.5 sm:p-6';

const BUTTON =
  'focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full bg-dharma-saffron px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-black';

/** Three questions a first-time visitor recognises, each opening the guided library. */
const FEATURED_QUESTIONS: { questionEn: string; questionHi: string }[] = [
  {
    questionEn: 'Why am I born, and what can I do with this life?',
    questionHi: 'मेरा जन्म क्यों हुआ, और इस जीवन का क्या करूँ?',
  },
  {
    questionEn: 'How can I guide my mind when it is restless?',
    questionHi: 'चंचल मन को दिशा कैसे दूँ?',
  },
  {
    questionEn: 'Does death end the self?',
    questionHi: 'क्या मृत्यु आत्मा का अंत है?',
  },
];

/** Six of the thirteen wisdom-for-life topics, chosen to span emotion, conduct and purpose. */
const FEATURED_TOPICS: { slug: string; chip: string }[] = [
  { slug: 'stress-and-worry', chip: 'var(--hue-peacock)' },
  { slug: 'fear-and-courage', chip: 'var(--hue-vermilion)' },
  { slug: 'anger', chip: 'var(--hue-saffron)' },
  { slug: 'grief-and-loss', chip: 'var(--hue-indigo)' },
  { slug: 'discipline', chip: 'var(--hue-gold)' },
  { slug: 'meaning-of-life', chip: 'var(--hue-lotus)' },
];

const questionCount = wisdomLifeStages.reduce((total, stage) => total + stage.questions.length, 0);

export function HomeLifeQuestions() {
  return (
    <section aria-labelledby="home-questions-heading" className="mx-auto max-w-content px-gutter pb-10 2xl:max-w-wide sm:pb-12 pt-section">
      <SectionTitle
        id="home-questions-heading"
        size="title-1"
        title="Life questions, scripture answers"
        titleHi="जीवन के प्रश्न, शास्त्र से उत्तर"
        action={
          <Link href="/wisdom-pathways/" className="chevron-nudge inline-flex min-h-[44px] items-center text-body text-dharma-saffron hover:underline">
            <span>सभी {questionCount} प्रश्न देखें</span> <span aria-hidden="true">&nbsp;›</span>
          </Link>
        }
      />
      <p className="mt-3 max-w-prose text-sm leading-relaxed text-dharma-muted sm:text-subhead">
        <span data-bi="en">
          This library answers real questions — of mind, duty, grief and purpose — from the Gita, Upanishads and the wider canon.
        </span>{' '}
        <span lang="hi" data-bi="hi" className="font-devanagari">
          मन, कर्तव्य, शोक और जीवन-उद्देश्य के सच्चे प्रश्नों के उत्तर यहाँ गीता, उपनिषदों और सम्पूर्ण शास्त्र-परम्परा से दिए गए हैं।
        </span>
      </p>

      {/* A. The questions themselves — the clearest statement of what this site is for */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {FEATURED_QUESTIONS.map((item) => (
          <Link
            key={item.questionEn}
            href="/wisdom-pathways/"
            className="focus-ring group flex min-h-[44px] items-center gap-3 rounded-card border border-dharma-border/80 bg-dharma-card/75 p-4 shadow-raised transition-transform duration-standard hover:-translate-y-0.5"
          >
            <span aria-hidden="true" className="shrink-0 text-lg text-dharma-saffron">?</span>
            <span className="text-sm font-medium leading-snug text-dharma-text transition-colors group-hover:text-dharma-saffron">
              <span data-bi="en">{item.questionEn}</span>{' '}
              <span lang="hi" data-bi="hi" className="font-devanagari">{item.questionHi}</span>
            </span>
          </Link>
        ))}
      </div>

      {/* B. The wisdom-for-life topics — the way in */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
        {FEATURED_TOPICS.map(({ slug, chip }) => {
          const topic = getWisdomTopic(slug);
          if (!topic) return null;
          return (
            <article
              key={slug}
              style={{ '--chip': chip } as React.CSSProperties}
              className={CARD}
            >
              <div>
                <h3 className="text-base font-semibold tracking-[-0.02em] text-dharma-text sm:text-lg">
                  <Link href={`/wisdom-for-life/${slug}/`} className="focus-ring rounded transition-colors hover:text-dharma-saffron">
                    <span data-bi="en">{topic.titleEn}</span>{' '}
                    <span data-bi="sep" aria-hidden="true" className="font-normal text-dharma-muted">· </span>
                    <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-normal text-dharma-muted">
                      {topic.titleHi}
                    </span>
                  </Link>
                </h3>
                <p lang="hi" className="mt-2 font-devanagari text-sm leading-relaxed text-dharma-muted">
                  {topic.shortDescHi}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* C. The way deeper */}
      <div className="mt-6">
        <Link href="/wisdom-for-life/" className={BUTTON}>
          <span data-bi="en">Wisdom for Life</span>{' '}
          <span lang="hi" className="font-devanagari">· जीवन-मार्गदर्शन</span>
          <span aria-hidden="true">›</span>
        </Link>
      </div>
    </section>
  );
}
