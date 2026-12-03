import type { Metadata } from 'next';
import Link from '@/app/components/SiteLink';
import { notFound } from 'next/navigation';
import { SACRED_MANTRAS, getMantraBySlug } from '@/data/mantras';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { MANTRA_PHOTOS } from '@/lib/page-photos';
import { PageCover } from '@/app/components/PagePhoto';
import { PageHeader } from '@/app/components/apple/PageHeader';
import { clipDescription, pickTitle } from '@/lib/meta-text';
import { Breadcrumbs } from '@/app/components/Breadcrumbs';
import { Copy, MessageCircle, ArrowLeft, ArrowRight, BookOpen, Sparkles, Check, ExternalLink, ChevronDown } from 'lucide-react';
import { MantraDetailClient } from './MantraDetailClient';
import { NavagrahaMandalam } from '../NavagrahaMandalam';
import '@/app/styles/long-read.css';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SACRED_MANTRAS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolved = await params;
  const mantra = getMantraBySlug(resolved.slug);
  if (!mantra) return { title: 'Mantra Not Found' };

  const ogTitle = `${mantra.title} (${mantra.titleHi}) — Meaning & Lyrics`;
  const title = pickTitle([
    `${mantra.title} (${mantra.titleHi}) — अर्थ व Meaning | Dharma Granth`,
    `${mantra.title} (${mantra.titleHi}) — श्लोक व हिंदी अर्थ`,
    `${mantra.title} (${mantra.titleHi}) — अर्थ व Meaning`,
    `${mantra.title} — ${mantra.titleHi}`,
    `${mantra.title} — Lyrics & Hindi Meaning | Dharma Granth`,
    `${mantra.title} — श्लोक व हिंदी अर्थ`,
  ]);
  const description = clipDescription(`${mantra.sanskrit} — ${mantra.hindiMeaning} ${mantra.englishMeaning}`, 158);
  const canonical = `/mantras/${mantra.slug}/`;
  const ogImageUrl = `/og/mantra/${mantra.slug}.png`;

  return {
    title: { absolute: title },
    description,
    keywords: [
      `${mantra.title} meaning in hindi`,
      `${mantra.title} lyrics and meaning`,
      `${mantra.titleHi} अर्थ`,
      `${mantra.title} in english`,
      mantra.sourceCoordinates,
      'vedic mantra',
      'shanti mantra',
      'dharma granth',
    ],
    alternates: { canonical },
    openGraph: {
      type: 'article',
      locale: 'hi_IN',
      alternateLocale: ['en_US'],
      title: `${ogTitle} — Dharma Granth`,
      description,
      url: `https://dharmagranth.dev/mantras/${mantra.slug}/`,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${mantra.title} (${mantra.titleHi}) — Lyrics, Meaning & Translation`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function MantraDetailPage({ params }: PageProps) {
  const resolved = await params;
  const mantra = getMantraBySlug(resolved.slug);
  if (!mantra) notFound();
  const photo = MANTRA_PHOTOS[mantra.slug];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dharmagranth.dev';
  const pageUrl = `${siteUrl}/mantras/${mantra.slug}/`;

  const currentIndex = SACRED_MANTRAS.findIndex((m) => m.slug === mantra.slug);
  const prevMantra = currentIndex > 0 ? SACRED_MANTRAS[currentIndex - 1] : undefined;
  const nextMantra = currentIndex < SACRED_MANTRAS.length - 1 ? SACRED_MANTRAS[currentIndex + 1] : undefined;

  const faqItems = mantra.faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: f.answer,
    },
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: `${mantra.title} (${mantra.titleHi}) — Lyrics, Meaning in Hindi & English`,
        description: clipDescription(`${mantra.sanskrit} — ${mantra.hindiMeaning}`, 158),
        abstract: mantra.hindiMeaning,
        text: [mantra.sanskrit, mantra.transliteration, mantra.hindiMeaning, mantra.englishMeaning].join('\n\n'),
        inLanguage: ['sa', 'hi', 'en'],
        isAccessibleForFree: true,
        genre: 'Sacred Vedic Mantras & Chants',
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        publisher: {
          '@type': 'Organization',
          name: 'Dharma Granth',
          url: siteUrl,
          logo: { '@type': 'ImageObject', url: `${siteUrl}/icon-512.png` },
        },
      },
      ...(faqItems.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${pageUrl}#faq`,
              mainEntity: faqItems,
            },
          ]
        : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Library', item: `${siteUrl}/scriptures/` },
          { '@type': 'ListItem', position: 3, name: 'Sacred Mantras', item: `${siteUrl}/mantras/` },
          { '@type': 'ListItem', position: 4, name: mantra.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main className="long-read min-h-screen bg-dharma-bg text-dharma-text pb-24">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: 'Library', href: '/scriptures/' },
          { label: 'Mantras & Suktas', href: '/mantras/' },
          { label: mantra.title },
        ]}
      />

      {/* The same header as the hub pages: title at the left, the mantra's picture beside it. */}
      <PageHeader
        width="article"
        eyebrow={mantra.categoryLabel}
        eyebrowHi={mantra.categoryLabelHi}
        title={mantra.title}
        titleHi={mantra.titleHi}
        titleLang="sa"
        cover={photo ? <PageCover photo={photo} /> : undefined}
        lead={
          <dl className="flex flex-wrap items-baseline gap-x-6 gap-y-1 text-subhead">
            <div><dt className="inline font-medium"><span data-bi="en">Source</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">स्रोत</span>: </dt><dd className="inline text-dharma-text">{mantra.sourceCoordinates}</dd></div>
            {mantra.rishi && <div><dt className="inline font-medium" lang="hi">ऋषि: </dt><dd className="inline text-dharma-text">{mantra.rishi}</dd></div>}
            {mantra.devata && <div><dt className="inline font-medium" lang="hi">देवता: </dt><dd className="inline text-dharma-text">{mantra.devata}</dd></div>}
            {mantra.chhandas && <div><dt className="inline font-medium" lang="hi">छन्द: </dt><dd className="inline text-dharma-text">{mantra.chhandas}</dd></div>}
          </dl>
        }
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
        {/* Shloka Card with Interactive Toolbar */}
        <MantraDetailClient mantra={mantra} pageUrl={pageUrl} />

        {/* Padaccheda & Word-by-word meaning table: folded until a reader opens it. */}
        <details aria-labelledby="word-meanings-heading" className="fold-ease group fade-up-on-view my-10" data-testid="mantra-padaccheda">
          <summary className="focus-ring flex min-h-[52px] cursor-pointer list-none items-center gap-2 rounded-2xl border border-dharma-border bg-dharma-card px-4 py-3 [&::-webkit-details-marker]:hidden">
            <BookOpen className="w-5 h-5 shrink-0 text-saffron-600" aria-hidden="true" />
            <h2 id="word-meanings-heading" className="min-w-0 flex-1 font-serif text-xl sm:text-2xl font-bold">
              <span data-bi="en">Word-by-Word Meaning</span><span data-bi="sep"> (</span><span lang="hi" data-bi="hi">पदच्छेद, अन्वय एवं शब्दार्थ</span><span data-bi="sep">)</span>
            </h2>
            <ChevronDown className="h-5 w-5 shrink-0 text-dharma-muted transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>

          <div className="long-read-table mt-3 rounded-2xl border border-dharma-border shadow-xs" tabIndex={0} role="region" aria-label="Word-by-word meaning table">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-dharma-border bg-dharma-card/80 text-xs font-bold uppercase tracking-wider text-dharma-muted">
                <tr>
                  <th scope="col" className="p-3.5 sm:px-4"><span data-bi="en">Sanskrit</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">पद</span></th>
                  <th scope="col" className="p-3.5 sm:px-4">IAST</th>
                  <th scope="col" className="p-3.5 sm:px-4">हिन्दी अर्थ</th>
                  <th scope="col" className="p-3.5 sm:px-4">English Meaning</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dharma-border/60 bg-dharma-card">
                {mantra.wordMeanings.map((w, idx) => (
                  <tr key={idx} className="hover:bg-dharma-bg/50 transition-colors">
                    <td lang="sa" className="p-3.5 sm:px-4 font-devanagari font-bold text-saffron-900 dark:text-saffron-200">
                      {w.sanskrit}
                    </td>
                    <td className="p-3.5 sm:px-4 font-serif text-xs italic text-dharma-muted">
                      {w.iast}
                    </td>
                    <td lang="hi" className="p-3.5 sm:px-4 font-devanagari text-dharma-text">
                      {w.hindi}
                    </td>
                    <td className="p-3.5 sm:px-4 font-serif text-xs text-dharma-muted">
                      {w.english}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>

        {/* Dedicated Navagraha Mandalam breakdown for Navagraha Stotram */}
        {mantra.slug === 'navagraha-stotram' && <NavagrahaMandalam />}

        {/* Spiritual Significance & Contemplation */}
        <section aria-labelledby="significance-heading" className="fade-up-on-view my-10 rounded-3xl border border-dharma-border bg-dharma-card p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-600" />
            <h2 id="significance-heading" className="font-serif text-xl sm:text-2xl font-bold">
              <span data-bi="en">Spiritual Significance</span><span data-bi="sep"> (</span><span lang="hi" data-bi="hi">दार्शनिक रहस्य एवं साधना-महत्त्व</span><span data-bi="sep">)</span>
            </h2>
          </div>
          <p lang="hi" className="font-devanagari text-sm sm:text-base leading-relaxed text-dharma-text">
            {mantra.significanceHi}
          </p>
          <p className="font-serif text-xs sm:text-sm italic leading-relaxed text-dharma-muted border-t border-dharma-border/60 pt-3">
            {mantra.significance}
          </p>

          {mantra.sourceHref && (
            <div className="pt-2">
              <Link
                href={mantra.sourceHref}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-saffron-800 dark:text-saffron-300 underline underline-offset-2"
              >
                <span>Read in full scripture recension on Dharma Granth</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          )}
        </section>

        {/* FAQs */}
        {mantra.faqs.length > 0 && (
          <section aria-labelledby="faq-heading" className="fade-up-on-view my-10 space-y-4">
            <h2 id="faq-heading" className="font-serif text-xl sm:text-2xl font-bold">
              <span data-bi="en">Frequently Asked Questions</span><span data-bi="sep"> (</span><span lang="hi" data-bi="hi">जिज्ञासा समाधान</span><span data-bi="sep">)</span>
            </h2>
            <div className="space-y-3">
              {mantra.faqs.map((f, idx) => (
                <details key={idx} className="group rounded-2xl border border-dharma-border bg-dharma-card p-4 transition-all">
                  <summary className="font-serif text-base font-bold text-dharma-text cursor-pointer list-none flex items-center justify-between">
                    <span>{f.question}</span>
                    <span className="text-saffron-600 text-lg transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-dharma-muted border-t border-dharma-border/50 pt-3">
                    {f.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next navigation */}
        <nav aria-label="Mantra navigation" className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-dharma-border pt-6">
          {prevMantra ? (
            <Link
              href={`/mantras/${prevMantra.slug}/`}
              className="inline-flex items-center gap-2 rounded-xl border border-dharma-border bg-dharma-card px-4 py-2.5 text-xs sm:text-sm font-semibold hover:border-saffron-400 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{prevMantra.title} ({prevMantra.titleHi})</span>
            </Link>
          ) : <span />}

          <Link
            href="/mantras/"
            className="inline-flex min-h-11 items-center text-xs sm:text-sm font-bold text-saffron-800 dark:text-saffron-300 underline underline-offset-2"
          >
            All Mantras (सम्पूर्ण मन्त्र संग्रह)
          </Link>

          {nextMantra ? (
            <Link
              href={`/mantras/${nextMantra.slug}/`}
              className="inline-flex items-center gap-2 rounded-xl border border-dharma-border bg-dharma-card px-4 py-2.5 text-xs sm:text-sm font-semibold hover:border-saffron-400 transition"
            >
              <span>{nextMantra.title} ({nextMantra.titleHi})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : <span />}
        </nav>
      </article>
    </main>
  );
}

