import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { webPageLd } from '@/lib/jsonld';
import { DailyDharmaJourneySession } from '@/app/components/daily/DailyDharmaJourneySession';
import { PageHeader } from '@/app/components/apple/PageHeader';
import { PageCover } from '@/app/components/PagePhoto';

export const metadata: Metadata = {
  title: 'Daily Dharma Journey · दैनिक धर्म यात्रा',
  description:
    'A calm daily session with one verse: original Sanskrit, slow pronunciation, plain meaning, a modern example and private reflection. No streaks.',
  alternates: { canonical: '/daily/' },
  openGraph: {
    title: 'Daily Dharma Journey · दैनिक धर्म यात्रा',
    description:
      'A calm daily session with one verse: original Sanskrit, slow pronunciation, plain meaning, a modern example and private reflection. No streaks.',
    url: '/daily/',
    images: [DEFAULT_OG_IMAGE],
  },
};

const DAILY_JSON_LD = webPageLd({
  path: '/daily/',
  crumbName: 'Daily Dharma Journey',
  name: 'Daily Dharma Journey · दैनिक धर्म यात्रा',
  description:
    'A calm daily session with one verse: original Sanskrit, slow pronunciation, plain meaning, a modern example and private reflection. No streaks.',
});

export default function DailyJourneyPage() {
  return (
    <main className="min-h-screen bg-dharma-bg">
      <JsonLd data={DAILY_JSON_LD} />
      {/* The same header as the other hub pages; the session below names its own lesson. */}
      <PageHeader
        width="article"
        eyebrow="Sadhana"
        eyebrowHi="साधना"
        title="Daily Dharma Journey"
        titleHi="दैनिक धर्म यात्रा"
        lead="One verse a day: the Sanskrit, its plain meaning, an example from life today and a private reflection. Nothing is counted."
        cover={<PageCover photo="dawn" />}
      />
      <DailyDharmaJourneySession />
    </main>
  );
}
