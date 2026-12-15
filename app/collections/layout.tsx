import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { collectionPageLd } from '@/lib/jsonld';
import { STUDY_PLAYLISTS } from '@/data/study-playlists';

export const metadata: Metadata = {
  title: 'Study Collections — Curated Verse Sets by Theme',
  description:
    'Curated collections of scripture verses grouped by theme — karma, peace of mind, courage, devotion — drawn from the Bhagavad Gita, Upanishads, and other Hindu texts.',
  alternates: { canonical: '/collections/' },
  openGraph: {
    title: 'Study Collections — Curated Verse Sets by Theme',
    description:
      'Curated collections of scripture verses grouped by theme — karma, peace of mind, courage, devotion — drawn from the Bhagavad Gita, Upanishads, and other Hindu texts.',
    url: '/collections/',
    images: [DEFAULT_OG_IMAGE],
  },
};

const COLLECTIONS_JSON_LD = collectionPageLd({
  path: '/collections/',
  crumbName: 'Collections',
  name: 'Study Collections — Curated Verse Sets by Theme',
  description:
    'Curated collections of scripture verses grouped by theme — karma, peace of mind, courage, devotion — drawn from the Bhagavad Gita, Upanishads, and other Hindu texts.',
  items: STUDY_PLAYLISTS.map((p) => ({
    id: p.id,
    name: p.titleEn,
    alt: p.titleHi,
    description: p.noteEn,
    type: 'Thing',
  })),
});

export default function CollectionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={COLLECTIONS_JSON_LD} />
      {children}
    </>
  );
}
