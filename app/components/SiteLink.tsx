import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';

type LinkProps = ComponentPropsWithoutRef<typeof Link>;

/**
 * Next treats a final path segment with a dot as a file, so with `trailingSlash: true` its
 * <Link> strips the slash from dotted verse URLs: `/verse/1.4.10/` was exported as
 * `href="/verse/1.4.10"`. Each such link cost crawlers a 308, and Search Console listed
 * thousands of slash-less verse URLs as "Discovered – currently not indexed". A dotted
 * path therefore renders as a plain <a> with the slash kept (same as reader/VerseRouteLink);
 * every other href is an ordinary <Link>.
 */
const FILE_LIKE_LAST_SEGMENT = /\.[^/]+\/?$/;
// Files keep Next's behaviour; only page paths (ending in "/") need the slash preserved.
const PAGE_EXTENSION = /\.(?:xml|json|txt|png|jpe?g|webp|avif|gif|svg|ico|pdf|css|js|webmanifest|woff2?|mp3|zip|apk|csv|html?)$/i;

export function keepsSlashOnlyAsAnchor(href: string): boolean {
  const path = href.split(/[?#]/)[0];
  return path.startsWith('/') && path.endsWith('/') && FILE_LIKE_LAST_SEGMENT.test(path) && !PAGE_EXTENSION.test(path.slice(0, -1));
}

const LINK_ONLY_PROPS = ['href', 'as', 'prefetch', 'replace', 'scroll', 'shallow', 'passHref', 'legacyBehavior', 'locale', 'onNavigate'];

const SiteLink = forwardRef<HTMLAnchorElement, LinkProps>(function SiteLink(props, ref) {
  const { href } = props;
  if (typeof href === 'string' && keepsSlashOnlyAsAnchor(href)) {
    // Keep only what a plain anchor understands; the rest (prefetch, replace, scroll, ...) is <Link>'s.
    const anchor: Record<string, unknown> = { ...props };
    for (const key of LINK_ONLY_PROPS) delete anchor[key];
    const { children, ...rest } = anchor as ComponentPropsWithoutRef<'a'>;
    return (
      <a ref={ref} {...rest} href={href}>
        {children}
      </a>
    );
  }
  return <Link ref={ref} {...props} />;
});

export default SiteLink;
