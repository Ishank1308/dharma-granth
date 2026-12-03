import type { Metadata } from 'next';
import Link from '@/app/components/SiteLink';
import { notFound } from 'next/navigation';
import { clipDescription, pickTitle } from '@/lib/meta-text';
import { getChapterData, getChapterMeta, publishedChapterNumbers, verseHref } from '@/lib/ashtavakra';
import { ChapterEnvironment, ChapterFigureCaption } from '../visuals';
import { VerseCompact, Paras } from '../VerseView';
import { VerificationBadge } from '../VerseView';


export function generateStaticParams() {
  return publishedChapterNumbers().map((n) => ({ chapter: String(n) }));
}

export async function generateMetadata(props: { params: Promise<{ chapter: string }> }): Promise<Metadata> {
  const params = await props.params;
  const n = Number(params.chapter);
  const d = getChapterData(n);
  const m = getChapterMeta(n);
  if (!d || !m) return {};
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dharmagranth.dev';
  const canonical = `/ashtavakra/${n}/`;
  const cleanChapterTitle = (d.end.seo.title || '').replace(/\s*[|—-]\s*(Dharma Granth|Ashtavakra Gita.*)$/i, '').trim();
  const title = pickTitle([
    cleanChapterTitle && `${cleanChapterTitle} | Dharma Granth`,
    cleanChapterTitle,
    `अष्टावक्र गीता अध्याय ${n}: ${m.title} — श्लोक व हिंदी अर्थ`,
    `अष्टावक्र गीता अध्याय ${n} — श्लोक व हिंदी अर्थ`,
  ]);
  const description = clipDescription(d.end.seo.metaDescription || d.hero.oneLineSummary, 158);
  return {
    title: { absolute: title },
    description,
    keywords: [
      `अष्टावक्र गीता अध्याय ${n}`,
      `Ashtavakra Gita Chapter ${n}`,
      m.title,
      m.bookTitle,
      'अष्टावक्र गीता',
      'अद्वैत वेदांत',
      'आत्मज्ञान',
      'dharma granth',
    ],
    alternates: { canonical },
    openGraph: {
      type: 'article',
      locale: 'hi_IN',
      alternateLocale: ['en_US'],
      title,
      description,
      url: canonical,
      images: [{ url: `${siteUrl}/og/library.png`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteUrl}/og/library.png`],
    },
  };
}

export default async function ChapterPage(props: { params: Promise<{ chapter: string }> }) {
  const params = await props.params;
  const n = Number(params.chapter);
  const d = getChapterData(n);
  const m = getChapterMeta(n);
  if (!d || !m) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dharmagranth.dev';
  const pageUrl = `${siteUrl}/ashtavakra/${n}/`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: `अष्टावक्र गीता अध्याय ${n} · ${m.title} — ${m.bookTitle}`,
        description: d.end.seo.metaDescription || d.hero.oneLineSummary,
        inLanguage: ['sa', 'hi'],
        isAccessibleForFree: true,
        genre: 'Advaita Vedanta',
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        publisher: {
          '@type': 'Organization',
          name: 'Dharma Granth',
          url: siteUrl,
          logo: { '@type': 'ImageObject', url: `${siteUrl}/icon-512.png` },
        },
        isPartOf: {
          '@type': 'Book',
          name: 'अष्टावक्र गीता (Ashtavakra Gita)',
          url: `${siteUrl}/ashtavakra/`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Library', item: `${siteUrl}/scriptures/` },
          { '@type': 'ListItem', position: 3, name: 'अष्टावक्र गीता', item: `${siteUrl}/ashtavakra/` },
          { '@type': 'ListItem', position: 4, name: `अध्याय ${n} (${m.bookTitle})`, item: pageUrl },
        ],
      },
    ],
  };

  const reviewCount = d.verses.filter((v) => v.verificationStatus !== 'verified').length;
  const prevMeta = getChapterMeta(n - 1);
  const nextMeta = getChapterMeta(n + 1);
  const nextPublished = nextMeta && getChapterData(n + 1);

  return (
    <main id="main" className="min-h-screen bg-dharma-bg text-dharma-text">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="scripture-vibe-hero relative isolate overflow-hidden border-b border-dharma-border/60">
        <ChapterEnvironment meta={m} />
        <div className="relative mx-auto max-w-4xl px-6 pb-10 pt-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-dharma-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="focus-ring hover:text-saffron-700">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/scriptures/" className="focus-ring hover:text-saffron-700">Library</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/ashtavakra/" className="focus-ring hover:text-saffron-700">अष्टावक्र गीता</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-dharma-text">{m.bookTitle}</li>
            </ol>
          </nav>
          <p className="editorial-section-eyebrow">Sacred reading · पवित्र पाठ · अध्याय {n}</p>
          <h1 lang="hi" className="mt-2 font-serif text-[clamp(1.8rem,8vw,3rem)] font-bold leading-tight tracking-tight text-dharma-text">
            {m.title}
          </h1>
          <p className="ash-meta">संपादकीय विषय-शीर्षक · पुस्तक में नाम: {m.bookTitle}</p>
          <p lang="hi" className="mt-3 max-w-2xl font-devanagari text-base leading-relaxed text-dharma-muted">{d.hero.oneLineSummary}</p>
          <dl className="ash-reveal mt-5 grid gap-x-8 gap-y-2 text-base sm:grid-cols-2">
            <div><dt className="ash-meta">श्लोकों की कुल संख्या</dt><dd className="font-bold">{d.hero.totalVerses}</dd></div>
            <div><dt className="ash-meta">अनुमानित पठन समय</dt><dd className="font-bold" lang="hi">{d.hero.estimatedReadingTime.split(';')[0]}</dd></div>
            <div><dt className="ash-meta">मुख्य संस्कृत शब्द</dt><dd lang="hi" className="font-bold">{d.hero.keySanskritTerms.join(' · ')}</dd></div>
            <div><dt className="ash-meta">प्रमुख विषय</dt><dd lang="hi" className="font-bold">{d.hero.mainTopics.join(' · ')}</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#verses" className="focus-ring inline-flex min-h-11 items-center rounded-full bg-saffron-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-saffron-800">पढ़ना प्रारम्भ करें</a>
            <Link href={verseHref(d.verses[0].verseNumber)} className="focus-ring inline-flex min-h-11 items-center rounded-full border border-dharma-border bg-dharma-card px-5 py-2.5 text-sm font-semibold text-dharma-text hover:border-saffron-400">श्लोक {d.verses[0].verseNumber} से</Link>
          </div>
          <div className="mt-5"><ChapterFigureCaption meta={m} /></div>
        </div>
      </header>

      <div className="mx-auto grid max-w-4xl gap-10 px-4 pt-6 pb-24 sm:px-6">
        <details className="ash-card">
          <summary className="focus-ring flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 rounded-xl font-bold text-dharma-text [&::-webkit-details-marker]:hidden">
            <span>
              <span data-bi="en">Chapter overview &amp; key concepts</span>
              <span data-bi="sep"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">अध्याय परिचय, मुख्य शिक्षा और प्रमुख अवधारणाएँ</span>
            </span>
            <span className="shrink-0 text-xs font-medium text-dharma-muted">
              <span data-bi="en">Read</span>
              <span data-bi="sep"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">पढ़ें</span>
            </span>
          </summary>
          <div className="mt-4 grid gap-6 border-t border-dharma-border/60 pt-5">
            <section aria-labelledby="intro" className="rounded-2xl border border-dharma-border/70 bg-dharma-bg/40 p-4 sm:p-5">
              <h2 id="intro" className="font-bold" style={{ fontSize: '1.4rem' }}>अध्याय का परिचय</h2>
              <Paras text={d.introduction} className="ash-hindi mt-2" />
            </section>

            <section aria-labelledby="cq" className="rounded-2xl border border-dharma-border/70 bg-dharma-bg/40 p-4 sm:p-5">
              <h2 id="cq" className="font-bold" style={{ fontSize: '1.25rem' }}>केंद्रीय प्रश्न</h2>
              <p lang="hi" className="ash-hindi mt-2 font-bold">{d.centralQuestion}</p>
              <h2 className="font-bold mt-5" style={{ fontSize: '1.25rem' }}>अध्याय की मुख्य शिक्षा</h2>
              <p lang="hi" className="ash-hindi mt-2">{d.mainTeaching}</p>
            </section>

            <section aria-labelledby="pre" className="rounded-2xl border bg-dharma-bg/40 p-4 sm:p-5" style={{ borderColor: 'var(--ash-accent)' }}>
              <h2 id="pre" className="font-bold" style={{ fontSize: '1.25rem' }}>पढ़ने से पहले समझें</h2>
              <ul lang="hi" className="ash-hindi mt-2 grid gap-2" style={{ listStyle: 'disc', paddingLeft: '1.25rem' }}>
                {d.beforeYouRead.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </section>

            <section aria-labelledby="concepts" className="grid gap-3">
              <h2 id="concepts" className="font-bold" style={{ fontSize: '1.25rem' }}>प्रमुख अवधारणाएँ</h2>
              <dl className="grid gap-3 md:grid-cols-2">
                {d.concepts.map((c) => (
                  <div key={c.term} className="rounded-2xl border border-dharma-border/70 bg-dharma-bg/40 p-4"><dt lang="sa" className="font-bold">{c.term}</dt><dd lang="hi" className="ash-hindi">{c.definition}</dd></div>
                ))}
              </dl>
            </section>
          </div>
        </details>

        <section id="verses" aria-labelledby="verses-h" className="grid gap-6 sm:gap-8 scroll-mt-6">
          <div>
            <h2 id="verses-h" className="font-bold text-xl sm:text-2xl text-dharma-text"><span data-bi="en">Sacred Reading</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">श्लोक-दर-श्लोक स्वाध्याय</span></h2>
            <p className="ash-meta mt-1">
              {d.verses.length} श्लोक, पुस्तक के क्रम में।{' '}
              {reviewCount > 0 ? `${reviewCount} श्लोकों पर पुस्तक के छपे पाठ में भेद मिला है और उन पर “समीक्षा आवश्यक” दर्शाया गया है।` : 'सभी श्लोक मूल पृष्ठ से मिलान किए गए हैं।'}
            </p>
            <p className="mt-2 flex flex-wrap gap-2"><VerificationBadge status="verified" /><VerificationBadge status="review-required" /></p>
          </div>
          {d.verses.map((v) => <VerseCompact key={v.verseNumber} v={v} />)}
        </section>

        <section aria-labelledby="end" className="ash-card">
          <h2 id="end" className="font-bold" style={{ fontSize: '1.4rem' }}>अध्याय का सरल सार</h2>
          <p lang="hi" className="ash-hindi mt-2">{d.end.simpleSummary}</p>
          <h3 className="font-bold mt-5">पाँच प्रमुख शिक्षाएँ</h3>
          <ol lang="hi" className="ash-hindi mt-2 grid gap-2" style={{ listStyle: 'decimal', paddingLeft: '1.25rem' }}>
            {d.end.fiveTeachings.map((t) => (
              <li key={t.teaching}>
                {t.teaching}{' '}
                <span className="ash-meta">
                  (
                  {t.verses.map((id, i) => (
                    <span key={id}>{i > 0 && ', '}<Link href={verseHref(id)} className="ash-link underline">{id}</Link></span>
                  ))}
                  )
                </span>
              </li>
            ))}
          </ol>
          <h3 className="font-bold mt-5">सामान्य गलतफहमियाँ</h3>
          <ul lang="hi" className="ash-hindi mt-2 grid gap-2" style={{ listStyle: 'disc', paddingLeft: '1.25rem' }}>
            {d.end.misunderstandings.map((x) => <li key={x}>{x}</li>)}
          </ul>
          <h3 className="font-bold mt-5">आत्मचिंतन प्रश्न</h3>
          <ol lang="hi" className="ash-hindi mt-2 grid gap-2" style={{ listStyle: 'decimal', paddingLeft: '1.25rem' }}>
            {d.end.reflectionQuestions.map((x) => <li key={x}>{x}</li>)}
          </ol>
          <h3 className="font-bold mt-5">संक्षिप्त चिंतन अभ्यास</h3>
          <p lang="hi" className="ash-hindi mt-2">{d.end.fiveMinutePractice}</p>
        </section>

        <section aria-labelledby="faq" className="grid gap-3">
          <h2 id="faq" className="font-bold" style={{ fontSize: '1.25rem' }}>अक्सर पूछे जाने वाले प्रश्न</h2>
          {d.end.faqs.map((f) => (
            <details key={f.q} className="ash-card">
              <summary className="cursor-pointer font-bold" style={{ minHeight: 44 }} lang="hi">{f.q}</summary>
              <p lang="hi" className="ash-hindi mt-2">{f.a}</p>
            </details>
          ))}
        </section>

        <nav aria-label="प्रकरण नेविगेशन" className="flex flex-wrap items-center justify-between gap-3">
          {prevMeta && getChapterData(n - 1) ? <Link href={`/ashtavakra/${n - 1}/`} className="ash-btn">← {prevMeta.bookTitle}</Link> : <span />}
          <Link href="/ashtavakra/#chapters" className="ash-btn">सभी प्रकरण</Link>
          {nextMeta && nextPublished ? (
            <Link href={`/ashtavakra/${n + 1}/`} className="ash-btn">{nextMeta.bookTitle} →</Link>
          ) : nextMeta ? (
            <span className="ash-meta">अगला: {nextMeta.bookTitle} (अभी तैयार नहीं)</span>
          ) : (
            <span className="ash-meta">यह अंतिम प्रकरण है।</span>
          )}
        </nav>
      </div>
    </main>
  );
}
