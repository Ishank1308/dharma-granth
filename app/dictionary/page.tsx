import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { collectionPageLd } from '@/lib/jsonld';
import { dictionary } from '@/data/dictionary';
import { DictionaryClient } from './DictionaryClient';
import { PageHeader } from '@/app/components/apple/PageHeader';
import { PageCover } from '@/app/components/PagePhoto';

export const metadata: Metadata = {
  title: 'Terminology Dictionary (शब्दकोश)',
  description:
    'Dictionary of core Hindu terms: Dharma, Ṛta, Ātman, Brahman, Karma, Mokṣa and more, with Sanskrit, etymology, interpretations and related verses.',
  alternates: { canonical: '/dictionary/' },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: 'Terminology Dictionary (शब्दकोश) — Dharma Granth',
    description:
      'A structured dictionary of fundamental Hindu terminology: Dharma, Ṛta, Satya, Ātman, Brahman, Mokṣa, and more.',
    url: 'https://dharmagranth.dev/dictionary/',
  },
};

export default function DictionaryPage() {
  const structuredData = collectionPageLd({
    path: '/dictionary/',
    crumbName: 'Dictionary',
    collectionType: 'DefinedTermSet',
    name: 'Terminology Dictionary (शब्दकोश) — Dharma Granth',
    description:
      'Dictionary of core Hindu terms: Dharma, Rta, Atman, Brahman, Karma, Moksha and more, with Sanskrit, etymology, interpretations and related verses.',
    items: dictionary.map((term) => ({
      id: term.id,
      name: term.term,
      alt: term.sanskrit,
      description: term.shortDef,
      path: `/dictionary/${term.id}/`,
      type: 'DefinedTerm',
    })),
  });

  return (
    <main className="min-h-screen bg-dharma-bg">
      <JsonLd data={structuredData} />
      <PageHeader
        width="wide"
        eyebrow="Vedic reference"
        eyebrowHi="वैदिक संदर्भ"
        title="Dictionary"
        cover={<PageCover photo="palmleaf" />}
        titleHi="शब्दकोश"
        lead={
          <p>
              A structured reference for foundational concepts of Hindu philosophy. Each term includes permanent identifiers, Sanskrit etymology, cross-tradition interpretations, and related scriptural verses.
            </p>
        }
      />

      {/* ── Interactive Terms Grid ───────────────────────────────── */}
      <section className="max-w-wide mx-auto px-6 pt-6 relative z-10 pb-20">
        <DictionaryClient />
      </section>
    </main>
  );
}
