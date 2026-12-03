/**
 * Builds public/data/scriptures-full/kalkipuran.json from the cleaned
 * Wikisource text in data/sources-local/kalkipuran-wikisource.json.
 *
 * The surviving Kalki Purana has 35 adhyayas in 3 amshas (7 + 7 + 21).
 * Chapters are numbered 1-35 in reading order; the title carries the amsha.
 *
 * Run: npx tsx scripts/import-kalkipuran.ts
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { devanagariToIast } from "../lib/deva-iast";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "data/sources-local/kalkipuran-wikisource.json");
const OUT = path.join(ROOT, "public/data/scriptures-full/kalkipuran.json");

const AMSHAS = [7, 7, 21];

interface SourceChapter {
  number: number;
  verses: string[];
}

const source = JSON.parse(fs.readFileSync(SRC, "utf8")) as { chapters: SourceChapter[] };

function amshaOf(chapter: number): { amsha: number; adhyaya: number } {
  let rest = chapter;
  for (let i = 0; i < AMSHAS.length; i++) {
    if (rest <= AMSHAS[i]) return { amsha: i + 1, adhyaya: rest };
    rest -= AMSHAS[i];
  }
  throw new Error(`chapter ${chapter} is outside the 35 adhyayas`);
}

const chapters = source.chapters.map((ch) => {
  const { amsha, adhyaya } = amshaOf(ch.number);
  return {
    number: ch.number,
    title: `Amsha ${amsha} - Adhyaya ${adhyaya}`,
    titleSanskrit: `अंश ${amsha} — अध्याय ${adhyaya}`,
    verses: ch.verses.map((sanskrit, i) => ({
      number: i + 1,
      sanskrit,
      transliteration: devanagariToIast(sanskrit),
    })),
  };
});

const previous = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : null;
const sameText =
  previous && JSON.stringify(previous.chapters) === JSON.stringify(chapters);

const book = {
  id: "kalkipuran",
  title: "Kalki Purana",
  titleSanskrit: "कल्किपुराण",
  category: "purana",
  source: {
    repo: "https://sa.wikisource.org/wiki/कल्किपुराणम्",
    license:
      "Sanskrit mula - Sanskrit Wikisource (CC BY-SA 4.0). Study marks removed and typing slips corrected against Kalkipuranam, ed. Jivananda Vidyasagara, Calcutta 1890 (public domain). Not yet proofread line by line.",
    fetchedAt: sameText ? previous.source.fetchedAt : new Date().toISOString(),
  },
  totalVerses: chapters.reduce((n, ch) => n + ch.verses.length, 0),
  totalChapters: chapters.length,
  chapters,
};

fs.writeFileSync(OUT, JSON.stringify(book));
console.log(`kalkipuran: ${book.totalChapters} chapters, ${book.totalVerses} verses`);
