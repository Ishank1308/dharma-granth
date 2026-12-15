import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { collectionPageLd } from '@/lib/jsonld';
import { getBookExplanation } from '@/data/book-explanations';
import { categories } from '@/data/scripture-meta';
import type { LibraryItem } from '@/lib/library';
import { getAllScriptures, getLibraryCounts } from '@/data/scriptures';
import { getLibraryFacts } from '@/lib/library-server';
import { ScriptureLibraryClient } from '@/app/components/ScriptureLibraryClient';
import { PageHeader } from '@/app/components/apple/PageHeader';
import { PageCover } from '@/app/components/PagePhoto';
import { publishedTotals } from '@/lib/ashtavakra';

function loadLibrary() {
  const catalogue = getAllScriptures().map((scripture) => {
    const held = getLibraryCounts(scripture.id);
    const catalogueVerses = scripture.canonicalTotalVerses ?? scripture.totalVerses;
    return {
      ...scripture,
      totalChapters: held.chapters,
      totalVerses: held.verses,
      canonicalTotalVerses: catalogueVerses !== held.verses ? catalogueVerses : scripture.canonicalTotalVerses,
      explanation: getBookExplanation(scripture.id),
      facts: getLibraryFacts(scripture.id),
    };
  });

  // Ashtavakra Gita has its own reviewed reading route and chapter data rather
  // than the standard seeded-scripture JSON, so include its measured totals here.
  const ashtavakraTotals = publishedTotals();
  const ashtavakra: LibraryItem = {
    id: 'ashtavakra',
    title: 'Ashtavakra Gita',
    titleSanskrit: 'अष्टावक्र गीता',
    titleIast: 'Aṣṭāvakra Gītā',
    category: 'vedanta',
    description: 'A dialogue on the nature of the Self and liberation. Some chapters remain under editorial review.',
    totalChapters: ashtavakraTotals.chapters,
    totalVerses: ashtavakraTotals.verses,
    tags: ['Advaita', 'Nondualism', 'Self', 'Liberation'],
    hasData: ashtavakraTotals.verses > 0,
    isCurated: true,
    facts: {
      languages: { sa: true, hi: true, en: true },
      hindiCommentary: false,
    },
  };

  return [...catalogue, ashtavakra];
}

export const metadata: Metadata = {
  title: 'ग्रंथालय · Hindu Scriptures, Vedas & Puranas',
  description:
    'वेद, उपनिषद्, भगवद्गीता, रामायण, महाभारत और पुराण सहित भारतीय ग्रंथों के उपलब्ध मूल पाठ, हिन्दी अर्थ, अनुवाद और अध्ययन-सामग्री का डिजिटल पुस्तकालय।',
  alternates: { canonical: '/scriptures/' },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    type: 'website',
    title: 'ग्रंथालय · Hindu Scriptures, Vedas & Puranas — Dharma Granth',
    description:
      'उपलब्ध मूल श्लोक, हिन्दी अर्थ, अनुवाद एवं अध्ययन-सामग्री के साथ वेद, उपनिषद्, गीता, रामायण, महाभारत और पुराणों का डिजिटल ग्रंथालय।',
    url: '/scriptures/',
  },
};

export default function ScripturesPage() {
  let scriptures: ReturnType<typeof loadLibrary> = [];
  let loadError = false;
  try {
    scriptures = loadLibrary();
  } catch (error) {
    // Render the page's own failure state instead of the generic error page.
    console.error('[scriptures] could not load the catalogue:', error);
    loadError = true;
  }

  const structuredData = collectionPageLd({
    path: '/scriptures/',
    crumbName: 'Library',
    name: 'ग्रंथालय · Hindu Scriptures, Vedas & Puranas',
    description:
      'Vedas, Upanishads, Bhagavad Gita, Ramayana, Mahabharata, and Puranas with Sanskrit verses, Hindi meanings, and English translations.',
    items: scriptures.map((s) => ({
      id: s.id,
      name: s.title,
      alt: s.titleSanskrit,
      description: s.description,
      path: s.id === 'ashtavakra' ? '/ashtavakra/' : `/scripture/${s.id}/`,
      type: 'Book',
    })),
  });

  return (
    <main className="min-h-screen bg-dharma-bg">
      <JsonLd data={structuredData} />
      <PageHeader
        width="wide"
        eyebrow="Vedas to Puranas"
        title="Library"
        cover={<PageCover photo="manuscript" />}
        titleHi="ग्रंथालय"
        lead={
          <p>
            Vedas, Upanishads, Itihasas and Puranas in one place. Search by name or topic, filter by tradition, length or
            language, then open any text to read it verse by verse.
          </p>
        }
      />

      <ScriptureLibraryClient scriptures={scriptures} categories={categories} loadError={loadError} />
    </main>
  );
}
