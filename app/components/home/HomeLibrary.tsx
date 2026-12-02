import Link from 'next/link';
import { SectionTitle } from '@/app/components/apple/PageHeader';
import { getLibraryStats } from '@/lib/library-stats';
import { bookFrontispiece } from '@/lib/book-covers';
import { AVAILABLE_PHOTOS } from '@/lib/scene-photos.generated';
import { scriptureCatalog } from '@/data/scripture-meta';
import { HomeScriptureTabs } from './HomeScriptureTabs';
import { SHOWCASE_ITEMS, type ShowcaseScripture, type ShowcaseTabId } from './home-showcase';

/** Pictures that suit any text, used when two books in one tab would show the same painting. */
const SPARE_PICTURES = ['yogi', 'lotus', 'ganga', 'kailash', 'temple', 'stars', 'lamp', 'gurukul', 'yajna', 'palmleaf', 'dusk'];

/**
 * Each showcased book with its painting (the frontispiece of its scripture page), worked out here
 * so the browser gets only the id. Within a tab no painting repeats.
 */
function showcaseWithPaintings(): Record<ShowcaseTabId, ShowcaseScripture[]> {
  const categoryOf = new Map(scriptureCatalog.map((m) => [m.id, m.category]));
  const available = new Set<string>(AVAILABLE_PHOTOS);
  const out = {} as Record<ShowcaseTabId, ShowcaseScripture[]>;
  for (const [tab, books] of Object.entries(SHOWCASE_ITEMS) as [ShowcaseTabId, ShowcaseScripture[]][]) {
    const used = new Set<string>();
    out[tab] = books.map((book) => {
      const category = categoryOf.get(book.id);
      let photo: string | undefined = category ? bookFrontispiece(book.id, category) : undefined;
      if (photo && used.has(photo)) photo = SPARE_PICTURES.find((p) => available.has(p) && !used.has(p));
      if (!photo) return book;
      used.add(photo);
      return { ...book, photo };
    });
  }
  return out;
}

/**
 * The library on the home page: an interactive tabbed scripture showcase
 * featuring Vedas, Upanishads, Gita, Darshana, Itihasa, and Puranas with
 * manuscript depth, essence verses, and direct entry points.
 */
export function HomeLibrary() {
  const libraryTotal = getLibraryStats().texts;

  return (
    <section aria-labelledby="home-library-heading" className="mx-auto max-w-content px-gutter pb-14 sm:pb-20 pt-section">
      <SectionTitle
        id="home-library-heading"
        size="title-1"
        title="The library"
        titleHi="पावन ग्रन्थालय"
        action={
          <Link href="/scriptures/" className="chevron-nudge inline-flex min-h-[44px] items-center text-body text-dharma-saffron hover:underline">
            <span>सम्पूर्ण {libraryTotal} ग्रन्थ देखें</span> <span aria-hidden="true">&nbsp;›</span>
          </Link>
        }
      />
      <div className="mt-6">
        <HomeScriptureTabs items={showcaseWithPaintings()} />
      </div>
      <p className="mt-4 text-right text-caption-1 text-dharma-muted">
        <Link href="/sources/#picture-credits" className="focus-ring rounded underline decoration-dharma-border underline-offset-2 hover:text-dharma-text">
          <span data-bi="en">Picture credits</span> <span aria-hidden="true" data-bi="sep">·</span>{' '}
          <span lang="hi" data-bi="hi" className="font-devanagari">चित्र-श्रेय</span>
        </Link>
      </p>
    </section>
  );
}
