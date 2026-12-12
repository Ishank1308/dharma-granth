import { scriptureVibe, vibeAttrs } from '@/lib/scripture-vibes';
import { sceneAttrs } from '@/lib/chapter-scenes';
import { photoAttrs } from '@/lib/scene-photos';
import { FolioMotion } from '@/app/components/motion/FolioMotion';
import { chapterPainting } from '@/lib/chapter-paintings';
import { clipDescription, pickTitle } from '@/lib/meta-text';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { preloadShlokaFont } from '@/lib/shloka-font';
import { ChapterVisitRecorder } from '@/app/components/ChapterVisitRecorder';
import { ReviewRequiredNotice } from '@/app/components/study/ReviewRequiredNotice';
import { VerseAnswers } from '@/app/components/VerseAnswers';
import { VerseReader } from '@/app/components/reader/VerseReader';
import { getVerseInsight } from '@/lib/verse-insights';
import { Breadcrumbs } from '@/app/components/Breadcrumbs';
import { getScriptureMeta } from '@/data/scriptures';
import { readSeededChapter, readSeededChapterPreviews } from '@/lib/read-seeded-chapters';
import { verseStaticParams } from '@/lib/verse-pages';
import { commentaryFor, verseMeaningSummary } from '@/lib/verse-meaning';
import { verseOgPath, versePageHref, verseSlug } from '@/lib/verse-paths';
import { scriptureLastChanged } from '@/lib/content-dates';
import { cleanVerseField, isReadableCommentary, splitVyakhyaCommentary, verseLines, formatVerseRef, withPassageMeaning, extractVerseSpeaker } from '@/lib/verse-format';
import { resolveVerseKnowledge } from '@/lib/knowledge-graph';
import { TrustBadges } from '@/app/components/TrustBadges';
import { VerseCompletion } from '@/app/components/understand/VerseCompletion';
import { getPedagogicalVerse } from '@/data/pedagogical-registry';
import { badgesFor, latestReview } from '@/lib/review-badges';
import { PENDING_CORRECTIONS, REVIEW_RECORDS } from '@/data/review-records';
import { getScriptureSourceMeta, SCRIPTURE_SOURCES } from '@/data/sources-registry';
import type { VerseLink, VerseQuestionLink } from '@/data/types';
import { LINE_EXPLANATIONS, verseKey } from '@/data/study-content';
import { findLexiconEntry, type SanskritLexiconEntry } from '@/data/sanskrit-lexicon';
import { parseWordMeanings } from '@/lib/word-gloss';
import { JsonLd } from '@/app/components/JsonLd';

/** The lexicon entries this verse's padas match, so the reader does not ship the whole lexicon. */
function lexiconFor(wordMeaning?: string): Record<string, SanskritLexiconEntry> | undefined {
  const out: Record<string, SanskritLexiconEntry> = {};
  for (const g of parseWordMeanings(wordMeaning)) {
    const entry = findLexiconEntry(g.pada);
    if (entry) out[g.pada] = entry;
  }
  return Object.keys(out).length ? out : undefined;
}

/**
 * One static page per verse for the scriptures in VERSE_PAGE_SCRIPTURE_IDS
 * (lib/verse-paths.ts) — the Gita and principal Upanishads, which people
 * search verse by verse ("gita 2.47 meaning in hindi", "karmanye
 * vadhikaraste"). The verse body is server HTML; copy, share and
 * bookmark are a small client toolbar.
 */

interface PageProps {
  params: Promise<{ id: string; chapterId: string; verseId: string }>;
}

interface SeedVerse {
  number: number | string;
  sanskrit?: string;
  transliteration?: string;
  hindi?: string;
  /** The Hindi translates a range of verses together ("15-17"). */
  hindiRange?: string;
  /** This verse's Hindi is stored on that verse (the first of its range). */
  hindiSeeVerse?: number | string;
  hindiReviewRequired?: boolean;
  translation?: string;
  translationRange?: string;
  translationSeeVerse?: number | string;
  explanation?: string;
  commentary?: string;
  science?: string;
  lifeLesson?: string;
  wordMeaning?: string;
  /** Set when the Hindi / English text was machine-translated. */
  hindiSource?: 'ai';
  translationSource?: 'ai';
}

