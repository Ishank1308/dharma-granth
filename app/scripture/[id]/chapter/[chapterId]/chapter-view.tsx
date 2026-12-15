/**
 * The chapter page, shared by the chapter URL (part 1) and, for chapters
 * too large for one page, `part/[part]/` (see lib/chapter-parts).
 * Not a route file: page.tsx and part/[part]/page.tsx render it.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from '@/app/components/SiteLink';
import { FullChapterVerses } from '@/app/components/FullChapterVerses';
import { ChapterOrientation } from '@/app/components/ChapterOrientation';
import { ChapterSummaryBox } from '@/app/components/ChapterSummaryBox';
import { getChapterSummary, getChapterSummaryCollection } from '@/data/chapter-summaries';
import { getChapterOrientation } from '@/data/chapter-orientation';
import { ChapterKeyboardNav } from '@/app/components/ChapterKeyboardNav';
import { ChapterCompletion } from '@/app/components/ChapterCompletion';
import { ChapterVisitRecorder } from '@/app/components/ChapterVisitRecorder';
import { ResumeVersePrompt } from '@/app/components/ResumeVersePrompt';
import { getScriptureMeta, getScriptureChapters } from '@/data/scriptures';
import {
  readChapterCommentary,
  chapterCommentaryUnits,
  readSeededChapter,
  readSeededChapterNumbers,
  readSeededChapterPreviews,
  type ChapterPreview,
} from '@/lib/read-seeded-chapters';
import type { InitialChapter } from '@/app/components/FullChapterVerses';
import { getChapterInsights } from '@/lib/verse-insights';
import type { HiCommentaryEntry } from '@/data/hi-commentary/_types';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { ShareButton } from '@/app/components/ShareButton';
import { ChapterPartRedirect } from '@/app/components/ChapterPartRedirect';
import { scriptureVibe, vibeAttrs } from '@/lib/scripture-vibes';
import { sceneAttrs } from '@/lib/chapter-scenes';
import { photoAttrs } from '@/lib/scene-photos';
import { FolioMotion } from '@/app/components/motion/FolioMotion';
import { chapterPainting } from '@/lib/chapter-paintings';
import { jsonLdGraph } from '@/lib/jsonld-graph';
import { SourcesAndInterpretation } from '@/app/components/SourcesAndInterpretation';
import { ReaderSideRails } from '@/app/components/reader/ReaderSideRails';
import { chapterPartHref, chapterParts, INLINE_CHAPTER_MAX_BYTES, type ChapterPart } from '@/lib/chapter-parts';
import { preloadShlokaFont } from '@/lib/shloka-font';
import { CONNECTIONS, type Connection } from '@/data/study-content';
import { getLiteraryVerseMeta, type LiteraryVerseMeta } from '@/lib/literary-commentary';
import { MeaningPendingNotice } from '@/app/components/MeaningPending';
import { commentaryOf, verseHasMeaning } from '@/lib/verse-has-meaning';
import { commentaryAmbiguities } from '@/lib/commentary-lookup';
import { budgetPageCommentary, inlineCommentaryBudget } from '@/lib/commentary-budget';
import { clipDescription, pickTitle } from '@/lib/meta-text';
import { JsonLd } from '@/app/components/JsonLd';
import { derivedChapterName, printedAdhyaya } from '@/lib/chapter-names';

export interface ChapterParams {
  id: string;
  chapterId: string;
}

function getChapterPreview(scriptureId: string, chapterId: number): ChapterPreview | undefined {
  const indexedChapter = getScriptureChapters(scriptureId).find(
    (chapter) => chapter.id === chapterId,
  );
  const seededChapter = readSeededChapterPreviews(scriptureId).find(
    (chapter) => chapter.id === chapterId,
  );

  if (!indexedChapter && !seededChapter) return undefined;

  return {
    id: chapterId,
    title: indexedChapter?.title ?? seededChapter?.title ?? `अध्याय ${chapterId}`,
    titleSanskrit: indexedChapter?.titleSanskrit ?? seededChapter?.titleSanskrit ?? derivedChapterName(scriptureId, chapterId),
    summary: seededChapter?.summary,
    verseCount: seededChapter ? seededChapter.verseCount : (indexedChapter?.verseCount ?? 0),
  };
}

/** The first two whole sentences of a summary, never cut mid-sentence. */
function leadSentences(text: string, boundary: RegExp): string {
  return text.trim().split(boundary).slice(0, 2).join(' ');
}

const GENERIC_TITLE = /^(adhyaya|chapter|अध्याय)\s*[\d०-९]+$/i;

/** A neighbouring chapter's name for the prev/next buttons, if it says more than its number. */
function neighbourLabel(scriptureId: string, chapterId: number): string | undefined {
  const preview = getChapterPreview(scriptureId, chapterId);
  if (!preview) return undefined;
  return [preview.title, preview.titleSanskrit].find(
    (t): t is string => Boolean(t?.trim()) && !GENERIC_TITLE.test(t!.trim()),
  );
}

