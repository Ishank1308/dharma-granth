import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { webPageLd } from '@/lib/jsonld';
import { PracticeDashboard } from './PracticeDashboard';

export const metadata: Metadata = {
  title: 'साधना — Daily Practice',
  description:
    'A private daily practice dashboard: daily verse, daily prayers, japa counter, meditation timer and breath pacer. Stays on your device.',
  alternates: { canonical: '/practice/' },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: 'साधना — Daily Practice — Dharma Granth',
    description:
      'A private daily practice dashboard: daily verse, daily prayers, japa counter, meditation timer, and breath pacer.',
    url: 'https://dharmagranth.dev/practice/',
  },
};

const PRACTICE_JSON_LD = webPageLd({
  path: '/practice/',
  crumbName: 'Sadhana',
  name: 'साधना — Daily Practice — Dharma Granth',
  description:
    'A private daily practice dashboard: daily verse, daily prayers, japa counter, meditation timer and breath pacer. Stays on your device.',
});

export default function PracticePage() {
  return (
    <>
      <JsonLd data={PRACTICE_JSON_LD} />
      <PracticeDashboard />
    </>
  );
}
