import Link from '@/app/components/SiteLink';
import { SectionTitle } from '@/app/components/apple/PageHeader';
import { getLibraryStats } from '@/lib/library-stats';
import { HomeScriptureTabs } from './HomeScriptureTabs';
import { SHOWCASE_ITEMS, type ShowcaseScripture, type ShowcaseTabId } from './home-showcase';
import { showcaseCover } from './showcase-covers';

/** Each showcased book with its designed cover (showcase-covers.ts), worked out here so the browser gets two short strings. */
function showcaseWithCovers(): Record<ShowcaseTabId, ShowcaseScripture[]> {
  const out = {} as Record<ShowcaseTabId, ShowcaseScripture[]>;
  for (const [tab, books] of Object.entries(SHOWCASE_ITEMS) as [ShowcaseTabId, ShowcaseScripture[]][]) {
    out[tab] = books.map((book) => ({ ...book, cover: showcaseCover(book.id, book.titleSa) }));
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
    <section aria-labelledby="home-library-heading" className="mx-auto max-w-content px-gutter pb-10 2xl:max-w-wide sm:pb-12 pt-section">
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
        <HomeScriptureTabs items={showcaseWithCovers()} />
      </div>
    </section>
  );
}
