import type { ReactNode } from 'react';

/**
 * The inner-page title in the Apple idiom used by the library page: a small eyebrow, one large
 * title, its Hindi line as a separate element and a short lead. A server component, so the whole
 * header is in the exported HTML. Sizes come from the type scale (app/styles/tokens.css).
 *
 * English and Hindi halves carry data-bi, so the reader's language choice shows one of them
 * (app/styles/components.css, "Two-language labels"). A Sanskrit phrase is not a translation of
 * the English beside it, so it is left unmarked and always shows.
 */
export function PageHeader({
  eyebrow,
  eyebrowHi,
  eyebrowLang = 'hi',
  title,
  titleHi,
  titleLang = 'hi',
  lead,
  cover,
  children,
  id,
  width = 'content',
}: {
  eyebrow: string;
  eyebrowHi?: string;
  /** `sa` when the eyebrow's second part is a Sanskrit phrase. */
  eyebrowLang?: 'hi' | 'sa';
  title: ReactNode;
  titleHi?: string;
  /** `sa` when the second line is a Sanskrit phrase rather than Hindi. */
  titleLang?: 'hi' | 'sa';
  lead?: ReactNode;
  /** A picture above the eyebrow (`<PageCover />`, app/components/PagePhoto.tsx). */
  cover?: ReactNode;
  children?: ReactNode;
  id?: string;
  /**
   * `wide` lines the header up with a full-width grid below it (the library); `article` with a
   * narrow reading column below it (a mantra's page).
   */
  width?: 'content' | 'wide' | 'article';
}) {
  const article = width === 'article';
  const bi = Boolean(titleHi) && titleLang === 'hi';
  const text = (
    <>
      <Eyebrow
        text={eyebrow}
        hi={eyebrowHi}
        lang={eyebrowLang}
        className="eyebrow-capsule shadow-hairline transition-colors duration-fast"
      />
      <h1 id={id} className="title-kinetic mt-3.5 min-w-0 text-large-title leading-tight font-semibold text-label-primary [overflow-wrap:anywhere]">
        <span data-bi={bi ? 'en' : undefined}>{inkLastWord(title)}</span>
        {titleHi && (
          <>
            {' '}
            <span
              lang={titleLang}
              data-bi={bi ? 'hi' : undefined}
              data-bi-lead={bi ? '' : undefined}
              className={`mt-1.5 block max-w-full text-title-2 font-normal leading-snug text-label-secondary [overflow-wrap:anywhere] ${titleLang === 'sa' ? 'font-sanskrit' : 'font-devanagari'}`}
            >
              {titleHi}
            </span>
          </>
        )}
      </h1>
      {lead && <div className="mt-4 max-w-text text-callout leading-relaxed text-label-secondary sm:text-body">{lead}</div>}
    </>
  );
  return (
    <header className={`relative mx-auto min-w-0 ${width === 'wide' ? 'max-w-wide px-gutter' : article ? 'max-w-4xl px-4 sm:px-6' : 'max-w-content px-gutter'} pb-4 sm:pb-5 ${cover ? 'pt-6 sm:pt-10' : 'pt-10 sm:pt-16'}`}>
      <div className="aura-header pointer-events-none absolute -top-10 left-1/2 -z-10 h-64 w-[90%] -translate-x-1/2 rounded-full opacity-60 blur-3xl transition-opacity duration-deliberate" aria-hidden="true" />
      {cover ? (
        // With a picture: it shows whole (16:9) at every width. On a phone it is a small picture
        // the title and lead wrap around, so the page's own content starts in the first screen;
        // from 1024px it stands beside the title.
        <div className={`page-header-with-cover flow-root lg:grid lg:items-center lg:gap-10 ${article ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]'}`}>
          <div className="page-header-cover lg:col-start-2 lg:row-start-1">
            <div className="relative overflow-hidden rounded-card border border-separator-strong/70 bg-surface-raised/65 p-1 shadow-raised ring-1 ring-inset ring-tint/15 transition-shadow duration-standard motion-safe:hover:shadow-lifted lg:rounded-panel lg:p-1.5 [:root[data-data-saver='true']_&]:hidden [&_.page-cover]:mb-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 z-10 h-px bg-gradient-to-r from-transparent via-tint/45 to-transparent"
              />
              {cover}
            </div>
          </div>
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">{text}</div>
        </div>
      ) : (
        text
      )}
      {children}
    </header>
  );
}

