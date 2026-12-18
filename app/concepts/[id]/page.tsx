import { clipDescription, pickTitle } from '@/lib/meta-text';
import type { Metadata } from 'next';
import Link from '@/app/components/SiteLink';
import { notFound } from 'next/navigation';
import {
  getAllConceptDetails,
  getConceptDetail,
} from '@/data/concept-details';
import { graphPageIds } from '@/data/knowledge-graph';
import { hasConceptPage } from '@/lib/concept-page-href';
import { buildGraphPage } from '@/lib/knowledge-graph';
import { GraphConceptPage, GraphConceptSections } from '../GraphConceptPage';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { pageLd, articleLd, definedTermLd } from '@/lib/jsonld';
import { ShareCardButton } from '@/app/components/understand/ShareCard';
import {
  ArrowLeft,
  BookOpen,
  Compass,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Layers,
  ChevronRight,
  Share2,
} from 'lucide-react';
import { ConceptRelations } from '../ConceptRelations';
import { SaveConceptButton } from '../SaveConceptButton';
import { ShareChips } from '@/app/components/ShareChips';
import { OnThisPage } from '@/app/components/OnThisPage';
import { InteractiveVisualLayer } from '@/app/components/visuals/InteractiveVisualLayer';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const detailIds = getAllConceptDetails().map((c) => c.id);
  const ids = detailIds.concat(graphPageIds().filter((id) => detailIds.indexOf(id) === -1));
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolved = await params;
  const concept = getConceptDetail(resolved.id);
  const graph = buildGraphPage(resolved.id);
  if (!concept) {
    if (!graph) return { title: 'अवधारणा नहीं मिली (Concept Not Found)' };
    const title = pickTitle([
      `${graph.label} (${graph.sanskrit}) — Hindi & English Meaning | Dharma Granth`,
      `${graph.label} (${graph.sanskrit}) — शास्त्रीय अर्थ व Meaning`,
      `${graph.label} (${graph.sanskrit}) — Meaning & Philosophy`,
      `${graph.label} — शास्त्रीय अर्थ | Dharma Granth`,
    ]);
    const description = clipDescription(
      [graph.overviewHi, graph.overviewEn].filter(Boolean).join(' — ') || graph.label,
      158,
    );
    const keywords = [
      graph.label,
      graph.sanskrit,
      `${graph.label} meaning in hindi`,
      `${graph.label} in hinduism`,
      `${graph.sanskrit} का अर्थ`,
      'dharma granth',
    ];
    return {
      title: { absolute: title },
      description,
      keywords,
      alternates: { canonical: `/concepts/${graph.id}/` },
      openGraph: {
        type: 'article',
        locale: 'hi_IN',
        alternateLocale: ['en_US'],
        title,
        description,
        url: `https://dharmagranth.dev/concepts/${graph.id}/`,
        images: [DEFAULT_OG_IMAGE],
      },
      twitter: { card: 'summary_large_image', title, description, images: [DEFAULT_OG_IMAGE.url] },
    };
  }

  const title = pickTitle([
    `${concept.label} (${concept.sanskrit}) — Hindi & English Meaning | Dharma Granth`,
    `${concept.label} (${concept.sanskrit}) — शास्त्रीय अर्थ व Meaning`,
    `${concept.label} (${concept.sanskrit}) — Meaning & Philosophy`,
    `${concept.label} — शास्त्रीय अर्थ | Dharma Granth`,
  ]);
  const description = clipDescription(
    `${concept.sanskrit} (${concept.label}): ${concept.simpleDefinition.hi} ${concept.simpleDefinition.en}`,
    158,
  );
  const keywords = [
    concept.label,
    concept.sanskrit,
    `${concept.label} meaning in hindi`,
    `${concept.label} in hindi`,
    `${concept.sanskrit} का अर्थ`,
    `what is ${concept.label}`,
    `${concept.label} in hinduism`,
    `${concept.label} definition`,
    `${concept.label} etymology`,
    'hindu philosophy',
    'dharma granth',
  ];

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: `/concepts/${concept.id}/` },
    openGraph: {
      type: 'article',
      locale: 'hi_IN',
      alternateLocale: ['en_US'],
      title,
      description,
      url: `https://dharmagranth.dev/concepts/${concept.id}/`,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title, description, images: [DEFAULT_OG_IMAGE.url] },
  };
}

