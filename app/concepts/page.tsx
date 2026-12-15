import type { Metadata } from 'next';
import Link from '@/app/components/SiteLink';
import { Sparkles, Compass } from 'lucide-react';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { collectionPageLd } from '@/lib/jsonld';
import { ConceptGraph } from '@/app/components/ConceptGraph';
import { concepts } from '@/data/concepts';
import { getAllConceptDetails, getConceptDetail } from '@/data/concept-details';
import { GRAPH_CONCEPTS } from '@/data/knowledge-graph';
import { graphConceptLink } from '@/lib/knowledge-graph';
import { PageHeader } from '@/app/components/apple/PageHeader';
import { PageCover } from '@/app/components/PagePhoto';
import { OnThisPage } from '@/app/components/OnThisPage';
import { SectionTitle } from '@/app/components/apple/PageHeader';
import { dictionary } from '@/data/dictionary';

export const metadata: Metadata = {
  title: { absolute: 'Dharmic Concepts · अवधारणा ज्ञान ग्राफ | Dharma Granth' },
  description:
    'Classical meanings, Sanskrit etymology and scriptural citations for core Hindu concepts — Dharma, Karma, Moksha, Atman, Brahman, Maya, Ahimsa, and Yajna.',
  keywords: [
    'Hindu philosophy concepts',
    'Dharmic concepts explained',
    'Sanatan Dharma core principles',
    'Karma meaning in hindi',
    'Dharma meaning',
    'Moksha meaning',
    'Atman and Brahman',
    'अवधारणा ज्ञान ग्राफ',
    'dharma granth',
  ],
  alternates: { canonical: '/concepts/' },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: 'Dharmic Concepts & Philosophy Explained (शास्त्रीय अवधारणा ज्ञान ग्राफ) — Dharma Granth',
    description:
      'Classical meanings, Sanskrit etymology and scriptural citations for core Hindu concepts — Dharma, Karma, Moksha, Atman, Brahman, Maya, Ahimsa, and Yajna.',
    url: 'https://dharmagranth.dev/concepts/',
  },
};

