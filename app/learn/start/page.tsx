import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { webPageLd } from '@/lib/jsonld';
import { StartJourney } from './StartJourney';

export const metadata: Metadata = {
  title: 'Discover Your Path · अपना अध्ययन मार्ग खोजें',
  description:
    'Answer five short questions to find a serene, non-intimidating starting point through Hindu scriptures. No account required; your choices stay on your device.',
  alternates: { canonical: '/learn/start/' },
  openGraph: {
    title: 'Discover Your Path · अपना अध्ययन मार्ग खोजें',
    description:
      'Answer five short questions to find a serene, non-intimidating starting point through Hindu scriptures. No account required; your choices stay on your device.',
    url: '/learn/start/',
    images: [DEFAULT_OG_IMAGE],
  },
};

const START_JSON_LD = webPageLd({
  path: '/learn/start/',
  parentCrumbs: [{ name: 'Learn', path: '/learn/' }],
  crumbName: 'Start Here',
  name: 'Discover Your Path · अपना अध्ययन मार्ग खोजें',
  description:
    'Answer five short questions to find a serene, non-intimidating starting point through Hindu scriptures. No account required; your choices stay on your device.',
});

export default function StartPage() {
  return (
    <>
      <JsonLd data={START_JSON_LD} />
      <StartJourney />
    </>
  );
}