export default async function ConceptDetailPage({ params }: PageProps) {
  const resolved = await params;
  const concept = getConceptDetail(resolved.id);
  const graph = buildGraphPage(resolved.id);

  if (!concept) {
    if (!graph) notFound();
    return <GraphConceptPage model={graph} />;
  }

  const categoryLabels: Record<string, { en: string; hi: string }> = {
    core: { en: 'Core Principle', hi: 'मूल तत्त्व' },
    metaphysics: { en: 'Metaphysics', hi: 'तत्त्वमीमांसा' },
    practice: { en: 'Spiritual Practice', hi: 'साधना एवं आचरण' },
    psychology: { en: 'Mind & Consciousness', hi: 'मानस व चेतना' },
    cosmology: { en: 'Cosmic Order', hi: 'सृष्टि विज्ञान' },
  };

  const cat = categoryLabels[concept.category] || { en: 'Philosophy', hi: 'दर्शन' };

  return (
    <main className="long-read min-h-screen bg-dharma-bg text-dharma-text pb-24">
      <JsonLd
        data={pageLd(
          [
            { name: 'Concepts', path: '/concepts/' },
            { name: concept.label, path: `/concepts/${concept.id}/` },
          ],
          definedTermLd({
            path: `/concepts/${concept.id}/`,
            name: concept.label,
            alt: [concept.sanskrit].filter(Boolean),
            description: `${concept.simpleDefinition.en} ${concept.simpleDefinition.hi}`,
            setPath: '/concepts/',
            setName: 'Dharma Granth Concepts',
          }),
        )}
      />
      {/* ── Breadcrumb & Navigation Header ─────────────────────────────────── */}
      <header className="material-regular sticky top-[52px] z-20 border-b border-separator/80">
        <div className="mx-auto flex max-w-content items-center justify-between px-4 py-2 text-footnote text-label-tertiary sm:px-6">
          <div className="flex items-center gap-2">
            <Link
              href="/concepts/"
              className="chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-pill px-2.5 font-medium text-label-secondary transition-colors duration-fast hover:bg-fill-tertiary hover:text-saffron-700 dark:hover:text-saffron-300"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span><span data-bi="en">All Concepts</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">ज्ञान ग्राफ</span></span>
            </Link>
            <span className="opacity-40" aria-hidden="true">/</span>
            <span className="font-semibold text-label-primary">{concept.label}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="glass-pill hidden items-center rounded-pill border px-3 py-1 text-footnote font-medium text-saffron-800 dark:text-saffron-300 sm:inline-flex">
              <span lang="hi" className="font-devanagari">{cat.hi}</span>
              <span aria-hidden="true" className="mx-1.5 opacity-50">·</span>
              <span>{cat.en}</span>
            </span>
          </div>
        </div>
      </header>

      {/* ── Hero Section (Matra-Safe Devanagari Calligraphy + 2-Column Liquid Glass Bento) ── */}
      <section data-vt-hero className="relative overflow-hidden border-b border-separator bg-gradient-to-b from-saffron-950/15 via-transparent to-transparent pb-12 pt-10 sm:pt-14">
        <div className="relative z-10 mx-auto max-w-content px-4 text-center sm:px-6">
          {/* Sanskrit Calligraphy Badge: never use background-clip:text or positive tracking on Devanagari (preserves rephs, matras & shirorekha) */}
          <div className="mb-7 flex items-center justify-center gap-6">
            <div aria-hidden="true" data-decor className="hidden select-none flex-col items-center gap-2 text-dharma-saffron/40 md:flex">
              <span className="h-9 w-px bg-gradient-to-b from-transparent via-dharma-saffron/45 to-transparent" />
              <span className="text-base">☸</span>
              <span className="h-9 w-px bg-gradient-to-b from-transparent via-dharma-saffron/45 to-transparent" />
            </div>

            <h1 className="inline-flex flex-col items-center font-normal">
              <span
                lang="sa"
                className="block py-1 font-devanagari text-5xl font-bold leading-[1.45] text-dharma-saffron sm:text-6xl md:text-7xl"
              >
                {concept.sanskrit}
              </span>{' '}
              <span className="mt-1.5 block font-serif text-callout uppercase tracking-widest text-label-tertiary sm:text-body">
                {concept.transliteration && concept.transliteration.trim().toLowerCase() !== concept.label.trim().toLowerCase()
                  ? `${concept.transliteration} · ${concept.label}`
                  : concept.label}
              </span>
            </h1>

            <div aria-hidden="true" data-decor className="hidden select-none flex-col items-center gap-2 text-dharma-saffron/40 md:flex">
              <span className="h-9 w-px bg-gradient-to-b from-transparent via-dharma-saffron/45 to-transparent" />
              <span className="text-base">❁</span>
              <span className="h-9 w-px bg-gradient-to-b from-transparent via-dharma-saffron/45 to-transparent" />
            </div>
          </div>

          {/* Simple Definitions (2-Column Side-by-Side Bilingual Liquid Glass Bento) */}
          <div className="apple-card mx-auto max-w-4xl space-y-5 rounded-panel border border-separator/80 p-6 text-left sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-separator/70 pb-3">
              <div className="flex items-center gap-2 text-footnote font-bold text-saffron-700 dark:text-saffron-400">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span lang="hi" className="font-devanagari">सरल परिभाषा</span>
                <span aria-hidden="true">·</span>
                <span className="text-caption-2 uppercase tracking-wider">Plain Definition</span>
              </div>
              <span className="glass-pill inline-flex items-center rounded-pill border px-3 py-0.5 text-footnote font-semibold text-saffron-800 dark:text-saffron-300">
                <span lang="hi" className="font-devanagari">{cat.hi}</span>
                <span aria-hidden="true" className="mx-1.5 opacity-50">·</span>
                <span>{cat.en}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-group border border-separator/70 bg-surface-sunken/70 p-4 sm:p-5">
                <p className="mb-1.5 flex items-center gap-1.5 font-devanagari text-footnote font-semibold text-tint">
                  <span lang="hi">हिन्दी भावार्थ</span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span className="font-sans text-caption-2 font-bold uppercase tracking-wider text-label-tertiary">Hindi Definition</span>
                </p>
                <p lang="hi" className="font-devanagari text-body leading-relaxed text-label-primary">
                  {concept.simpleDefinition.hi}
                </p>
              </div>
              <div className="rounded-group border border-separator/70 bg-surface-sunken/70 p-4 sm:p-5">
                <p className="mb-1.5 text-caption-2 font-bold uppercase tracking-wider text-label-tertiary">
                  English Definition
                </p>
                <p lang="en" className="font-serif text-body leading-relaxed text-label-primary">
                  {concept.simpleDefinition.en}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <SaveConceptButton conceptId={concept.id} label={concept.label} />
              <ShareCardButton
                reference={concept.label}
                concept={{ term: concept.sanskrit, transliteration: concept.transliteration, definition: concept.simpleDefinition.en }}
                url={`${process.env.NEXT_PUBLIC_SITE_URL || 'https://dharmagranth.dev'}/concepts/${concept.id}/`}
              />
            </div>
            <ShareChips
              title={`${concept.label} (${concept.sanskrit})`}
              summary={concept.simpleDefinition.en}
              path={`/concepts/${concept.id}/`}
            />
          </div>
        </div>
      </section>

      {/* ── Main Content Container ────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 space-y-16">
        <OnThisPage
          items={[
            { id: 'derivation-heading', hi: 'शब्द व्युत्पत्ति व व्याकरण', en: 'Etymology & Derivation' },
            { id: 'visual-model-heading', hi: 'दृश्य ज्ञान दर्शन', en: 'Sacred Visual Model' },
            { id: 'contexts-heading', hi: 'विभिन्न सन्दर्भों में अर्थ', en: 'Shades of Meaning' },
            { id: 'verses-heading', hi: 'शास्त्रीय प्रमाण श्लोक', en: 'Canonical Citations' },
            { id: 'traditions-heading', hi: 'विभिन्न दर्शनों में दृष्टिकोण', en: 'Philosophical Diversity' },
            { id: 'myths-heading', hi: 'सामान्य भ्रांतियाँ और शास्त्रीय सत्य', en: 'Clarifications' },
            concept.relatedConceptIds.some(hasConceptPage) && { id: 'related-heading', hi: 'संबंधित अन्य अवधारणाएँ', en: 'Related Concepts' },
            { id: 'sources-heading', hi: 'शास्त्रीय संदर्भ व आधार', en: 'Canonical Sources' },
          ]}
        />
        {/* ── Section 1: Sanskrit Derivation (व्युत्पत्ति) ────────────────────── */}
        <section aria-labelledby="derivation-heading" className="space-y-6">
          <div className="border-l-4 border-saffron-600 pl-4">
            <p className="text-xs font-bold uppercase tracking-widest text-saffron-700 dark:text-saffron-400">
              Etymology & Derivation
            </p>
            <h2 id="derivation-heading" className="text-2xl sm:text-3xl font-serif font-bold text-dharma-text">
              शब्द व्युत्पत्ति व व्याकरण
            </h2>
          </div>

          <div className="apple-card space-y-5 rounded-card border border-separator/80 p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-footnote font-bold text-label-tertiary">
                <span lang="hi" className="font-devanagari">मूल धातु</span>{' '}
                <span className="text-caption-2 uppercase tracking-wider">(Verbal Root):</span>
              </span>
              <span
                lang="sa"
                className="glass-pill rounded-field border px-3.5 py-1.5 font-devanagari text-title-3 font-bold text-saffron-800 dark:text-saffron-300"
              >
                {concept.derivation.root}
              </span>
              <span className="text-footnote sm:text-subhead text-label-secondary">
                ({concept.derivation.rootMeaning} — <span lang="hi" className="font-devanagari">{concept.derivation.rootMeaningHi}</span>)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-2">
              <div className="rounded-field border border-separator/70 bg-surface-sunken/70 p-4">
                <p className="mb-1.5 text-caption-2 font-bold uppercase tracking-wider text-label-tertiary">
                  English Analysis
                </p>
                <p className="text-subhead leading-relaxed text-label-primary">
                  {concept.derivation.etymologyEn}
                </p>
              </div>
              <div className="rounded-field border border-separator/70 bg-surface-sunken/70 p-4">
                <p lang="hi" className="mb-1.5 font-devanagari text-footnote font-bold text-label-tertiary">
                  शास्त्रीय व्याख्या
                </p>
                <p lang="hi" className="font-devanagari text-subhead leading-relaxed text-label-primary">
                  {concept.derivation.etymologyHi}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section: Interactive Sacred Visual Model (दृश्य ज्ञान दर्शन) ──────── */}
        <section aria-labelledby="visual-model-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-l-4 border-saffron-600 pl-4">
            <div>
              <p className="text-footnote font-bold text-saffron-700 dark:text-saffron-400">
                <span className="text-caption-2 uppercase tracking-widest">Interactive Visual Learning Layer</span>
                <span aria-hidden="true"> · </span>
                <span lang="hi" className="font-devanagari">चरण 10</span>
              </p>
              <h2 id="visual-model-heading" className="font-serif text-title-2 sm:text-title-1 font-bold text-label-primary">
                <span data-bi="en">Sacred Visual Model</span><span data-bi="sep"> (</span><span lang="hi" data-bi="hi">दृश्य ज्ञान दर्शन</span><span data-bi="sep">)</span>
              </h2>
            </div>
            <Link
              href="/concepts/visuals/"
              className="glass-pill chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-3.5 text-footnote font-semibold text-saffron-800 hover:text-saffron-700 dark:text-saffron-300"
            >
              <span lang="hi" className="font-devanagari">10 मूल तत्त्वों का सम्पूर्ण दृश्य अन्वेषक</span>
              <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
          <InteractiveVisualLayer conceptId={concept.id} />
        </section>

        {/* ── Section 2: Contextual Meanings (विभिन्न संदर्भ) ───────────────── */}
        <section aria-labelledby="contexts-heading" className="space-y-6">
          <div className="border-l-4 border-amber-600 pl-4">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              Shades of Meaning
            </p>
            <h2 id="contexts-heading" className="font-serif text-title-2 sm:text-title-1 font-bold text-label-primary">
              विभिन्न सन्दर्भों में अर्थ
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {concept.contextualMeanings.map((item, idx) => (
              <div
                key={idx}
                className="apple-card space-y-2.5 rounded-card border border-separator/80 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-callout font-semibold text-label-primary">
                    <span className="glass-pill inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill border text-caption font-bold text-saffron-800 dark:text-saffron-300">
                      {idx + 1}
                    </span>
                    {item.context}
                  </h3>
                  <span lang="hi" className="font-devanagari text-footnote text-label-tertiary">
                    {item.contextHi}
                  </span>
                </div>
                <p className="text-subhead leading-relaxed text-label-primary">{item.meaningEn}</p>
                <p lang="hi" className="font-devanagari text-footnote leading-relaxed text-label-secondary">
                  {item.meaningHi}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Section 3: Foundational Scriptural Verses (प्रमाण श्लोक) ───────── */}
        <section aria-labelledby="verses-heading" className="space-y-6">
          <div className="border-l-4 border-saffron-600 pl-4">
            <p className="text-xs font-bold uppercase tracking-widest text-saffron-700 dark:text-saffron-400">
              Canonical Citations
            </p>
            <h2 id="verses-heading" className="font-serif text-title-2 sm:text-title-1 font-bold text-label-primary">
              शास्त्रीय प्रमाण श्लोक ({concept.verses.length})
            </h2>
          </div>

          <div className="space-y-6">
            {concept.verses.map((v, idx) => (
              <article
                key={idx}
                className="apple-card overflow-hidden rounded-card border border-separator/80"
              >
                {/* Verse Header Banner */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-separator/70 bg-tint-fill/60 px-6 py-3 text-footnote">
                  <span className="flex items-center gap-1.5 font-bold text-saffron-800 dark:text-saffron-300">
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span lang="hi" className="font-devanagari">प्रमाण #{idx + 1} — {v.referenceHi}</span>
                  </span>
                  <span className="glass-pill rounded-pill border px-2.5 py-0.5 text-caption font-medium text-label-secondary">{v.reference}</span>
                </div>

                <div className="space-y-4 p-6 sm:p-7">
                  {/* Sanskrit original */}
                  <p
                    lang="sa"
                    className="whitespace-pre-line text-center font-devanagari text-title-2 font-semibold leading-[2.05] text-label-primary [overflow-wrap:anywhere] sm:text-left sm:text-title-1"
                  >
                    {v.sanskrit}
                  </p>

                  {/* Transliteration */}
                  <p className="whitespace-pre-line font-serif text-footnote italic leading-relaxed text-label-tertiary sm:text-subhead">
                    {v.transliteration}
                  </p>

                  <div className="grid grid-cols-1 gap-4 border-t border-separator/70 pt-3 md:grid-cols-2">
                    {/* Hindi Translation */}
                    <div className="space-y-1">
                      <p lang="hi" className="font-devanagari text-footnote font-bold text-label-tertiary">
                        हिन्दी अनुवाद
                      </p>
                      <p lang="hi" className="font-devanagari text-subhead leading-relaxed text-label-primary">
                        {v.translationHi}
                      </p>
                    </div>

                    {/* English Translation */}
                    <div className="space-y-1">
                      <p className="text-caption-2 font-bold uppercase tracking-wider text-label-tertiary">
                        English Translation
                      </p>
                      <p className="text-subhead leading-relaxed text-label-primary">
                        {v.translationEn}
                      </p>
                    </div>
                  </div>

                  {v.href && (
                    <div className="flex justify-end pt-2">
                      <Link
                        href={v.href}
                        className="glass-pill chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-4 text-footnote font-semibold text-saffron-800 hover:text-saffron-700 dark:text-saffron-300"
                      >
                        <span><span data-bi="en">Read in context</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">मूल ग्रन्थ में पूरा प्रसंग पढ़ें</span></span>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Section 4: Traditions Comparison (विभिन्न दर्शन) ───────────────── */}
        <section aria-labelledby="traditions-heading" className="space-y-6">
          <div className="border-l-4 border-rose-600 pl-4">
            <p className="text-xs font-bold uppercase tracking-widest text-rose-700 dark:text-rose-400">
              Philosophical Diversity
            </p>
            <h2 id="traditions-heading" className="font-serif text-title-2 sm:text-title-1 font-bold text-label-primary">
              विभिन्न दर्शनों में दृष्टिकोण
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {concept.traditions.map((t, idx) => (
              <div
                key={idx}
                className="apple-card space-y-2.5 rounded-card border border-separator/80 p-5"
              >
                <div className="flex items-center justify-between gap-2 border-b border-separator/70 pb-2">
                  <h3 className="text-subhead sm:text-callout font-semibold text-label-primary">
                    {t.tradition}
                  </h3>
                  <span lang="hi" className="font-devanagari text-footnote font-medium text-saffron-700 dark:text-saffron-400">
                    {t.traditionHi}
                  </span>
                </div>
                <p className="text-subhead leading-relaxed text-label-primary">{t.viewEn}</p>
                <p lang="hi" className="font-devanagari text-footnote leading-relaxed text-label-secondary">
                  {t.viewHi}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Section 5: Misunderstandings vs Truth (भ्रांतियाँ व सत्य) ─────── */}
        <section aria-labelledby="myths-heading" className="space-y-6">
          <div className="border-l-4 border-amber-600 pl-4">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              Clarifications & Debunking
            </p>
            <h2 id="myths-heading" className="font-serif text-title-2 sm:text-title-1 font-bold text-label-primary">
              सामान्य भ्रांतियाँ और शास्त्रीय सत्य
            </h2>
          </div>

          <div className="space-y-4">
            {concept.misunderstandings.map((m, idx) => (
              <div
                key={idx}
                className="apple-card overflow-hidden rounded-card border border-separator/80"
              >
                {/* Myth */}
                <div className="space-y-1.5 border-b border-separator/70 bg-rose-500/5 p-5">
                  <div className="flex items-center gap-2 text-footnote font-bold text-rose-700 dark:text-rose-400">
                    <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      <span lang="hi" className="font-devanagari">प्रचलित भ्रम</span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-caption-2 uppercase tracking-wider">Common Misunderstanding</span>
                    </span>
                  </div>
                  <p className="text-subhead sm:text-callout font-medium leading-relaxed text-label-primary">
                    &ldquo;{m.myth}&rdquo;
                  </p>
                  <p lang="hi" className="font-devanagari text-footnote leading-relaxed text-label-secondary">
                    &ldquo;{m.mythHi}&rdquo;
                  </p>
                </div>

                {/* Correction */}
                <div className="space-y-1.5 bg-emerald-500/5 p-5">
                  <div className="flex items-center gap-2 text-footnote font-bold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      <span lang="hi" className="font-devanagari">शास्त्रीय स्पष्टीकरण</span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-caption-2 uppercase tracking-wider">Scriptural Clarification</span>
                    </span>
                  </div>
                  <p className="text-subhead sm:text-callout leading-relaxed text-label-primary">
                    {m.correction}
                  </p>
                  <p lang="hi" className="font-devanagari text-footnote leading-relaxed text-label-secondary">
                    {m.correctionHi}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <ConceptRelations conceptId={concept.id} />

        {/* ── Section 6: Related Concepts (संबंधित अवधारणाएँ) ──────────────── */}
        {concept.relatedConceptIds.some(hasConceptPage) && (
          <section aria-labelledby="related-heading" className="space-y-4">
            <h2 id="related-heading" className="font-serif text-title-3 font-bold text-label-primary">
              <span data-bi="en">Related Concepts</span><span data-bi="sep"> (</span><span lang="hi" data-bi="hi">संबंधित अन्य अवधारणाएँ</span><span data-bi="sep">)</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {/* Only concepts that have a page: a link to a missing one is a 404 for readers and crawlers. */}
              {concept.relatedConceptIds.filter(hasConceptPage).map((relId) => {
                const relConcept = getConceptDetail(relId);
                return (
                  <Link
                    key={relId}
                    href={`/concepts/${relId}/`}
                    className="glass-pill chrome-press inline-flex min-h-[44px] items-center gap-2 rounded-pill border px-4 py-2 text-subhead font-medium text-label-primary transition-colors duration-fast hover:border-tint/50 hover:text-saffron-700 dark:hover:text-saffron-300"
                  >
                    <span lang="sa" className="font-devanagari font-bold">
                      {relConcept ? relConcept.sanskrit : relId}
                    </span>
                    <span className="text-footnote text-label-secondary">
                      ({relConcept ? relConcept.label : relId})
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-label-tertiary" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {graph ? <GraphConceptSections model={graph} /> : null}

        {/* ── Section 7: Sources & Academic Citations ───────────────────────── */}
        <section aria-labelledby="sources-heading" className="apple-card space-y-3 rounded-card border border-separator/80 p-6">
          <h2 id="sources-heading" className="flex items-center gap-2 text-footnote font-bold text-label-tertiary">
            <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <span data-bi="en" className="text-caption-2 uppercase tracking-wider">Canonical Sources</span>
              <span data-bi="sep"> (</span>
              <span lang="hi" data-bi="hi" className="font-devanagari">शास्त्रीय संदर्भ व आधार</span>
              <span data-bi="sep">)</span>
            </span>
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-footnote sm:text-subhead text-label-secondary">
            {concept.sources.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ul>
          <p lang="hi" className="border-t border-separator/70 pt-2.5 font-devanagari text-footnote text-label-tertiary">
            धर्म ग्रन्थ संपादकीय नीति: सभी परिभाषाएँ और तुलनाएँ प्रस्थानत्रयी (उपनिषद्, भगवद्गीता, ब्रह्मसूत्र) और दर्शनग्रंथों के मूल भाष्यों पर आधारित हैं।
          </p>
        </section>
      </div>
    </main>
  );
}
