/**
 * What a share card is built from, for texts that are not reader verses: Sacred Mantras,
 * festival chants, vrata mantras and the like. The card itself (VerseShareCard) and the
 * share window (SacredShareModal) are the verse page's own.
 *
 * A short text shares whole. A long stotra shares one verse at a time, because a picture of
 * forty verses cannot be read. A verse is always whole (CLAUDE.md rule 4): in a numbered text
 * a verse ends only at its number (a bare ॥ inside a savaiya is a half-verse mark), and in a
 * doha section at each ॥. A verse's IAST and meaning go on its card only when they can be
 * matched to it with certainty: by the same verse number, or, for an unnumbered run such as
 * the opening dohas, by position within a run of the same length on both sides. A card never
 * pairs a verse with another verse's meaning; when that cannot be ruled out, it shows the
 * verse without a meaning.
 */

import type { SacredShareData } from '@/app/components/share/SacredShareModal';

/** One thing the reader can put on a card: the whole text, or one verse of it. */
export interface SharePassage {
  /** Stable key for the picker. */
  id: string;
  /** Short label for the picker, e.g. "पूरा पाठ", "श्लोक 3", "चौपाई 12" or "दोहा 1". */
  label: string;
  data: SacredShareData;
}

export interface MantraLike {
  slug: string;
  title: string;
  titleHi: string;
  sanskrit: string;
  transliteration: string;
  sourceCoordinates: string;
  hindiMeaning: string;
  englishMeaning: string;
}

/** A verse of a text, as split for sharing. */
export interface TextVerse {
  /** The verse's own lines, whole, with any heading such as "॥ अथ ध्यानम् ॥" above it. */
  text: string;
  /** The number it closes on, in ASCII digits, or undefined. */
  num?: string;
  /** Which part of the text it is in: "श्लोक", "चौपाई", "दोहा", "सोरठा", "छन्द" or "ध्यान". */
  section: string;
}

/** A text this many lines long or shorter shares whole; the mantra index shows such texts whole too. */
export const WHOLE_TEXT_MAX_LINES = 8;

const DEVANAGARI_DIGITS = '०१२३४५६७८९';
const asciiDigits = (s: string) => s.replace(/[०-९]/g, (d) => String(DEVANAGARI_DIGITS.indexOf(d)));

interface Script {
  /** A line that closes on a verse number: `॥ 3 ॥`, `॥३॥`, `|| 3 ||`. */
  numbered: RegExp;
  /** A line that ends in a double danda. */
  danda: RegExp;
  /** A heading in dandas with no number: `॥ अथ ध्यानम् ॥`. */
  dandaHeading: RegExp;
  /** A section word on its own line: `दोहा:`, `चौपाई:`. Group 1 is the word. */
  sectionWord: RegExp;
}

const DEVANAGARI: Script = {
  numbered: /॥\s*([\d०-९]+(?:\.[\d०-९]+)*)\s*॥?\s*$/,
  danda: /॥\s*$/,
  dandaHeading: /^॥[^॥\d०-९]+॥$/,
  sectionWord: /^(दोहा|सोरठा|चौपाई|छन्द|छंद)\s*[:।]?$/,
};

const IAST: Script = {
  numbered: /\|\|\s*(\d+(?:\.\d+)*)\s*(?:\|\|)?\s*$/,
  danda: /\|\|\s*$/,
  dandaHeading: /^\|\|[^|\d]+\|\|$/,
  sectionWord: /^(dohā|soraṭhā|caupāī|chanda|chaṃda)\s*:?$/i,
};

const SECTION_LABEL: Record<string, string> = {
  दोहा: 'दोहा',
  dohā: 'दोहा',
  सोरठा: 'सोरठा',
  soraṭhā: 'सोरठा',
  चौपाई: 'चौपाई',
  caupāī: 'चौपाई',
  छन्द: 'छन्द',
  छंद: 'छन्द',
  chanda: 'छन्द',
  chaṃda: 'छन्द',
};

/** Sections whose every ॥ closes a verse, numbered or not. */
const COUPLET_SECTIONS = new Set(['दोहा', 'सोरठा']);

/**
 * A text's verses. In a text that numbers its verses, a verse ends only at its number, at a
 * new section, or, inside a doha or sortha section, at each ॥. A text with no numbers ends a
 * verse at every ॥. Section words ("दोहा:", "चौपाई:") name the passage instead of opening it;
 * a heading in dandas stays with the verse below it, and a closing line in dandas with no verse
 * after it stays with the verse above it.
 */
