/** Phase 6: the citation and phonetic queries the search box must resolve. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseDirectCitation } from '../lib/search-citation';
import { normalizePhonetic } from '../lib/searchNormalizer';
import { loadCoreIndex, searchCoreIndex } from '../lib/search-core';

const GITA_247 = '/scripture/bhagavadgita/chapter/2/verse/47/';
for (const q of ['Gita 2.47', 'Bhagavad Gita 2.47', 'bg 2.47', 'गीता २.४७', 'गीता 2.47']) {
  assert.equal(parseDirectCitation(q)?.href, GITA_247, `citation: ${q}`);
}
assert.equal(parseDirectCitation('katha 1.3.3')?.href, '/scripture/katha/chapter/3/verse/3/');
assert.ok(parseDirectCitation('rv 1.1.1'), 'rv 1.1.1 resolves');

// Compare citation bounds with the published corpus, including every hymn's last verse.
const rigveda = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/data/scriptures-full/rigveda.json'), 'utf8')) as {
  chapters: Array<{ number: number; verses: Array<{ number: string }> }>;
};
for (const chapter of rigveda.chapters) {
  const ends = new Map<string, number>();
  for (const verse of chapter.verses) {
    const ref = `rv ${chapter.number}.${verse.number}`;
    assert.equal(parseDirectCitation(ref)?.href, `/scripture/rigveda/chapter/${chapter.number}/#verse-${verse.number}`, ref);
    const [hymn, rik] = verse.number.split('.');
    ends.set(hymn, Math.max(ends.get(hymn) ?? 0, Number(rik)));
  }
  for (const [hymn, last] of ends) {
    const ref = `rv ${chapter.number}.${hymn}.${last + 1}`;
    assert.equal(parseDirectCitation(ref), null, `unpublished verse: ${ref}`);
  }
}
for (const ref of ['rv 1.1.999', 'rv 1.1.0', 'rv 1.0.1', 'rv 1.192.1', 'rv 0.1.1', 'rv 11.1.1', 'rv 8.67.1', 'rv 8.67.21']) {
  assert.equal(parseDirectCitation(ref), null, `invalid or unavailable reference: ${ref}`);
}
assert.equal(parseDirectCitation('ऋग्वेद १.१६४.४६')?.href, '/scripture/rigveda/chapter/1/#verse-164.46');
assert.equal(parseDirectCitation('rv 10.129.1')?.href, '/scripture/rigveda/chapter/10/#verse-129.1');

loadCoreIndex({
  v: 1,
  scriptures: [['bhagavatapurana', 'Bhagavata Purana', 'भागवत पुराण', '/scripture/bhagavatapurana/']],
  chapters: [['bhagavatapurana', 247, 'Chapter 247', 'अध्याय 247']],
  pathways: [], topics: [], verses: [],
});
assert.equal(searchCoreIndex('2.47').some(({ item }) => item.group === 'chapter'), false,
  'a dotted verse query must not become chapter 247');
const chapter247 = searchCoreIndex('247').find(({ item }) => item.group === 'chapter')?.item;
assert.equal(chapter247?.href, '/scripture/bhagavatapurana/chapter/247/');
assert.equal(chapter247?.reference, 'Bhagavata Purana · Ch. 247');
assert.equal(normalizePhonetic('तत्त्वमसि'), normalizePhonetic('tattvamasi'), 'तत्त्वमसि = tattvamasi');
assert.equal(normalizePhonetic('कर्म'), normalizePhonetic('karma'), 'कर्म = karma');

const liveCore = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/search/core-index.json'), 'utf8'));
loadCoreIndex(liveCore);
const gayatri = searchCoreIndex('gayatri').find(({ item }) => item.href.includes('/mantras/'));
assert.ok(gayatri, 'searching gayatri should find gayatri mantra');
assert.equal(gayatri?.item.href, '/mantras/gayatri-mantra/');

const ekadashi = searchCoreIndex('ekadashi').find(({ item }) => item.href === '/panchang/ekadashi/');
assert.ok(ekadashi, 'searching ekadashi should direct to /panchang/ekadashi/');

const pradosh = searchCoreIndex('pradosh').find(({ item }) => item.href === '/panchang/pradosh/');
assert.ok(pradosh, 'searching pradosh should direct to /panchang/pradosh/');

const purnima = searchCoreIndex('purnima').find(({ item }) => item.href === '/panchang/purnima/');
assert.ok(purnima, 'searching purnima should direct to /panchang/purnima/');

const amavasya = searchCoreIndex('amavasya').find(({ item }) => item.href === '/panchang/amavasya/');
assert.ok(amavasya, 'searching amavasya should direct to /panchang/amavasya/');

for (const [hiTerm, expectedHref] of [
  ['एकादशी', '/panchang/ekadashi/'],
  ['प्रदोष', '/panchang/pradosh/'],
  ['पूर्णिमा', '/panchang/purnima/'],
  ['अमावस्या', '/panchang/amavasya/'],
] as const) {
  const match = searchCoreIndex(hiTerm).find(({ item }) => item.href === expectedHref);
  assert.ok(match, `searching ${hiTerm} should direct to ${expectedHref}`);
}

const chalisa = searchCoreIndex('chalisa').find(({ item }) => item.href === '/mantras/hanuman-chalisa/');
assert.ok(chalisa, 'searching chalisa should find hanuman chalisa');

const aditya = searchCoreIndex('aditya').find(({ item }) => item.href === '/mantras/aditya-hridaya-stotra/');
assert.ok(aditya, 'searching aditya should find aditya hridaya stotra');

const rohini = searchCoreIndex('rohini').find(({ item }) => item.href === '/panchang/nakshatras/rohini/');
assert.ok(rohini, 'searching rohini should direct to /panchang/nakshatras/rohini/');

const nachiketa = searchCoreIndex('nachiketa').find(({ item }) => item.href === '/characters/nachiketa/');
assert.ok(nachiketa, 'searching nachiketa should direct to /characters/nachiketa/');

const vidura = searchCoreIndex('vidura').find(({ item }) => item.href === '/characters/vidura/');
assert.ok(vidura, 'searching vidura should direct to /characters/vidura/');

const chaturthi = searchCoreIndex('chaturthi').find(({ item }) => item.href === '/panchang/tithis/chaturthi/');
assert.ok(chaturthi, 'searching chaturthi should direct to /panchang/tithis/chaturthi/');

const atharvashirsha = searchCoreIndex('atharvashirsha').find(({ item }) => item.href === '/mantras/ganapati-atharvashirsha/');
assert.ok(atharvashirsha, 'searching atharvashirsha should find ganapati atharvashirsha');

const bajrang = searchCoreIndex('bajrang').find(({ item }) => item.href === '/mantras/bajrang-baan/');
assert.ok(bajrang, 'searching bajrang should find bajrang baan');

const vyatipata = searchCoreIndex('vyatipata').find(({ item }) => item.href === '/panchang/yogas/vyatipata/');
assert.ok(vyatipata, 'searching vyatipata should direct to /panchang/yogas/vyatipata/');

const vishti = searchCoreIndex('vishti').find(({ item }) => item.href === '/panchang/karanas/vishti/');
assert.ok(vishti, 'searching vishti should direct to /panchang/karanas/vishti/');

const argala = searchCoreIndex('argala').find(({ item }) => item.href === '/mantras/argala-stotram/');
assert.ok(argala, 'searching argala should direct to /mantras/argala-stotram/');

const kavacham = searchCoreIndex('kavacham').find(({ item }) => item.href === '/mantras/devi-kavacham/');
assert.ok(kavacham, 'searching kavacham should find devi-kavacham');

const calendar = searchCoreIndex('festival calendar').find(({ item }) => item.href === '/panchang/calendar/');
assert.ok(calendar, 'searching festival calendar should direct to /panchang/calendar/');

const somavara = searchCoreIndex('somavara').find(({ item }) => item.href === '/panchang/varas/somavara/');
assert.ok(somavara, 'searching somavara should direct to /panchang/varas/somavara/');

const shanivara = searchCoreIndex('shanivara').find(({ item }) => item.href === '/panchang/varas/shanivara/');
assert.ok(shanivara, 'searching shanivara should direct to /panchang/varas/shanivara/');

const navagraha = searchCoreIndex('navagraha').find(({ item }) => item.href === '/mantras/navagraha-stotram/');
assert.ok(navagraha, 'searching navagraha should find navagraha-stotram');

const gitaJourney = searchCoreIndex('gita journey').find(({ item }) => item.href === '/learn/journeys/gita/');
assert.ok(gitaJourney, 'searching gita journey should direct to /learn/journeys/gita/');

const dakshinamurthy = searchCoreIndex('dakshinamurthy').find(({ item }) => item.href === '/mantras/dakshinamurthy-stotram/');
assert.ok(dakshinamurthy, 'searching dakshinamurthy should find dakshinamurthy-stotram');

const mahimna = searchCoreIndex('mahimna').find(({ item }) => item.href === '/mantras/shiva-mahimna-stotram/');
assert.ok(mahimna, 'searching mahimna should find shiva-mahimna-stotram');

const solarVratas = searchCoreIndex('solar vratas').find(({ item }) => item.href === '/panchang/solar-vratas/');
assert.ok(solarVratas, 'searching solar vratas should direct to /panchang/solar-vratas/');

const chhathPuja = searchCoreIndex('chhath').find(({ item }) => item.href.includes('/panchang/solar-vratas/'));
assert.ok(chhathPuja, 'searching chhath should direct to /panchang/solar-vratas/#chhath-puja');

const lalita = searchCoreIndex('lalita sahasranama').find(({ item }) => item.href === '/mantras/lalita-sahasranama/');
assert.ok(lalita, 'searching lalita sahasranama should find lalita-sahasranama');

for (const q of ['baglamukhi', 'bagalamukhi', 'baglamukhi mula mantra', 'बगलामुखी']) {
  const baglamukhi = searchCoreIndex(q).find(({ item }) => item.href === '/mantras/baglamukhi-mula-mantra/');
  assert.ok(baglamukhi, `searching ${q} should find baglamukhi-mula-mantra`);
}

const muhurta = searchCoreIndex('muhurta').find(({ item }) => item.href === '/panchang/muhurta/');
assert.ok(muhurta, 'searching muhurta should direct to /panchang/muhurta/');

const upakarma = searchCoreIndex('upakarma').find(({ item }) => item.href === '/rituals/upakarma/');
assert.ok(upakarma, 'searching upakarma should direct to /rituals/upakarma/');

const avani = searchCoreIndex('avani avittam').find(({ item }) => item.href.includes('/rituals/upakarma/'));
assert.ok(avani, 'searching avani avittam should direct to /rituals/upakarma/#regional');

// Search Console real query families (Issue #259: Devanagari, IAST, Romanized Hindi, "meaning in hindi")
for (const [query, expectedHref] of [
  ['samsara meaning in hindi', '/concepts/samsara/'],
  ['ahimsa meaning in hindi and english', '/concepts/ahimsa/'],
  ['yajna meaning in hindi', '/concepts/yajna/'],
  ['karma का अर्थ', '/concepts/karma/'],
  ['gyan', '/concepts/jnana/'],
  ['gyaan', '/concepts/jnana/'],
  ['jñāna', '/concepts/jnana/'],
] as const) {
  const hit = searchCoreIndex(query).find(({ item }) => item.href === expectedHref);
  assert.ok(hit, `query "${query}" should surface ${expectedHref}`);
}

console.log('search query checks passed');
