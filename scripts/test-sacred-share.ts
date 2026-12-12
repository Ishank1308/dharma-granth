/** Run: npm run test:sacred-share */
import assert from 'node:assert/strict';
import { SACRED_MANTRAS } from '../data/mantras';
import {
  WHOLE_TEXT_MAX_LINES,
  alignEntries,
  alignMeaning,
  mantraSharePassages,
  meaningEntries,
  splitIastVerses,
  splitVerses,
  verseNumber,
} from '../lib/sacred-share';

const SECTION_WORD = /^(दोहा|सोरठा|चौपाई|छन्द|छंद)\s*[:।]?$/;
const nonEmpty = (t: string) => t.split('\n').map((l) => l.trim()).filter(Boolean);

// Verse numbers in either script.
assert.equal(verseNumber('क ।\nख ॥ 12 ॥'), '12');
assert.equal(verseNumber('क ।\nख ॥१२॥'), '12');
assert.equal(verseNumber('ka |\nkha || 3 ||'), '3');
assert.equal(verseNumber('क ।\nख ॥'), undefined);

// A savaiya's half-verse ॥ does not end the verse when the text numbers its verses (rule 4).
{
  const v = splitVerses('क ।\nख ॥\nग ।\nघ ॥ 1 ॥\nङ ।\nच ॥\nछ ।\nज ॥ 2 ॥');
  assert.deepEqual(v.map((x) => x.num), ['1', '2']);
  assert.equal(nonEmpty(v[0].text).length, 4);
}

// Dohas split at each ॥; chaupais at their numbers; section words name the verse instead of opening it.
{
  const v = splitVerses('दोहा:\nक ।\nख ॥\nग ।\nघ ॥\nचौपाई:\nङ । च ॥ 1 ॥\nछ । ज ॥ 2 ॥\nदोहा:\nझ ।\nञ ॥');
  assert.deepEqual(
    v.map((x) => [x.section, x.num ?? '']),
    [['दोहा', ''], ['दोहा', ''], ['चौपाई', '1'], ['चौपाई', '2'], ['दोहा', '']],
  );
  assert.ok(!v.some((x) => /दोहा:|चौपाई:/.test(x.text)));
}

// A heading in dandas stays with the verse below it; a title line with no danda carries on too.
{
  const v = splitVerses('ॐ शीर्षक\n\n॥ अथ ध्यानम् ॥\nक ।\nख ॥ 1 ॥\n॥ अथ मूलम् ॥\nग ।\nघ ॥ 2 ॥');
  assert.equal(v.length, 2);
  assert.ok(v[0].text.startsWith('ॐ शीर्षक\n॥ अथ ध्यानम् ॥'));
  assert.equal(v[0].section, 'ध्यान');
  assert.ok(v[1].text.startsWith('॥ अथ मूलम् ॥'));
}

// Meaning entries: numbers, short labels, continuation lines; an introduction is left out.
{
  const e = meaningEntries('An introduction to the hymn.\nदोहा 1. पहला\n1. एक\nऔर आगे\nअन्तिम दोहा. अन्त');
  assert.deepEqual(e, [
    { label: 'दोहा', num: '1', text: 'पहला' },
    { num: '1', text: 'एक और आगे' },
    { label: 'अन्तिम दोहा', num: undefined, text: 'अन्त' },
  ]);
}

// Alignment: by number; unnumbered runs only when both runs are the same length; nothing when numbers differ.
assert.deepEqual(
  alignEntries([{}, {}, { num: '1' }, { num: '2' }, {}], [{ text: 'a' }, { text: 'b' }, { num: '1', text: 'c' }, { num: '2', text: 'd' }, { text: 'e' }]),
  ['a', 'b', 'c', 'd', 'e'],
);
assert.deepEqual(
  alignEntries([{ num: '1' }, {}, {}, {}], [{ num: '1', text: 'c' }, { text: 'x' }, { text: 'y' }]),
  ['c', undefined, undefined, undefined],
);
assert.deepEqual(alignEntries([{ num: '1' }, { num: '2' }], [{ num: '2', text: 'b' }, { num: '3', text: 'c' }]), [undefined, undefined]);
assert.deepEqual(alignEntries([{ num: '1' }, { num: '2' }], []), [undefined, undefined]);