/**
 * The dawn colour goes on the title's last word, as on the home hero ("Living wisdom."). A
 * gradient across the whole title changed colour in the middle of a word ("Lib|rary",
 * "Kno|wledge"); a whole word in colour reads as one deliberate accent.
 */
function inkLastWord(title: ReactNode): ReactNode {
  if (typeof title !== 'string') return <span className="ink-dawn">{title}</span>;
  // A trailing bracket such as "(2026–2028)" stays plain; the word before it takes the colour.
  const m = /^(.*?)(\s*\([^()]*\))?\s*$/.exec(title);
  const main = m?.[1] ?? title;
  const tail = m?.[2] ?? '';
  const cut = main.lastIndexOf(' ');
  return (
    <>
      {cut >= 0 && main.slice(0, cut + 1)}
      <span className="ink-dawn ink-dawn-full">{main.slice(cut + 1)}</span>
      {tail}
    </>
  );
}

/** The small tinted line above a title: English, then its Hindi as a separate element. */
export function Eyebrow({
  text,
  hi,
  lang = 'hi',
  className = '',
}: {
  text: string;
  hi?: string;
  lang?: 'hi' | 'sa';
  className?: string;
}) {
  const bi = Boolean(hi) && lang === 'hi';
  return (
    <p className={`min-w-0 text-footnote font-semibold text-dharma-saffron [overflow-wrap:anywhere] ${className}`}>
      {/* One inner span, so a capsule (inline-flex) lays the label out as one line of text
          beside its dot instead of a column per language. */}
      <span className="min-w-0">
      <span data-bi={bi ? 'en' : undefined}>{text}</span>
      {hi && (
        <>
          {' '}
          <span aria-hidden="true" data-bi={bi ? 'sep' : undefined} className="text-label-tertiary">·</span>{' '}
          <span lang={lang} data-bi={bi ? 'hi' : undefined} className={`text-label-secondary ${lang === 'sa' ? 'font-sanskrit' : 'font-devanagari'}`}>
            {hi}
          </span>
        </>
      )}
      </span>
    </p>
  );
}

/**
 * The section heading every page shares, so each section opens in the same rhythm: an optional
 * eyebrow, the title with its Hindi line, an optional sub line, a trailing link, and a short
 * tinted rule that draws itself in as the section scrolls into view (motion.css, section 9).
 */
export function SectionTitle({
  id,
  title,
  titleHi,
  eyebrow,
  eyebrowHi,
  sub,
  action,
  size = 'title-2',
  rule = true,
}: {
  id?: string;
  title: string;
  titleHi?: string;
  eyebrow?: string;
  eyebrowHi?: string;
  sub?: ReactNode;
  action?: ReactNode;
  /** `title-1` for a page's main sections (the home library), `title-2` otherwise. */
  size?: 'title-1' | 'title-2';
  rule?: boolean;
}) {
  return (
    <div className="mb-5 flex min-w-0 flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div className="heading-arrive min-w-0 max-w-full">
        {eyebrow && <Eyebrow text={eyebrow} hi={eyebrowHi} className="mb-1.5" />}
        <h2 id={id} className={`${size === 'title-1' ? 'text-title-1' : 'text-title-2'} min-w-0 font-semibold text-dharma-text [overflow-wrap:anywhere]`}>
          <span data-bi={titleHi ? 'en' : undefined}>{title}</span>
          {titleHi && (
            <>
              {' '}
              <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari text-title-3 font-normal text-dharma-muted">
                {titleHi}
              </span>
            </>
          )}
        </h2>
        {sub && <p className="mt-1 text-subhead text-dharma-muted">{sub}</p>}
        {rule && <span aria-hidden="true" className="section-rule" />}
      </div>
      {action}
    </div>
  );
}