export default function ConceptsPage() {
  const listedIds = new Set(concepts.map((concept) => concept.id));
  const articleIds = getAllConceptDetails().map((detail) => detail.id);
  const cards = [
    ...concepts.map((concept) => ({
      id: concept.id,
      label: concept.label,
      sanskrit: concept.sanskrit,
      category: concept.category,
      description: concept.description,
      refs: concept.scriptureRefs?.slice(0, 2).join(', ') ?? '',
      hasPage: Boolean(getConceptDetail(concept.id)),
    })),
    ...getAllConceptDetails()
      .filter((detail) => !listedIds.has(detail.id))
      .map((detail) => ({
        id: detail.id,
        label: detail.label,
        sanskrit: detail.sanskrit,
        category: detail.category,
        description: detail.simpleDefinition.hi,
        refs: detail.verses.slice(0, 2).map((verse) => verse.referenceHi || verse.reference).join(', '),
        hasPage: true,
      })),
  ];
  const articleCount = cards.filter((card) => card.hasPage).length;
  const structuredData = collectionPageLd({
    path: '/concepts/',
    crumbName: 'Concepts',
    name: 'Dharmic Concepts · अवधारणा ज्ञान ग्राफ',
    description:
      'Classical meanings, Sanskrit etymology and scriptural citations for core Hindu concepts — Dharma, Karma, Moksha, Atman, Brahman, Maya, Ahimsa, and Yajna.',
    items: cards.map((card) => ({
      id: card.id,
      name: card.label,
      alt: card.sanskrit,
      description: card.description,
      path: card.hasPage ? `/concepts/${card.id}/` : undefined,
      type: 'DefinedTerm',
    })),
  });

  return (
    <main className="long-read min-h-screen bg-dharma-bg">
      <JsonLd data={structuredData} />
      <PageHeader
        width="wide"
        eyebrow="Vedic reference"
        eyebrowHi="वैदिक संदर्भ"
        title="Concepts"
        cover={<PageCover photo="deity-brahma" />}
        titleHi="अवधारणाएँ"
        lead={
          <p lang="hi" className="font-devanagari">
              ग्राफ में {concepts.length} नाम हैं। चुनने पर संक्षिप्त विवरण और दर्ज संदर्भ खुलते हैं। अलग लेख केवल वहीं खुलता है जहाँ वह लिखा गया है।
            </p>
        }
      />

      <div className="max-w-wide mx-auto px-6 pt-6">
        <OnThisPage
          items={[
            { id: 'concepts-core', hi: 'पच्चीस मूल अवधारणाएँ', en: 'Core concepts' },
            { id: 'concepts-graph', hi: 'अवधारणा ज्ञान ग्राफ', en: 'Knowledge graph' },
            { id: 'concepts-directory', hi: 'अवधारणा सूची', en: 'Concept directory' },
            { id: 'concepts-dictionary', hi: 'शब्दकोश', en: 'Dictionary' },
          ]}
        />
      </div>

      <nav aria-label="पच्चीस मूल अवधारणाएँ" className="max-w-wide mx-auto px-6 pt-8">
        <h2 id="concepts-core" className="font-serif text-xl font-bold text-dharma-text">
          <span lang="hi" className="font-devanagari">पच्चीस मूल अवधारणाएँ</span>
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {GRAPH_CONCEPTS.map((concept) => {
            const link = graphConceptLink(concept.id);
            if (!link) return null;
            return (
              <li key={concept.id}>
                <Link
                  href={link.href}
                  className="focus-ring inline-flex min-h-[44px] items-center rounded-full border border-dharma-border bg-dharma-card px-3 text-sm text-dharma-text hover:border-saffron-400"
                >
                  <span lang="sa" className="font-devanagari">{concept.sanskrit}</span>
                  <span className="ml-2 text-dharma-muted">{concept.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── Graph ────────────────────────────────────────────────── */}
      <section id="concepts-graph" data-anchor className="max-w-wide mx-auto px-6 pt-6 relative z-10 pb-12">
        <div className="rounded-card border border-dharma-border bg-dharma-card shadow-raised p-4 sm:p-6 md:p-8">
          <ConceptGraph articleIds={articleIds} />
        </div>
      </section>

      {/* ── Visual Learning Layer Feature Banner ─────────────────── */}
      <section className="max-w-wide mx-auto px-6 pb-12">
        <div className="apple-card flex flex-col items-center justify-between gap-6 p-6 sm:p-8 md:flex-row">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-saffron-500/10 text-saffron-700 dark:text-saffron-300 font-bold text-xs border border-saffron-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span data-bi="en">Visual explorer</span> <span data-bi="sep" aria-hidden="true">·</span> <span lang="hi" data-bi="hi" className="font-devanagari">दृश्य अन्वेषक</span>
            </span>
            <h2 id="concepts-visual" className="font-serif text-2xl sm:text-3xl font-bold text-dharma-text">
              दृश्य ज्ञान दर्शन — 10 मूल तत्त्वों के पवित्र आरेख
            </h2>
            <p className="text-sm text-dharma-muted leading-relaxed">
              धर्म, कर्म, मोक्ष, आत्मन्, ब्रह्मन्, माया, योग, वेदान्त, भक्ति और संसार के पवित्र ज्यामितीय मण्डल,
              कारण-कार्य प्रवाह आरेख, और क्रमिक सोपान का जीवंत अन्वेषण करें।
            </p>
          </div>
          <Link
            href="/concepts/visuals/"
            className="apple-pill focus-ring shrink-0"
          >
            <Compass className="w-4 h-4" />
            <span>
              <span data-bi="en">Open Visual Explorer</span>
              <span data-bi="sep"> (</span>
              <span lang="hi" data-bi="hi">दृश्य अन्वेषक खोलें</span>
              <span data-bi="sep">)</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ── 12 Core Concepts Encyclopedia Directory ──────────────── */}
      <section className="max-w-wide mx-auto px-6 pb-24 border-t border-dharma-border pt-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-saffron-700 dark:text-saffron-400 mb-2">
            <span data-bi="en">Philosophical Encyclopedia</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">शास्त्रीय तत्त्वकोश</span>
          </p>
          <h2 id="concepts-directory" className="text-3xl sm:text-4xl font-serif font-bold text-dharma-text mb-4">
            अवधारणा सूची
          </h2>
          <p className="text-dharma-muted text-base leading-relaxed">
            {cards.length} नाम। {articleCount} का लिखा लेख है। शेष पर केवल संक्षिप्त विवरण है, अलग पृष्ठ नहीं।
          </p>
        </div>

        <div className="reveal-grid fluid-grid-fill-sm">
          {cards.map((c) => (
            <div
              key={c.id}
              data-vt-source={c.hasPage ? '' : undefined}
              className="apple-card fluid-cq group rounded-2xl border border-dharma-border bg-dharma-card p-6 shadow-sm hover:shadow-md hover:border-saffron-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-dharma-text group-hover:text-saffron-700 dark:group-hover:text-saffron-400 transition-colors flex items-baseline gap-2">
                      <span lang="sa" className="font-devanagari text-2xl text-saffron-600 dark:text-saffron-400">
                        {c.sanskrit}
                      </span>
                      <span className="font-serif text-lg font-semibold">{c.label}</span>
                    </h3>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-saffron-500/10 text-saffron-700 dark:text-saffron-300 border border-saffron-500/20">
                    {c.category}
                  </span>
                </div>
                <p className="text-sm text-dharma-muted leading-relaxed line-clamp-3 mb-4">
                  {c.description}
                </p>
              </div>

              <div className="pt-4 border-t border-dharma-border/60 flex items-center justify-between gap-3">
                <span className="text-xs text-dharma-muted font-medium">
                  {c.refs}
                </span>
                {c.hasPage ? (
                  <Link
                    href={`/concepts/${c.id}/`}
                    data-vt="open"
                    className="focus-ring rounded inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-saffron-800 dark:text-saffron-300 underline-offset-2 hover:underline"
                  >
                    <span>गहन विश्लेषण</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <p className="inline-flex min-h-[44px] items-center text-xs font-medium text-dharma-muted">
                    इसका अलग लेख नहीं है
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* The Dictionary's terms, here as well: a reader looking for a word finds it on this page
            and does not have to know that a second list exists. */}
        <div className="mt-16 scroll-mt-24">
          <SectionTitle
            id="concepts-dictionary"
            eyebrow="Word meanings"
            eyebrowHi="शब्दार्थ"
            title="Dictionary"
            titleHi="शब्दकोश"
            sub={`${dictionary.length} terms with their Sanskrit, root and meaning across traditions.`}
            action={
              <Link href="/dictionary/" className="focus-ring inline-flex min-h-11 items-center gap-1 rounded-control text-footnote font-semibold text-saffron-800 underline-offset-2 hover:underline dark:text-saffron-300">
                <span data-bi="en">Search the dictionary</span>
                <span lang="hi" data-bi="hi" className="font-devanagari">शब्दकोश खोलें</span>
                <span aria-hidden="true">→</span>
              </Link>
            }
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {dictionary.map((term) => (
              <li key={term.id} className="relative rounded-card border border-dharma-border bg-dharma-card p-4 transition-colors hover:border-saffron-500/40">
                <h3 className="flex flex-wrap items-baseline gap-x-2 text-callout font-semibold text-dharma-text">
                  <Link href={`/dictionary/${term.id}/`} className="rounded-control outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-saffron-500">
                    {term.term}
                  </Link>
                  <span lang="sa" className="font-devanagari font-normal text-saffron-700 dark:text-saffron-300">{term.sanskrit}</span>
                </h3>
                <p className="mt-1 text-footnote leading-snug text-dharma-muted line-clamp-2">{term.shortDef}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 rounded-2xl border border-dharma-border bg-dharma-card p-5 text-left">
          <h2 className="font-serif text-2xl font-bold text-dharma-text">
            <span lang="hi" className="font-devanagari">वेदान्त</span>
          </h2>
          <p lang="hi" className="mt-2 text-sm leading-relaxed text-dharma-text">
            वेदान्त का लेख इस सूची में है। ये चार पृष्ठ भी उसी पढ़ने से जुड़े हैं।
          </p>
          <ul className="mt-3 flex flex-wrap gap-3 text-sm">
            <li><Link href="/concepts/vedanta/" className="focus-ring rounded inline-flex min-h-[44px] min-w-[44px] items-center justify-center font-semibold text-saffron-800 dark:text-saffron-300 underline underline-offset-2">वेदान्त</Link></li>
            <li><Link href="/concepts/brahman/" className="focus-ring rounded inline-flex min-h-[44px] min-w-[44px] items-center justify-center font-semibold text-saffron-800 dark:text-saffron-300 underline underline-offset-2">ब्रह्म</Link></li>
            <li><Link href="/concepts/atman/" className="focus-ring rounded inline-flex min-h-[44px] min-w-[44px] items-center justify-center font-semibold text-saffron-800 dark:text-saffron-300 underline underline-offset-2">आत्मा</Link></li>
            <li><Link href="/concepts/maya/" className="focus-ring rounded inline-flex min-h-[44px] min-w-[44px] items-center justify-center font-semibold text-saffron-800 dark:text-saffron-300 underline underline-offset-2">माया</Link></li>
            <li><Link href="/concepts/moksha/" className="focus-ring rounded inline-flex min-h-[44px] min-w-[44px] items-center justify-center font-semibold text-saffron-800 dark:text-saffron-300 underline underline-offset-2">मोक्ष</Link></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
