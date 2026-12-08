# Vishnu Purana व्याख्या, remaining verses: review note (8 Dec 2026)

## Status

- Target: the 1,489 Vishnu Purana verses still without a व्याख्या on master 4887024 (counted after `npm run shard:scriptures`; master's existing entries are untouched). They are 128 verses of the restored opening chapters (site chapters 1 to 3 = प्रथम अंश, अध्याय 1 to 3; prefix vq) and 1,361 verses that once had only an English "Sense:" OCR line (prefix vx).
- Handed over in parts of about 360 keys. `all.json` is cumulative, keyed `chapter:verse`, in master's missing-list order. `parts.json` lists which keys each part added.
- Part 1 (354 keys): all of vq (1:1 to 3:28) and vx files 000 to 015 (4:1 to 17:42).

## How checked

- **Drafting.** Writers followed one brief (docs/vyakhya-guide.md voice, 200 to 280 words, three movements; Vishnu Purana caveats MATA and PASHU added to the kit's). vx files 000 to 091 partly reuse drafts from 22 to 29 Nov (never published); their Sanskrit and printed Hindi were confirmed identical on current master before reuse.
- **Independent verification, fresh for every entry** (old confidence ignored): readers who did not write the drafts checked meaning, quoted words and glosses, outside quotations (kept only when exact, with source), outside story details, invention, sensitive caveats and warmth of the closing; they fixed faults and set every entry high or low. Corrections are listed per run in `reports.txt`.
- **Mechanical checks, every file, after verification:** keys match the list; 170 to 290 words without caveats; no nukta except ड़ ढ़; no first person or तुम outside quotations; no repeated openings or sentences; loan-word list (including यानी and नक्शा); `scripts/check-hindi-register.mjs` reports `sentences to fix 0`.
- **Not done:** review by a human Sanskrit reader.

## Data problems found in the source (not fixed here)

- Opening chapters 1 to 3 have Sanskrit only (no printed Hindi or English). Some keys carry manuscript insertions after the verse: 1:31 (stanza after "म्० इन्स्."), 2:27 (sigla and a variant), 3:20 ("D7 ins." lines with garbled numerals). Each says so in its reviewNote.
- Chapter colophons sit at the start of first verses (for example 4:1, 9:1, 10:1, 11:1, 13:1, 14:1); several keys hold one and a half or two verses (5:18, 18:26, 18:29) or half a verse (2:50, 3:4).
- Printed Hindi misaligned with the Sanskrit: 14:1 to 14:3 in this part; later parts add more (43:1 to 43:8).

## Auto summary (cumulative)

- 354 of 1489 keys handed over. Confidence: 354 high.
- 68 entries carry a reviewNote.

### Caveats

- **HINSA** (war and killing), 10: 1:13, 1:14, 1:25, 17:31, 17:32, 17:34, 17:37, 17:38, 17:41, 17:42
- **VARNA** (varna duties), 8: 1:10, 6:2, 6:3, 6:4, 6:5, 6:6, 6:7, 6:11

### Low confidence

- none

### Printed Hindi misaligned with the Sanskrit

3: 14:1, 14:2, 14:3

### Entries with a reviewNote

- 1:10: Names the duties of the varnas and ashramas as a topic of inquiry; VARNA caveat added.
- 1:13: Parashara's father devoured by a rakshasa sent by Vishvamitra; HINSA caveat added, Vishvamitra named neutrally.
- 1:14: Parashara's sattra burns hundreds of rakshasas; HINSA caveat added.
- 1:25: Refers to Pulastya's rakshasa descendants burnt in the sattra; HINSA caveat added.
- 1:31: Sanskrit has an extra stanza appended after a manuscript-insertion marker (म्० इन्स्.); the verse proper and the inserted stanza are both explained, insertion flagged as such.
- 2:16: Echoes Rigveda 'tad vishnoh paramam padam'; the quoted mantra is cited from the Rigveda.
- 2:27: Sanskrit field carries critical-apparatus sigla and a variant reading ('कालस्वरूपरूपं तद् विष्णोर् मैत्रेय वर्तते') after the verse; the main reading is explained.
- 2:32: Compound विकासाणुस्वरूपैः is difficult; it is read in its usual sense of vast and atomic forms, and the verse's overall sense is clear.
- 2:50: Half-verse that completes the sense of 2:49.
- 2:68: Last pada (भूतस्थम् उपकारकम्) is compressed; rendered as 'serving His own purpose'.
- 2:69: Last verse of 1.2; no colophon in the Sanskrit.
- 3:3: Sentence continues into 3:4.
- 3:4: Half-verse completing the sentence of 3:3.
- 3:7: Sentence continues from 3:6.
- 3:20: Sanskrit merges a manuscript insertion (marked 'D7 ins.') that computes the extra per manvantara; some numerals in the insertion are garbled, so only its certain figures are given.
- 3:21: Completes the human-year figure begun in 3:20.
- 4:1: Sanskrit for this key begins with the colophon of Book 1, chapter 3; the verse proper is Maitreya's question on creation.
- 4:16: Printed Hindi reads 'शेषे' as 'remain'; in the Sanskrit it is the verb 'you lie/repose' (root शी), and the explanation follows the Sanskrit.
- 5:1: Sanskrit for this key begins with the colophon of Book 1, chapter 4; the verse proper is Maitreya's question on the creation of all beings.
- 5:2: Printed Hindi has the vocative 'महामुने' where this Sanskrit has 'द्विज' (vocatives shifted between 5:1 and 5:2); minor.
- 5:7: Half-verse in the data.
- 5:8: Half-verse in the data.
- 5:11: The 28 vadhas are glossed from the Samkhya list of 28 incapacities (eleven of the senses, seventeen of the intellect), as the printed Hindi suggests.
- 5:18: Several verses merged under one key (human nature, the anugraha creation and the bhutadi creation); 'संविभागनताः' is read as 'संविभागरताः' (inclined to sharing), as the printed Hindi does.
- 5:35: Printed Hindi adds 'from his side' (पार्श्व), which is not in this Sanskrit.
- 6:1: Sanskrit for this key begins with the colophon of Book 1, chapter 5; the verse proper is Maitreya's question on the creation of humans.
- 6:2: Varna: Maitreya asks about the creation and duties of the varnas; caveat added.
- 6:3: Varna: origin of the sattvic people from Brahma's mouth (start of the varna account); caveat added.
- 6:4: Varna: people from Brahma's chest and thighs; caveat added.
- 6:5: Varna: people from Brahma's feet called tamas-dominated; sensitive, caveat added.
- 6:6: Varna: the four varnas from Brahma's mouth, chest, thighs and feet; caveat added.
- 6:7: Varna: the four varnas created as the means of sacrifice; caveat added.
- 6:11: Varna: idealised first age described within the chaturvarnya order; VARNA caveat added.
- 7:1: Sanskrit for this key begins with the colophon of Book 1, chapter 6; the verse proper is Brahma's mind-born creation.
- 7:6: Sanskrit merges more than one shloka (the nine Brahmas and their nine wives); Prasuti appears here as a sage's wife but in 7:16-17 as Manu's daughter given to Daksha.
- 7:13: Sanskrit shows an editorial insertion '(अ)' in शान्ताशान्तैः; sense is clear.
- 7:29: Printed Hindi takes Maya and Vedana as born of Bhaya and Naraka; the genitive एतयोः and 7:30 (Vedana bears Duhkha from Raurava) point to them as the consorts of those two, and the explanation says so.
- 8:1: Sanskrit for this key begins with the colophon of Book 1, chapter 7; the verse proper is Parashara announcing the Rudra-sarga.
- 8:10: Half-verse; completes the sentence of 8:9.
- 8:12: Sati gives up her body because of Daksha's anger; framed without endorsing self-harm. Sanskrit also carries an extra half-line on the marriage.
- 9:1: Sanskrit for this key begins with the colophon of Book 1, chapter 8; the verse proper is Parashara beginning the story of Shri.
- 10:1: Sanskrit for this key begins with the colophon of Book 1, chapter 9; the verse proper is Maitreya's request to resume Bhrigu's line.
- 11:1: Sanskrit for this key begins with the colophon of Book 1, chapter 10; the verse proper opens the Dhruva narrative.
- 13:1: Sanskrit for this key begins with the colophon of Book 1, chapter 12; the verse proper starts Dhruva's lineage.
- 14:1: Colophon of Book 1, chapter 13 merged in; the sons' names are read as Antardhi and Vadi from the dual compound 'antardhivadinau' (other editions print a different second name). Printed Hindi misaligned with the Sanskrit.
- 14:2: Printed Hindi misaligned with the Sanskrit.
- 14:3: Printed Hindi misaligned with the Sanskrit.
- 15:1: Sanskrit for this key begins with the colophon of Book 1, chapter 14; the verse proper opens the Pracetas and the trees.
- 15:8: Marisha is given as wife to all ten Pracetas; stated neutrally with the chapter's own explanation (a boon in her previous birth).
- 15:12: Apsara sent to distract the sage; kept non-graphic and the blame is not placed on her.
- 15:13: Sage's long attachment to the apsara; kept brief and non-graphic.
- 15:16: Kandu and Pramlocha episode (sensual theme); kept non-graphic.
- 15:17: Kandu and Pramlocha episode (sensual theme); kept non-graphic.
- 15:18: Kandu and Pramlocha episode (sensual theme); kept non-graphic. The vocative brahman is likely Pramlocha's address to Kandu (as in 1.15.14); the printed Hindi reads it as the narrator's.
- 16:1: Sanskrit for this key begins with the colophon of Book 1, chapter 15; the verse proper is Maitreya's summary before his question on Prahlada.
- 17:1: Sanskrit for this key begins with the colophon of Book 1, chapter 16; the verse proper opens Parashara's narration of Prahlada.
- 17:7: Mentions drinking (madira-pana) at Hiranyakashipu's court; printed Hindi omits mahatmanam.
- 17:9: Mentions drinking at Hiranyakashipu's palace; neutral description.
- 17:15: The compound antasantanam is obscure; printed Hindi renders it as 'of endless expanse'; the explanation also gives the literal alternative (end and continuance of the world). The rest of the verse is plain.
- 17:17: Hiranyakashipu insults the teacher as 'brahmabandhu'; explained as the angry king's word, not the Purana's judgment.
- 17:23: Hiranyakashipu threatens the child Prahlada with death; no caveat added as no violence is described yet.
- 17:31: Violence: Hiranyakashipu orders his son Prahlada killed; caveat added.
- 17:32: Violence: daityas raise weapons to kill Prahlada; caveat added.
- 17:34: Violence: Prahlada struck by weapons; caveat added.
- 17:37: Violence: Hiranyakashipu orders serpents to kill Prahlada; caveat added.
- 17:38: Violence: serpents bite the boy Prahlada; caveat added.
- 17:41: Violence: Hiranyakashipu orders the dig-gajas to kill Prahlada; caveat added.
- 17:42: Violence: elephants throw down and crush the boy Prahlada; caveat added.