/** A part's verse range as a label, e.g. "1.1–12.45". */
function partRange(part: ChapterPart): string {
  // A section's verse 0 is its opening invocation (॥ श्रीगणेशाय नमः), not a verse: label from verse 1.
  const first = part.first.replace(/^(\d+)\.0$/, '$1.1');
  return first === part.last ? first : `${first}–${part.last}`;
}

/** Every part of a split chapter, as compact links (current one marked), folded so the first verse stays in view. */
function PartsNav({ parts, current, href }: { parts: ChapterPart[]; current: number; href: (p: number) => string }) {
  const here = parts.find((p) => p.part === current);
  return (
    <nav aria-label="अध्याय के भाग" className="mb-6 rounded-card border border-separator/80 bg-surface-raised px-4 py-2.5 shadow-xs">
      <details className="group">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-subhead font-semibold text-label-primary [&::-webkit-details-marker]:hidden">
          <span lang="hi" className="font-devanagari">
            भाग {current} / {parts.length}
            {here && <span className="ml-2 font-normal text-label-secondary font-sans">श्लोक {partRange(here)}</span>}
          </span>
          <span className="inline-flex items-center gap-1.5 text-caption-1 font-semibold text-accent">
            <span lang="hi">भाग चुनें</span>
            <ChevronDown className="h-4 w-4 transition-transform duration-standard ease-standard group-open:rotate-180" aria-hidden="true" />
          </span>
        </summary>
        <p lang="hi" className="mb-3 mt-1.5 font-devanagari text-caption-1 text-label-secondary">
          यह अध्याय बड़ा है — {parts.length} भागों में पढ़ें
        </p>
        <ol className="flex flex-wrap gap-2 pb-2">
        {parts.map((p) => (
          <li key={p.part}>
            <Link
              href={href(p.part)}
              aria-current={p.part === current ? 'page' : undefined}
              title={`श्लोक ${partRange(p)}`}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-pill border px-3 py-1 text-xs transition-all duration-fast select-none ${
                p.part === current
                  ? 'border-separator bg-surface-elevated font-semibold text-label-primary shadow-xs ring-1 ring-black/5 dark:ring-white/10'
                  : 'border-separator/60 bg-fill-tertiary text-label-secondary hover:bg-fill-quaternary hover:text-label-primary'
              }`}
            >
              <span className="font-semibold">{p.part}</span>
              <span className={p.part === current ? 'opacity-80' : 'text-label-tertiary'}>{partRange(p)}</span>
            </Link>
          </li>
        ))}
        </ol>
      </details>
    </nav>
  );
}

export function chapterMetadata(params: ChapterParams, partNumber = 1): Metadata {
  const meta = getScriptureMeta(params.id);
  if (!meta) return {};

  const chapterId = parseInt(params.chapterId, 10);
  const chapter = getChapterPreview(params.id, chapterId);
  if (!chapter) return {};
  const parts = chapterParts(meta.id, chapterId);
  const part = parts?.[partNumber - 1];
  if (partNumber > 1 && !part) return {};

  // Hindi first: most searches for scripture meanings in India are in Hindi
  // ("भगवद गीता अध्याय 2 हिंदी अर्थ"). The English names stay in the title for
  // English searches; the first verse's meaning makes each description unique.
  const genericTitle = GENERIC_TITLE.test(chapter.title);
  // The number readers search for is the printed adhyaya, which the heading shows ("Adhyaya 232" on page 231).
  const adhyaya = printedAdhyaya(chapter.title, chapter.id) ?? chapter.id;
  const hindiPart = `${meta.titleSanskrit} अध्याय ${adhyaya}${chapter.titleSanskrit ? ` — ${chapter.titleSanskrit}` : ''}`;
  const englishPart = genericTitle ? ` (${meta.title} ${adhyaya})` : ` (${chapter.title})`;
  // Long English chapter names ("Adhyāya 1 · Vallī 1 — Naciketas Goes to
  // Death") would push the title far past what results show; keep the
  // Hindi, and fall back to just the book's English name.
  // Split chapters: each part names its place and verse range.
  const partLabel = part && parts ? ` — भाग ${part.part}/${parts.length} (श्लोक ${partRange(part)})` : '';
  const seoTitle = part && parts
    ? pickTitle([
        `${hindiPart}${partLabel} — हिंदी अर्थ | Dharma Granth`,
        `${hindiPart}${partLabel} — हिंदी अर्थ`,
        `${meta.titleSanskrit} अध्याय ${adhyaya} भाग ${part.part}/${parts.length} (श्लोक ${partRange(part)}) — अर्थ`,
        `${meta.titleSanskrit} अध्याय ${adhyaya} — भाग ${part.part}/${parts.length} — हिंदी अर्थ`,
        `${meta.title} ${adhyaya} भाग ${part.part}/${parts.length} — हिंदी अर्थ`,
      ])
    : pickTitle([
        `${hindiPart}${englishPart} — हिंदी अर्थ | Dharma Granth`,
        `${hindiPart}${englishPart} — हिंदी अर्थ`,
        // A chapter's name says more than "— हिंदी अर्थ" does: keep it before dropping anything else.
        chapter.titleSanskrit && `${hindiPart}${englishPart}`,
        chapter.titleSanskrit && `${hindiPart} — हिंदी अर्थ`,
        `${meta.titleSanskrit} अध्याय ${adhyaya}${englishPart} — हिंदी अर्थ`,
        `${hindiPart} — हिंदी अर्थ`,
        `${meta.titleSanskrit} अध्याय ${adhyaya} (${meta.title}) — अर्थ`,
        `${meta.titleSanskrit} अध्याय ${adhyaya} — हिंदी अर्थ`,
        `${meta.title} Chapter ${adhyaya} — हिंदी अर्थ`,
      ]);
  const firstVerse = readSeededChapter(meta.id, chapterId)?.chapter.verses[part?.start ?? 0] as
    | { hindi?: string; translation?: string }
    | undefined;
  // Chapters with an editorial summary (गीता सार, योगसूत्र सार) describe themselves with it; others with the first verse.
  const editorialSummary = !part ? getChapterSummary(meta.id, chapter.id)?.summaryHi : undefined;
  const opening = (editorialSummary || firstVerse?.hindi || firstVerse?.translation || chapter.summary || '').replace(/\s+/g, ' ').trim();
  const lead = part
    ? `${meta.titleSanskrit} (${meta.title}) अध्याय ${adhyaya}, भाग ${part.part}: श्लोक ${partRange(part)} — संस्कृत मूल, हिंदी अर्थ और English translation।`
    : `${meta.titleSanskrit} (${meta.title}) अध्याय ${adhyaya}` +
      (chapter.verseCount > 0 ? ` के ${chapter.verseCount} श्लोक` : '') +
      ' — संस्कृत मूल, हिंदी अर्थ और English translation।';
  const rawHref = chapterPartHref(meta.id, chapter.id, part?.part ?? 1);
  const canonical = rawHref.endsWith('/') ? rawHref : `${rawHref}/`;
  const room = 158 - lead.length - 1;
  const rawDescription =
    opening && room > 30 ? `${lead} ${opening.length > room ? `${opening.slice(0, room - 1).trimEnd()}…` : opening}` : lead;
  const description = clipDescription(rawDescription, 158);

  const ogImage = {
    url: `/og/${meta.id}.png`,
    width: 1200,
    height: 630,
    alt: `${meta.title} — Dharma Granth`,
  };

  return {
    title: { absolute: seoTitle },
    description,
    // A chapter whose own text is not in the library yet (its filler verses are not published) is not indexed.
    ...(chapter.verseCount === 0 ? { robots: { index: false, follow: true } } : {}),
    keywords: [
      `${meta.title} chapter ${chapter.id}`,
      `${meta.title} chapter ${chapter.id} meaning in english`,
      `${meta.title} chapter ${chapter.id} meaning in hindi`,
      `${meta.title} adhyay ${adhyaya}`,
      `${meta.titleSanskrit} अध्याय ${adhyaya} अर्थ`,
    ],
    alternates: { canonical },
    openGraph: {
      type: 'article',
      locale: 'hi_IN',
      alternateLocale: ['en_US'],
      title: seoTitle,
      description,
      url: canonical,
      tags: meta.tags,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description,
      images: [ogImage.url],
    },
  };
}

export function ChapterView({ params, part: partNumber = 1 }: { params: ChapterParams; part?: number }) {
  preloadShlokaFont();
  const meta = getScriptureMeta(params.id);
  if (!meta) return notFound();

  const chapterId = parseInt(params.chapterId, 10);
  if (!Number.isFinite(chapterId) || chapterId < 1) return notFound();
  const parts = chapterParts(meta.id, chapterId);
  const part = parts?.[partNumber - 1];
  if (partNumber > 1 && !part) return notFound();

  const chapter = getChapterPreview(params.id, chapterId) ?? {
    id: chapterId,
    title: `अध्याय ${chapterId}`,
    titleSanskrit: undefined,
    summary: 'इस अध्याय का सारांश अभी दर्ज नहीं है।',
    verseCount: 0,
  };

  // Determine the navigable chapter range. Curated TS may stop short
  // of the seeded JSON (e.g. yajurveda curated 1–4 / seeded 1–40); we
  // want pagination to span the full seeded range so users can keep
  // moving forward into seeded-only chapters.
  const seededChapters = readSeededChapterNumbers(meta.id);
  const maxSeeded = seededChapters.reduce((m, n) => (n > m ? n : m), 0);
  const indexedChapters = getScriptureChapters(meta.id);
  const maxIndexed = indexedChapters.reduce((m, ch) => (ch.id > m ? ch.id : m), 0);
  // Catalogue chapter totals can run past the files (a reader would land on an
  // empty chapter). Paginate across chapters that are actually indexed or seeded.
  const knownMax = Math.max(maxIndexed, maxSeeded);
  const totalChapterCount = knownMax > 0 ? knownMax : meta.totalChapters;
  if (chapterId > totalChapterCount) return notFound();

  // The chapter's text, read at build time so every verse is in the exported
  // HTML — scripture never changes between builds, and crawlers, link
  // previews and AI search engines don't run the page's JavaScript.
  // Chapters over 1 MB (Mahabharata parvas, Shiva Purana samhitas, up to
  // 12,000+ verses) are split into parts; this page carries one part.
  const seeded = readSeededChapter(meta.id, chapterId);
  const allVerses = (seeded?.chapter.verses ?? []) as InitialChapter['verses'];
  const ambiguity = commentaryAmbiguities(chapterId, allVerses.map(v => v.number));
  const pageVerses = part ? allVerses.slice(part.start, part.end) : allVerses;
  // The page's commentary goes into the HTML up to a byte budget; the reader loads the rest from the
  // published section files (lib/commentary-budget.ts, docs/commentary-storage.md).
  // Verse data and commentary share one allowance, so a chapter with many verses carries less commentary inline.
  const pageVerseBytes = Buffer.byteLength(JSON.stringify(pageVerses));
  const pageBudget = budgetPageCommentary(
    readChapterCommentary<HiCommentaryEntry>(meta.id, chapterId),
    chapterId,
    pageVerses.map((v) => v.number),
    ambiguity,
    inlineCommentaryBudget(pageVerseBytes),
  );
  const initialChapter: InitialChapter | undefined =
    seeded &&
    pageVerses.length > 0 &&
    (part || pageVerseBytes <= INLINE_CHAPTER_MAX_BYTES)
      ? {
          verses: pageVerses,
          commentary: pageBudget.inline,
          commentaryUnits: pageBudget.deferredUnits.length > 0 ? pageBudget.deferredUnits : undefined,
          commentaryAmbiguity: { normalized: [...ambiguity.normalized], raw: [...ambiguity.raw] },
          source: seeded.source as InitialChapter['source'],
          insights: getChapterInsights(
            meta.id,
            chapterId,
            pageVerses.map((v) => v.number),
          ),
        }
      : undefined;
  const summaryCollection = getChapterSummaryCollection(meta.id);
  const chapterSummary = getChapterSummary(meta.id, chapter.id);

  // Verses on this page whose meaning is not published yet (see MeaningPending): counted once, in the HTML.
  // The whole chapter's commentary, not just the part carried in the HTML: verses whose commentary loads in the browser have a meaning too.
  const pageCommentary = readChapterCommentary<HiCommentaryEntry>(meta.id, chapterId);
  const pageHasMeaning = pageVerses.map((v) => verseHasMeaning(v, commentaryOf(pageCommentary, chapterId, v.number, ambiguity)));
  const pendingCount = pageHasMeaning.filter((h) => !h).length;
  const pendingSummary = (chapterSummary?.summaryHi || (seeded ? chapter.summary : undefined) || '').trim() || undefined;
  const pageWithMeaning = pageVerses.filter((_, i) => pageHasMeaning[i]).slice(0, 6).map((v) => String(v.number));
  const hasChapterContext = Boolean(chapterSummary || getChapterOrientation(meta.id, chapter.id));
  // What the chapter teaches, in its first two sentences, under the title so a reader knows before verse 1.
  // Only editorial summaries, only on a chapter's first page; the whole summary stays in "About this chapter".
  const chapterLead = chapterSummary && (!part || part.part === 1)
    ? { hi: leadSentences(chapterSummary.summaryHi, /(?<=।)\s+/), en: chapterSummary.summaryEn ? leadSentences(chapterSummary.summaryEn, /(?<=\.)\s+/) : '' }
    : undefined;
  // The wide-screen side rails: key verses that are on this page (a later part has its own).
  const sideVerseNumbers = new Set(pageVerses.map((v) => String(v.number)));
  const sideKeyVerses = (getChapterOrientation(meta.id, chapter.id)?.importantVerses ?? chapterSummary?.keyVerses ?? [])
    .filter((k) => sideVerseNumbers.has(String(k.verse)));

  // Only send the current chapter part's existing, approved editorial links
  // to the reader. No recommendations are inferred or generated here.
  const relatedTeachingsByVerse: Record<string, Connection[]> = {};
  const pageVerseNumbers = new Set(pageVerses.map((verse) => String(verse.number)));
  const connectionPrefix = `${meta.id}:${chapter.id}:`;
  for (const [key, connections] of Object.entries(CONNECTIONS)) {
    if (!key.startsWith(connectionPrefix)) continue;
    const verseNumber = key.slice(connectionPrefix.length);
    if (!pageVerseNumbers.has(verseNumber)) continue;
    const approvedConnections = connections
      .filter((connection) => connection.review === 'approved')
      .slice(0, 3);
    if (approvedConnections.length > 0) {
      relatedTeachingsByVerse[verseNumber] = approvedConnections;
    }
  }
  // Curated editorial layers for this part's verses, so the reader does not bundle the whole literary map.
  const literaryByVerse: Record<string, LiteraryVerseMeta> = {};
  for (const verse of pageVerses) {
    const literary = getLiteraryVerseMeta(meta.id, chapter.id, verse.number);
    if (literary.isCurated) literaryByVerse[String(verse.number)] = literary;
  }
  const partHref = (p: number) => chapterPartHref(meta.id, chapterId, p);
  const prevPartHref = part && part.part > 1 ? partHref(part.part - 1) : undefined;
  const nextPartHref = part && parts && part.part < parts.length ? partHref(part.part + 1) : undefined;

  // Some scripture catalogues have gaps. Navigate only to chapters that exist
  // in the curated index or seeded data, rather than linking to empty pages.
  const availableChapterIds = [...new Set([
    ...indexedChapters.map((item) => item.id),
    ...seededChapters,
  ])].filter((id) => Number.isInteger(id) && id > 0).sort((a, b) => a - b);
  const previousChapterId = [...availableChapterIds].reverse().find((id) => id < chapterId);
  const nextChapterId = availableChapterIds.find((id) => id > chapterId);
  const prevHref = previousChapterId !== undefined
    ? `/scripture/${params.id}/chapter/${previousChapterId}`
    : undefined;
  const nextHref = nextChapterId !== undefined
    ? `/scripture/${params.id}/chapter/${nextChapterId}`
    : undefined;
  const prevLabel = prevHref ? neighbourLabel(meta.id, previousChapterId!) : undefined;
  const nextLabel = nextHref ? neighbourLabel(meta.id, nextChapterId!) : undefined;
  // The printed adhyaya, as the neighbour's own heading shows it.
  const neighbourNumber = (id: number) => printedAdhyaya(getChapterPreview(meta.id, id)?.title, id) ?? id;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dharmagranth.dev';
  // Share links are built here, at build time: the WhatsApp link is a plain anchor (no JS),
  // and the page's own canonical URL (with the trailing slash the site is served at) is what gets shared.
  const shareUrl = `${siteUrl}${chapterPartHref(meta.id, chapter.id, part?.part ?? 1)}/`;
  const shareHeading = `${meta.title} · ${chapter.title}${part ? ` (भाग ${part.part})` : ''}`;
  const shareSummary = (chapter.summary ?? '').replace(/\s+/g, ' ').trim();
  const shareLines = [shareSummary.length > 180 ? `${shareSummary.slice(0, 179).trimEnd()}…` : shareSummary];
  const quietAction =
    'focus-ring inline-flex min-h-[38px] items-center gap-2 rounded-pill border border-separator/80 bg-surface-raised px-4 text-subhead font-medium text-label-primary transition hover:bg-fill-quaternary active:scale-[0.98] shadow-xs';
  // Previous / next beside the chapter title: within a long chapter they step through its parts first.
  const stepPrevHref = prevPartHref ?? prevHref;
  const stepNextHref = nextPartHref ?? nextHref;
  const stepPrevLabel = prevPartHref ? 'पिछला भाग · Previous part' : 'पिछला अध्याय · Previous chapter';
  const stepNextLabel = nextPartHref ? 'अगला भाग · Next part' : 'अगला अध्याय · Next chapter';
  const chapterStep =
    'focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-separator/80 bg-surface-raised text-label-primary shadow-xs transition hover:bg-fill-quaternary active:scale-[0.98]';
  const chapterStepOff =
    'inline-flex h-11 w-11 items-center justify-center rounded-full border border-separator/40 text-label-tertiary opacity-40';

  const vibe = scriptureVibe(meta.id, meta.category);
  // A full-colour moving picture for chapters without a hand-drawn scene (lib/chapter-paintings.ts).
  const painting = chapterPainting(meta.id, chapter.id);

  const chapterJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Chapter',
    '@id': `${siteUrl}/scripture/${meta.id}/chapter/${chapter.id}/`,
    name: chapter.title,
    alternateName: chapter.titleSanskrit,
    position: chapter.id,
    inLanguage: ['sa', 'hi', 'en'],
    description: chapter.summary,
    isPartOf: {
      '@type': 'Book',
      name: meta.title,
      alternateName: meta.titleSanskrit,
      url: `${siteUrl}/scripture/${meta.id}/`,
    },
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Library', item: `${siteUrl}/scriptures/` },
      { '@type': 'ListItem', position: 3, name: meta.title, item: `${siteUrl}/scripture/${meta.id}/` },
      {
        '@type': 'ListItem',
        position: 4,
        name: chapter.title,
        item: `${siteUrl}/scripture/${meta.id}/chapter/${chapter.id}/`,
      },
    ],
  };

  return (
    <main data-chapter-reading data-vt-pane data-scripture={meta.category} data-scripture-id={meta.id} {...vibeAttrs(vibe)} {...sceneAttrs(meta.id, chapter.id)} {...photoAttrs(meta.id, chapter.id, meta.category)} data-painting={painting} className="min-h-screen bg-dharma-bg">
      <FolioMotion />
      <JsonLd data={jsonLdGraph(chapterJsonLd, breadcrumbJsonLd)} />
      {/* A book's chapter opening, as an Apple large title: the chapter, its Sanskrit name and two quiet actions,
          nothing else between the reader and the first verse. The summary lives in "About this chapter" below. */}
      <header data-vt-hero className="mx-auto max-w-3xl px-4 pb-2 pt-3 sm:px-6 sm:pb-4 sm:pt-6">
        {painting && <div className="chapter-painting" aria-hidden="true" />}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* Phones only: from sm up the breadcrumb above already leads back to the book. */}
            <Link
              href={`/scripture/${meta.id}/`}
              className="focus-ring tap-halo inline-flex items-center gap-1.5 rounded-pill sm:hidden border border-separator/80 bg-surface-raised px-3 py-1 text-caption-1 font-semibold text-label-secondary transition hover:bg-fill-quaternary hover:text-label-primary shadow-xs"
            >
              <span>{meta.title}</span>
              <span aria-hidden="true" className="opacity-40">›</span>
            </Link>
            <span className="inline-flex items-center gap-1 rounded-pill bg-fill-tertiary px-2.5 py-1 text-caption-1 font-medium text-label-secondary border border-separator/40">
              <span>Chapter {chapter.id} of {totalChapterCount}</span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span lang="hi" className="font-devanagari">अध्याय {printedAdhyaya(chapter.title, chapter.id) ?? chapter.id}</span>
            </span>
            {part && parts && (
              <span className="inline-flex items-center rounded-pill bg-fill-tertiary px-2.5 py-1 text-caption-1 font-medium text-label-secondary border border-separator/40">
                <span lang="hi" className="font-devanagari">भाग {part.part}/{parts.length} · श्लोक {partRange(part)}</span>
              </span>
            )}
          </div>
          <ShareButton title={`${shareHeading} · Dharma Granth`} text={shareLines[0]} url={shareUrl} className={quietAction}>
            Share
          </ShareButton>
        </div>
        {/* Previous and next sit beside the title, not in a bar of their own, so the first shloka starts
            higher on the page. The contents link is the scripture chip above. */}
        <div className="mt-2.5 flex items-start justify-between gap-3 sm:mt-3">
          <div className="min-w-0 flex-1">
            <h1 className="text-title-1 sm:text-large-title font-bold tracking-tight text-label-primary">{chapter.title}</h1>
            {chapter.titleSanskrit && (
              <p lang="sa" className="mt-1 font-devanagari text-title-3 sm:mt-2 sm:text-title-2 font-medium text-label-secondary">{chapter.titleSanskrit}</p>
            )}
          </div>
          {(stepPrevHref || stepNextHref) && (
            <nav aria-label="अध्याय में आगे-पीछे जाएँ" className="flex shrink-0 items-center gap-1.5 sm:pt-1">
              {stepPrevHref ? (
                <Link href={stepPrevHref} rel="prev" aria-label={stepPrevLabel} title={stepPrevLabel} className={chapterStep}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : (
                <span aria-hidden="true" className={chapterStepOff}><ArrowLeft className="h-4 w-4" /></span>
              )}
              {stepNextHref ? (
                <Link href={stepNextHref} rel="next" aria-label={stepNextLabel} title={stepNextLabel} className={chapterStep}>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : (
                <span aria-hidden="true" className={chapterStepOff}><ArrowRight className="h-4 w-4" /></span>
              )}
            </nav>
          )}
        </div>
        {chapterLead && (
          <>
            <p lang="hi" data-bi="hi" data-chapter-lead className="mt-2.5 font-devanagari text-subhead leading-relaxed text-label-secondary sm:mt-3 sm:text-body">{chapterLead.hi}</p>
            {chapterLead.en && (
              <p lang="en" data-bi="en-only" data-chapter-lead className="mt-2.5 text-subhead leading-relaxed text-label-secondary sm:mt-3 sm:text-body">{chapterLead.en}</p>
            )}
          </>
        )}
        {chapter.verseCount === 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span lang="hi" className="text-footnote text-label-tertiary">श्लोक पाठ अभी प्रकाशित नहीं है</span>
          </div>
        )}
      </header>

      <div className="relative mx-auto w-full max-w-3xl px-4 pb-[calc(11rem+env(safe-area-inset-bottom))] sm:px-6 lg:pb-32">
        <ReaderSideRails
          // The lead under the title already says what the chapter teaches; the rail does not repeat it.
          summaryHi={chapterLead ? undefined : chapterSummary?.summaryHi || pendingSummary}
          summaryHref={summaryCollection ? `/scripture/${meta.id}/summary/` : undefined}
          keyVerses={sideKeyVerses}
          nextHref={stepNextHref}
          nextLabel={nextPartHref ? 'अगला भाग · Next part' : nextLabel ?? (nextChapterId !== undefined ? `${summaryCollection?.unitHi ?? 'अध्याय'} ${nextChapterId}` : undefined)}
          unitHi={summaryCollection?.unitHi}
          book={{
            nameHi: meta.titleSanskrit || meta.title,
            href: `/scripture/${meta.id}/`,
            position: Math.max(1, availableChapterIds.indexOf(chapterId) + 1),
            total: Math.max(1, availableChapterIds.length),
          }}
        />
        <div className="relative">
        {(!part || part.part === 1) && hasChapterContext && (
          <details className="apple-card group mb-3 overflow-hidden sm:mb-5 rounded-card border border-separator/80 bg-surface-raised/80 shadow-xs">
            <summary className="focus-ring flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 sm:min-h-[52px] sm:px-5 sm:py-3.5 transition hover:bg-fill-quaternary [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-2 text-subhead font-semibold text-label-primary">
                <span data-bi="en">About this chapter</span>
                <span data-bi="sep" aria-hidden="true" className="text-caption-1 font-normal text-label-secondary">·</span>
                <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari text-caption-1 font-normal text-label-secondary">अध्याय परिचय</span>
              </span>
              <span aria-hidden="true" className="apple-chevron text-lg transition-transform duration-standard ease-standard group-open:rotate-90">›</span>
            </summary>
            <div className="border-t border-separator/60 p-4 space-y-5 sm:p-5">
              {chapterSummary && summaryCollection && (
                <ChapterSummaryBox
                  summary={chapterSummary}
                  unitHi={summaryCollection.unitHi}
                  allHref={`/scripture/${meta.id}/summary/`}
                  allLinkHi={summaryCollection.allLinkHi}
                />
              )}
              <ChapterOrientation scriptureId={meta.id} chapterId={chapter.id} verseCount={chapter.verseCount} />
            </div>
          </details>
        )}
        {part && parts && (
          <>
            <PartsNav parts={parts} current={part.part} href={partHref} />
            <ChapterPartRedirect
              basePath={`/scripture/${meta.id}/chapter/${chapterId}`}
              currentPart={part.part}
              parts={parts.map(({ part: p, first, last }) => ({ part: p, first, last }))}
            />
          </>
        )}
        {pendingCount > 0 && (
          <MeaningPendingNotice
            chapterId={chapter.id}
            pending={pendingCount}
            total={pageVerses.length}
            summary={pendingSummary}
            withMeaning={pageWithMeaning}
          />
        )}
        {/* With initialChapter, the reader's server render is the plain
            VerseText list (every verse in the HTML); it swaps in the
            interactive cards once hydrated. */}
        <div id="chapter-text" className="scroll-mt-24">
          {seeded && allVerses.length === 0 ? (
            // The chapter's own text is not in the library yet (scripts/lib/filler-chapters.ts): say so plainly.
            <section className="rounded-2xl border border-dashed border-dharma-border bg-dharma-bg/60 p-5 text-center">
              <p lang="hi" className="font-devanagari text-base text-dharma-text">इस अध्याय का पाठ जोड़ा जा रहा है।</p>
              <p lang="en" className="mt-1 text-sm text-dharma-muted">This chapter&apos;s text is being added.</p>
              <Link
                href={`/scripture/${meta.id}/`}
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-dharma-border bg-dharma-card px-4 text-sm font-semibold text-saffron-800 transition hover:border-saffron-300 dark:text-saffron-200"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span lang="hi" className="font-devanagari">ग्रंथ सूची</span> <span aria-hidden="true">·</span> <span lang="en">{meta.title} contents</span>
              </Link>
            </section>
          ) : (
            <>
              <ResumeVersePrompt scriptureId={meta.id} chapterId={chapter.id} splitChapter={Boolean(parts)} />
              <FullChapterVerses
              scriptureId={params.id}
              category={meta.category}
              chapterId={chapter.id}
              curatedVerseIds={[]}
              scriptureTitle={meta.title}
              chapterTitle={chapter.title || `अध्याय ${chapter.id}`}
              basePath={process.env.NEXT_PUBLIC_BASE_PATH || ''}
              autoLoad
              initialChapter={initialChapter}
              commentaryUnits={initialChapter ? undefined : chapterCommentaryUnits(meta.id, chapterId)}
              relatedTeachingsByVerse={relatedTeachingsByVerse}
              literaryByVerse={literaryByVerse}
              />
            </>
          )}
        </div>

        {part && parts && (
          <nav className="mt-10 flex items-stretch justify-between gap-4" aria-label="इस अध्याय के भाग">
            {prevPartHref ? (
              <Link
                href={prevPartHref}
                rel="prev"
                className="inline-flex min-w-0 max-w-[48%] items-center gap-2 rounded-xl border border-dharma-border bg-dharma-card px-5 py-3 text-dharma-text transition hover:border-saffron-300"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase text-dharma-muted">पिछला भाग</span>
                  <span className="block text-sm font-semibold">
                    भाग {part.part - 1} · श्लोक {partRange(parts[part.part - 2])}
                  </span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {nextPartHref && (
              <Link
                href={nextPartHref}
                rel="next"
                className="ml-auto inline-flex min-w-0 max-w-[48%] items-center gap-2 rounded-xl bg-gradient-to-br from-saffron-600 to-saffron-700 px-5 py-3 text-white transition hover:shadow-lg"
              >
                <span className="min-w-0 text-right">
                  <span className="block text-[10px] uppercase opacity-80">अगला भाग</span>
                  <span className="block text-sm font-semibold">
                    भाग {part.part + 1} · श्लोक {partRange(parts[part.part])}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            )}
          </nav>
        )}

        {!nextPartHref && (
          <p aria-hidden="true" className="mt-16 text-center font-devanagari text-base text-saffron-700/80 dark:text-amber-300/80">
            ॥ ॐ तत्सत् ॥
          </p>
        )}
        {(prevHref || nextHref) && (
          <nav aria-label="अध्याय" className="mt-10 flex flex-col sm:flex-row items-stretch justify-between gap-3 border-t border-separator/60 pt-6">
            {prevHref ? (
              <Link
                href={prevHref}
                rel="prev"
                aria-keyshortcuts="ArrowLeft"
                className="group flex flex-1 min-w-0 items-center gap-3 rounded-card border border-separator/80 bg-surface-raised p-4 transition-all hover:bg-fill-quaternary hover:border-separator shadow-xs"
              >
                <ArrowLeft className="h-5 w-5 shrink-0 text-label-secondary transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-caption-2 font-semibold text-label-tertiary">
                    <span className="uppercase tracking-wider">Previous</span>{' '}
                    <span aria-hidden="true">·</span>{' '}
                    <span lang="hi" className="font-devanagari">पिछला अध्याय</span>
                  </span>
                  <span lang="hi" className="block text-subhead font-bold text-label-primary">अध्याय {neighbourNumber(previousChapterId!)}</span>
                  {prevLabel && <span className="block truncate text-caption-1 text-label-secondary">{prevLabel}</span>}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block flex-1" />
            )}
            {nextHref && (
              <Link
                href={nextHref}
                rel="next"
                aria-keyshortcuts="ArrowRight"
                className="group flex flex-1 min-w-0 items-center justify-end text-right gap-3 rounded-card border border-separator/80 bg-surface-raised p-4 transition-all hover:bg-fill-quaternary hover:border-separator shadow-xs"
              >
                <span className="min-w-0">
                  <span className="block text-caption-2 font-semibold text-label-tertiary">
                    <span className="uppercase tracking-wider">Next</span>{' '}
                    <span aria-hidden="true">·</span>{' '}
                    <span lang="hi" className="font-devanagari">अगला अध्याय</span>
                  </span>
                  <span lang="hi" className="block text-subhead font-bold text-label-primary">अध्याय {neighbourNumber(nextChapterId!)}</span>
                  {nextLabel && <span className="block truncate text-caption-1 text-label-secondary">{nextLabel}</span>}
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-label-secondary transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            )}
          </nav>
        )}
        {/* A split chapter is complete only at the end of its last part. */}
        {!nextPartHref && (
          <ChapterCompletion
            key={`${meta.id}-${chapter.id}`}
            scriptureId={meta.id}
            chapterId={chapter.id}
            chapterTitle={chapter.title || `अध्याय ${chapter.id}`}
            totalChapters={totalChapterCount}
            nextHref={nextHref}
            nextLabel={nextLabel}
          />
        )}
        {/* One quiet line after the reading, never during it (audit 2026-10-22, Phase 8). */}
        {!nextPartHref && (
          <p className="mt-10 text-center text-sm leading-relaxed text-dharma-muted">
            <span lang="hi" className="font-devanagari">धर्म ग्रंथ निःशुल्क और विज्ञापन-रहित है।</span>{' '}
            <span lang="en">Dharma Granth is free and has no ads.</span>{' '}
            <Link href="/contribute/" className="inline-flex min-h-11 items-center font-semibold text-saffron-700 underline-offset-4 hover:underline dark:text-saffron-300">
              <span lang="hi" className="font-devanagari">इसे ऐसा बनाए रखने में सहयोग करें</span>
              <span aria-hidden="true" className="mx-1">·</span>
              <span lang="en">Help keep it that way →</span>
            </Link>{' '}
            <Link href="/about/funding/" className="inline-flex min-h-11 items-center text-xs underline underline-offset-4 hover:text-dharma-text">
              How it is funded
            </Link>
          </p>
        )}
        <SourcesAndInterpretation
          scriptureId={meta.id}
          scriptureTitle={meta.title}
          scriptureTitleSanskrit={meta.titleSanskrit}
          chapterId={chapter.id}
          className="mt-12"
        />
        <ChapterKeyboardNav prevHref={prevPartHref ?? prevHref} nextHref={nextPartHref ?? nextHref} />
        <ChapterVisitRecorder
          scriptureId={meta.id}
          scriptureTitle={meta.title}
          scriptureTitleSanskrit={meta.titleSanskrit}
          chapterId={chapter.id}
          chapterTitle={chapter.title || `अध्याय ${chapter.id}`}
          totalChapters={totalChapterCount}
        />
        </div>
      </div>
    </main>
  );
}
