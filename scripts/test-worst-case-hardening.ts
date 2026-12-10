import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import {
  levenshteinDistance,
  normalizeDevanagari,
  normalizeForSearch,
} from '../lib/normalize-search';
import {
  contentTokens,
  loadVerseIndex,
  searchVerses,
  type VerseIndexFile,
} from '../lib/search-verse-index';
import { searchIndex } from '../lib/search';
import { loadCoreIndex, searchCoreIndex } from '../lib/search-core';
import { getTypeaheadSuggestion, getTypeaheadSuggestions } from '../lib/search-typeahead';
import { safeTime, sortByDescTime } from '../lib/study/storage';
import { PRESET_LOCATIONS, calculateEducationalPanchang } from '../lib/panchang';
import {
  collapsePassages,
  findMeaningTemplates,
  findTemplateFields,
  type PassageVerse,
  type TemplateItem,
} from './lib/template-text';

function classicLevenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const val = Math.min(row[j] + 1, prev + 1, row[j - 1] + cost);
      row[j - 1] = prev;
      prev = val;
    }
    row[b.length] = prev;
  }
  return row[b.length];
}

// Deterministic PRNG so test runs are reproducible
let seed = 0x5f3759df;
function randInt(max: number): number {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed % max;
}

const ALPHABET = 'abcdxyzकर्मधर्म01';
function randStr(len: number): string {
  let s = '';
  for (let i = 0; i < len; i++) {
    s += ALPHABET[randInt(ALPHABET.length)];
  }
  return s;
}

console.log('1. Testing levenshteinDistance exactness vs classic DP across 250+ pairs...');
const edgePairs: Array<[string, string]> = [
  ['', ''],
  ['', 'abc'],
  ['abc', ''],
  ['a', 'a'],
  ['a', 'b'],
  ['ab', 'ba'],
  ['kitten', 'sitting'],
  ['flaw', 'lawn'],
  ['bhagavad', 'bhagwat'],
  ['karmanye', 'karmanya'],
  ['dharma', 'dharma'],
  ['धर्म', 'कर्म'],
  ['abcdefghij', 'abcdefghik'],
  ['abcdefghij', 'bcdefghijk'],
  ['aaaaabbbbb', 'aaaaaccccc'],
];

for (let i = 0; i < 240; i++) {
  const lenA = randInt(28);
  const lenB = randInt(28);
  const a = randStr(lenA);
  // Mix truly random pairs and near-edit mutations
  if (i % 2 === 0) {
    edgePairs.push([a, randStr(lenB)]);
  } else {
    const arr = a.split('');
    const edits = randInt(5);
    for (let e = 0; e < edits; e++) {
      const op = randInt(3);
      const pos = arr.length ? randInt(arr.length) : 0;
      if (op === 0 && arr.length > 0) arr[pos] = ALPHABET[randInt(ALPHABET.length)];
      else if (op === 1 && arr.length > 0) arr.splice(pos, 1);
      else arr.splice(pos, 0, ALPHABET[randInt(ALPHABET.length)]);
    }
    edgePairs.push([a, arr.join('')]);
  }
}

for (const [a, b] of edgePairs) {
  const expected = classicLevenshtein(a, b);
  assert.equal(levenshteinDistance(a, b), expected, `2-arg mismatch for "${a}" vs "${b}"`);
  for (const k of [0, 1, 2, 3, 5, 10]) {
    const got = levenshteinDistance(a, b, k);
    if (expected <= k) {
      assert.equal(got, expected, `3-arg (k=${k}) mismatch for "${a}" vs "${b}": expected ${expected}, got ${got}`);
    } else {
      assert.ok(got > k, `3-arg (k=${k}) should exceed k for "${a}" vs "${b}": expected > ${k}, got ${got}`);
      assert.equal(got, k + 1, `3-arg (k=${k}) should return k+1=${k + 1} for "${a}" vs "${b}", got ${got}`);
    }
  }
}

console.log('2. Testing levenshteinDistance 20,000-char adversarial latency (<10ms)...');
const advA = 'karmanyevadhikaraste'.repeat(1000);
const advB = 'karmanyevadhikaraste'.repeat(999) + 'x'.repeat(20);
const advDiff = 'z'.repeat(20000);

