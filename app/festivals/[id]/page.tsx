import type { Metadata } from 'next';
import Link from '@/app/components/SiteLink';
import { notFound } from 'next/navigation';
import { festivals, type Festival } from '@/data/festivals';
import { nextFestivalDate, type FestivalDate } from '@/data/festival-dates';
import { clipDescription, pickTitle } from '@/lib/meta-text';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { FESTIVAL_PHOTOS } from '@/lib/page-photos';
import { PageCover } from '@/app/components/PagePhoto';
import { PageHeader } from '@/app/components/apple/PageHeader';
import { Breadcrumbs } from '@/app/components/Breadcrumbs';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  FileText,
  Heart,
  HelpCircle,
  Leaf,
  MapPin,
  Music,
  Share2,
  Sparkles,
  Utensils,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  ListChecks,
} from 'lucide-react';
import { ShareCardButton } from '@/app/components/understand/ShareCard';
import { ShareImageButton } from '@/app/components/share/ShareImageButton';
import { OnThisPage } from '@/app/components/OnThisPage';
import { PujaModeLauncher } from '@/app/components/puja/PujaModeLauncher';
import { splitStep } from '@/app/components/puja/steps';
import { JsonLd } from '@/app/components/JsonLd';

interface PageProps {
  params: Promise<{ id: string }>;
}

/**
 * The festival's next date as of the build: searches peak in the weeks before a festival and
 * name the year ("gita jayanti 2026", "गीता जयंती 2026 कब है"), so the title and hero carry it.
 */
function upcoming(festival: Festival): (FestivalDate & { year: string; dayHi: string; weekdayHi: string }) | undefined {
  const next = nextFestivalDate(festival.id);
  if (!next) return undefined;
  const [y, m, d] = next.date.split('-').map(Number);
  const when = new Date(Date.UTC(y, m - 1, d));
  const fmt = (o: Intl.DateTimeFormatOptions) => when.toLocaleDateString('hi-IN', { ...o, timeZone: 'UTC', numberingSystem: 'latn' });
  return { ...next, year: String(y), dayHi: fmt({ day: 'numeric', month: 'long' }), weekdayHi: fmt({ weekday: 'long' }) };
}

