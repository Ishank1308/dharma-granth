'use client';

/**
 * What a word chip on a chapter page opens: the word in Devanagari and IAST, its meaning, the
 * parts of a compound, and its root and grammar where a reviewed word list has them (the Sanskrit
 * lexicon, then the dictionary's etymology). Where neither has the word, it says so instead of
 * guessing a root. Loaded on the first tap, so a chapter page carries none of this until then.
 */

import { useEffect, useState } from 'react';
import Link from '@/app/components/SiteLink';
import { X } from 'lucide-react';
import { devanagariToIast, hasDevanagari } from '@/lib/deva-iast';

interface Grammar {
  root?: string;
  rootMeaning?: string;
  rootMeaningHi?: string;
  grammar?: string;
  etymology?: string;
  dictionaryId?: string;
}

const strip = (text: string) => text.replace(/[।॥,;.!?()[\]{}'"`“”‘’]/g, '').trim();

async function lookUp(pada: string): Promise<Grammar | null> {
  const [{ findLexiconEntry }, { dictionary }] = await Promise.all([
    import('@/data/sanskrit-lexicon'),
    import('@/data/dictionary'),
  ]);
  const word = strip(pada);
  const roman = hasDevanagari(word) ? devanagariToIast(word) : word;
  const lex = findLexiconEntry(word) ?? findLexiconEntry(roman);
  const key = (s: string) => strip(s).toLowerCase();
  const term = dictionary.find(
    (t) => t.sanskrit === word || key(t.transliteration) === key(roman) || t.id === key(roman),
  );
  if (!lex && !term) return null;
  return {
    root: lex?.rootDhatu,
    rootMeaning: lex?.rootMeaning,
    rootMeaningHi: lex?.rootMeaningHi,
    grammar: lex?.grammarCategory,
    etymology: lex ? undefined : term?.etymology,
    dictionaryId: term?.id,
  };
}

export default function WordChipDetail({ pada, meaning, onClose }: { pada: string; meaning?: string; onClose: () => void }) {
  const [grammar, setGrammar] = useState<Grammar | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    setGrammar(undefined);
    lookUp(pada).then((g) => live && setGrammar(g), () => live && setGrammar(null));
    return () => {
      live = false;
    };
  }, [pada]);

  const word = strip(pada);
  const iast = hasDevanagari(word) ? devanagariToIast(word) : '';
  const parts = word.split(/\s*[-‑+]\s*/).filter(Boolean);

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="word-chip-detail"
      className="mt-2.5 rounded-xl border border-amber-400/50 bg-amber-100/75 px-3 py-2.5 text-xs text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/50 dark:text-amber-100"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span lang="sa" className="font-devanagari text-base font-bold">{word}</span>
          {iast && (
            <span lang="sa-Latn" className="ml-2 font-serif italic text-amber-900/80 dark:text-amber-200/80">{iast}</span>
          )}
          {meaning && <p className="mt-0.5 text-dharma-text dark:text-amber-100/90">{meaning}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close word · शब्दार्थ बंद करें"
          className="tap-halo inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-amber-800 transition-colors hover:bg-amber-200/60 dark:text-amber-200 dark:hover:bg-amber-900/60"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {parts.length > 1 && (
        <p className="mt-2 flex flex-wrap items-center gap-1">
          <span className="mr-1 font-semibold">
            <span data-bi="en">Parts</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">पद-विभाग</span>
          </span>
          {parts.map((part, i) => (
            <span key={`${part}-${i}`} lang="sa" className="rounded-md bg-white/60 px-1.5 py-0.5 font-devanagari dark:bg-black/20">{part}</span>
          ))}
        </p>
      )}

      <div className="mt-2 border-t border-amber-700/15 pt-2 dark:border-amber-500/15" data-testid="word-chip-grammar">
        <p className="font-semibold">
          <span data-bi="en">Root and grammar</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">धातु व व्याकरण</span>
        </p>
        {grammar === undefined ? (
          <p className="mt-0.5 text-dharma-muted">…</p>
        ) : grammar ? (
          <>
            {grammar.root && <p lang="hi" className="mt-0.5 font-devanagari">धातु: {grammar.root}</p>}
            {(grammar.rootMeaningHi || grammar.rootMeaning) && (
              <p className="mt-0.5 text-dharma-muted">
                {grammar.rootMeaningHi && <span lang="hi" className="font-devanagari">{grammar.rootMeaningHi}</span>}
                {grammar.rootMeaningHi && grammar.rootMeaning ? ' · ' : ''}
                {grammar.rootMeaning}
              </p>
            )}
            {grammar.grammar && <p className="mt-0.5 text-dharma-muted">{grammar.grammar}</p>}
            {grammar.etymology && <p className="mt-0.5 text-dharma-muted">{grammar.etymology}</p>}
            {grammar.dictionaryId && (
              <Link href={`/dictionary/${grammar.dictionaryId}/`} className="mt-1 inline-flex min-h-[32px] items-center font-semibold text-saffron-800 underline-offset-2 hover:underline dark:text-saffron-300">
                <span data-bi="en">Full entry in the dictionary</span><span data-bi="sep"> · </span><span lang="hi" data-bi="hi">शब्दकोश में देखें</span>
              </Link>
            )}
          </>
        ) : (
          <p className="mt-0.5 text-dharma-muted">
            <span data-bi="en">This word is not in our reviewed word list yet, so no root is shown.</span>
            <span data-bi="sep"> </span>
            <span lang="hi" data-bi="hi" className="font-devanagari">यह शब्द अभी जाँची गई शब्द-सूची में नहीं है, इसलिए धातु नहीं दिखाई गई।</span>
          </p>
        )}
      </div>
    </div>
  );
}