const tLevStart = performance.now();
const d2Bound = levenshteinDistance(advA, advB, 2);
const d2Unbound = levenshteinDistance(advA, advDiff);
const d2Same = levenshteinDistance(advA, advA, 2);
const tLevMs = performance.now() - tLevStart;
assert.equal(d2Bound, 3);
assert.equal(d2Same, 0);
assert.equal(d2Unbound, 256);
assert.ok(tLevMs < 10, `Adversarial levenshteinDistance took ${tLevMs.toFixed(2)}ms (expected <10ms)`);
console.log(`   levenshteinDistance adversarial suite: ${tLevMs.toFixed(2)}ms (all ${edgePairs.length} pairs x 7 checks passed)`);

console.log('3. Testing normalizeForSearch ASCII fast-path and Devanagari digit conversion...');
assert.equal(normalizeForSearch('  karma   yoga  2  '), 'karma yoga 2');
assert.equal(normalizeForSearch('Bhagavad Gītā २.४७'), 'bhagavad gita 2 47');
assert.equal(normalizeDevanagari('गीता २.४७ ॥'), 'गीता 2 47');
assert.equal(contentTokens('the '.repeat(100) + 'karma').length, 0);
assert.equal(contentTokens(Array.from({ length: 40 }, (_, i) => `word${i}`).join(' ')).length, 16);

