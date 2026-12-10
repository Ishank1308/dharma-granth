import type React from 'react';
import Link from '@/app/components/SiteLink';
import { SectionTitle } from '@/app/components/apple/PageHeader';
import { getWisdomTopic, type WisdomTopic } from '@/data/wisdom-for-life';
import { wisdomLifeStages } from '@/data/wisdom-life-questions';

const CARD =
  'apple-card group relative isolate flex flex-col overflow-hidden rounded-panel border border-dharma-border/80 bg-dharma-card/75 shadow-raised';

const BUTTON =
  'focus-ring inline-flex min-h-[44px] items-center gap-1 rounded-full bg-dharma-saffron px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-black';

/** Three questions a first-time visitor recognises, each opening the guided library. */
const FEATURED_QUESTIONS: { questionEn: string; questionHi: string; chip: string; stageId: string }[] = [
  {
    questionEn: 'Why am I born, and what can I do with this life?',
    questionHi: 'मेरा जन्म क्यों हुआ, और इस जीवन का क्या करूँ?',
    chip: 'var(--hue-saffron)',
    stageId: 'beginnings',
  },
  {
    questionEn: 'How can I guide my mind when it is restless?',
    questionHi: 'चंचल मन को दिशा कैसे दूँ?',
    chip: 'var(--hue-peacock)',
    stageId: 'learning',
  },
  {
    questionEn: 'Does death end the self?',
    questionHi: 'क्या मृत्यु आत्मा का अंत है?',
    chip: 'var(--hue-indigo)',
    stageId: 'death',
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

function TopicCard({ topic, chip, className }: { topic: WisdomTopic; chip: string; className: string }) {
  return (
    <Link
      href={`/wisdom-for-life/${topic.slug}/`}
      style={{ '--chip': chip } as React.CSSProperties}
      className={`${CARD} ${className} p-5 sm:p-6`}
    >
      <div className="flex items-start gap-3.5">
        <span className="apple-tint-chip font-devanagari text-sm" aria-hidden="true">
          {topic.titleHi.charAt(0)}
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-semibold tracking-[-0.02em] text-dharma-text sm:text-lg">
            <span data-bi="en">{topic.titleEn}</span>{' '}
            <span data-bi="sep" aria-hidden="true" className="font-normal text-dharma-muted">· </span>
            <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-normal text-dharma-muted">
              {topic.titleHi}
            </span>
          </h3>
          <p lang="hi" className="mt-1.5 font-devanagari text-sm leading-relaxed text-dharma-muted">
            {topic.shortDescHi}
          </p>
        </div>
      </div>
      <p className="chevron-nudge mt-4 text-xs font-semibold text-dharma-saffron">
        <span data-bi="en">Read the passages</span>{' '}
        <span lang="hi" data-bi="hi" className="font-devanagari">पाठ पढ़ें</span>
        <span aria-hidden="true"> ›</span>
      </p>
    </Link>
  );
}

export function HomeLifeQuestions() {
  const [stack, row] = [FEATURED_TOPICS.slice(0, 2), FEATURED_TOPICS.slice(2)];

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

      <div className="reveal-grid mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 sm:gap-5">
        {/* The purpose statement: the questions themselves, as one wide feature card */}
        <article
          style={{ '--chip': 'var(--hue-saffron)' } as React.CSSProperties}
          className={`${CARD} justify-between md:col-span-2 xl:col-span-7`}
        >
          <div className="p-6 sm:p-7">
            <p className="text-xs font-semibold text-dharma-saffron">
              <span data-bi="en">What this library is for</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">यह ग्रन्थालय किसके लिए है</span>
            </p>
            <p className="mt-3 max-w-prose text-subhead leading-relaxed text-dharma-muted sm:text-body">
              <span data-bi="en">
                Begin with a question you are actually carrying — of mind, duty, grief or purpose — and read what the Gita, the Upanishads and the wider canon answer.
              </span>{' '}
              <span lang="hi" data-bi="hi" className="font-devanagari">
                मन, कर्तव्य, शोक या जीवन-उद्देश्य के जिस प्रश्न को आप वास्तव में ढो रहे हैं, उसी से आरम्भ करें — और पढ़ें कि गीता, उपनिषद और सम्पूर्ण शास्त्र-परम्परा क्या उत्तर देते हैं।
              </span>
            </p>
          </div>

          <ul className="divide-y divide-[color:var(--separator)] border-t border-[color:var(--separator)]">
            {FEATURED_QUESTIONS.map((item) => (
              <li key={item.questionEn}>
                <Link
                  href={`/wisdom-pathways/#life-stage-${item.stageId}`}
                  className="focus-ring group flex min-h-[44px] items-center gap-3.5 px-6 py-4 transition-colors hover:bg-[color:var(--fill-tertiary)] sm:px-7"
                >
                  <span
                    style={{ '--chip': item.chip } as React.CSSProperties}
                    className="apple-tint-chip text-sm font-semibold"
                    aria-hidden="true"
                  >
                    ?
                  </span>
                  <span className="min-w-0 flex-1 text-sm font-medium leading-snug text-dharma-text transition-colors group-hover:text-dharma-saffron">
                    <span data-bi="en">{item.questionEn}</span>{' '}
                    <span lang="hi" data-bi="hi" className="font-devanagari">{item.questionHi}</span>
                  </span>
                  <span aria-hidden="true" className="text-dharma-muted transition-transform group-hover:translate-x-0.5">›</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="border-t border-[color:var(--separator)] p-6 sm:p-7">
            <Link href="/wisdom-pathways/" className={BUTTON}>
              <span data-bi="en">All {questionCount} life questions</span>{' '}
              <span lang="hi" className="font-devanagari">· सभी प्रश्न</span>
              <span aria-hidden="true">›</span>
            </Link>
          </div>
        </article>

        {/* Two headline topics beside it */}
        <div className="grid gap-4 md:col-span-2 xl:col-span-5 sm:gap-5">
          {stack.map(({ slug, chip }) => {
            const topic = getWisdomTopic(slug);
            return topic ? <TopicCard key={slug} topic={topic} chip={chip} className="flex-1" /> : null;
          })}
        </div>

        {/* Four more ways in */}
        {row.map(({ slug, chip }) => {
          const topic = getWisdomTopic(slug);
          return topic ? <TopicCard key={slug} topic={topic} chip={chip} className="xl:col-span-3" /> : null;
        })}
      </div>
    </section>
  );
}