export function splitVerses(text: string, script: Script = DEVANAGARI): TextVerse[] {
  const lines = text.split('\n');
  const hasNumbers = lines.some((l) => script.numbered.test(l.trim()));
  const verses: TextVerse[] = [];
  let current: string[] = [];
  let section = 'श्लोक';

  const isHeading = (t: string) => script.sectionWord.test(t) || script.dandaHeading.test(t);
  const content = () => current.filter((l) => l.trim() && !isHeading(l.trim()));
  const close = () => {
    const body = content();
    if (!body.length) return;
    const last = body[body.length - 1].trim();
    const m = last.match(script.numbered);
    verses.push({
      // Section words are dropped: the passage label already says "दोहा" or "चौपाई".
      text: current.filter((l) => l.trim() && !script.sectionWord.test(l.trim())).join('\n').trim(),
      num: m ? asciiDigits(m[1]) : undefined,
      section,
    });
    current = [];
  };

  for (const raw of lines) {
    const t = raw.trim();
    const word = t.match(script.sectionWord);
    if (word || script.dandaHeading.test(t)) {
      // A finished verse closes before a new heading; a title line with no danda carries on.
      const body = content();
      if (body.length && script.danda.test(body[body.length - 1].trim())) close();
      if (word) section = SECTION_LABEL[word[1].toLowerCase()] ?? SECTION_LABEL[word[1]] ?? section;
      else section = /^(॥|\|\|)\s*(अथ\s+)?(ध्यानम्|dhyānam)\s*(॥|\|\|)$/.test(t) ? 'ध्यान' : 'श्लोक';
      current.push(raw);
      continue;
    }
    // A verse number on a line of its own belongs to the verse above it.
    if (t && !content().length && verses.length && /^(॥|\|\|)?\s*[\d०-९.]+\s*(॥|\|\|)?$/.test(t)) {
      const prev = verses[verses.length - 1];
      prev.text += `\n${t}`;
      const m = t.match(/[\d०-९]+(?:\.[\d०-९]+)*/);
      if (m) prev.num = asciiDigits(m[0]);
      continue;
    }
    current.push(raw);
    if (!t) continue;
    if (script.numbered.test(t)) close();
    else if (script.danda.test(t) && (!hasNumbers || COUPLET_SECTIONS.has(section))) close();
  }
  if (content().length) close();
  else if (current.some((l) => l.trim()) && verses.length) {
    verses[verses.length - 1].text += `\n${current.join('\n').trim()}`;
  }
  return verses;
}

/** IAST verses, split by the same rules. */
export function splitIastVerses(text: string): TextVerse[] {
  return splitVerses(text, IAST);
}

/** The number a verse closes on (`॥ 3 ॥`, `॥३॥`, `|| 3 ||`), in ASCII digits, or undefined. */
export function verseNumber(verse: string): string | undefined {
  const last = verse.trim().split('\n').pop()?.trim() ?? '';
  const m = last.match(DEVANAGARI.numbered) ?? last.match(IAST.numbered);
  return m ? asciiDigits(m[1]) : undefined;
}

/** One entry of a verse-by-verse meaning: "3. …", "दोहा 1. …", "अन्तिम दोहा. …". */
export interface MeaningEntry {
  /** A word label before the number or full stop, e.g. "दोहा", "Closing doha", "ध्यान". */
  label?: string;
  num?: string;
  text: string;
}

const NUMBERED_ENTRY = /^(\d+(?:\.\d+)*)[.)]\s+(.*)$/;
const LABELLED_ENTRY = /^([\p{L}\p{M}]+(?:\s[\p{L}\p{M}]+){0,2})(?:\s+(\d+(?:\.\d+)*))?[.):]\s+(.*)$/u;

/**
 * A meaning split into its entries. A line that starts with a number or a short label opens an
 * entry; other lines continue the entry above. Text before the first entry is an introduction,
 * not any verse's meaning, and is left out. A meaning with no entries gives an empty list.
 */
export function meaningEntries(text: string): MeaningEntry[] {
  const entries: MeaningEntry[] = [];
  for (const raw of text.split('\n')) {
    const line = asciiDigits(raw.trim());
    if (!line) continue;
    const n = line.match(NUMBERED_ENTRY);
    const l = n ? null : line.match(LABELLED_ENTRY);
    if (n) entries.push({ num: n[1], text: n[2].trim() });
    else if (l) entries.push({ label: l[1], num: l[2], text: l[3].trim() });
    else if (entries.length) entries[entries.length - 1].text += ` ${raw.trim()}`;
  }
  return entries;
}

