# Agni Purana (agnipuran) व्याख्या: chapters 201 to 214

Status: 386 new entries (keys 201:1 to 214:41), 273 high, 113 low, 0 medium. 90 carry a reviewNote that
starts with "Sensitive:" and three more (214:21 to 214:23) one that starts with "Safety:". Built on top of the
chapters 174 to 200 batch (pull request 621, commit cd91f793), which itself sits on the chapters 164 to 173 batch
(pull request 620), because all three add to `data/ai-commentary/agnipuran.json`; see
`vyakhya-agnipuran-2026-12-12c.md`.

| Chapter | Subject | Keys | Entries | High | Low | Sensitive |
|---|---|---|---|---|---|---|
| 201 | नवव्यूहार्चन (worship in a nine-part mandala) | 201:1 to 201:16 | 16 | 7 | 9 | 0 |
| 202 | पुष्पाध्याय (flowers for worship) | 202:1 to 202:23 | 23 | 16 | 7 | 1 |
| 203 | नरकस्वरूप (the hells) | 203:1 to 203:24 | 24 | 10 | 14 | 24 |
| 204 | मासोपवासव्रत (the month-long fast) | 204:1 to 204:18 | 18 | 10 | 8 | 18 |
| 205 | भीष्मपञ्चकव्रत | 205:1 to 205:9 | 9 | 4 | 5 | 3 |
| 206 | अगस्त्यार्घ्यदान | 206:1 to 206:20 | 20 | 15 | 5 | 3 |
| 207 | कौमुदव्रत | 207:1 to 207:6 | 6 | 5 | 1 | 4 |
| 208 | व्रतदानादिसमुच्चय | 208:1 to 208:13 | 13 | 12 | 1 | 0 |
| 209 | दानपरिभाषा (definitions of giving) | 209:1 to 209:63 | 63 | 39 | 24 | 18 |
| 210 | महादानानि (the great gifts) | 210:1 to 210:35 | 35 | 31 | 4 | 3 |
| 211 | नानादानानि (many kinds of gifts) | 211:1 to 211:72 | 72 | 57 | 15 | 12 |
| 212 | मेरुदानानि | 212:1 to 212:36 | 36 | 28 | 8 | 1 |
| 213 | पृथ्वीदानानि | 213:1 to 213:10 | 10 | 6 | 4 | 1 |
| 214 | मन्त्रमाहात्म्य (channels, breaths, mantra) | 214:1 to 214:41 | 41 | 33 | 8 | 2 |

## Please read before merging

This batch is heavier than the last one. Chapters 203 and 204 are sensitive throughout, and the chapters on
giving (209 to 213) repeatedly count people among gifts. A human reader should look at these entries before
they go live:

- 203:1 to 203:24: the hells and their punishments. Every entry is neutral, takes no relish in the detail,
  gives no reason the verse does not give, and says plainly that the verse is no ground for judging or harming
  anyone. No practice is drawn from a punishment. 14 of the 24 are low because the printed text does not make
  clear which offender goes to which hell.
- 204:1 to 204:18: the month-long fast. Reported only as the old vow's rule, with no method detail a reader
  could follow and no encouragement to fast; no practice is a fast or a food limit. 204:5 holds the vow's line
  "if I die in between": the entry says this is only the vow's wording, that dying in a vow is not to be held up
  as admirable, that no one should risk health or life for any vow, and it points a reader who feels drawn to
  stop eating towards a doctor or a trusted person.
- 205:7 to 205:9, 206:2, 207:1 to 207:3, 207:6: fasting, eating once a day and taking cow-products in a vow.
  Reported as the old rule, not as advice.
- 206:16, 206:20, 209:28, 209:32 to 209:40, 209:52 to 209:54, 210:5, 210:28, 211:58: recipients and givers
  ranked by varna, birth, gender or kinship. Each says it is the old text's own frame and gives no ground to
  rank anyone.
- 209:20, 209:22 to 209:24, 209:41, 211:39, 211:44, 211:45, 211:72, 212:5, 213:8: a daughter, a woman, or male
  and female slaves counted among gifts. 'दासी' and 'दास' are translated as what they were, not softened, and
  each entry says plainly that no person is property and that the verse permits nothing of the kind.
- 211:37: the gift of a 'गौरी' (taken as a young girl given in marriage; low). The entry says child marriage is
  unlawful and harmful and that the verse gives no ground for it; its practice has nothing to do with marriage.
- 211:12, 211:14, 211:20, 211:26: a branded bull, a black antelope skin, a head cut off in an image rite, flesh
  held by an image. Each says it is no instruction to harm any animal or person. In 211:20 it is not clear
  whose head is meant, and the entry says so.