// Labels with numbers count as numbers when the verses carry them (dhyana 1-3, then 1-…), else as a run.
{
  const verses = splitVerses('॥ ध्यानम् ॥\nक ॥ 1 ॥\nख ॥ 2 ॥\n॥ अथ स्तोत्रम् ॥\nग ॥ 1 ॥');
  assert.deepEqual(alignMeaning(verses, 'ध्यान 1. a\nध्यान 2. b\n1. c'), ['a', 'b', 'c']);
  const chalisa = splitVerses('दोहा:\nक ।\nख ॥\nग ।\nघ ॥\nचौपाई:\nङ ॥ 1 ॥');
  assert.deepEqual(alignMeaning(chalisa, 'दोहा 1. a\nदोहा 2. b\n1. c'), ['a', 'b', 'c']);
}

// Every Sacred Mantra: short texts share whole; long ones share whole verses that together hold every line.
for (const m of SACRED_MANTRAS) {
  const passages = mantraSharePassages(m, 'https://dharmagranth.dev/mantras/x/');
  assert.ok(passages.length > 0, m.slug);
  assert.equal(new Set(passages.map((p) => p.id)).size, passages.length, `${m.slug}: ids repeat`);
  assert.equal(new Set(passages.map((p) => p.label)).size, passages.length, `${m.slug}: labels repeat`);
  const lines = nonEmpty(m.sanskrit);
  if (lines.length <= WHOLE_TEXT_MAX_LINES) {
    assert.equal(passages.length, 1, m.slug);
    assert.equal(passages[0].data.sanskrit, m.sanskrit.trim(), m.slug);
    continue;
  }
  assert.deepEqual(
    passages.flatMap((p) => nonEmpty(p.data.sanskrit)),
    lines.filter((l) => !SECTION_WORD.test(l)),
    `${m.slug}: verse cards drop or repeat a line`,
  );
  for (const p of passages) {
    assert.match(p.data.sanskrit, /॥\s*[\d०-९.]*\s*॥?$/, `${m.slug} ${p.label}: card ends mid-verse`);
    if (p.data.transliteration) assert.match(p.data.transliteration, /\|\|\s*[\d.]*\s*(\|\|)?$/, `${m.slug} ${p.label}`);
    // A numbered verse's meaning is the meaning entry of the same number, never a neighbour's.
    const n = verseNumber(p.data.sanskrit);
    if (n && p.data.hindi) {
      const entry = meaningEntries(m.hindiMeaning).filter((e) => e.num === n);
      assert.ok(entry.some((e) => e.text === p.data.hindi), `${m.slug} ${p.label}: Hindi meaning is not entry ${n}`);
    }
  }
  // IAST verses split the same way as the Devanagari wherever IAST is shown.
  if (passages.some((p) => p.data.transliteration)) {
    assert.equal(splitIastVerses(m.transliteration).length, passages.length, m.slug);
  }
}

// Spot checks on texts whose verses and meanings are known to line up.
{
  const chalisa = SACRED_MANTRAS.find((m) => m.slug === 'hanuman-chalisa');
  if (chalisa) {
    const p = mantraSharePassages(chalisa, 'u');
    assert.deepEqual(p.slice(0, 3).map((x) => x.label), ['दोहा 1', 'दोहा 2', 'चौपाई 1']);
    assert.ok(p.every((x) => x.data.hindi && x.data.translation), 'every Hanuman Chalisa verse has both meanings');
  }
  const gayatri = SACRED_MANTRAS.find((m) => m.slug === 'gayatri-mantra');
  if (gayatri) assert.equal(mantraSharePassages(gayatri, 'u')[0].id, 'whole');
}

console.log('sacred-share: ok');