/**
 * Which entry belongs to each verse. Numbered verses and numbered entries must carry the same
 * numbers in the same order, or nothing is matched. Between two numbers, a run of unnumbered
 * verses takes the run of unnumbered entries in the same gap, in order, only when the two runs
 * are the same length. Returns, for each verse, its entry's text or undefined.
 */
export function alignEntries(
  verses: Array<{ num?: string }>,
  entries: Array<{ num?: string; text: string }>,
): Array<string | undefined> {
  const none = verses.map(() => undefined);
  const vAnchors = verses.flatMap((v, i) => (v.num ? [i] : []));
  const eAnchors = entries.flatMap((e, i) => (e.num ? [i] : []));
  if (vAnchors.length !== eAnchors.length) return none;
  if (vAnchors.some((vi, k) => verses[vi].num !== entries[eAnchors[k]].num)) return none;

  const out: Array<string | undefined> = [...none];
  vAnchors.forEach((vi, k) => {
    out[vi] = entries[eAnchors[k]].text;
  });
  // Gaps: before the first number, between numbers, after the last.
  for (let k = 0; k <= vAnchors.length; k++) {
    const vFrom = k === 0 ? 0 : vAnchors[k - 1] + 1;
    const vTo = k === vAnchors.length ? verses.length : vAnchors[k];
    const eFrom = k === 0 ? 0 : eAnchors[k - 1] + 1;
    const eTo = k === eAnchors.length ? entries.length : eAnchors[k];
    if (vTo - vFrom !== eTo - eFrom) continue;
    for (let j = 0; j < vTo - vFrom; j++) out[vFrom + j] = entries[eFrom + j].text;
  }
  return out;
}

/**
 * A meaning matched to verses. Labels with numbers ("ध्यान 1", "दोहा 2") are first read as
 * numbered entries, for texts whose verses carry those numbers too (Lalita Sahasranama's
 * dhyana verses), and otherwise as unnumbered ones (the Hanuman Chalisa's opening dohas).
 */
export function alignMeaning(verses: TextVerse[], meaning: string): Array<string | undefined> {
  const entries = meaningEntries(meaning);
  const asNumbered = alignEntries(verses, entries);
  if (asNumbered.some(Boolean)) return asNumbered;
  return alignEntries(
    verses,
    entries.map((e) => (e.label ? { text: e.text } : e)),
  );
}

/**
 * The passages a mantra page can share. A short text gives one passage, the whole text with
 * both meanings. A longer one gives a passage per verse, in order; each carries its IAST, Hindi
 * and English lines only where those are matched to it.
 */
export function mantraSharePassages(m: MantraLike, url: string): SharePassage[] {
  const title = `${m.titleHi} · ${m.title}`;
  const lineCount = m.sanskrit.split('\n').filter((l) => l.trim()).length;
  if (lineCount <= WHOLE_TEXT_MAX_LINES) {
    return [
      {
        id: 'whole',
        label: 'पूरा पाठ',
        data: {
          title,
          reference: `${m.titleHi} · ${m.sourceCoordinates}`,
          sanskrit: m.sanskrit.trim(),
          transliteration: m.transliteration.trim() || undefined,
          hindi: m.hindiMeaning.trim() || undefined,
          translation: m.englishMeaning.trim(),
          url,
        },
      },
    ];
  }

  const verses = splitVerses(m.sanskrit);
  const iastVerses = splitIastVerses(m.transliteration);
  const iast = alignEntries(verses, iastVerses);
  const hindi = alignMeaning(verses, m.hindiMeaning);
  const english = alignMeaning(verses, m.englishMeaning);

  // Unnumbered verses of the same section are told apart by their order: दोहा 1, दोहा 2 …
  const unnumberedTotal = new Map<string, number>();
  for (const v of verses) if (!v.num) unnumberedTotal.set(v.section, (unnumberedTotal.get(v.section) ?? 0) + 1);
  const unnumberedSeen = new Map<string, number>();

  return verses.map((v, i) => {
    let label = v.section;
    if (v.num) label = `${v.section} ${v.num}`;
    else {
      const k = (unnumberedSeen.get(v.section) ?? 0) + 1;
      unnumberedSeen.set(v.section, k);
      if ((unnumberedTotal.get(v.section) ?? 0) > 1) label = `${v.section} ${k}`;
    }
    return {
      id: `p${i}`,
      label,
      data: {
        title,
        reference: `${m.titleHi} · ${label}`,
        sanskrit: v.text,
        transliteration: iast[i],
        hindi: hindi[i],
        translation: english[i] ?? '',
        url,
      },
    };
  });
}