/** "https://sanskritdocuments.org/doc_x/" -> "sanskritdocuments.org/doc_x" */
function repoLabel(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const u = new URL(url);
    const host = u.hostname.startsWith('www.') ? u.hostname.slice(4) : u.hostname;
    let path = u.pathname;
    while (path.endsWith('/')) path = path.slice(0, -1);
    return `${host}${path}`;
  } catch {
    return undefined;
  }
}

const chapterCache = new Map<string, ReturnType<typeof readSeededChapter>>();

function loadChapter(scriptureId: string, chapterId: number) {
  const key = `${scriptureId}:${chapterId}`;
  if (!chapterCache.has(key)) chapterCache.set(key, readSeededChapter(scriptureId, chapterId));
  return chapterCache.get(key) ?? null;
}

function findVerse(scriptureId: string, chapterId: number, verseId: string) {
  const seeded = loadChapter(scriptureId, chapterId);
  if (!seeded) return null;
  const verses = seeded.chapter.verses as SeedVerse[];
  const decoded = decodeURIComponent(verseId).trim();
  const index = verses.findIndex((verse) => {
    const slug = verseSlug(verse.number);
    return slug === verseId || slug === decoded || String(verse.number).trim() === decoded;
  });
  if (index < 0) return null;
  return { seeded, verses, index, verse: withPassageMeaning(verses, verses[index]) };
}

function plain(text: string | undefined, max: number): string {
  if (!text) return '';
  // Some printed translations open with a list dash ("- O Partha…"); a preview drops it.
  const flat = text.replace(/\s+/g, ' ').trim().replace(/^[-–—•]\s+/, '');
  return flat.length > max ? `${flat.slice(0, max - 1).trimEnd()}…` : flat;
}

/** Opening words of the transliteration without diacritics, as people type them ("karmany evadhikaras te ma phaleshu"). */
function openingLatin(transliteration: string | undefined): string {
  const first = (transliteration ?? '').split(/[|।\n]/)[0] ?? '';
  // Spell it the way it is typed in India: ś/ṣ → sh, c → ch, ṛ → ri ("phaleshu kadachana").
  const typed = first
    .toLowerCase()
    .replace(/[śṣ]h?/g, 'sh')
    .replace(/c(?!h)/g, 'ch')
    .replace(/ṛ/g, 'ri');
  const words = typed.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z' ]/g, ' ').toLowerCase().split(/\s+/).filter(Boolean);
  let out = '';
  for (const w of words) {
    if (out && `${out} ${w}`.length > 40) break;
    out = out ? `${out} ${w}` : w;
  }
  return out;
}

/** The verse's opening words, as people type them into search. */
function opening(sanskrit: string | undefined, max = 24): string {
  // The verse's own first line, not the speaker line above it ("सञ्जय उवाच").
  const first = extractVerseSpeaker(undefined, verseLines(cleanVerseField(sanskrit))).verseLines[0] ?? '';
  const phrase = first.split(/[|।]/)[0]?.trim() ?? '';
  return plain(phrase, max);
}

