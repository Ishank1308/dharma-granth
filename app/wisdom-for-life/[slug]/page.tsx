import { clipDescription, pickTitle } from '@/lib/meta-text';
import { getLibraryFacts } from '@/lib/library-server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { pageLd, articleLd, definedTermLd } from '@/lib/jsonld';
import {
  wisdomTopics,
  getWisdomTopic,
} from '@/data/wisdom-for-life';
import { TopicDetailClient } from './TopicDetailClient';
import { TopicIllustration } from '../TopicIllustrations';
import { getLiteraryVerseMeta, type VerseEditorialLayer } from '@/lib/literary-commentary';
import { conceptPageHref } from '@/lib/concept-page-href';
import { searchHeading } from '@/data/search-intent';
import Link from '@/app/components/SiteLink';
import { ArrowLeft } from 'lucide-react';

export function generateStaticParams() {
  return wisdomTopics.map((topic) => ({
    slug: topic.slug,
  }));
}

export async function generateMetadata(
  props: {
    params: Promise<{ slug: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  const topic = getWisdomTopic(params.slug);
  if (!topic) {
    return {
      title: 'Topic Not Found',
    };
  }

  const heading = searchHeading(topic.slug, topic.verses);
  const ogTitle = heading
    ? `${heading.en} — ${topic.titleHi}`
    : `${topic.titleEn} (${topic.titleHi}) — Wisdom for Life`;
  const title = pickTitle([
    heading && `${heading.en} — ${topic.titleHi} | Dharma Granth`,
    heading && `${heading.en} — ${topic.titleHi}`,
    `${topic.titleEn} (${topic.titleHi}) — Gita & Scriptures | Dharma Granth`,
    `${topic.titleEn} (${topic.titleHi}) — शास्त्रीय मार्गदर्शन`,
    `${topic.titleEn} — ${topic.titleHi}`,
    heading?.en,
    `${topic.titleEn} | Dharma Granth`,
  ]);
  const lead = topic.verses[0];
  const description = clipDescription(
    [lead?.sanskritDevanagari, lead?.literalTranslationHi || lead?.literalTranslationEn, topic.shortDescHi || topic.shortDescEn]
      .filter(Boolean)
      .join(' — '),
    158,
  );

  const keywords = [
    heading?.en,
    heading?.hi,
    topic.titleEn,
    topic.titleHi,
    `Bhagavad Gita ${topic.titleEn}`,
    `Gita on ${topic.titleEn}`,
    `${topic.titleHi} पर गीता श्लोक`,
    'hindu philosophy life guidance',
    'dharma granth',
  ].filter((k): k is string => Boolean(k));

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: `/wisdom-for-life/${topic.slug}/` },
    openGraph: {
      type: 'article',
      locale: 'en_US',
      alternateLocale: ['hi_IN'],
      images: [DEFAULT_OG_IMAGE],
      title: `${ogTitle} — Dharma Granth`,
      description,
      url: `https://dharmagranth.dev/wisdom-for-life/${topic.slug}/`,
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function WisdomTopicPage(
  props: {
    params: Promise<{ slug: string }>;
  }
) {
  const params = await props.params;
  const topic = getWisdomTopic(params.slug);
  if (!topic) {
    notFound();
  }

  // Where each cited text's Sanskrit comes from, measured from the library's own data files.
  const libraryFacts: Record<string, { host?: string; fetched?: string }> = {};
  topic.verses.forEach((v) => {
    if (libraryFacts[v.scriptureId]) return;
    const facts = getLibraryFacts(v.scriptureId);
    libraryFacts[v.scriptureId] = { host: facts.sourceHost, fetched: facts.sourceFetched };
  });

  const heading = searchHeading(topic.slug, topic.verses);
  const currentIndex = wisdomTopics.findIndex((t) => t.slug === topic.slug);
  const prevTopic = currentIndex > 0 ? wisdomTopics[currentIndex - 1] : undefined;
  const nextTopic =
    currentIndex < wisdomTopics.length - 1 ? wisdomTopics[currentIndex + 1] : undefined;

  // SEO FAQPage & Article Structured Data
  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: heading
          ? heading.en
          : `What do Hindu scriptures teach about ${topic.titleEn} (${topic.titleHi})?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: topic.compassionateIntro.bodyEn || topic.shortDescEn,
        },
      },
      {
        '@type': 'Question',
        name: `${topic.titleHi} पर भगवद्गीता और उपनिषदों का क्या संदेश है?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: topic.compassionateIntro.bodyHi || topic.shortDescHi,
        },
      },
      {
        '@type': 'Question',
        name: `Which verses from Bhagavad Gita or Upanishads guide us through ${topic.titleEn}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Key verses include ${topic.verses.map((v) => v.referenceDisplay).join(', ')}. For example, ${topic.verses[0]?.referenceDisplay}: "${topic.verses[0]?.literalTranslationEn}"`,
        },
      },
      {
        '@type': 'Question',
        name: `How to practically apply spiritual wisdom for ${topic.titleEn} in daily life?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            topic.reflections[0]?.dailyPractice ||
            topic.compassionateIntro.spiritualFoundationEn,
        },
      },
    ],
  };

  const curatedLiteraryByVerseId: Record<string, VerseEditorialLayer> = {};
  topic.verses.forEach((v) => {
    const meta = getLiteraryVerseMeta(v.scriptureId, v.chapterNumber, v.verseNumber);
    if (meta.isCurated) curatedLiteraryByVerseId[v.id] = meta;
  });

  return (
    <div className="min-h-screen bg-dharma-bg">
      <JsonLd
        data={pageLd(
          [
            { name: 'Wisdom for Life', path: '/wisdom-for-life' },
            { name: topic.titleEn, path: `/wisdom-for-life/${topic.slug}` },
          ],
          articleLd({
            path: `/wisdom-for-life/${topic.slug}`,
            headline: `${topic.titleEn} (${topic.titleHi})`,
            description: topic.shortDescEn,
          }),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      {/* Breadcrumb and the way back to the list. Rendered here on the server: it is static, and a
          link rendered by this page keeps the link code in this page's own script files. */}
      <nav
        aria-label="Breadcrumb"
        className="max-w-content mx-auto px-4 sm:px-6 pt-6 pb-4 flex items-center justify-between text-xs sm:text-sm text-dharma-muted"
      >
        <div className="flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-saffron-600 transition">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/wisdom-for-life/" className="hover:text-saffron-600 transition">
            Wisdom for Life
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-dharma-text font-medium">{topic.titleEn}</span>
        </div>

        <Link
          href="/wisdom-for-life/"
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap pl-3 text-xs font-semibold text-saffron-700 dark:text-saffron-400 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All {wisdomTopics.length} topics</span>
        </Link>
      </nav>
      <TopicDetailClient
        // Concepts without a page of their own link to the concepts index instead of a 404.
        topic={{ ...topic, relatedConcepts: topic.relatedConcepts.map((c) => ({ ...c, href: conceptPageHref(c.id) })) }}
        libraryFacts={libraryFacts}
        prevTopic={prevTopic}
        nextTopic={nextTopic}
        searchLine={heading}
        illustration={<TopicIllustration topicId={topic.id} size={160} />}
        curatedLiteraryByVerseId={curatedLiteraryByVerseId}
      />
    </div>
  );
}
