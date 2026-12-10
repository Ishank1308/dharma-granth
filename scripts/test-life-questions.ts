import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { wisdomLifeStages, wisdomReferenceHref } from '../data/wisdom-life-questions';
import { courtKeywordQuestions } from '../data/wisdom-court-keywords';
import { wisdomVerseHref } from '../lib/wisdom-links';
import { restoreBackup, type BackupFile } from '../lib/backup';

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'public/data/scriptures-full');

const DEVANAGARI_DIGITS = /[\u0966-\u096F]/;
const BLOCKED_URDU_LEGAL = /(?:^|[^\u0900-\u097F])(कानून|कानूनी|जमानत|मुकदमा|मुकदमे|मुआवज़ा|मुआवजा|इनकार|हिरासत|हक़|किरायेदारी|बेदखली)(?=$|[^\u0900-\u097F])/u;

assert.equal(wisdomLifeStages.length, 6, 'Expected 6 life-stage groups.');
const totalStageQuestions = wisdomLifeStages.reduce((sum, stage) => sum + stage.questions.length, 0);
assert.ok(totalStageQuestions >= 35, `Expected at least 35 life-stage questions, got ${totalStageQuestions}.`);
assert.equal(courtKeywordQuestions.length, 30, 'Expected 30 Supreme Court keyword question groups.');

const allReferences = new Set<string>();

for (const stage of wisdomLifeStages) {
  assert.ok(stage.id.trim(), 'Stage needs an id.');
  assert.ok(stage.titleEn.trim() && stage.titleHi.trim(), `Stage ${stage.id} needs bilingual titles.`);
  assert.ok(stage.introductionEn.trim() && stage.introductionHi.trim(), `Stage ${stage.id} needs bilingual introductions.`);
  assert.ok(!DEVANAGARI_DIGITS.test(stage.titleHi + stage.introductionHi), `Stage ${stage.id} uses Devanagari numerals.`);

  for (const item of stage.questions) {
    assert.ok(item.questionEn.trim() && item.questionHi.trim(), `Life question missing bilingual prompt: ${item.questionEn}`);
    assert.ok(item.answerEn.trim() && item.answerHi.trim(), `Life question missing bilingual answer: ${item.questionEn}`);
    assert.ok(item.references.length >= 1, `Life question missing references: ${item.questionEn}`);

    const hiText = `${item.questionHi}\n${item.answerHi}`;
    assert.ok(!DEVANAGARI_DIGITS.test(hiText), `Devanagari digit in: ${item.questionEn}`);
    assert.ok(!BLOCKED_URDU_LEGAL.test(hiText), `Blocked Urdu/Persian loanword in: ${item.questionEn}`);

    for (const ref of item.references) allReferences.add(ref);
  }
}

for (const cluster of courtKeywordQuestions) {
  assert.ok(cluster.category.trim(), 'Court cluster needs a category.');
  assert.ok(cluster.codes.length >= 1, `Court cluster ${cluster.category} needs codes.`);
  assert.ok(cluster.keywords.length >= 1, `Court cluster ${cluster.category} needs keywords.`);
  assert.ok(cluster.questionEn.trim() && cluster.questionHi.trim(), `Court cluster ${cluster.category} missing question.`);
  assert.ok(cluster.explanationEn.trim() && cluster.explanationHi.trim(), `Court cluster ${cluster.category} missing explanation.`);
  assert.ok(cluster.references.length >= 1, `Court cluster ${cluster.category} missing references.`);

  const hiText = `${cluster.questionHi}\n${cluster.explanationHi}`;
  assert.ok(!DEVANAGARI_DIGITS.test(hiText), `Devanagari digit in court cluster: ${cluster.category}`);
  assert.ok(!BLOCKED_URDU_LEGAL.test(hiText), `Blocked Urdu/Persian loanword in court cluster: ${cluster.category}`);

  for (const ref of cluster.references) allReferences.add(ref);
}

for (const reference of allReferences) {
  const href = wisdomReferenceHref(reference);
  assert.notEqual(href, '/scriptures/', `Reference fell back to generic /scriptures/: ${reference}`);

  const [pathname, hash = ''] = href.split('#', 2);
  assert.ok(pathname.endsWith('/'), `Resolved href pathname lacks trailing slash: ${href}`);

  const verseMatch = pathname.match(/^\/scripture\/([^/]+)\/chapter\/(\d+)\/verse\/([^/]+)\/$/);
  const chapterMatch = pathname.match(/^\/scripture\/([^/]+)\/chapter\/(\d+)\/$/);
  const match = verseMatch ?? chapterMatch;
  assert.ok(match, `Unexpected resolved reference path shape: ${href}`);

  const scriptureId = match[1];
  const chapterNum = match[2];
  const verseNum = verseMatch ? verseMatch[3] : hash.replace(/^verse-/, '');
  assert.ok(verseNum, `Resolved reference has no verse number: ${href}`);

  const chapterFile = path.join(DATA_DIR, scriptureId, `ch-${chapterNum}.json`);
  assert.ok(fs.existsSync(chapterFile), `Missing library chapter file ${chapterFile} for "${reference}"`);

  const chapterData = JSON.parse(fs.readFileSync(chapterFile, 'utf8')).chapter as {
    verses: Array<{ number: number | string }>;
  };
  const foundVerse = chapterData.verses.some((v) => String(v.number) === String(verseNum));
  assert.ok(foundVerse, `Verse "${verseNum}" not found in ${scriptureId} chapter ${chapterNum} for "${reference}"`);
}

// Verify wisdomVerseHref always includes a trailing slash before #verse-... on non-verse-page texts.
for (const sample of [
  { scriptureId: 'manusmriti', chapterNumber: 9, verseNumber: 104 },
  { scriptureId: 'bhagavatapurana', chapterNumber: 300, verseNumber: 29 },
  { scriptureId: 'viduraniti', chapterNumber: 1, verseNumber: 32 },
  { scriptureId: 'rigveda', chapterNumber: 10, verseNumber: '10.34.13' },
]) {
  const link = wisdomVerseHref(sample);
  const [pathname, hash = ''] = link.split('#', 2);
  assert.ok(pathname.endsWith('/'), `wisdomVerseHref lacks trailing slash before # on ${link}`);
  assert.ok(hash.startsWith('verse-'), `Expected #verse- fragment on ${link}`);
}

// Verify backup VALUE_SHAPES validates dharma_manana_collection as a JSON array.
{
  const values = new Map<string, string>();
  const storage: Storage = {
    get length() { return values.size; },
    clear() { values.clear(); },
    key(i: number) { return [...values.keys()][i] ?? null; },
    getItem(k: string) { return values.get(k) ?? null; },
    removeItem(k: string) { values.delete(k); },
    setItem(k: string, v: string) { values.set(k, String(v)); },
  };
  const base: BackupFile = {
    format: 'dharma-granth-backup',
    schemaVersion: 1,
    version: 1,
    exportedAt: new Date().toISOString(),
    data: { dharma_manana_collection: JSON.stringify([{ text: 'Dharma', savedAt: '2026-12-10T00:00:00Z', url: '/scripture/bhagavadgita/' }]) },
  };
  assert.equal(restoreBackup(JSON.stringify(base), 'merge', storage), 1);
  assert.throws(() =>
    restoreBackup(JSON.stringify({ ...base, data: { dharma_manana_collection: '{"not":"an-array"}' } }), 'merge', storage),
  );
}

console.log(
  `life-questions: ${wisdomLifeStages.length} stages, ${totalStageQuestions} life questions, ${courtKeywordQuestions.length} taxonomy clusters, ${allReferences.size} unique references verified against library.`,
);
