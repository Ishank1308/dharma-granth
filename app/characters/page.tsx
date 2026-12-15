import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { collectionPageLd } from '@/lib/jsonld';
import { CharacterMap } from '@/app/components/CharacterMap';
import { characters } from '@/data/characters';
import { PageHeader, SectionTitle } from '@/app/components/apple/PageHeader';
import { PageCover } from '@/app/components/PagePhoto';
import { CharacterGroups } from './CharacterGroups';

export const metadata: Metadata = {
  title: { absolute: 'Hindu Scriptural Characters (पात्र ज्ञान ग्राफ) | Dharma Granth' },
  description:
    'Explore family trees, spiritual lineages, dialogues, and moral dilemmas of key characters from the Mahabharata, Ramayana, Upanishads, and Puranas.',
  keywords: [
    'Mahabharata characters',
    'Ramayana characters',
    'Upanishad rishis',
    'Arjuna Krishna Bhishma Vidura',
    'Hindu character lineages',
    'पात्र ज्ञान ग्राफ',
    'dharma granth',
  ],
  alternates: { canonical: '/characters/' },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: 'Hindu Scriptural Characters & Lineages (पात्र ज्ञान ग्राफ) — Dharma Granth',
    description:
      'Explore family trees, spiritual lineages, dialogues, and moral dilemmas of key characters from the Mahabharata, Ramayana, Upanishads, and Puranas.',
    url: 'https://dharmagranth.dev/characters/',
  },
};

export default function CharactersPage() {
  const structuredData = collectionPageLd({
    path: '/characters/',
    crumbName: 'Characters',
    name: 'Hindu Scriptural Characters & Lineages (पात्र ज्ञान ग्राफ)',
    description:
      'Family trees, spiritual lineages, dialogues, and moral dilemmas of key characters from the Mahabharata, Ramayana, Upanishads, and Puranas.',
    items: characters.map((c) => ({
      id: c.id,
      name: c.name,
      alt: c.sanskrit,
      description: c.shortDesc,
      path: `/characters/${c.id}/`,
      type: 'Person',
    })),
  });

  return (
    <main className="apple-scope min-h-screen bg-dharma-bg">
      <JsonLd data={structuredData} />
      <PageHeader
        width="wide"
        eyebrow="Vedic reference"
        eyebrowHi="वैदिक संदर्भ"
        title="Characters"
        cover={<PageCover photo="gita-chariot" />}
        titleHi="पात्र एवं संबंध"
        lead={
          <p lang="hi" className="font-devanagari">
              महाभारत, रामायण, पुराण, गुरु-शिष्य परंपरा, राजवंशों, ऋषियों और देवताओं के {characters.length} पात्रों के गहरे अंतरसंबंधों का अन्वेषण करें। किसी भी पात्र पर क्लिक कर उसकी जीवनी, परिवार, प्रमुख घटनाओं, संवादों, नैतिक दुविधाओं, संबंधित श्लोकों और परंपरा-विशिष्ट व्याख्याओं को जानें।
            </p>
        }
      />

      {/* ── The characters by epic: every character's page, one tap away ── */}
      <CharacterGroups />

      {/* ── Interactive Map ──────────────────────────────────────── */}
      <section id="characters-map" aria-labelledby="characters-map-heading" className="relative z-10 mx-auto max-w-wide scroll-mt-24 px-gutter pb-20 pt-14">
        <SectionTitle
          id="characters-map-heading"
          title="Relationship map"
          titleHi="संबंध मानचित्र"
          sub={<span lang="hi" className="font-devanagari">कौन किससे कैसे जुड़ा है: पात्र चुनें और संबंध देखें।</span>}
        />
        <div className="rounded-card border border-dharma-border bg-dharma-card shadow-raised p-4 sm:p-6 md:p-8">
          <CharacterMap />
        </div>
      </section>
    </main>
  );
}
