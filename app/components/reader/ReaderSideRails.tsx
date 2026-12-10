import Link from '@/app/components/SiteLink';
import { UpcomingEvents } from './UpcomingEvents';

export interface ReaderSideRailsProps {
  /** Short Hindi summary of the chapter, when one is published. */
  summaryHi?: string;
  /** Page with every chapter's summary. */
  summaryHref?: string;
  /** Important verses that are on this page, with a one-line note each. */
  keyVerses?: Array<{ verse: number | string; note: string }>;
  nextHref?: string;
  nextLabel?: string;
  /** What a chapter is called in this text (अध्याय, सर्ग …). */
  unitHi?: string;
  /** The book: its name, its contents page, and where this chapter sits in it. */
  book?: { nameHi: string; href: string; position: number; total: number };
}

/**
 * The empty margins beside the chapter reader on a wide screen (1360px and up) hold what a
 * reader would otherwise leave the page for: on the left, this chapter at a glance (summary,
 * key verses on this page, the next chapter); on the right, the coming festivals and Ekadashis.
 * Both rails sit inside the reading column's box (absolutely placed, sticky), so they never
 * cover the header, the verse tools or the footer. Below 1360px they are not shown at all.
 * The left rail is plain HTML; only the right rail's calendar loads script, and only when shown.
 */
export function ReaderSideRails({ summaryHi, summaryHref, keyVerses = [], nextHref, nextLabel, unitHi = 'अध्याय', book }: ReaderSideRailsProps) {
  const hasLeft = Boolean(summaryHi || keyVerses.length > 0 || nextHref || book);
  return (
    <>
      {hasLeft && (
        <aside aria-label="इस अध्याय में · This chapter at a glance" className="reader-side reader-side-left">
          <div className="reader-side-sticky space-y-3">
            {summaryHi && (
              <section aria-labelledby="reader-glance-h" className="reader-side-card">
                <h2 id="reader-glance-h" className="reader-side-heading">
                  <span lang="hi">{unitHi} एक नज़र में</span> <span className="reader-side-sub">At a glance</span>
                </h2>
                <p lang="hi" className="mt-2 line-clamp-6 font-devanagari text-footnote leading-relaxed text-dharma-text/90">{summaryHi}</p>
                {summaryHref && (
                  <Link href={summaryHref} className="mt-1 inline-flex min-h-11 items-center text-xs font-semibold text-saffron-700 hover:underline dark:text-saffron-300">
                    सभी सार · All summaries →
                  </Link>
                )}
              </section>
            )}
            {keyVerses.length > 0 && (
              <section aria-labelledby="reader-key-h" className="reader-side-card">
                <h2 id="reader-key-h" className="reader-side-heading">
                  <span lang="hi">मुख्य श्लोक</span> <span className="reader-side-sub">Key verses</span>
                </h2>
                <ul className="mt-1 divide-y divide-dharma-border/60">
                  {keyVerses.slice(0, 4).map((k) => (
                    <li key={String(k.verse)}>
                      <a href={`#verse-${k.verse}`} className="group flex min-h-11 gap-2 py-2 text-caption leading-snug">
                        <span className="shrink-0 font-semibold tabular-nums text-saffron-700 dark:text-saffron-300">{k.verse}</span>
                        <span className="line-clamp-2 text-dharma-muted transition-colors group-hover:text-dharma-text">{k.note}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {nextHref && (
              <Link href={nextHref} className="reader-side-card group block min-h-11">
                <span className="reader-side-sub block">
                  <span lang="hi">अगला {unitHi}</span> · Next
                </span>
                <span className="mt-0.5 block text-sm font-semibold leading-snug text-dharma-text transition-colors group-hover:text-saffron-700 dark:group-hover:text-saffron-300">
                  {nextLabel ?? 'Continue reading'} →
                </span>
              </Link>
            )}
            {book && (
              <Link href={book.href} className="reader-side-card group block min-h-11">
                <span className="reader-side-sub block">
                  <span lang="hi">इस ग्रन्थ में</span> · This book
                </span>
                <span lang="hi" className="mt-0.5 block font-devanagari text-sm font-semibold leading-snug text-dharma-text transition-colors group-hover:text-saffron-700 dark:group-hover:text-saffron-300">
                  {book.nameHi}
                </span>
                <span className="mt-1 block h-1 overflow-hidden rounded-full bg-dharma-border/60" aria-hidden="true">
                  <span className="block h-full rounded-full bg-saffron-600" style={{ width: `${Math.max(3, Math.round((book.position / book.total) * 100))}%` }} />
                </span>
                <span className="mt-1 block text-caption text-dharma-muted">
                  <span lang="hi">{unitHi} {book.position} / {book.total}</span> · सभी {unitHi} · All chapters →
                </span>
              </Link>
            )}
          </div>
        </aside>
      )}
      <aside aria-label="आगामी पर्व · Coming up" className="reader-side reader-side-right">
        <div className="reader-side-sticky">
          <UpcomingEvents />
        </div>
      </aside>
    </>
  );
}
