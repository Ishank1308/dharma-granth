import Link from '@/app/components/SiteLink';
import type { VerseSituation } from '@/lib/verse-insights';

/**
 * "जीवन प्रसंग": plain links from a verse page to the Wisdom for Life pages that cite the verse.
 * Server HTML only, so a crawler reaches every such page from the verses it quotes. It sits outside
 * the "verse-answers" section because the chapter card copies that section and already shows these links.
 */
export function VerseLifeTopics({ topics }: { topics: VerseSituation[] }) {
  if (topics.length === 0) return null;
  return (
    <nav aria-labelledby="verse-life-topics" className="mt-6">
      <h2 id="verse-life-topics" className="text-sm font-semibold text-dharma-muted">
        <span lang="hi" data-bi="hi" className="font-devanagari">जीवन प्रसंग</span>{' '}
        <span data-bi="en" data-bi-lead>In daily life</span>
      </h2>
      <ul className="mt-2 flex flex-wrap gap-2">
        {topics.map((t) => (
          <li key={t.slug}>
            <Link
              href={t.href}
              className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-dharma-border bg-dharma-bg/60 px-4 text-sm transition-colors hover:border-saffron-500/60"
            >
              <span lang="hi" className="font-devanagari font-semibold">{t.hi}</span>{' '}
              <span className="text-dharma-muted">{t.en}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
