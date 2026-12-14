import { SectionTitle } from '@/app/components/apple/PageHeader';
import { wisdomLifeStages, wisdomQuestionAnchor, wisdomReferenceHref } from '@/data/wisdom-life-questions';
import { upcomingEvents } from '@/lib/upcoming-events';
import {
  HomeLifeAndKalaClient,
  type HomeLifeQuestionItem,
  type HomeSeedEvent,
} from './HomeLifeAndKalaClient';

/**
 * Picks 12 balanced daily life questions across all six life stages (two per stage in round-robin
 * order) at build time so the homepage pre-renders real, crawlable text while keeping the inline
 * page payload compact (~4 KB instead of all 40 questions).
 */
function buildHomeQuestionDeck(): { items: HomeLifeQuestionItem[]; totalQuestions: number } {
  const totalQuestions = wisdomLifeStages.reduce((sum, stage) => sum + stage.questions.length, 0);
  const items: HomeLifeQuestionItem[] = [];
  for (let round = 0; round < 2; round++) {
    for (const stage of wisdomLifeStages) {
      const q = stage.questions[round];
      if (!q) continue;
      items.push({
        stageEn: stage.titleEn,
        stageHi: stage.titleHi,
        questionEn: q.questionEn,
        questionHi: q.questionHi,
        answerEn: q.answerEn,
        answerHi: q.answerHi,
        anchor: wisdomQuestionAnchor(q.questionEn),
        refs: q.references.map((label) => ({ label, href: wisdomReferenceHref(label) })),
      });
    }
  }
  return { items, totalQuestions };
}

function buildDayOfYear(d: Date): number {
  const start = Date.UTC(d.getUTCFullYear(), 0, 0);
  const today = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  return Math.max(1, Math.floor((today - start) / 86_400_000));
}

export function HomeLifeAndKala() {
  const now = new Date();
  const { items, totalQuestions } = buildHomeQuestionDeck();
  const seedQuestionIndex = items.length > 0 ? buildDayOfYear(now) % items.length : 0;
  const seedEvents: HomeSeedEvent[] = upcomingEvents(4, now).map(({ nameHi, nameEn, date, href, kind }) => ({
    nameHi,
    nameEn,
    date,
    href,
    kind,
  }));

  return (
    <section
      aria-labelledby="home-inquiry-heading"
      className="mx-auto max-w-content px-gutter pb-10 2xl:max-w-wide sm:pb-12"
    >
      <SectionTitle
        id="home-inquiry-heading"
        size="title-1"
        title="Daily life questions & upcoming events"
        titleHi="आज का जीवन-प्रश्न व आगामी पर्व"
      />
      <HomeLifeAndKalaClient
        questions={items}
        seedQuestionIndex={seedQuestionIndex}
        totalQuestions={totalQuestions}
        seedEvents={seedEvents}
      />
    </section>
  );
}