console.log('4. Building 30,000-row synthetic VerseIndexFile and CoreIndexFile...');
const syntheticRows: VerseIndexFile['rows'] = [];
// Anchor verses for exact functional verification across all match paths
syntheticRows.push(
  [0, 2, '47', 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन', 'karmaṇy-evādhikāras te mā phaleṣu kadācana', 'तेरा कर्म करने में ही अधिकार है फल में नहीं', 'You have a right to perform your prescribed duty only', 'Nishkama karma explanation about selfless action and equanimity.', 0],
  [0, 4, '7', 'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत', 'yadā yadā hi dharmasya glānir bhavati bhārata', 'जब जब धर्म की हानि होती है तब तब अवतार होता है', 'Whenever there is a decline of righteousness O Bharata', 'Avatara doctrine explanation on restoring cosmic order.', 0],
  [1, 1, '1', 'ईशावास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्', 'īśāvāsyam idaṁ sarvaṁ yat kiñca jagatyāṁ jagat', 'यह सम्पूर्ण जगत ईश्वर से व्याप्त है', 'All this whatever moves in this universe is pervaded by the Lord', 'Isha Upanishad opening mantra about divine immanence and non-covetousness.', 0],
  [0, 6, '16', 'नात्यश्नतस्तु योगोऽस्ति न चैकान्तमनश्नतः', 'nātyaśnatas tu yogo asti na caikāntam anaśnataḥ', 'अति भोजन करने वाले का योग सिद्ध नहीं होता', 'Yoga is not for one who eats too much or fasts too much', 'Moderation in diet, sleep, and effort is essential for meditation.', 0],
  [0, 18, '66', 'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज', 'sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ', 'सम्पूर्ण धर्मों को त्यागकर केवल मेरी शरण में आ जा', 'Abandon all varieties of dharma and simply surrender unto Me alone', 'Ultimate surrender verse concluding the Bhagavad Gita teaching.', 0],
);

for (let i = syntheticRows.length; i < 30000; i++) {
  const ch = (i % 18) + 1;
  const v = String((i % 100) + 1);
  syntheticRows.push([
    i % 2,
    ch,
    v,
    `श्लोकः ${i} न हि ज्ञानेन सदृशं पवित्रमिह विद्यते`,
    `shlokah ${i} na hi jnanena sadrsam pavitram iha vidyate`,
    `श्लोक संख्या ${i} ज्ञान के समान पवित्र कुछ भी नहीं है`,
    `Synthetic verse ${i} teaching wisdom clarity and steadiness of mind`,
    `Commentary note ${i} discussing philosophical discrimination and daily practice.`,
    0,
  ]);
}

const tLoadStart = performance.now();
loadVerseIndex({
  v: 1,
  scriptures: ['bhagavadgita', 'ishavasya'],
  rows: syntheticRows,
});
const tLoadMs = performance.now() - tLoadStart;
console.log(`   loadVerseIndex (30,000 rows): ${tLoadMs.toFixed(2)}ms`);

loadCoreIndex({
  v: 1,
  scriptures: [
    ['bhagavadgita', 'Bhagavad Gita', 'भगवद्गीता', '/scripture/bhagavadgita/'],
    ['ishavasya', 'Isha Upanishad', 'ईशावास्योपनिषद्', '/scripture/ishavasya/'],
  ],
  chapters: [
    ['bhagavadgita', 2, 'Sankhya Yoga', 'सांख्ययोग'],
    ['ishavasya', 1, 'Isha Upanishad', 'ईशावास्योपनिषद्'],
  ],
  pathways: [['gita-on-fear', 'Gita on Fear', 'भय निवारण']],
  topics: [['stress-and-worry', 'Stress and Worry', 'तनाव और चिंता']],
  verses: [['bhagavadgita', 2, '47', 'Bhagavad Gita 2.47', '/scripture/bhagavadgita/chapter/2/verse/47/']],
});

console.log('5. Verifying exact matches across all search modes on 30,000 rows...');
const devVerseHits = searchVerses('कर्मण्येवाधिकारस्ते');
assert.ok(devVerseHits.some((h) => h.entry.chapter === 2 && h.entry.verse === '47' && h.kind === 'sanskrit'), 'Sanskrit verse match');

const hiVerseHits = searchVerses('ईश्वर से व्याप्त');
assert.ok(hiVerseHits.some((h) => h.entry.scriptureId === 'ishavasya' && h.kind === 'hindi'), 'Hindi verse match');

const enVerseHits = searchVerses('prescribed duty');
assert.ok(enVerseHits.some((h) => h.entry.chapter === 2 && h.entry.verse === '47' && h.kind === 'english'), 'English verse match');

const romanVerseHits = searchVerses('karmanye vadhikaraste');
assert.ok(romanVerseHits.some((h) => h.entry.chapter === 2 && h.entry.verse === '47' && h.kind === 'roman'), 'Roman verse match');

// Fuzzy match: short romanKey (<= 2 * romanQ) and long romanKey (> 2 * romanQ)
const fuzzyShortHits = searchVerses('karmanyevadhikarastemaphalesukadazana', { fuzzy: true });
assert.ok(fuzzyShortHits.some((h) => h.entry.chapter === 2 && h.entry.verse === '47' && h.kind === 'fuzzy'), 'Fuzzy short romanKey match');

const fuzzyLongHits = searchVerses('sarvadharmanpartiyajya', { fuzzy: true });
assert.ok(fuzzyLongHits.some((h) => h.entry.chapter === 18 && h.entry.verse === '66' && h.kind === 'fuzzy'), 'Fuzzy long romanKey windowed match');

const typoIdx = searchIndex('bhagvat');
assert.ok(typoIdx.totalMatches > 0 && typoIdx.results.some((r) => r.href.includes('bhagavadgita')), 'searchIndex typo fallback works');

console.log('6. Running worst-case paste bombs, \\tv repeats, stopword bombs, and 30k fuzzy scans (<500ms each)...');
const pasteBombAscii = 'karma yoga meditation bhagavad gita wisdom '.repeat(625); // 25,000+ chars
const pasteBombDev = 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन '.repeat(720); // 25,000+ chars
const tvRepeatBomb = '\tv'.repeat(10000); // 20,000 chars
const stopwordBomb = 'the and of in to for is on verse shloka chapter '.repeat(300);

const scenarios: Array<[string, () => void]> = [
  ['searchVerses 25k ASCII bomb', () => {
    const hits = searchVerses(pasteBombAscii);
    assert.ok(Array.isArray(hits));
  }],
  ['searchVerses 25k Devanagari bomb', () => {
    const hits = searchVerses(pasteBombDev);
    assert.ok(Array.isArray(hits));
  }],
  ['searchVerses \\tv x10,000 bomb', () => {
    const hits = searchVerses(tvRepeatBomb, { fuzzy: true });
    assert.ok(Array.isArray(hits));
  }],
  ['searchVerses stopword bomb', () => {
    const hits = searchVerses(stopwordBomb, { fuzzy: true });
    assert.equal(hits.length, 0);
  }],
  ['searchVerses 30k fuzzy worst-case scan (warmed)', () => {
    // First warm grams/keys then measure repeated keystroke worst case
    searchVerses('zzzzxxxxqqqqwwww', { fuzzy: true });
    const t0 = performance.now();
    const hits = searchVerses('qqqqwwwwzzzzxxxx', { fuzzy: true });
    const dt = performance.now() - t0;
    assert.equal(hits.length, 0);
    assert.ok(dt < 500, `Warmed 30k fuzzy scan took ${dt.toFixed(2)}ms`);
  }],
  ['searchIndex 25k ASCII bomb', () => {
    const res = searchIndex(pasteBombAscii);
    assert.ok(Array.isArray(res.results));
  }],
  ['searchIndex 25k Devanagari bomb', () => {
    const res = searchIndex(pasteBombDev);
    assert.ok(Array.isArray(res.results));
  }],
  ['searchIndex \\tv x10,000 bomb', () => {
    const res = searchIndex(tvRepeatBomb);
    assert.ok(Array.isArray(res.results));
  }],
  ['searchIndex stopword bomb', () => {
    const res = searchIndex(stopwordBomb);
    assert.ok(Array.isArray(res.results));
  }],
  ['searchCoreIndex 25k ASCII bomb', () => {
    const res = searchCoreIndex(pasteBombAscii);
    assert.ok(Array.isArray(res));
  }],
  ['searchCoreIndex \\tv x10,000 bomb', () => {
    const res = searchCoreIndex(tvRepeatBomb);
    assert.ok(Array.isArray(res));
  }],
  ['getTypeaheadSuggestions 25k ASCII bomb', () => {
    const res = getTypeaheadSuggestions(pasteBombAscii);
    assert.ok(Array.isArray(res));
    assert.equal(getTypeaheadSuggestion('bg 2.47')?.directHref, '/scripture/bhagavadgita/chapter/2/verse/47/');
  }],
  ['getTypeaheadSuggestions \\tv x10,000 bomb', () => {
    const res = getTypeaheadSuggestions(tvRepeatBomb);
    assert.ok(Array.isArray(res));
  }],
  ['getTypeaheadSuggestions stopword bomb', () => {
    const res = getTypeaheadSuggestions(stopwordBomb);
    assert.ok(Array.isArray(res));
  }],
];

for (const [label, fn] of scenarios) {
  const start = performance.now();
  fn();
  const ms = performance.now() - start;
  assert.ok(ms < 500, `${label} took ${ms.toFixed(2)}ms (budget < 500ms)`);
  console.log(`   PASS ${label}: ${ms.toFixed(2)}ms`);
}

console.log('7. Track 2 (lib/study/storage.ts): safeTime & sortByDescTime malformed-date safety...');
assert.equal(safeTime(undefined), 0);
assert.equal(safeTime(''), 0);
assert.equal(safeTime('not-a-date'), 0);
assert.equal(Number.isNaN(safeTime('invalid-iso')), false);
assert.equal(safeTime('2026-10-10T12:00:00.000Z'), Date.parse('2026-10-10T12:00:00.000Z'));

const mixedTimestamps = [
  { id: 'bad-1', updatedAt: 'not-a-date' },
  { id: 'older', updatedAt: '2025-01-01T00:00:00.000Z' },
  { id: 'missing', updatedAt: undefined },
  { id: 'newest', updatedAt: '2026-12-01T10:00:00.000Z' },
  { id: 'epoch', updatedAt: '1970-01-01T00:00:00.000Z' },
  { id: 'empty', updatedAt: '' },
  { id: 'mid', updatedAt: '2026-06-15T08:30:00.000Z' },
];
const snapshotOrder = mixedTimestamps.map((x) => x.id);
const sortedItems = sortByDescTime(mixedTimestamps, (x) => x.updatedAt);
assert.deepEqual(mixedTimestamps.map((x) => x.id), snapshotOrder, 'sortByDescTime must not mutate input array');
assert.deepEqual(sortedItems.slice(0, 3).map((x) => x.id), ['newest', 'mid', 'older']);
const trailingIds = new Set(sortedItems.slice(3).map((x) => x.id));
assert.deepEqual(trailingIds, new Set(['bad-1', 'missing', 'epoch', 'empty']));
console.log('   PASS Track 2 safeTime & sortByDescTime deterministic checks');

console.log('8. Track 3 (lib/panchang.ts): invalid Date, 365-day sweep, and 256-entry LRU cache...');
const invalidPanchang = calculateEducationalPanchang(new Date('invalid-date'));
assert.ok(invalidPanchang.isoDate && !invalidPanchang.isoDate.includes('NaN'), `isoDate must not contain NaN, got ${invalidPanchang.isoDate}`);
assert.ok(invalidPanchang.tithi.number >= 1 && invalidPanchang.tithi.number <= 30);
assert.ok(invalidPanchang.nakshatra.index >= 0 && invalidPanchang.nakshatra.index <= 26);

const varanasi = PRESET_LOCATIONS[0];
const delhi = PRESET_LOCATIONS[1] ?? PRESET_LOCATIONS[0];
const tSweepStart = performance.now();
for (let d = 0; d < 365; d++) {
  const dt = new Date(2026, 0, 1 + d, 12, 0, 0);
  const p = calculateEducationalPanchang(dt, varanasi);
  assert.ok(p.tithi.number >= 1 && p.tithi.number <= 30);
  assert.ok(p.nakshatra.index >= 0 && p.nakshatra.index <= 26);
}
const tSweepMs = performance.now() - tSweepStart;
assert.ok(tSweepMs < 500, `365-day Panchang sweep took ${tSweepMs.toFixed(2)}ms (budget < 500ms)`);

const tLruStart = performance.now();
for (let d = 0; d < 300; d++) {
  calculateEducationalPanchang(new Date(2027, 0, 1 + d, 12, 0, 0), varanasi);
}
// Repeat the last 200 days (within 256-entry LRU window) with different Date/Location refs
for (let d = 100; d < 300; d++) {
  const reqDate = new Date(2027, 0, 1 + d, 9, 15, 0);
  const hit = calculateEducationalPanchang(reqDate, delhi);
  assert.equal(hit.date, reqDate);
  assert.equal(hit.location, delhi);
  const hitVaranasi = calculateEducationalPanchang(reqDate, varanasi);
  assert.equal(hitVaranasi.date, reqDate);
  assert.equal(hitVaranasi.location, varanasi);
}
const tLruMs = performance.now() - tLruStart;
assert.ok(tLruMs < 500, `Panchang 300-day + 200-hit LRU sweep took ${tLruMs.toFixed(2)}ms (budget < 500ms)`);
console.log(`   PASS Panchang 365d=${tSweepMs.toFixed(2)}ms, 300d+200hits LRU=${tLruMs.toFixed(2)}ms`);

console.log('9. Track 3 (scripts/lib/template-text.ts): 70,000-verse single-chapter stack safety (<500ms)...');
const DEV_CONSONANTS = 'कखगघचछजझटठडढतथदधनपफबभमयरलवशषसह';
function distinctSanskrit(idx: number): string {
  let x = ((idx + 1) * 2654435761) >>> 0;
  let out = '';
  for (let k = 0; k < 12; k++) {
    out += DEV_CONSONANTS[x % DEV_CONSONANTS.length];
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
  }
  return out;
}

const SEVENTY_K = 70000;
const templateItems70k: TemplateItem[] = new Array(SEVENTY_K);
const passageVerses70k: PassageVerse[] = new Array(SEVENTY_K);
const sharedMeaning = 'यह सम्पूर्ण श्लोक केवल उदाहरण के लिए एक समान अनुवाद और विस्तृत व्याख्या प्रस्तुत करता है।';

for (let i = 0; i < SEVENTY_K; i++) {
  const sk = distinctSanskrit(i);
  templateItems70k[i] = {
    key: `1:${i + 1}`,
    sanskrit: sk,
    fields: { hindi: sharedMeaning },
  };
  passageVerses70k[i] = {
    number: i + 1,
    sanskrit: sk,
    hindi: sharedMeaning,
  };
}

const tMeaningStart = performance.now();
const meaningFlagged = findMeaningTemplates(templateItems70k);
const tMeaningMs = performance.now() - tMeaningStart;
assert.equal(meaningFlagged.size, SEVENTY_K, `Expected ${SEVENTY_K} flagged meaning fields, got ${meaningFlagged.size}`);
assert.ok(tMeaningMs < 500, `findMeaningTemplates(70k) took ${tMeaningMs.toFixed(2)}ms (budget < 500ms)`);

const tFieldsStart = performance.now();
const fieldsFlagged = findTemplateFields(templateItems70k);
const tFieldsMs = performance.now() - tFieldsStart;
assert.equal(fieldsFlagged.size, SEVENTY_K, `Expected ${SEVENTY_K} flagged template fields, got ${fieldsFlagged.size}`);
assert.ok(tFieldsMs < 500, `findTemplateFields(70k) took ${tFieldsMs.toFixed(2)}ms (budget < 500ms)`);

const tCollapseStart = performance.now();
const collapsedCount = collapsePassages(passageVerses70k, 'hindi');
const tCollapseMs = performance.now() - tCollapseStart;
assert.equal(collapsedCount, 0);
assert.ok(tCollapseMs < 500, `collapsePassages(70k) took ${tCollapseMs.toFixed(2)}ms (budget < 500ms)`);

console.log(`   PASS template-text 70k: findMeaningTemplates=${tMeaningMs.toFixed(2)}ms, findTemplateFields=${tFieldsMs.toFixed(2)}ms, collapsePassages=${tCollapseMs.toFixed(2)}ms`);

console.log('✅ All worst-case hardening tests passed.');
