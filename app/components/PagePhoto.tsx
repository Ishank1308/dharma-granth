import type { CoverPhoto } from '@/lib/page-photos';

/**
 * A designed picture at the top of a page outside the reader (lib/page-photos.ts): a deep ground in
 * the subject's colour with a quiet pattern, and one large Devanagari letter over it. All of it is
 * CSS (scene-photos.generated.css, page-photos.css), so it renders the same on the server, needs
 * no image file and no credit, and holds still. Data Saver shows none.
 */

/** The subject's letter, drawn from --art-glyph on the nearest [data-photo]. */
export function ArtGlyph() {
  return <span className="art-glyph" aria-hidden="true" />;
}

/** A wide picture with rounded corners above a page's title. */
export function PageCover({ photo, className = '' }: { photo: CoverPhoto; className?: string }) {
  return (
    <div className={`page-cover ${className}`} data-photo={photo}>
      <span className="page-cover-art" aria-hidden="true">
        <ArtGlyph />
      </span>
    </div>
  );
}

/**
 * The picture under a coloured page hero (festival and character pages). Put it first inside the
 * hero, which must be `relative` and `isolate`: the hero keeps its own colour over the picture,
 * and its white text sits on a shade of it.
 */
export function HeroPhoto({ photo }: { photo: CoverPhoto }) {
  return (
    <span className="hero-photo" data-photo={photo} aria-hidden="true">
      <ArtGlyph />
    </span>
  );
}
