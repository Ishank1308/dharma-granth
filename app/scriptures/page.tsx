import type { Metadata } from 'next';
import Link from '@/app/components/SiteLink';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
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

  const featured = (
    <>
      {/* Featured Rare & Practical Philosophy Collection. The library shows it under the search
          bar and filters, so those come first on a phone, and hides it while a search or filter is on. */}
      <section aria-label="दुर्लभ एवं व्यावहारिक दर्शन ग्रंथ" className="pt-6">
        <div className="apple-card rounded-card border border-dharma-border bg-dharma-card p-4 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-saffron-700 dark:text-saffron-400">
                <span data-bi="en">Curated</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">विशेष संग्रह</span>
              </span>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-dharma-text mt-0.5">
                <span data-bi="en">Practical philosophy and rare texts</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">दुर्लभ एवं व्यावहारिक दर्शन ग्रंथ</span>
              </h2>
            </div>
            <span className="text-xs text-dharma-muted">
              मूल पाठ, हिन्दी अर्थ एवं व्याख्या — जहाँ उपलब्ध
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12">
            {[
              {
                id: 'viduraniti',
                layout: 'lg:col-span-7',
                gradient: 'bg-gradient-to-br from-amber-500/10 via-dharma-card to-dharma-card',
                href: '/scripture/viduraniti/',
                title: 'विदुर नीति (Vidura Niti)',
                desc: 'महाभारत उद्योगपर्व — नीति, मनोविज्ञान और व्यावहारिक शासन-कला (594 श्लोक)',
                badge: 'महाभारत',
                tag: 'नीति व आचरण',
                spineColor: 'bg-amber-500',
                badgeClass: 'bg-amber-500/15 border-amber-500/30 text-amber-800 dark:text-amber-300',
              },
              {
                id: 'yogasutra',
                layout: 'lg:col-span-5',
                gradient: 'bg-gradient-to-br from-emerald-500/10 via-dharma-card to-dharma-card',
                href: '/scripture/yogasutra/',
                title: 'पातञ्जल योगसूत्र (Yoga Sutras)',
                desc: 'महर्षि पतञ्जलि — अष्टांग योग, चित्त-वृत्ति-निरोध और समाधि का प्रामाणिक सूत्र-ग्रंथ (195 सूत्र)',
                badge: 'राजयोग',
                tag: 'ध्यान व समाधि',
                spineColor: 'bg-emerald-600',
                badgeClass: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-800 dark:text-emerald-300',
              },
              {
                id: 'ashtavakra',
                layout: 'lg:col-span-6',
                gradient: 'bg-gradient-to-br from-dharma-saffron/10 via-dharma-card to-dharma-card',
                href: '/ashtavakra/',
                title: 'अष्टावक्र गीता (Ashtavakra Gita)',
                desc: 'अद्वैत वेदांत — आत्म-ज्ञान और परम मुक्ति का सीधा संवाद (298 श्लोक)',
                badge: 'वेदांत',
                tag: 'आत्म-ज्ञान',
                spineColor: 'bg-saffron-500',
                badgeClass: 'bg-saffron-500/15 border-saffron-500/30 text-saffron-800 dark:text-saffron-300',
              },
              {
                id: 'naradabhaktisutra',
                layout: 'lg:col-span-6',
                gradient: 'bg-gradient-to-br from-indigo-500/10 via-dharma-card to-dharma-card',
                href: '/scripture/naradabhaktisutra/',
                title: 'नारद भक्ति सूत्र (Narada Bhakti Sutras)',
                desc: 'परा-भक्ति का शास्त्रीय दर्शन — प्रेम, समर्पण व आत्म-निवेदन (84 सूत्र)',
                badge: 'भक्ति दर्शन',
                tag: 'सूत्र ग्रंथ',
                spineColor: 'bg-indigo-600',
                badgeClass: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-800 dark:text-indigo-300',
              },
            ].map((item, index) => (
              <Link
                key={item.id}
                href={item.href}
                data-vt="open"
                className={`group card-sacred sheen-sweep relative flex min-h-[215px] flex-col justify-between overflow-hidden rounded-panel border border-dharma-border bg-dharma-card p-5 pl-7 shadow-raised motion-safe:transition-transform motion-safe:duration-base motion-safe:hover:-translate-y-1 hover:border-dharma-saffron/50 sm:p-6 sm:pl-8 ${item.layout} ${item.gradient}`}
              >
                <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1.5 ${item.spineColor} rounded-l-card`} />
                <div>
                  <div className="flex items-center justify-between text-2xs mb-2">
                    <span className={`rounded-full border px-2 py-0.5 font-bold ${item.badgeClass}`}>
                      {item.badge}
                    </span>
                    <span className="flex items-center gap-2 text-dharma-muted font-medium text-[11px]"><span>{item.tag}</span><span aria-hidden="true" className="tabular-nums opacity-60">0{index + 1}</span></span>
                  </div>
                  <h3 className="font-serif text-title-2 font-semibold text-dharma-text group-hover:text-dharma-saffron transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-sm text-dharma-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-end text-xs font-semibold text-saffron-700 dark:text-saffron-400 group-hover:translate-x-1 transition-transform">
                  पढ़ें <span aria-hidden="true">&nbsp;›</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  return (
    <main className="min-h-screen bg-dharma-bg">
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

      <ScriptureLibraryClient scriptures={scriptures} categories={categories} loadError={loadError} featured={featured} />
    </main>
  );
}
