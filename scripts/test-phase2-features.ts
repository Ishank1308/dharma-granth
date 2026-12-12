/**
 * Phase 2 checks: phonetic key and direct citations.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { phoneticIndex } from '../lib/searchNormalizer';
import { parseDirectCitation } from '../lib/search-citation';
import { searchIndex } from '../lib/search';

assert.equal(phoneticIndex('कृष्ण'), phoneticIndex('kṛṣṇa'));
assert.equal(phoneticIndex('kṛṣṇa'), phoneticIndex('krishna'));
assert.equal(phoneticIndex('शान्ति'), phoneticIndex('śānti'));
assert.equal(phoneticIndex('śānti'), phoneticIndex('shanti'));
assert.equal(phoneticIndex('geeta'), phoneticIndex('gītā'));
assert.equal(phoneticIndex('bhoomi'), phoneticIndex('bhūmi'));
assert.equal(phoneticIndex('संसार'), phoneticIndex('सन्सार'));

const gita = parseDirectCitation('bg 2.47');
assert.ok(gita);
assert.equal(gita.href, '/scripture/bhagavadgita/chapter/2/verse/47');
assert.equal(parseDirectCitation('gita 6.16')?.href, '/scripture/bhagavadgita/chapter/6/verse/16');
assert.equal(parseDirectCitation('katha 1.3.3')?.href, '/scripture/katha/chapter/3/verse/3');

const rig = parseDirectCitation('rv 1.1.1');
assert.ok(rig);
assert.equal(rig.href, '/scripture/rigveda/chapter/1/#verse-1.1');
assert.equal(parseDirectCitation('rv 1.164.46')?.href, '/scripture/rigveda/chapter/1/#verse-164.46');
assert.equal(parseDirectCitation('rv 1.192.1'), null);
assert.equal(parseDirectCitation('rv 8.67.1'), null);

const root = path.join(process.cwd(), 'public', 'data', 'scriptures-full');
function hasVerse(id: string, chapter: number, verse: string) {
  const json = JSON.parse(fs.readFileSync(path.join(root, id, `ch-${chapter}.json`), 'utf8')) as {
    chapter?: { verses?: Array<{ number?: number | string }> };
  };
  return json.chapter?.verses?.some((v) => String(v.number) === verse) ?? false;
}
assert.equal(hasVerse('bhagavadgita', 2, '47'), true);
assert.equal(hasVerse('bhagavadgita', 6, '16'), true);
assert.equal(hasVerse('katha', 3, '3'), true);
assert.equal(hasVerse('rigveda', 1, '1.1'), true);
assert.equal(hasVerse('rigveda', 1, '164.46'), true);

const top = searchIndex('bg 2.47').results[0];
assert.equal(top?.href, '/scripture/bhagavadgita/chapter/2/verse/47');
assert.equal(searchIndex('katha 1.3.3').results[0]?.href, '/scripture/katha/chapter/3/verse/3');
assert.equal(searchIndex('rv 1.1.1').results[0]?.href, '/scripture/rigveda/chapter/1/#verse-1.1');

console.log('phase 2 feature checks passed');
