// Chapter names for chapters whose title is only a number ("Adhyaya 232", "Book 1 - Adhyaya 35").
//
// Most Purana texts in the library close each chapter with a colophon that names it:
//   इति श्रीमार्कण्डेयपुराणे … पार्वणश्राद्धकल्पो नाम एकत्रिंशो ऽध्यायः
// The name is the word before नाम. In many books the colophon was split into the first verse of the
// NEXT chapter, so a colophon at the start of chapter N names chapter N-1. The Agni Purana instead opens
// each chapter with its heading (मत्स्यावतारवर्णनं अग्निर् उवाच …). Checked by hand: the ordinal in each
// sampled colophon matches the printed adhyaya of the chapter it was given to.
//
// The text itself is not changed: data/chapter-names.json only adds a name, shown under the chapter
// heading and used in its <title> (lib/chapter-names.ts). Rerun after the scripture data changes:
//   npm run derive:chapter-names
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DATA = resolve(ROOT, 'public/data/scriptures-full');
const OUT = resolve(ROOT, 'data/chapter-names.json');

const GENERIC = /^(?:Book\s*\d+\s*-\s*)?(?:Adhyaya|Chapter|अध्याय)\s*\d+$/i;
const DEV = /^[ऀ-ॿ]+$/;
const COLOPHON = /इति\s*श्री[\s\S]{0,260}?(?:ध्यायाः|ध्यायः|ध्याय(?=\s|$))/g;
// "X नाम <ordinal>" or "Xर्नाम<ordinal>": नाम as its own word, followed by the ordinal.
const NAME = /(\S+?)(र्)?\s*नाम(?=\s|ा|ै|े|ो)/g;
// Words that say only "description", "story" and so on: joined to the word before them.
const WEAK = new Set(['वर्णनं', 'वर्णनम्', 'वर्णनः', 'कथनं', 'कथनम्', 'कथनः', 'माहात्म्यं', 'माहात्म्यम्', 'आख्यानं', 'आख्यानम्', 'विधिः', 'निरूपणं', 'निरूपणम्', 'वृत्तान्तः', 'चरितं', 'चरितम्', 'प्रशंसा', 'फलम्', 'फलं']);
// Words that place the chapter in the book (…पुराणे, …खण्डे, …पादे) rather than name it.
const STRUCTURAL = /(पुराणे|खण्डे|पादे|भागे|संहितायां|माहात्म्ये|प्रोक्ते|सहस्र्यां|उपाख्याने|संवादे|प्रकरणे|पर्वणि|ध्याये|^श्री\S*)$/;

// Undo the sandhi the colophon puts on the name: पूजाविधिर् नाम → पूजाविधिः, उमास्वयंवरो नाम → उमास्वयंवरः,
// and an elided initial अ after the preceding ो (…ो ऽग्निपुराण… → अग्निपुराण…).
const clean = (word) =>
  word
    .replace(/^[\s\-_*#॥।|:]+|[\s\-_*#॥।|:]+$/g, '')
    .replace(/^ऽ/, 'अ')
    .replace(/र्$/, 'ः')
    .replace(/ो$/, 'ः');

function namesInColophons(text) {
  const names = [];
  for (const [colophon] of text.matchAll(COLOPHON)) {
    const hits = [...colophon.matchAll(NAME)];
    const hit = hits.at(-1);
    if (!hit) continue;
    const before = colophon.slice(0, hit.index).split(/\s+/).filter(Boolean);
    let name = clean(hit[1] + (hit[2] ?? ''));
    const prev = before.at(-1);
    if (WEAK.has(name) && prev && DEV.test(prev) && !STRUCTURAL.test(prev)) name = prev + name;
    if (STRUCTURAL.test(name) || !DEV.test(name) || name.length < 4 || name.length > 45 || WEAK.has(name)) continue;
    names.push(name);
  }
  return names;
}

const result = {};
let total = 0;
for (const file of readdirSync(DATA).filter((f) => f.endsWith('.json')).sort()) {
  const id = file.slice(0, -5);
  let book;
  try {
    book = JSON.parse(readFileSync(resolve(DATA, file), 'utf8'));
  } catch {
    continue;
  }
  const chapters = book.chapters ?? [];
  const numbered = chapters.filter((c) => GENERIC.test(String(c.title ?? '').trim()) && !c.titleSanskrit);
  if (!numbered.length) continue;
  const names = new Map();
  chapters.forEach((chapter, i) => {
    const verses = chapter.verses ?? [];
    if (!verses.length) return;
    const first = verses[0].sanskrit ?? '';
    const last = verses.at(-1).sanskrit ?? '';
    if (i > 0 && /^[#॥\s*]*इति\s/.test(first)) {
      const [name] = namesInColophons(first.slice(0, 420));
      if (name && !names.has(chapters[i - 1].number)) names.set(chapters[i - 1].number, name);
    }
    const atEnd = namesInColophons(last.slice(-420)).at(-1);
    if (atEnd && !names.has(chapter.number)) names.set(chapter.number, atEnd);
    if (id === 'agnipuran' && !names.has(chapter.number)) {
      const heading = first.match(/^\s*(\S+?)\s/)?.[1];
      if (heading && DEV.test(heading) && heading.length >= 4) names.set(chapter.number, clean(heading));
    }
  });
  const named = {};
  for (const chapter of numbered) if (names.has(chapter.number)) named[chapter.number] = names.get(chapter.number);
  if (Object.keys(named).length) {
    result[id] = named;
    total += Object.keys(named).length;
  }
}
writeFileSync(OUT, `${JSON.stringify(result, null, 1)}\n`);
console.log(`✓ ${total} chapter names in data/chapter-names.json`);
