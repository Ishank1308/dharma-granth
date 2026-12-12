# Agni Purana (agnipuran) व्याख्या: chapters 164 to 173

Status: 330 new entries (keys 164:1 to 173:55), 211 high, 119 low, 0 medium. 215 carry a reviewNote that
starts with "Sensitive:". Built against master 10d9a7ee. The earlier part stopped at 163:42; see
`vyakhya-agnipuran-2026-12-12.md`.

| Chapter | Subject | Keys | Entries | High | Low | Sensitive |
|---|---|---|---|---|---|---|
| 164 | नवग्रहहोम | 164:1 to 164:14 | 14 | 9 | 5 | 2 |
| 165 | नानाधर्म | 165:1 to 165:29 | 29 | 16 | 13 | 11 |
| 166 | वर्णधर्मादि and the forty-eight संस्कार | 166:1 to 166:22 | 22 | 11 | 11 | 4 |
| 167 | अयुतलक्षकोटिहोम | 167:1 to 167:44 | 44 | 28 | 16 | 3 |
| 168 | महापातकादि (forbidden foods, grave and secondary faults) | 168:1 to 168:41 | 41 | 27 | 14 | 41 |
| 169 | प्रायश्चित्त (expiations for the grave faults) | 169:1 to 169:41 | 41 | 28 | 13 | 41 |
| 170 | प्रायश्चित्त (association, impurity and purity rules) | 170:1 to 170:46 | 46 | 30 | 16 | 46 |
| 171 | रहस्यादि प्रायश्चित्त and the named vows | 171:1 to 171:17 | 17 | 10 | 7 | 14 |
| 172 | सर्वपापप्रायश्चित्त (a hymn to Vishnu) | 172:1 to 172:22 | 22 | 19 | 3 | 0 |
| 173 | प्रायश्चित्त (killing, forbidden food and drink, theft, sexual offences) | 173:1 to 173:55 | 54 | 33 | 21 | 53 |

Chapter 173 has no verse 46 in the site's text (numbers run 1 to 45 and 47 to 55); none was created.

## Please read before merging

This batch is different in kind from chapter 163. Chapters 168 to 171 and 173 are the Purana's expiation
code. They contain penances graded by varna, rules about women and menstruation, terms such as 'चाण्डाल',
'अन्त्यज' and 'म्लेच्छ', a classification of sexual acts, and in several verses death or self-harm as a penance.
Every such entry reports the verse as the record of an old code, says plainly what it does not license today,
gives no method detail for any self-harm, and takes the reader's practice from a word of the verse that can be
lived without the rule itself. A human reader should still look at these before they go live; the entries most
worth a look are 165:7, 168:28, 168:37, 168:38, 169:2, 169:19, 169:21, 169:22, 169:39, 169:40, 170:17, 170:22,
170:37, 170:45, 173:4, 173:5, 173:7, 173:23, 173:40, 173:48 and 173:49.

119 of the 330 entries are low confidence, a much higher share than before, because the printed Sanskrit of
these chapters is often corrupt or elliptical. A low entry says in its own Hindi which words are unclear and
does not build a teaching on them. If the house rule should be that low entries stay unpublished, they can be
taken out of the ten `public/data/hi-commentary/agnipuran/<chapter>-b0.json` files without touching the rest.

## How it was checked

Each chapter was drafted from the Sanskrit as printed, read with the neighbouring verses. The site's English
and Hindi for this book were not used (the Hindi is text from other chapters and the English is partly
footnotes and stray glosses).

A separate verifier that had not written the drafts then construed every verse from the Sanskrit and compared,
chapter by chapter. Its corrections were applied to about 145 of the 330 entries: about 50 were faults that could
mislead (a reading presented as certain, a reason the verse does not give stated as fact, a sentence that
could be read as endorsing a rule or as an instruction, method detail in a self-harm penance, a practice drawn
from the penalty itself), the rest were wording. Confidence was lowered on 19 entries and raised on none.
One further softening was made by hand after that pass (169:22).

Checks run on the final files: `node scripts/check-hindi-register.mjs` prints `sentences to fix 0` for each of
the ten staged files; 193 to 289 words each; no nukta letters, no Latin letters, no first person outside
a quoted prayer (chapters 167 and 172 quote prayers); `node scripts/test-commentary-storage.mjs` passes with
104,545 published entries.

Not run here: `npx tsx scripts/check-commentary-keys.ts` and `npm run publish:commentary` (the project's
packages were not installed). The ten files `public/data/hi-commentary/agnipuran/164-b0.json` to `173-b0.json`
are new and were written in the publisher's own format (`{ ai: true, explanation }`, compact JSON, keys
`chapter:verse` in verse order). Re-running `npm run publish:commentary` should produce the same files.

## Data problems in the site text

- The edition's footnote markers, variant-reading blocks, page numbers and chapter titles sit inside many
  verses. Each entry names what it skipped.
- Misprints are read as the obvious word only where the entry says so; where no obvious word exists the entry
  is low and leaves the word open.
- These chapters run parallel to the expiation sections of the Yajnavalkya and Manu Smritis. Where a
  reviewNote names a parallel reading, it was recalled from memory and not checked against an edition; no
  parallel is quoted in the Hindi as if it were this text.
- The chapters sometimes give different penances for the same act (for example 169:8 against 169:11, and
  173:48 to 173:49 against 173:53 to 173:55). The entries say so and do not reconcile them.

## Low confidence, by chapter

The reason for each is in its reviewNote in `data/ai-commentary/agnipuran.json`.

- 164: 3, 4, 7, 10, 13
- 165: 2, 4, 6, 7, 11, 14, 15, 16, 17, 24, 25, 27, 28
- 166: 3, 4, 5, 6, 7, 8, 9, 14, 16, 17, 18
- 167: 2, 7, 8, 9, 16, 23, 24, 27, 32, 35, 36, 37, 38, 39, 42, 44
- 168: 4, 8, 13, 14, 16, 17, 18, 22, 23, 26, 30, 33, 34, 38
- 169: 8, 9, 11, 16, 17, 18, 26, 27, 28, 29, 35, 37, 39
- 170: 2, 5, 7, 11, 19, 20, 22, 26, 27, 30, 37, 40, 41, 43, 44, 45
- 171: 2, 8, 9, 11, 12, 13, 15
- 172: 5, 13, 21
- 173: 6, 9, 10, 11, 21, 22, 23, 24, 27, 28, 35, 36, 41, 42, 49, 50, 51, 52, 53, 54, 55

## What remains in this book

6,046 verses of Agni Purana still have no व्याख्या, from chapter 174 onwards.
