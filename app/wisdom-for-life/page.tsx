import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { collectionPageLd } from '@/lib/jsonld';
import { PageCover } from '@/app/components/PagePhoto';
import { PageHeader } from '@/app/components/apple/PageHeader';
import { WisdomClient } from './WisdomClient';
import { toTopicCard } from '@/lib/wisdom-topic-card';
import { wisdomTopics, wisdomCategories } from '@/data/wisdom-for-life';

export const metadata: Metadata = {
  title: 'Wisdom for Life — जीवन के लिए शास्त्रीय मार्गदर्शन',
  description:
    'Source-linked passages from the Gita and Upanishads for reflecting on life questions, relationships, discipline, grief, purpose, and attention.',
  alternates: { canonical: '/wisdom-for-life/' },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: 'Wisdom for Life — जीवन के लिए शास्त्रीय मार्गदर्शन — Dharma Granth',
    description:
      'Life questions opened through verses already in the library, without requiring a scripture name first.',
    url: 'https://dharmagranth.dev/wisdom-for-life/',
  },
};

export default function WisdomForLifeIndexPage() {
  const structuredData = collectionPageLd({
    path: '/wisdom-for-life/',
    crumbName: 'Wisdom for Life',
    name: 'Wisdom for Life — जीवन के लिए शास्त्रीय मार्गदर्शन',
    description:
      'Source-linked passages from the Gita and Upanishads for reflecting on life questions, relationships, discipline, grief, purpose, and attention.',
    items: wisdomCategories
      .filter((c) => c.key !== 'all')
      .map((c) => ({
        id: c.key,
        name: c.labelEn,
        alt: c.labelHi,
        description: c.description,
        type: 'Thing',
      })),
  });

  return (
    <main className="min-h-screen bg-dharma-bg">
      <JsonLd data={structuredData} />
      {/* The same header as the other hub pages: title at the left, picture beside it. */}
      <PageHeader
        eyebrow="Study & guidance"
        eyebrowHi="स्वाध्याय व मार्गदर्शन"
        title="Wisdom for Life"
        titleHi="जीवन के लिए शास्त्रीय मार्गदर्शन"
        cover={<PageCover photo="krishna" />}
        lead={
          <>
            <span data-bi="en">
              Start from a life question, a situation or a practice, and read the passages chosen for it. For study and reflection, not diagnosis or treatment.
            </span>{' '}
            <span lang="hi" data-bi="hi" className="font-devanagari">
              जीवन के प्रश्नों और परिस्थितियों के अनुसार चयनित शास्त्रीय पाठ पढ़ें। ये अध्ययन और मनन के विषय हैं, निदान या उपचार नहीं।
            </span>
          </>
        }
      />

      {/* ── Client Search, Filters & Cards ───────────────────────── */}
      <WisdomClient wisdomTopics={wisdomTopics.map(toTopicCard)} wisdomCategories={wisdomCategories} />
    </main>
  );
}