/** The verse's first line, whole. A shloka is never cut mid-word; only a long prose line is shortened, at a whole word. */
function firstLine(sanskrit: string | undefined, max = 80): string {
  const first = extractVerseSpeaker(undefined, verseLines(cleanVerseField(sanskrit))).verseLines[0] ?? '';
  const flat = first.replace(/\s+/g, ' ').replace(/[|।॥\s]+$/, '').trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

/** Detect classical Sanskrit chandas or sutra form from Devanagari akshara counts. */
function detectVerseMeter(scriptureId: string, sanskrit: string | undefined): { sa: string; en: string } | undefined {
  if (!sanskrit) return undefined;
  if (scriptureId.endsWith('sutra')) return { sa: 'सूत्र', en: 'Sūtra' };
  if (scriptureId === 'ramcharitmanas') return { sa: 'चौपाई · दोहा', en: 'Chaupai · Doha' };
  const bodyLines = extractVerseSpeaker(undefined, verseLines(cleanVerseField(sanskrit))).verseLines;
  const text = bodyLines.join(' ');
  // Count Devanagari consonant/independent-vowel nuclei (aksharas).
  const aksharas = (text.match(/[\u0905-\u0914]|[\u0915-\u0939](?!\u094D)/g) ?? []).length;
  if (aksharas >= 29 && aksharas <= 35) return { sa: 'अनुष्टुभ्', en: 'Anuṣṭubh' };
  if (aksharas >= 41 && aksharas <= 46) return { sa: 'त्रिष्टुभ्', en: 'Triṣṭubh' };
  if (aksharas >= 47 && aksharas <= 51) return { sa: 'जगती', en: 'Jagatī' };
  return undefined;
}

export function generateStaticParams() {
  return verseStaticParams();
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const meta = getScriptureMeta(params.id);
  const chapterId = parseInt(params.chapterId, 10);
  const found = meta && Number.isFinite(chapterId) ? findVerse(params.id, chapterId, params.verseId) : null;
  if (!meta || !found) return {};

  const ref = `${meta.title} ${formatVerseRef(meta.id, chapterId, params.verseId)}`;
  const words = opening(found.verse.sanskrit, 22);
  const shortWords = opening(found.verse.sanskrit, 14);
  // The title names only the meanings the page really has; a page with none says so and is kept out of the index
  // (and out of the sitemap, see lib/sitemap-sections.ts) until a meaning is written.
  const has = verseMeaningSummary(meta.id, chapterId, found.verse);
  const promise = has.hindi && has.english
    ? 'Hindi & English Meaning'
    : has.hindi
    ? 'Hindi Meaning'
    : has.english
    ? 'English Meaning'
    : has.explanation
    ? 'Explanation'
    : 'Original Shloka';
  const compactPromise = has.hindi && has.english
    ? 'अर्थ व Meaning'
    : has.hindi
    ? 'हिंदी अर्थ'
    : has.english
    ? 'Meaning'
    : has.explanation
    ? 'व्याख्या'
    : 'श्लोक';

  // Front-load reference and Sanskrit shloka so mobile search results display them without truncation:
  // e.g. "Bhagavad Gita 2.47 (कर्मण्येवाधिकारस्ते) — Hindi & English Meaning"
  const ogTitle = words ? `${ref} (${words}) — ${promise}` : `${ref} — ${promise}`;
  const seoTitle = pickTitle([
    words && `${ref} (${words}) — ${promise} | Dharma Granth`,
    words && `${ref} (${words}) — ${promise}`,
    shortWords && `${ref} (${shortWords}) — ${promise}`,
    words && `${ref} (${words}) — ${compactPromise}`,
    shortWords && `${ref} (${shortWords}) — ${compactPromise}`,
    `${ref} — ${promise} | Dharma Granth`,
    `${ref} — ${promise}`,
    `${ref} — ${compactPromise}`,
  ]);
  // Hindi reference stays in the keywords ("श्रीमद्भगवद्गीता 2.47 का हिंदी अर्थ").
  const refHi = `${meta.titleSanskrit ?? meta.title} ${formatVerseRef(meta.id, chapterId, params.verseId)}`;
  const cleanSanskrit = cleanVerseField(found.verse.sanskrit).replace(/\s+/g, ' ').trim();
  // Hindi meaning leads the snippet (Hindi searchers are the main audience); English when no Hindi is published.
  const cleanTranslation = (has.hindi ? found.verse.hindi! : found.verse.translation || '').replace(/\s+/g, ' ').trim();
  const description = clipDescription(
    cleanSanskrit && cleanTranslation
      ? `${ref}: ${cleanSanskrit} — ${cleanTranslation}`
      : cleanSanskrit || cleanTranslation || `${refHi} का मूल श्लोक, हिंदी अर्थ एवं व्याख्या`,
    158,
  );
  const latin = openingLatin(found.verse.transliteration);
  const canonical = versePageHref(meta.id, chapterId, params.verseId);
  const image = verseOgPath(meta.id, chapterId, params.verseId) ?? `/og/${meta.id}.png`;

  return {
    title: { absolute: seoTitle },
    description,
    keywords: [
      ref,
      `${ref} meaning in hindi`,
      `${ref} in hindi`,
      `${ref} shlok`,
      `${ref} hindi arth`,
      `${ref} meaning in english`,
      `${ref} translation`,
      words,
      words && `${words} अर्थ`,
      latin && `${latin} meaning in hindi`,
      latin && `${latin} shloka`,
      `${refHi} अर्थ`,
      `${refHi} हिंदी अर्थ`,
      meta.titleSanskrit,
      'श्लोक अर्थ',
      'पदच्छेद',
      'अन्वय',
      'traditional commentary',
    ].filter(
      (k): k is string => Boolean(k),
    ),
    alternates: { canonical },
    ...(has.any ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type: 'article',
      locale: 'hi_IN',
      alternateLocale: ['en_US'],
      title: ogTitle,
      description,
      url: canonical,
      tags: meta.tags,
      images: [{ url: image, width: 1200, height: 630, alt: ref }],
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description, images: [image] },
  };
}

export default async function VersePage(props: PageProps) {
  preloadShlokaFont();
  const params = await props.params;
  const meta = getScriptureMeta(params.id);
  if (!meta) return notFound();

  const chapterId = parseInt(params.chapterId, 10);
  if (!Number.isFinite(chapterId) || chapterId < 1) return notFound();

  const found = findVerse(params.id, chapterId, params.verseId);
  if (!found) return notFound();

  const { seeded, verses, index, verse } = found;
  // The nearest verses that have a page (in the Ramcharitmanas only some do, lib/verse-paths.ts).
  const before = verses.slice(0, index).reverse().find((v) => versePageHref(meta.id, chapterId, v.number));
  const after = verses.slice(index + 1).find((v) => versePageHref(meta.id, chapterId, v.number));
  let prev = before;
  let next = after;
  let prevHref = prev ? versePageHref(meta.id, chapterId, prev.number) : undefined;
  let nextHref = next ? versePageHref(meta.id, chapterId, next.number) : undefined;
  let nextChapterId = chapterId;
  const chapterHref = `/scripture/${meta.id}/chapter/${chapterId}`;

  const edgeVerse = (neighborId: number, which: 'first' | 'last') => {
    const seededNeighbor = loadChapter(meta.id, neighborId);
    const list = seededNeighbor?.chapter.verses as SeedVerse[] | undefined;
    if (!list || list.length === 0) return undefined;
    const verseEdge = (which === 'first' ? list : [...list].reverse()).find((v) => versePageHref(meta.id, neighborId, v.number));
    const href = verseEdge && versePageHref(meta.id, neighborId, verseEdge.number);
    if (!verseEdge || !href) return undefined;
    return { verse: verseEdge, href };
  };
  if (!nextHref || !prevHref) {
    const previews = readSeededChapterPreviews(meta.id);
    const pos = previews.findIndex((item) => item.id === chapterId);
    if (!nextHref && pos >= 0) {
      const neighbor = previews[pos + 1];
      const edge = neighbor ? edgeVerse(neighbor.id, 'first') : undefined;
      if (neighbor && edge) {
        next = edge.verse;
        nextHref = edge.href;
        nextChapterId = neighbor.id;
      }
    }
    if (!prevHref && pos > 0) {
      const neighbor = previews[pos - 1];
      const edge = neighbor ? edgeVerse(neighbor.id, 'last') : undefined;
      if (neighbor && edge) {
        prev = edge.verse;
        prevHref = edge.href;
      }
    }
  }

  // Same key as the chapter reader, so dotted verse numbers (Brihadaranyaka "1.3.28") find their commentary too.
  const comment = commentaryFor(meta.id, chapterId, params.verseId);
  const { vyakhya, commentary } = splitVyakhyaCommentary(
    [comment?.explanation, verse.explanation, verse.commentary],
    verse.wordMeaning,
  );
  const explanation = vyakhya ?? commentary;
  // A verse with a Hindi व्याख्या and an English commentary shows both, so an English reader is not left with
  // Hindi alone. OCR lines, placeholders and stock sentences stay out (lib/verse-format isReadableCommentary).
  const englishCommentary =
    vyakhya && commentary && isReadableCommentary(commentary, verses.flatMap((v) => [v.explanation, v.commentary]))
      ? commentary
      : undefined;
  // Many Upanishad files carry that commentary a second time in the word-meaning field. Once it shows as the
  // explanation or the commentary, the word-by-word section must not repeat it as if it were a gloss.
  const shownProse = englishCommentary ?? explanation;
  const wordMeaning =
    verse.wordMeaning && shownProse && verse.wordMeaning.trim() === shownProse.trim() ? undefined : verse.wordMeaning;
  const science = comment?.science ?? verse.science;
  const lesson = comment?.lifeLesson ?? verse.lifeLesson;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dharmagranth.dev';
  const verseHref = versePageHref(meta.id, chapterId, params.verseId) ?? '';
  const pageUrl = `${siteUrl}${verseHref.endsWith('/') ? verseHref : `${verseHref}/`}`;
  const ref = `${meta.title} ${formatVerseRef(meta.id, chapterId, params.verseId)}`;
  const hindi = plain(verse.hindi, 600);
  const english = plain(verse.translation, 600);
  const modified = scriptureLastChanged(meta.id)?.toISOString();

  // Structured data describes only content actually published for this verse.
  // Do not mark generated, unrendered questions as a visible FAQPage.
  const available = verseMeaningSummary(meta.id, chapterId, verse);
  const meaningLabel = available.hindi && available.english
    ? 'Hindi & English Meaning'
    : available.hindi
      ? 'Hindi Meaning'
      : available.english
        ? 'English Meaning'
        : available.explanation
          ? 'Explanation'
          : 'Original Shloka';
  const articleLanguages = [
    ...(verse.sanskrit?.trim() ? [meta.id === 'ramcharitmanas' ? 'awa' : 'sa'] : []),
    ...(available.hindi ? ['hi'] : []),
    ...(available.english ? ['en'] : []),
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: `${ref} — ${meaningLabel}`,
        description: clipDescription(hindi ? `${ref}: ${hindi}` : english ? `${ref}: ${english}` : ref),
        abstract: hindi || english,
        text: [cleanVerseField(verse.sanskrit), verse.transliteration, verse.hindi, verse.translation].filter(Boolean).join('\n\n'),
        inLanguage: articleLanguages,
        isAccessibleForFree: true,
        genre: 'Scriptural study',
        ...(modified ? { dateModified: modified } : {}),
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        publisher: {
          '@type': 'Organization',
          name: 'Dharma Granth',
          url: siteUrl,
          logo: {
            '@type': 'ImageObject',
            url: `${siteUrl}/icon-512.png`,
          },
        },
        isPartOf: {
          '@type': 'Book',
          name: meta.title,
          alternateName: meta.titleSanskrit,
          url: `${siteUrl}/scripture/${meta.id}/`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Library', item: `${siteUrl}/scriptures/` },
          { '@type': 'ListItem', position: 3, name: meta.title, item: `${siteUrl}/scripture/${meta.id}/` },
          { '@type': 'ListItem', position: 4, name: `Chapter ${chapterId}`, item: `${siteUrl}${chapterHref}/` },
          { '@type': 'ListItem', position: 5, name: `Verse ${params.verseId}`, item: pageUrl },
        ],
      },
    ],
  };

  const chapterName = seeded.chapter.title ?? `अध्याय ${chapterId}`;

  const tagged = verse as { concepts?: string[]; relatedVerses?: VerseLink[]; relatedQuestions?: VerseQuestionLink[]; questions?: VerseQuestionLink[]; lifeSituations?: string[]; relatedScriptures?: string[]; relatedPathways?: string[]; relatedSages?: string[] };
  const knowledge = resolveVerseKnowledge(meta.id, chapterId, params.verseId, tagged);

  const source = (seeded.source ?? {}) as { repo?: string; license?: string; fetchedAt?: string };
  const chapterLinks = readSeededChapterPreviews(meta.id).map((c) => ({
    id: c.id,
    title: c.title,
    titleSanskrit: c.titleSanskrit,
    verseCount: c.verseCount,
    href: `/scripture/${meta.id}/chapter/${c.id}/`,
  }));
  const verseLinks = verses.flatMap((v) => {
    const href = versePageHref(meta.id, chapterId, v.number);
    if (!href) return [];
    const preview = plain(v.translation || v.hindi || opening(v.sanskrit, 32), 36);
    return [{ number: v.number, href, ...(preview ? { preview } : {}) }];
  });

  const traditionBadge: 'sruti' | 'smriti' =
    meta.category === 'veda' || meta.category === 'upanishad' ? 'sruti' : 'smriti';
  const meterLabel = detectVerseMeter(meta.id, verse.sanskrit);
  const insightData = getVerseInsight(meta.id, chapterId, params.verseId);
  const parallelLinks = [
    ...knowledge.verses.map((v) => ({
      href: v.href,
      reference: v.reference,
      subtitleHi: v.sanskrit ? firstLine(v.sanskrit) || undefined : undefined,
    })),
    ...knowledge.concepts.map((c) => ({
      href: c.href,
      reference: c.labelEn,
      subtitleHi: c.labelHi,
    })),
    ...(insightData?.situations ?? []).map((s) => ({
      href: s.href.endsWith('/') ? s.href : `${s.href}/`,
      reference: s.en,
      subtitleHi: s.hi,
    })),
  ]
    .filter((item, idx, arr) => arr.findIndex((x) => x.href === item.href) === idx)
    .slice(0, 3);

  const pedagogical = getPedagogicalVerse(meta.id, chapterId, params.verseId);
  const sourceMeta = getScriptureSourceMeta(meta.id, meta.title, meta.titleSanskrit);
  const translationReview = latestReview(REVIEW_RECORDS, 'translation', meta.id, chapterId, params.verseId);

  return (
    <>
      {/* The scripture's palette and folio material for everything on the page (display: contents, no box). */}
      <div className="contents" data-scripture={meta.category} data-scripture-id={meta.id} {...vibeAttrs(scriptureVibe(meta.id, meta.category))} {...sceneAttrs(meta.id, chapterId)} {...photoAttrs(meta.id, chapterId, meta.category)} data-painting={chapterPainting(meta.id, chapterId)}>
      <FolioMotion />
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        className="hidden sm:block"
        items={[
          { label: 'Library', href: '/scriptures/' },
          { label: meta.title, href: `/scripture/${meta.id}/` },
          { label: chapterName, href: `${chapterHref}/` },
          { label: `Verse ${params.verseId}` },
        ]}
      />
      <ChapterVisitRecorder
        scriptureId={meta.id}
        scriptureTitle={meta.title}
        scriptureTitleSanskrit={meta.titleSanskrit}
        chapterId={chapterId}
        chapterTitle={chapterName}
        totalChapters={meta.totalChapters}
        verseId={params.verseId}
      />
      <VerseReader
        scriptureId={meta.id}
        scriptureTitle={meta.title}
        scriptureTitleSanskrit={meta.titleSanskrit}
        traditionBadge={traditionBadge}
        meterLabel={meterLabel}
        chapterId={chapterId}
        chapterTitle={chapterName}
        scriptureHref={`/scripture/${meta.id}/`}
        chapterHref={`${chapterHref}/`}
        pageUrl={pageUrl}
        chapters={chapterLinks}
        verses={verseLinks}
        index={Math.max(0, verseLinks.findIndex((v) => verseSlug(v.number) === params.verseId))}
        verse={{
          number: verse.number,
          sanskrit: verse.sanskrit,
          transliteration: verse.transliteration,
          wordMeaning,
          hindi: verse.hindi,
          hindiRange: verse.hindiRange,
          hindiSeeVerse: verse.hindiSeeVerse,
          hindiReviewRequired: verse.hindiReviewRequired,
          translation: verse.translation,
          translationRange: verse.translationRange,
          translationSeeVerse: verse.translationSeeVerse,
          explanation,
          commentary: englishCommentary,
          reflection: lesson,
          research: science,
          lineExplanations: LINE_EXPLANATIONS[verseKey(meta.id, chapterId, verse.number)],
          lexicon: lexiconFor(verse.wordMeaning),
        }}
        provenance={{
          sourceHost: repoLabel(source.repo),
          sourceUrl: source.repo,
          sourceLicense: source.license,
          sourceFetched: source.fetchedAt,
          hindiIsAi: verse.hindiSource === 'ai',
          englishIsAi: verse.translationSource === 'ai',
          commentaryIsAi: Boolean(comment?.ai),
          explanationIsAi: Boolean(comment?.ai || comment?.explanationAi),
          researchIsAi: Boolean(comment?.ai || comment?.scienceAi),
          lastUpdated: modified,
          translator: sourceMeta.primaryTranslator,
          edition: `${sourceMeta.sanskritEdition}. ${sourceMeta.publisherArchive}`,
          translationReview: translationReview ? `Reviewed ${translationReview.date}` : 'Not yet reviewed',
          variantNote: SCRIPTURE_SOURCES[meta.id]?.alternativeReadingNote,
        }}
        prev={prev && prevHref ? { number: prev.number, href: prevHref } : undefined}
        next={next && nextHref ? { number: next.number, href: nextHref } : undefined}
        sourceStatus={
          <TrustBadges
            className="mb-4"
            sourceHost={repoLabel(source.repo)}
            translationIsAi={verse.hindiSource === 'ai' || verse.translationSource === 'ai'}
            commentaryIsAi={Boolean(comment?.ai)}
            hasEditorial={Boolean(pedagogical)}
            badges={badgesFor({ scriptureId: meta.id, chapter: chapterId, verse: params.verseId, hasEditorial: Boolean(pedagogical), records: REVIEW_RECORDS, corrections: PENDING_CORRECTIONS })}
          />
        }
        insight={insightData}
        parallelLinks={parallelLinks}
      >
        <VerseAnswers scriptureId={meta.id} chapterId={chapterId} verseId={String(params.verseId)} />
        {!pedagogical && !explanation && <ReviewRequiredNotice className="mt-8" />}
        <VerseCompletion
          reference={ref}
          readerRef={{ scriptureId: meta.id, scriptureTitle: meta.title, scriptureTitleSanskrit: meta.titleSanskrit, chapterId, chapterTitle: chapterName, url: pageUrl }}
          verse={{ number: verse.number, sanskrit: verse.sanskrit, transliteration: verse.transliteration, hindi: verse.hindi, translation: verse.translation }}
          nextHref={nextHref}
          chapterHref={chapterHref}
        />
      </VerseReader>
      </div>
    </>
  );
}
