import Image from 'next/image';
import Link from 'next/link';
import { PerformanceToggle } from './PerformanceToggle';

/**
 * The site footer: the site's name and the Shanti mantra on one side, four short link columns on
 * the other, then one quiet row for the small print and the performance switches.
 * English and Hindi labels are separate elements so crawlers never read them run together.
 */

interface FooterLink {
  href: string;
  en: string;
  hi: string;
}

const COLUMNS: Array<{ en: string; hi: string; links: FooterLink[] }> = [
  {
    en: 'Read',
    hi: 'पठन',
    links: [
      { href: '/scriptures/', en: 'Library', hi: 'ग्रंथालय' },
      { href: '/scripture/bhagavadgita/', en: 'Bhagavad Gita', hi: 'भगवद्गीता' },
      { href: '/ashtavakra/', en: 'Ashtavakra Gita', hi: 'अष्टावक्र गीता' },
      { href: '/daily-verse/', en: 'Daily verse', hi: 'दैनिक श्लोक' },
    ],
  },
  {
    en: 'Wisdom',
    hi: 'ज्ञान व मार्गदर्शन',
    links: [
      { href: '/wisdom-for-life/', en: 'Life guidance', hi: 'जीवन मार्गदर्शन' },
      { href: '/wisdom-pathways/', en: 'Wisdom pathways', hi: 'ज्ञान मार्ग' },
      { href: '/concepts/', en: 'Core concepts', hi: 'अवधारणाएँ' },
      { href: '/mantras/', en: 'Sacred mantras', hi: 'वैदिक मन्त्र' },
    ],
  },
  {
    en: 'Practice',
    hi: 'साधना',
    links: [
      { href: '/practice/', en: 'Daily practice', hi: 'दैनिक साधना' },
      { href: '/panchang/', en: 'Panchang', hi: 'पञ्चाङ्ग' },
      { href: '/festivals/', en: 'Festivals', hi: 'उत्सव' },
      { href: '/ask/', en: 'Ask the scriptures', hi: 'ग्रन्थ से पूछिए' },
    ],
  },
  {
    en: 'About',
    hi: 'परिचय',
    links: [
      { href: '/sources/', en: 'Sources and editions', hi: 'स्रोत' },
      { href: '/methodology/', en: 'How this site is made', hi: 'पद्धति' },
      { href: '/about/funding/', en: 'How it is funded', hi: 'व्यय' },
      { href: '/contribute/', en: 'Contribute', hi: 'सहयोग' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-dharma-text/10 bg-dharma-bg text-dharma-muted" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-content px-gutter pb-28 pt-10 text-xs leading-relaxed lg:pb-10 lg:pt-14">
        <div className="grid gap-y-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,3fr)] lg:gap-x-12">
          {/* The site in one breath: its name, the Shanti mantra, and what it promises. */}
          <div className="max-w-xs">
            <Link href="/" className="inline-flex items-center gap-2.5 rounded-lg focus-ring" aria-label="Dharma Granth Home">
              <Image src="/logo-mark.webp" alt="" width={32} height={32} className="h-8 w-8 rounded-full ring-1 ring-dharma-border" />
              <span className="text-body font-semibold tracking-[-0.022em] text-dharma-text">Dharma Granth</span>{' '}
              <span lang="hi" className="font-devanagari text-footnote text-dharma-muted">धर्म ग्रंथ</span>
            </Link>
            <p className="mt-4">
              <span lang="sa" className="block font-devanagari text-subhead leading-snug text-dharma-text">
                सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ।
              </span>{' '}
              <span className="mt-1 block">May all be happy; may all be free from illness.</span>
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.en}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-dharma-text">
                  <span data-bi="en">{col.en}</span>{' '}
                  <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-normal normal-case tracking-normal text-dharma-muted">
                    {col.hi}
                  </span>
                </h3>
                <ul className="mt-1 sm:mt-2.5 sm:space-y-0.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="link-lift inline-block py-3 text-dharma-text/75 transition-colors hover:text-dharma-text sm:py-1"
                      >
                        <span data-bi="en">{link.en}</span>{' '}
                        <span lang="hi" data-bi="hi" className="inline-block font-devanagari text-dharma-muted">
                          {link.hi}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-dharma-text/10 pt-5 lg:flex-row lg:items-center lg:justify-between">
          <p>
            <span>© {new Date().getFullYear()} Dharma Granth.</span>{' '}
            <span>Free, without ads or accounts. Your notes stay on your device.</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center sm:[&>a]:min-h-0">
            <Link href="/privacy/" className="hover:text-dharma-text">
              Privacy
            </Link>
            <Link href="/terms/" className="hover:text-dharma-text">
              Terms
            </Link>
            <Link href="/contact/" className="hover:text-dharma-text">
              Contact
            </Link>
            <Link href="/how-dharma-granth-works/" className="hover:text-dharma-text">
              How it works
            </Link>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span>
            <span>Performance</span> <span aria-hidden="true">·</span>{' '}
            <span lang="hi" className="font-devanagari">कम डेटा या धीमे फ़ोन के लिए</span>
          </span>
          <PerformanceToggle />
        </div>
      </div>
    </footer>
  );
}