- 211:27 and 210:34: promises of freedom from death and disease and of safe passage through Yama's realm.
  211:27 says the gift does not replace medical care; 210:34 says it is no ground to press a dying person or a
  family into giving.
- 214:37 and 214:39: rites the text names for killing, attraction, subjugation and driving away. The entries
  name them only, give no method and no syllable placement, and say they permit harming or controlling no one.
- 214:21 to 214:23: filling, holding and releasing the breath. Reported as the text's
  teaching, not as medical fact and not as an instruction; the reader's practice is only to notice natural
  breathing.

113 of the 386 entries are low confidence because the printed Sanskrit is corrupt or elliptical there. A low
entry says in its own Hindi which words are unclear and does not build a teaching on them. If the house rule
should be that low entries stay unpublished, they can be taken out of the `public/data/hi-commentary/agnipuran/
<chapter>-b0.json` files without touching the rest.

## How it was checked

Each chapter was drafted from the Sanskrit as printed, read with the neighbouring verses. The site's English
and Hindi for this book were not used.

A separate verifier that had not written the drafts then construed every verse from the Sanskrit and compared,
chapter by chapter. It made 163 corrections, 49 of them faults that could mislead (a guessed correction quoted
as if it were the printed text, a reading from a recalled parallel presented as certain, a reason the verse does
not give, slavery softened into "service", a rite's method spelled out, a practice that changed the breath) and
the rest wording. Confidence was lowered on 13 entries (201:15, 202:15, 202:16, 202:17, 205:6, 206:20, 209:18,
209:32, 209:37, 209:40, 209:43, 209:62, 210:33) and raised on none.

Checks run on the final files: `node scripts/check-hindi-register.mjs` prints `sentences to fix 0` for each of
the 14 staged files; 173 to 285 words each; no nukta letters, no Latin letters, no first person outside a
quoted prayer or vow; `node scripts/test-commentary-storage.mjs` passes with 105,320 published entries.

Not run here: `npx tsx scripts/check-commentary-keys.ts` and `npm run publish:commentary` (the project's
packages were not installed). The 14 files `public/data/hi-commentary/agnipuran/201-b0.json` to `214-b0.json`
are new and were written in the publisher's own format (`{ ai: true, explanation }`, compact JSON, keys
`chapter:verse` in verse order). Re-running `npm run publish:commentary` should produce the same files.

## Data problems in the site text

- The edition's footnote markers, variant-reading blocks, page numbers and chapter titles sit inside many
  verses. Each entry names what it skipped.
- Where a misprint is read as another word, the entry quotes the printed form and gives the correction as a
  reading. Corrections that came only from a parallel recalled from memory, and not checked against an edition,
  are marked as such and the entry is low (for example 206:13, 209:24, 209:25, 210:31, 211:13).
- 201:4 to 201:7: the seed-syllables are kept as printed; which group belongs to which deity is uncertain.
- 202:10 lists kushmanda among acceptable flowers and 202:15 calls it 'पैशाच'; the entries say so and do not
  reconcile them. 202:16 has printed 'भावाष्त'; both possible readings are given and neither is chosen.
- 203 ends without a colophon; 203:20 and 203:24 have only one line each.
- 209:16 to 209:18 give thirteen manvantara dates where fourteen are expected; 209:34 has half a line missing.
- 210:10 to 210:14 name nine mountains where ten are promised; the edition's own footnote says a line dropped.
- 212:4 as printed says the giver "goes to hell" and is a syllable short; the entry quotes the printed text and
  offers 'न नरकं' only as a proposed reading. The chapter's month list has no Jyeshtha (noted at 212:6).
- 214:4 prints nine names for ten channels.

## Low confidence, by chapter

The reason for each is in its reviewNote in `data/ai-commentary/agnipuran.json`.

- 201: 1, 2, 3, 4, 5, 6, 7, 8, 15
- 202: 6, 10, 12, 15, 16, 17, 23
- 203: 1, 6, 7, 9, 10, 14, 15, 18, 19, 20, 21, 22, 23, 24
- 204: 7, 9, 11, 12, 13, 14, 15, 18
- 205: 2, 6, 7, 8, 9
- 206: 4, 11, 12, 13, 20
- 207: 6
- 208: 13
- 209: 10, 13, 18, 20, 22, 24, 25, 26, 28, 30, 32, 33, 34, 37, 40, 43, 44, 45, 47, 51, 52, 53, 61, 62
- 210: 24, 31, 33, 34
- 211: 13, 14, 16, 19, 20, 21, 29, 31, 37, 50, 55, 66, 69, 70, 71
- 212: 2, 4, 7, 23, 24, 25, 31, 35
- 213: 2, 3, 4, 8
- 214: 4, 12, 17, 20, 28, 29, 32, 33

## What remains in this book

5,271 verses of Agni Purana still have no व्याख्या, from chapter 215 onwards.
