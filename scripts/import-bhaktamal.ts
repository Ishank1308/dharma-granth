/**
 * Builds public/data/scriptures-full/bhaktamal.json from the transcription in
 * data/sources-local/bhaktamal.json.
 *
 * Shri Bhaktamal of Nabhadas: the 214 verses of the mool (Braj), typed from the
 * page images of the 1914 Lucknow edition with Rooplakla's Bhaktisudhasvad tilak.
 * The edition's own division is kept: purvardha (verses 1-27) and uttarardha
 * (verses 28-214), with the edition's verse numbers, so chapter 2 starts at 28.
 *
 * Only spacing is normalised here: one space before each danda and before the
 * closing verse number. Each printed line becomes a line of the verse.
 *
 * Run: npx tsx scripts/import-bhaktamal.ts
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { devanagariToIast } from "../lib/deva-iast";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "data/sources-local/bhaktamal.json");
const OUT = path.join(ROOT, "public/data/scriptures-full/bhaktamal.json");

interface SourceVerse {
  number: number;
  metre: string;
  page: string;
  lines: string[];
}
interface SourceChapter {
  number: number;
  title: string;
  titleSanskrit: string;
  verses: SourceVerse[];
}

const source = JSON.parse(fs.readFileSync(SRC, "utf8")) as { chapters: SourceChapter[] };

const DEVANAGARI_DIGITS = "०१२३४५६७८९";
const toDevanagari = (n: number) => String(n).replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)]);

function spaceDandas(line: string): string {
  return line
    .replace(/\s*([।॥])/g, " $1")
    .replace(/\s+/g, " ")
    .trim();
}

function verseText(v: SourceVerse): string {
  const lines = [...v.lines];
  const last = lines.length - 1;
  const closing = lines[last].match(/^(.*?)\s*॥([०-९]+)॥\s*$/);
  if (!closing) throw new Error(`verse ${v.number}: no closing verse number`);
  if (closing[2] !== toDevanagari(v.number)) {
    throw new Error(`verse ${v.number}: closes with ॥${closing[2]}॥`);
  }
  lines[last] = `${spaceDandas(closing[1])} ॥${closing[2]}॥`;
  for (let i = 0; i < last; i++) lines[i] = spaceDandas(lines[i]);
  return lines.join("\n");
}

let expected = 1;
const chapters = source.chapters.map((ch) => ({
  number: ch.number,
  title: ch.title,
  titleSanskrit: ch.titleSanskrit,
  verses: ch.verses.map((v) => {
    if (v.number !== expected) throw new Error(`expected verse ${expected}, found ${v.number}`);
    expected++;
    const sanskrit = verseText(v);
    return { number: v.number, sanskrit, transliteration: devanagariToIast(sanskrit) };
  }),
}));

const previous = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : null;
const sameText =
  previous && JSON.stringify(previous.chapters) === JSON.stringify(chapters);

const book = {
  id: "bhaktamal",
  title: "Shri Bhaktamal",
  titleSanskrit: "श्रीभक्तमाल",
  category: "stotra",
  source: {
    repo: "https://hi.wikisource.org/wiki/विषयसूची:श्रीभक्तमाल.pdf",
    license:
      "Braj mool of Nabhadas, typed from the page images of Shri Bhaktamal with the Bhaktisudhasvad tilak of Sitaramsharan Bhagwan Prasad Rooplakla, Lucknow 1914 (public domain), scanned on Wikimedia Commons. The unproofread Hindi Wikisource OCR (CC BY-SA 4.0) was used only as an aid. The tika, tilak and footnotes are not reproduced. Not yet proofread by a second reader.",
    fetchedAt: sameText ? previous.source.fetchedAt : new Date().toISOString(),
  },
  totalVerses: chapters.reduce((n, ch) => n + ch.verses.length, 0),
  totalChapters: chapters.length,
  chapters,
};

fs.writeFileSync(OUT, JSON.stringify(book));
console.log(`bhaktamal: ${book.totalChapters} chapters, ${book.totalVerses} verses`);