export function generateStaticParams() {
  return festivals.map((f) => ({ id: f.id }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const festival = festivals.find((f) => f.id === params.id);
  if (!festival) return { title: 'उत्सव नहीं मिला (Festival Not Found)' };

  const next = upcoming(festival);
  const dated = next && `${next.name} ${next.year} (${festival.sanskrit}, ${next.dayHi})`;
  const ogTitle = dated
    ? `${dated} — अर्थ, कथा, शास्त्रीय स्रोत व पूजा विधि`
    : `${festival.name} (${festival.sanskrit}) — अर्थ, कथा, शास्त्रीय स्रोत व पूजा विधि`;
  const title = pickTitle([
    dated && `${dated} — अर्थ, कथा व पूजा विधि | Dharma Granth`,
    dated && `${dated} — अर्थ, कथा व पूजा विधि`,
    dated && `${dated} — कथा व पूजा विधि`,
    `${festival.name} (${festival.sanskrit}) — अर्थ, कथा व पूजा विधि | Dharma Granth`,
    `${festival.name} (${festival.sanskrit}) — अर्थ, कथा व पूजा विधि`,
    `${festival.name} — अर्थ, कथा व पूजा विधि | Dharma Granth`,
    `${festival.name} (${festival.sanskrit}) — कथा व पूजा विधि`,
  ]);
  // The page's own painting, as a JPEG made by scripts/generate-photo-og.mjs (npm run og:photos).
  const photo = FESTIVAL_PHOTOS[festival.id];
  const shareImage = photo
    ? { url: `/og/photo/${photo}.jpg`, width: 1200, height: 630, alt: `${festival.name} · ${festival.sanskrit}` }
    : DEFAULT_OG_IMAGE;
  const description = clipDescription(
    `${next ? `${festival.sanskrit} ${next.year}: ${next.weekdayHi}, ${next.dayHi}। ` : ''}${festival.shortDesc} ${festival.meaning}`,
    158,
  );
  const canonical = `/festivals/${festival.id}/`;

  return {
    title: { absolute: title },
    description,
    keywords: [
      festival.name,
      festival.sanskrit,
      ...(next ? [`${next.name} ${next.year}`, `${festival.sanskrit} ${next.year}`, `${next.name} ${next.year} date`, `${festival.sanskrit} ${next.year} कब है`] : []),
      festival.transliteration,
      `${festival.name} meaning in hindi`,
      `${festival.name} katha`,
      `${festival.name} mantra`,
      `${festival.name} puja vidhi`,
      `${festival.name} timing`,
      'hindu festivals',
      'त्यौहार',
      'उत्सव',
    ],
    alternates: { canonical },
    openGraph: {
      type: 'article',
      locale: 'hi_IN',
      alternateLocale: ['en_US'],
      title: `${ogTitle} | Dharma Granth`,
      description,
      url: `https://dharmagranth.dev${canonical}`,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${ogTitle} | Dharma Granth`,
      description,
      images: [shareImage.url],
    },
  };
}

export default async function FestivalDetailPage(props: PageProps) {
  const params = await props.params;
  const festival = festivals.find((f) => f.id === params.id);
  if (!festival) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dharmagranth.dev';
  const pageUrl = `${siteUrl}/festivals/${festival.id}/`;
  const photo = FESTIVAL_PHOTOS[festival.id];
  const next = upcoming(festival);

  const faqItems = [
    {
      '@type': 'Question',
      name: `${festival.name} (${festival.sanskrit}) का क्या अर्थ और महत्व है?`,
      acceptedAnswer: { '@type': 'Answer', text: festival.meaning },
    },
    {
      '@type': 'Question',
      name: `${festival.name} का शास्त्रीय स्रोत क्या है?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `यह पर्व निम्नलिखित शास्त्रों में वर्णित है: ${festival.scripturalRefs.join(', ')}।`,
      },
    },
    {
      '@type': 'Question',
      name: `${festival.name} के प्रमुख मंत्र कौन से हैं?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: festival.commonChants
          .map((c) => `${c.sanskrit} (${c.translation})`)
          .join(' · '),
      },
    },
    {
      '@type': 'Question',
      name: `${festival.name} कब मनाया जाता है (Timing)?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: next ? `${festival.timing} ${next.year} में यह ${next.weekdayHi}, ${next.dayHi} को है (स्थानीय पंचांग से मिला लें)।` : festival.timing,
      },
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: `${festival.name} (${festival.sanskrit}) — अर्थ, कथा, शास्त्रीय स्रोत व पूजा विधि`,
        description: festival.shortDesc,
        inLanguage: ['hi', 'sa', 'en'],
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        publisher: {
          '@type': 'Organization',
          name: 'Dharma Granth',
          url: `${siteUrl}/`,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: faqItems,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Festivals', item: `${siteUrl}/festivals/` },
          { '@type': 'ListItem', position: 3, name: festival.name, item: pageUrl },
        ],
      },
    ],
  };

  // WhatsApp share link with formatted text
  const shareText = encodeURIComponent(
    `🪔 *${festival.name} (${festival.sanskrit})*\n${festival.shortDesc}\n\n📖 *शास्त्रीय स्रोत:* ${festival.scripturalRefs.join(', ')}\n\n🔗 पूरा विवरण, मंत्र व कथा पढ़ें:\n${pageUrl}`
  );

  return (
    <main className="apple-scope long-read long-read-hi min-h-screen bg-dharma-bg pb-20 relative overflow-clip">
      {/* Sacred Festival Halo Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[500px] w-full max-w-6xl rounded-full bg-radial from-amber-400/20 via-saffron-500/10 to-transparent blur-3xl"
      />

      <JsonLd data={jsonLd} />

      <Breadcrumbs items={[{ label: 'Festivals', href: '/festivals/' }, { label: festival.name }]} />

      {/* The same header as the hub pages: title at the left, the festival's picture whole in a
          frame beside it, on the page's own light ground. */}
      <section data-vt-hero>
        <PageHeader
          eyebrow={festival.category}
          title={festival.name}
          titleHi={`${festival.sanskrit} · ${festival.transliteration}`}
          titleLang="sa"
          lead={festival.shortDesc}
          cover={photo ? <PageCover photo={photo} /> : undefined}
        >
          {/* When it falls, and the two quick actions */}
          <div className="mt-6 flex flex-col gap-4 rounded-card border border-dharma-border bg-dharma-card p-5 shadow-xs md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="min-w-0 space-y-1.5">
              <p className="flex items-center gap-2 text-footnote font-semibold text-dharma-saffron">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>
                  <span data-bi="en">Timing</span>
                  <span data-bi="sep" aria-hidden="true"> · </span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">पारंपरिक काल गणना</span>
                </span>
              </p>
              {next && (
                <p lang="hi" className="font-devanagari text-callout font-semibold leading-snug text-dharma-text">
                  {next.year} में: {next.weekdayHi}, {next.dayHi}
                  <span className="block text-footnote font-normal text-dharma-muted">तिथि क्षेत्र के अनुसार बदल सकती है; अपने स्थानीय पंचांग से मिला लें।</span>
                </p>
              )}
              <p className="text-subhead leading-relaxed text-dharma-text">{festival.timing}</p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <a
                href={`https://api.whatsapp.com/send?text=${shareText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-field bg-emerald-700 px-4 text-footnote font-semibold text-white transition hover:bg-emerald-800"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>Share on WhatsApp</span>
              </a>
              <Link
                href="/panchang/"
                className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-field border border-dharma-border bg-dharma-bg px-4 text-footnote font-semibold text-dharma-text transition hover:border-saffron-500/60"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>
                  <span data-bi="en">Panchang</span>
                  <span data-bi="sep" aria-hidden="true"> · </span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">पंचांग देखें</span>
                </span>
              </Link>
            </div>
          </div>
        </PageHeader>
      </section>

      {/* Main Content Layout */}
      <section className="relative z-10 mx-auto mt-8 max-w-content space-y-8 px-gutter">
        <OnThisPage
          items={[
            { id: 'fest-meaning', hi: 'दार्शनिक अर्थ व महत्व', en: 'Spiritual Significance' },
            { id: 'fest-sources', hi: 'शास्त्रीय स्रोत व प्रमाण', en: 'Scriptural References' },
            { id: 'fest-deity', hi: 'संबंधित देवता व पावन कथा', en: 'Deity & Narrative' },
            festival.commonChants.length > 0 && { id: 'fest-chants', hi: 'जप और प्रार्थना', en: 'Chants & Prayers' },
            Boolean(festival.observanceSteps?.length) && { id: 'steps', hi: 'घर पर पूजा, चरण-दर-चरण', en: 'Step by step at home' },
            festival.scripturalVsCustom.length > 0 && { id: 'fest-custom', hi: 'शास्त्रीय बनाम सांस्कृतिक रिवाज़', en: 'Scripture and Custom' },
            festival.regionalTraditions.length > 0 && { id: 'fest-regions', hi: 'क्षेत्रीय विविधता', en: 'Regional Traditions' },
            festival.traditionalPractices.length > 0 && { id: 'fest-practices', hi: 'पारंपरिक अनुष्ठान', en: 'Ritual Practices' },
            festival.foodTraditions.length > 0 && { id: 'fest-food', hi: 'नैवेद्य व भोजन परंपरा', en: 'Sacred Food Offerings' },
            Boolean(festival.environmentalConsiderations) && { id: 'fest-nature', hi: 'प्रकृति व पर्यावरण संचेतना', en: 'Ecological Mindfulness' },
          ]}
        />
        {/* 1. Meaning & Core Philosophy */}
        <div className="fade-up-on-view card-sacred rounded-3xl border border-dharma-border/80 bg-dharma-card/85 backdrop-blur-xl p-6 sm:p-8 shadow-soft space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
            <Sparkles className="h-4 w-4" />
            <span><span data-bi="en">Spiritual Significance</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">दार्शनिक अर्थ व महत्व</span></span>
          </div>
          <h2 id="fest-meaning" className="font-serif text-2xl font-bold text-dharma-text">
            {festival.name} क्यों मनाया जाता है?
          </h2>
          <p className="text-sm sm:text-base text-dharma-text leading-relaxed font-devanagari">
            {festival.meaning}
          </p>
        </div>

        {/* 2. Scriptural Authority & Sources */}
        <div className="fade-up-on-view card-sacred rounded-3xl border border-dharma-border/80 bg-dharma-card/85 backdrop-blur-xl p-6 sm:p-8 shadow-soft space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
            <BookOpen className="h-4 w-4" />
            <span><span data-bi="en">Scriptural References</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">शास्त्रीय स्रोत व प्रमाण</span></span>
          </div>
          <h2 id="fest-sources" className="font-serif text-xl sm:text-2xl font-bold text-dharma-text">
            किन शास्त्रों में इस पर्व का उल्लेख है?
          </h2>
          <div className="flex flex-wrap gap-2.5 pt-1">
            {festival.scripturalRefs.map((ref) => (
              <span
                key={ref}
                className="inline-flex items-center gap-1.5 rounded-xl border border-saffron-300 dark:border-saffron-800 bg-saffron-50 dark:bg-saffron-950/40 px-3.5 py-1.5 text-xs font-semibold text-saffron-800 dark:text-saffron-300"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-saffron-600" />
                <span>{ref}</span>
              </span>
            ))}
          </div>
        </div>

        {/* 3. Sacred Narrative & Deities */}
        <div className="fade-up-on-view card-sacred rounded-3xl border border-dharma-border/80 bg-dharma-card/85 backdrop-blur-xl p-6 sm:p-8 shadow-soft space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
            <Heart className="h-4 w-4" />
            <span><span data-bi="en">Deity & Narrative</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">संबंधित देवता व पावन कथा</span></span>
          </div>
          <h2 id="fest-deity" className="font-serif text-xl sm:text-2xl font-bold text-dharma-text">
            आराध्य देवता: {festival.relatedDeity}
          </h2>
          <div className="rounded-2xl border border-dharma-border/80 bg-dharma-panel/60 p-5">
            <p className="text-sm sm:text-base text-dharma-text leading-relaxed">
              {festival.relatedNarrative}
            </p>
          </div>
        </div>

        {/* 4. Common Chants & Mantras */}
        {festival.commonChants.length > 0 && (
          <div className="fade-up-on-view card-sacred rounded-3xl border border-dharma-border/80 bg-dharma-card/85 backdrop-blur-xl p-6 sm:p-8 shadow-soft space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
              <Music className="h-4 w-4" />
              <span><span data-bi="en">Chants & Prayers</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">जप और प्रार्थना</span></span>
            </div>
            <h2 id="fest-chants" className="font-serif text-xl sm:text-2xl font-bold text-dharma-text">
              पवित्र मंत्र और ध्यान
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {festival.commonChants.map((chant, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-dharma-border/80 bg-dharma-panel/60 p-5 space-y-2"
                >
                  <p lang="sa" className="font-devanagari text-[clamp(1.1rem,calc(1rem+0.75vw),1.5rem)] leading-[1.9] [overflow-wrap:anywhere] font-bold text-saffron-800 dark:text-saffron-400">
                    {chant.sanskrit}
                  </p>
                  <p className="text-xs text-dharma-muted italic font-mono">
                    {chant.transliteration}
                  </p>
                  <p className="text-xs sm:text-sm text-dharma-text pt-1 border-t border-dharma-border/60">
                    <strong>भावार्थ:</strong> {chant.translation}
                  </p>
                  <ShareImageButton
                    passages={[
                      {
                        id: `chant-${i + 1}`,
                        label: `मन्त्र ${i + 1}`,
                        data: {
                          title: festival.name,
                          reference: `${festival.sanskrit} · मन्त्र ${i + 1}`,
                          sanskrit: chant.sanskrit,
                          transliteration: chant.transliteration,
                          // The chant's meaning on this page is the Hindi भावार्थ.
                          hindi: chant.translation,
                          translation: '',
                          url: pageUrl,
                        },
                      },
                    ]}
                    label={`Share this ${festival.name} mantra as an image`}
                    heading="Share this mantra"
                    headingHi="साझा करने हेतु सुंदर मन्त्र चित्र बनाएं"
                    className="focus-ring inline-flex min-h-[44px] max-w-full flex-wrap items-center gap-x-1.5 rounded-lg border border-dharma-border bg-dharma-card px-3 py-1.5 text-xs font-semibold text-dharma-text transition hover:border-saffron-400"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4b. Step-by-step home observance, with Puja mode */}
        {festival.observanceSteps && festival.observanceSteps.length > 0 && (
          <div
            id="steps"
            className="card-sacred scroll-mt-24 rounded-3xl border border-saffron-300/70 dark:border-saffron-900/60 bg-dharma-card/85 backdrop-blur-xl p-6 sm:p-8 shadow-soft space-y-5"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
              <ListChecks className="h-4 w-4" />
              <span><span data-bi="en">Step by step at home</span><span data-bi="sep"> (</span><span lang="hi" data-bi="hi">घर पर पूजा, चरण-दर-चरण</span><span data-bi="sep">)</span></span>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-dharma-text">
                {festival.sanskrit} की पूजा कैसे करें?
              </h2>
              <PujaModeLauncher
                title={festival.sanskrit}
                titleEn={festival.name}
                steps={festival.observanceSteps}
                storageKey={`festival:${festival.id}`}
                className="self-start sm:self-auto"
              />
            </div>
            <ol className="space-y-3">
              {festival.observanceSteps.map((raw, i) => {
                const step = splitStep(raw);
                return (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-saffron-500/15 text-xs font-bold text-saffron-800 dark:text-saffron-300">
                      {i + 1}
                    </span>
                    <p lang="hi" className="font-devanagari text-sm sm:text-base text-dharma-text leading-relaxed">
                      <strong className="font-semibold">{step.title}</strong>
                      {step.detail && <> — {step.detail}</>}
                    </p>
                  </li>
                );
              })}
            </ol>
            <p className="text-xs text-dharma-muted leading-relaxed border-t border-dharma-border/60 pt-3">
              <span data-bi="en">
                A summary of common household practice. Practice differs by family, region and sampradaya; follow your own tradition or acharya first.
              </span>
              <span data-bi="sep"> </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">
                ये चरण सामान्य गृह-परम्परा का सार हैं। विधि परिवार, क्षेत्र और सम्प्रदाय के अनुसार बदलती है; अपनी कुल-परम्परा या आचार्य के निर्देश को प्राथमिकता दें।
              </span>
            </p>
          </div>
        )}

        {/* 5. Scriptural vs Cultural Distinction */}
        {festival.scripturalVsCustom.length > 0 && (
          <div className="fade-up-on-view card-sacred rounded-3xl border border-amber-300/80 dark:border-amber-900/60 bg-amber-500/5 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-soft">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              <AlertCircle className="h-4 w-4" />
              <span>विवेक दर्शन: शास्त्रीय बनाम सांस्कृतिक रिवाज़</span>
            </div>
            <h2 id="fest-custom" className="font-serif text-xl sm:text-2xl font-bold text-dharma-text">
              शास्त्र क्या कहते हैं और लोक-रिवाज़ क्या हैं?
            </h2>
            <p className="text-xs sm:text-sm text-dharma-muted">
              धर्म ग्रंथ का लक्ष्य अंधविश्वास मुक्त प्रामाणिक ज्ञान देना है। यहाँ शास्त्रीय निर्देशों और समय के साथ जुड़े लोक रिवाज़ों का स्पष्ट भेद प्रस्तुत है:
            </p>

            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              {festival.scripturalVsCustom.map((item, i) => (
                <div key={i} className="card-sacred rounded-2xl border border-dharma-border/80 bg-dharma-card/85 backdrop-blur-md p-4 space-y-3">
                  <div className="rounded-xl border border-emerald-300 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 p-3">
                    <p className="text-xs font-bold uppercase text-emerald-800 dark:text-emerald-300 mb-1">
                       <span data-bi="en">Scriptural</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">शास्त्रीय मूल</span>
                    </p>
                    <p className="text-xs sm:text-sm text-dharma-text">{item.scriptural}</p>
                  </div>
                  <div className="rounded-xl border border-amber-300 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/40 p-3">
                    <p className="text-xs font-bold uppercase text-amber-800 dark:text-amber-300 mb-1">
                      <span data-bi="en">Cultural Custom</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">सांस्कृतिक / लोक रिवाज़</span>
                    </p>
                    <p className="text-xs sm:text-sm text-dharma-text">{item.custom}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. Regional Diversity & Traditions */}
        {festival.regionalTraditions.length > 0 && (
          <div className="fade-up-on-view card-sacred rounded-3xl border border-dharma-border/80 bg-dharma-card/85 backdrop-blur-xl p-6 sm:p-8 shadow-soft space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
              <MapPin className="h-4 w-4" />
              <span><span data-bi="en">Regional Traditions Across Bharat</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">क्षेत्रीय विविधता</span></span>
            </div>
            <h2 id="fest-regions" className="font-serif text-xl sm:text-2xl font-bold text-dharma-text">
              भारत के विभिन्न क्षेत्रों में उत्सव का स्वरूप
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {festival.regionalTraditions.map((rt, i) => (
                <div key={i} className="rounded-2xl border border-dharma-border/80 bg-dharma-panel/60 p-4">
                  <p className="text-xs font-bold text-saffron-700 dark:text-saffron-400 mb-1">
                    {rt.region}
                  </p>
                  <p className="text-xs sm:text-sm text-dharma-text leading-relaxed">
                    {rt.tradition}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs text-dharma-muted italic pt-2">
              * सनातन धर्म में विविधता ही उसकी सुंदरता है; किसी एक क्षेत्रीय प्रथा को एकमात्र सार्वभौमिक नियम नहीं माना जाता।
            </p>
          </div>
        )}

        {/* 7. Traditional Practices & Food Traditions */}
        <div className="grid gap-6 md:grid-cols-2">
          {festival.traditionalPractices.length > 0 && (
            <div className="fade-up-on-view card-sacred rounded-3xl border border-dharma-border/80 bg-dharma-card/85 backdrop-blur-xl p-6 sm:p-8 shadow-soft space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
                <CheckCircle2 className="h-4 w-4" />
                <span><span data-bi="en">Ritual Practices</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">पारंपरिक अनुष्ठान</span></span>
              </div>
              <h3 id="fest-practices" className="font-serif text-lg font-bold text-dharma-text">साधना व विधि</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-dharma-text">
                {festival.traditionalPractices.map((practice, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-saffron-600 font-bold shrink-0">•</span>
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {festival.foodTraditions.length > 0 && (
            <div className="fade-up-on-view card-sacred rounded-3xl border border-dharma-border/80 bg-dharma-card/85 backdrop-blur-xl p-6 sm:p-8 shadow-soft space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
                <Utensils className="h-4 w-4" />
                <span><span data-bi="en">Sacred Food Offerings</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">नैवेद्य व भोजन परंपरा</span></span>
              </div>
              <h3 id="fest-food" className="font-serif text-lg font-bold text-dharma-text">पारंपरिक प्रसाद</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-dharma-text">
                {festival.foodTraditions.map((food, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-saffron-600 font-bold shrink-0">•</span>
                    <span>{food}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* 8. Environmental Considerations */}
        {festival.environmentalConsiderations && (
          <div className="fade-up-on-view card-sacred rounded-3xl border border-emerald-300/80 dark:border-emerald-900/80 bg-emerald-500/5 backdrop-blur-xl p-6 sm:p-8 space-y-3 shadow-soft">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <Leaf className="h-4 w-4" />
              <span><span data-bi="en">Ecological Mindfulness</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">प्रकृति व पर्यावरण संचेतना</span></span>
            </div>
            <h3 id="fest-nature" className="font-serif text-lg font-bold text-dharma-text">
              उत्सव में प्रकृति संरक्षण
            </h3>
            <p className="text-xs sm:text-sm text-dharma-text leading-relaxed">
              {festival.environmentalConsiderations}
            </p>
          </div>
        )}

        {/* Footer Navigation Back to All Festivals & Panchang */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-dharma-border">
          <Link
            href="/festivals/"
            className="liquid-pill focus-ring inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-saffron-700 dark:text-saffron-400 hover:text-saffron-800 transition px-4 py-2 rounded-full border border-dharma-border/80 bg-dharma-card/80 backdrop-blur-md shadow-xs"
          >
            <ArrowLeft className="h-4 w-4" />
            <span><span data-bi="en">Browse All Festivals</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">सभी त्यौहार सूची</span></span>
          </Link>

          <Link
            href="/panchang/"
            className="liquid-pill focus-ring inline-flex min-h-11 items-center gap-2 rounded-full bg-saffron-600 hover:bg-saffron-700 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition shadow-sm"
          >
            <Calendar className="h-4 w-4" />
            <span><span data-bi="en">View daily Panchang</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi" className="font-devanagari">दैनिक पंचांग देखें</span> <span aria-hidden="true">&rarr;</span></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
