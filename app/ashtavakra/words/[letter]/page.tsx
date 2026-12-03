import type { Metadata } from 'next';
import Link from '@/app/components/SiteLink';
import { notFound } from 'next/navigation';
import { buildWordIndex } from '@/lib/ashtavakra-words';
import { verseHref } from '@/lib/ashtavakra';

interface PageProps {
  params: Promise<{ letter: string }>;
}

export function generateStaticParams() {
  return buildWordIndex().groups.map((group) => ({ letter: group.letter }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const letter = decodeURIComponent(params.letter);
  const group = buildWordIndex().groups.find((item) => item.letter === letter);
  const words = group?.words ?? [];
  // Name the words themselves, so each letter's description says what is on that page.
  let sample = '';
  for (const word of words) {
    const next = sample ? `${sample}, ${word.word}` : word.word;
    if (next.length > 60) break;
    sample = next;
  }
  return {
    title: `शब्द-अन्वेषण: ${letter} · अष्टावक्र गीता`,
    description: `अष्टावक्र गीता में ${letter} से आरम्भ होने वाले ${words.length} पद, हिंदी अर्थ और श्लोक-संदर्भ सहित${sample ? `: ${sample}` : ''}।`,
    alternates: { canonical: `/ashtavakra/words/${encodeURIComponent(letter)}/` },
  };
}

export default async function WordLetterPage(props: PageProps) {
  const params = await props.params;
  const letter = decodeURIComponent(params.letter);
  const index = buildWordIndex();
  const group = index.groups.find((item) => item.letter === letter);
  if (!group) notFound();

  return (
    <main id="main" className="mx-auto max-w-3xl px-4 pb-24 pt-8 sm:px-6">
      <nav aria-label="ब्रेडक्रम्ब" className="ash-meta">
        <Link href="/ashtavakra/" className="ash-link underline">अष्टावक्र गीता</Link>
        {' / '}
        <Link href="/ashtavakra/words/" className="ash-link underline">शब्द-अन्वेषण</Link>
        {' / '}
        <span lang="sa">{group.letter}</span>
      </nav>
      <h1 lang="sa" className="mt-4 font-bold" style={{ fontSize: 'clamp(1.6rem, 1.2rem + 1.5vw, 2.2rem)', lineHeight: 1.4 }}>
        {group.letter} — अष्टावक्र गीता शब्द-अन्वेषण
      </h1>
      <p lang="hi" className="ash-meta mt-2">
        अष्टावक्र गीता के प्रकाशित प्रकरणों में <strong lang="sa">{group.letter}</strong> अक्षर से आरम्भ होने वाले {group.words.length} संस्कृत पद-समूह, उनके प्रसंगानुसार हिंदी अर्थ और प्रत्यक्ष श्लोक-संदर्भ नीचे सूचीबद्ध हैं। किसी भी श्लोक-संदर्भ पर क्लिक करके मूल संस्कृत पाठ, पदच्छेद-अन्वय और सरल व्याख्या पढ़ें।
      </p>

      <div role="region" aria-label="अक्षर सूची" className="mt-4 flex flex-wrap gap-1.5 rounded-2xl border border-dharma-border bg-dharma-card/60 p-3">
        {index.groups.map((item) => {
          const active = item.letter === group.letter;
          return (
            <Link
              key={item.letter}
              href={`/ashtavakra/words/${encodeURIComponent(item.letter)}/`}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border px-2.5 py-1 font-devanagari text-sm font-semibold transition ${
                active
                  ? 'border-saffron-500 bg-saffron-500/15 text-saffron-800 dark:text-saffron-300'
                  : 'border-dharma-border bg-dharma-bg text-dharma-text hover:border-saffron-400'
              }`}
            >
              {item.letter}
            </Link>
          );
        })}
      </div>

      <dl className="mt-6 grid gap-3">
        {group.words.map((word) => (
          <div key={word.word} className="ash-card">
            <dt lang="sa" className="font-bold">{word.word}</dt>
            <dd className="mt-1">
              <ul className="grid gap-2">
                {word.glosses.map((gloss) => (
                  <li key={gloss.hindi} lang="hi">
                    <span>{gloss.hindi}</span>{' '}
                    <span className="ash-meta">
                      ({gloss.refs.map((ref, index) => (
                        <span key={ref}>
                          {index > 0 && ', '}
                          <Link href={verseHref(ref)} className="ash-link underline">श्लोक {ref}</Link>
                        </span>
                      ))})
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
