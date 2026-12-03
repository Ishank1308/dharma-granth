import type { MetadataRoute } from 'next';

// Emitted as a static /robots.txt by `output: 'export'`.
export const dynamic = 'force-static';

// Same origin as the canonical tags and the sitemap (NEXT_PUBLIC_SITE_URL).
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://dharmagranth.dev').replace(/\/+$/, '');

/**
 * Everything is crawlable: scripture, chapters, verses and assets (/_next/,
 * /fonts/, /og/). The personal pages (/practice/dashboard/, /practice/bookmarks/)
 * hold the reader's own bookmarks and progress in their browser and carry
 * `noindex` instead. They are deliberately NOT disallowed here: a crawler that
 * obeys a disallow never fetches the page, never sees its noindex, and can still
 * index the bare URL from links.
 * robots.txt is a crawl hint, not access control: nothing private lives here.
 *
 * AI answer-retrieval crawlers (GPTBot, OAI-SearchBot, PerplexityBot,
 * ClaudeBot, Bytespider) are explicitly allowed on content paths so verse
 * text can be cited. Google-Extended is disallowed as a model-training
 * opt-out signal. NOTE: keep public/robots.txt absent — a static file there
 * shadows this route.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: ['GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Bytespider'],
        allow: '/',
      },
      {
        userAgent: 'Google-Extended',
        disallow: '/',
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
