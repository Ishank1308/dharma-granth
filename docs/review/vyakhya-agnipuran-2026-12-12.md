# Agni Purana (agnipuran) व्याख्या: chapter 163, verses 11 to 42

Status: 32 new entries (keys 163:11 to 163:42), which completes chapter 163 (श्राद्धकल्प). 25 high, 7 low, 0 medium.
Built against master e9030a89. The earlier parts stopped at 163:10; see `vyakhya-agnipuran-2026-12-08.md`.

## How it was checked

Each entry was drafted from the Sanskrit as printed, read together with the neighbouring verses, because most
sentences in this chapter run across verses. The site's English and Hindi for this book were not used (the Hindi
is text from other chapters and the English is partly footnotes).

A separate verifier that had not written the drafts then construed all 42 verses from the Sanskrit and compared.
It found no mistranslation of a clear verse. Its findings were applied: two sentences that could mislead
(163:32, 163:42), readings that differed from the print without saying so (163:20, 23, 26, 33), reasons stated
as fact that the verse does not give (163:12, 13, 14, 19, 30, 31, 32, 40), and confidence lowered for 163:27
and 163:37.

Checks run on the final file: `node scripts/check-hindi-register.mjs` prints `sentences to fix 0`; 195 to 239
words each (average 215); no nukta letters, no Latin letters, no first person outside a quoted prayer.

Not run here: `npx tsx scripts/check-commentary-keys.ts` and `npm run publish:commentary` (the project's
packages were not installed). The 32 entries were added to `public/data/hi-commentary/agnipuran/163-b0.json`
in the publisher's own format (`{ ai: true, explanation }`, compact JSON); the ten existing entries are
byte-for-byte unchanged. Re-running `npm run publish:commentary` should produce the same file.

## Data problems in the site text

- 163:18, 163:28 and 163:38 carry the edition's variant-reading footnotes and page numbers inside the verse.
- Misprints read as the obvious word, each stated in the entry: त्यचं (तृचं) 163:12, भक्त्वा (भुक्त्वा) 163:22,
  स्तिया (स्त्रिया) 163:27, गयास्थञ्च (गयास्थश्च) 163:33, घनं (धनं) 163:39.
- The chapter runs parallel to the shraddha section of the Yajnavalkya Smriti. Where a reviewNote names a
  parallel reading, it was recalled from memory and not checked against an edition; none is quoted in the Hindi.

## Sensitive verses

163:30 to 163:32 list meats said to satisfy the ancestors. The entries describe the list as the Purana's
account of an old tradition and say it is not a prescription; the practice suggested is the milk-rice the
verse itself names.

## Low confidence

- 163:14: the pada 'शेषं चैवान्नमस्य च' is unclear as printed; left open in the text.
- 163:18: starts with the edition's footnote; the construction of 'वा दैवं' is not fully clear.
- 163:27: 'स्त्रिया सह' literally means 'with a woman'; the sense 'for a woman too' rests on the footnote variant.
- 163:32: 'लोहामिष' and 'वार्धीनस' cannot be identified from the verse; left open.
- 163:34: 'वन्दिनः' and 'घृतं' sit oddly in the list and may be corrupt; explained as printed.
- 163:37: repeated words for offspring suggest corruption; the list is given as printed.
- 163:38: starts with the edition's footnotes; 'प्रसुतां' is unclear and left unexplained.

## What remains in this book

6,376 verses of Agni Purana still have no व्याख्या, from chapter 164 (नवग्रहहोम) onwards.
