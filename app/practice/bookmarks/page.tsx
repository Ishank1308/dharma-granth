import { scriptureCatalog } from '@/data/scripture-meta';
import { countLabel } from '@/lib/library';
import { BookmarksClient } from './BookmarksClient';

/** Bookmarks and notes. Saved texts need only a title and counts from the catalogue, so only those reach the browser. */
export default function BookmarksPage() {
  const savedScriptureCards = scriptureCatalog.map((s) => ({
    id: s.id,
    title: s.title,
    titleSanskrit: s.titleSanskrit,
    ...countLabel(s),
  }));
  return <BookmarksClient savedScriptureCards={savedScriptureCards} />;
}
