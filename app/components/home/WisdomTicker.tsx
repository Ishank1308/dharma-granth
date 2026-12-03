import type React from 'react';
import Link from '@/app/components/SiteLink';
import { readHref } from '@/lib/verse-paths';

interface Saying {
  sa: string;
  en: string;
  cite: string;
  scriptureId: string;
  chapter: number;
  verse: string;
}

/**
 * Mahāvākyas and Upaniṣadic maxims. Every one is a whole sentence of prose, not part of a metrical
 * verse, so nothing here cuts a shloka short. Each links to its passage in this library, where the
 * whole text and its printed translation are; the English here is a short gloss.
 */
const SAYINGS: Saying[] = [
  { sa: 'प्रज्ञानं ब्रह्म', en: 'Consciousness is Brahman', cite: 'Aitareya 3.3', scriptureId: 'aitareya', chapter: 5, verse: '3' },
  { sa: 'अहं ब्रह्मास्मि', en: 'I am Brahman', cite: 'Bṛhadāraṇyaka 1.4.10', scriptureId: 'brihadaranyaka', chapter: 4, verse: '1.4.10' },
  { sa: 'तत्त्वमसि', en: 'Thou art That', cite: 'Chāndogya 6.8.7', scriptureId: 'chandogya', chapter: 105, verse: '6.8.7' },
  { sa: 'अयमात्मा ब्रह्म', en: 'This Self is Brahman', cite: 'Māṇḍūkya 2', scriptureId: 'mandukya', chapter: 1, verse: '2' },
  { sa: 'सर्वं खल्विदं ब्रह्म', en: 'All this is Brahman', cite: 'Chāndogya 3.14.1', scriptureId: 'chandogya', chapter: 51, verse: '3.14.1' },
  { sa: 'सत्यं वद । धर्मं चर ।', en: 'Speak the truth. Walk in dharma.', cite: 'Taittirīya 1.11', scriptureId: 'taittiriya', chapter: 1, verse: '11' },
  {
    sa: 'मातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव । अतिथिदेवो भव ।',
    en: 'Honour mother, father, teacher and guest as the divine.',
    cite: 'Taittirīya 1.11',
    scriptureId: 'taittiriya',
    chapter: 1,
    verse: '11',
  },
  {
    sa: 'असतो मा सद्गमय । तमसो मा ज्योतिर्गमय । मृत्योर्मामृतं गमय ।',
    en: 'Lead me from the unreal to the real, from darkness to light, from death to immortality.',
    cite: 'Bṛhadāraṇyaka 1.3.28',
    scriptureId: 'brihadaranyaka',
    chapter: 3,
    verse: '1.3.28',
  },
  { sa: 'आनन्दो ब्रह्मेति व्यजानात्', en: 'He knew that bliss is Brahman', cite: 'Taittirīya 3.6', scriptureId: 'taittiriya', chapter: 3, verse: '6' },
];

/** Seconds each saying stays on screen. motion.css (section 10) times its keyframes for 9 sayings. */
const HOLD = 7;

/**
 * Upaniṣadic sayings, one at a time (motion.css, section 10). A server component with no script:
 * the whole list is in the exported HTML and each saying fades in on its own CSS delay. The round
 * button is a checkbox in a label, so Pause works without JavaScript; the band also pauses under
 * the pointer, and a saying that takes keyboard focus comes forward and holds. With reduced motion
 * or a quiet mode it is a still, wrapped list.
 */
export function WisdomTicker() {
  return (
    <section aria-labelledby="wisdom-band-heading" className="border-y border-[color:var(--separator)] bg-dharma-card/50">
      <h2 id="wisdom-band-heading" className="sr-only">
        <span data-bi="en">Sayings of the Upaniṣads</span> <span lang="hi" data-bi="hi">उपनिषद् के महावाक्य</span>
      </h2>
      <div className="sayings mx-auto max-w-content px-gutter 2xl:max-w-wide" data-testid="wisdom-ticker" style={{ '--hold': `${HOLD}s` } as React.CSSProperties}>
        <input id="sayings-pause" type="checkbox" className="sayings-pause sr-only" aria-label="Pause the sayings · महावाक्य रोकें" />
        <ul className="sayings-list">
          {SAYINGS.map((s, i) => (
            <li key={s.sa} className="saying" style={{ '--i': i } as React.CSSProperties}>
              {/* No prefetch: a dotted verse number (1.4.10) makes the export's prefetch file name wrong (404). */}
              <Link href={readHref(s.scriptureId, s.chapter, s.verse)} prefetch={false} className="group saying-link">
                <span lang="sa" className="shloka-text saying-sa text-dharma-saffron">
                  {s.sa}
                </span>{' '}
                <span className="saying-en text-dharma-text-secondary group-hover:text-dharma-text">{s.en}</span>{' '}
                <span className="saying-cite text-dharma-muted">{s.cite}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="sayings-bar">
          <span className="sayings-dots" aria-hidden="true">
            {SAYINGS.map((s, i) => (
              <span key={s.sa} style={{ '--i': i } as React.CSSProperties} />
            ))}
          </span>
          <label htmlFor="sayings-pause" className="sayings-toggle focus-ring">
            <span className="sr-only">Pause the sayings · महावाक्य रोकें</span>
            <svg className="sayings-icon-pause" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
            </svg>
            <svg className="sayings-icon-play" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
            </svg>
          </label>
        </div>
      </div>
    </section>
  );
}
