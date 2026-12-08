# Vishnu Purana व्याख्या, remaining verses: review note (8 Dec 2026)

## Status

- Target: the 1,489 Vishnu Purana verses still without a व्याख्या on master 4887024 (counted after `npm run shard:scriptures`; master's existing entries are untouched). They are 128 verses of the restored opening chapters (site chapters 1 to 3 = प्रथम अंश, अध्याय 1 to 3; prefix vq) and 1,361 verses that once had only an English "Sense:" OCR line (prefix vx).
- Handed over in parts of about 360 keys. `all.json` is cumulative, keyed `chapter:verse`, in master's missing-list order. `parts.json` lists which keys each part added.
- Part 1 (354 keys): all of vq (1:1 to 3:28) and vx files 000 to 015 (4:1 to 17:42).
- Part 2 (360 keys): vx files 016 to 039 (18:1 to 49:13).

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

- 714 of 1489 keys handed over. Confidence: 711 high, 3 low.
- 176 entries carry a reviewNote.

### Caveats

- **HINSA** (war and killing), 18: 1:13, 1:14, 1:25, 17:31, 17:32, 17:34, 17:37, 17:38, 17:41, 17:42, 18:2, 18:3, 18:4, 18:9, 18:28, 18:31, 18:34, 35:48
- **PHAL** (promises of merit (phala-shruti)), 3: 18:24, 46:6, 46:7
- **VARNA** (varna duties), 11: 1:10, 6:2, 6:3, 6:4, 6:5, 6:6, 6:7, 6:11, 46:9, 47:1, 48:5
- **NARAK** (hells and punishments), 8: 28:1, 28:2, 28:3, 28:4, 28:5, 28:6, 28:7, 45:5

### Low confidence

- 35:48: Key merges the main half-verse with interpolated lines (attempted sacrifice to Kali, Mahakali slays the offender) and a repeated pada; violence, HINSA added; the insertion does not name who offered him and has garbled words; printed Hindi paraphrases the insertion.
- 37:3: Sanskrit carries an extra half-verse ('प्रमाणतर्कतः सम्यक् ...') that is an incomplete sentence, probably a commentary gloss merged in; the printed Hindi does not translate it and the explanation gives only its literal words and says its intent is uncertain.
- 45:1: Colophon of Book 3, chapter 6 merged in; after Maitreya's question a stray, partly lost line (marked xxxx) about the Veda and varna-dharma follows that does not fit here.

### Printed Hindi misaligned with the Sanskrit

11: 14:1, 14:2, 14:3, 43:1, 43:2, 43:3, 43:4, 43:5, 43:6, 43:7, 43:8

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
- 18:1: Sanskrit for this key begins with the colophon of Book 1, chapter 17; the verse proper is the danavas' report and the summoning of the cooks.
- 18:2: Violence: Hiranyakashipu orders the cooks to kill his son; caveat added.
- 18:3: Violence: order to poison Prahlada's food secretly; caveat added.
- 18:4: Violence: the cooks give poison to Prahlada; caveat added.
- 18:5: Miracle of poison consecrated by the divine name; the text states it is no licence to take harmful substances or neglect treatment.
- 18:6: Miracle of poison digested through the divine name; the text states it is not a prescription for illness or poisoning.
- 18:9: Violence and abhichara: Hiranyakashipu orders the priests to raise a kritya to destroy Prahlada; caveat added.
- 18:12: The priests' argument dismissing the gods and Ananta is presented as their view, answered later in the chapter.
- 18:24: Worship of Hari named as the single root of wealth, progeny and liberation; PHAL caveat added.
- 18:26: Three shlokas are merged under this key (extra lines in this recension); 'बाल्यात्' is read as 'out of childishness'.
- 18:28: Threat to destroy the child Prahlada by an abhichara rite (kritya); harsh address 'दुर्मते' kept in the verse's own terms; HINSA caveat added.
- 18:29: One and a half shlokas are merged under this key; 'आत्मा' in 'हन्ति रक्षति चैवात्मा' is read as the creature's own self acting through its karma, as the printed Hindi does.
- 18:31: Violence: the kritya strikes the child Prahlada on the chest with a trident; HINSA caveat added.
- 18:34: Violence: the kritya turns on the priests who sent it; the verse itself calls them 'पापैः'; HINSA caveat added.
- 19:1: Sanskrit for this key begins with the colophon of Book 1, chapter 18; the verse proper is Hiranyakashipu asking Prahlada the cause of his power.
- 19:6: 'जन्म फलति' is read as the seed of karma bearing fruit as rebirth; the printed Hindi leaves 'जन्म' untranslated.
- 20:1: Sanskrit for this key begins with the colophon of Book 1, chapter 19; Advaita and Vishishtadvaita readings of 'मेने चात्मानम् अच्युतम्' are described neutrally in the writer's own words.
- 21:1: Sanskrit for this key begins with the colophon of Book 1, chapter 20; the verse proper resumes the Daitya genealogy.
- 21:3: List of names; meanings given only where the Sanskrit is transparent.
- 21:4: Shankara and Kapila here are names of Danavas, not of Shiva or Kapila muni; said so in the text.
- 21:5: List of names; link to Prabha and Sharmishtha taken from verse 7 of the same chapter.
- 21:6: Half-verse closing the list of Danu's sons; reference to Viprachitti in 1.19 is from that chapter's verse 52.
- 21:7: Sharmishtha's later role (mother of Puru, Book 4) is from the wider story, not this verse.
- 21:10: Describes the sons of Simhika as pitiless in the verse's own terms; no caveat added.
- 21:11: List of names; the Vatapi-Ilvala and Namuchi references are from the wider epic tradition, not this verse.
- 21:12: Vaktrayodhi may be an epithet of Svarbhanu (as the printed Hindi takes it) or a separate name; Kalanabha and Svarbhanu repeat names from verses 3 and 5.
- 21:14: bhavitatmanah is genitive singular and grammatically agrees with Prahlada; the printed Hindi applies it to the Nivatakavachas. Both readings are stated.
- 21:15: The compound shuchigridhrika is read as two names (Shuchi, Gridhrika) to reach six, as the printed Hindi does.
- 21:16: Uluki is not among the six daughters named in 21:15 (possible variant reading); explained as the verse stands.
- 22:1: Sanskrit for this key begins with the colophon of Book 1, chapter 21; the verse proper opens the chapter on the allotment of sovereignties.
- 22:4: Sanskrit carries an extra variant line repeating Indra as lord of the Maruts (called sons of Diti); the printed Hindi omits it.
- 22:6: Three-line verse; Kapila identified as the muni of the Sankhya tradition in plain, widely accepted terms.
- 22:7: Sanskrit strings together variant lines (the lion is named twice); jati here means kinds of creatures, said so in the text.
- 22:8: The four guardians named in the next verses differ from the better-known dikpala list; said so in the text.
- 22:11: achyuta here is an adjective of Ketuman (unfailing), not the divine name; the reading of west as the direction of sunset is the writer's reflection.
- 23:1: Sanskrit for this key begins with the colophons of Book 1, chapter 22 and of Book 1 as a whole; the verse proper is Maitreya's acknowledgement opening Book 2.
- 24:1: Sanskrit for this key begins with the colophon of Book 2, chapter 1; the verse proper is Maitreya's question on the earth's layout.
- 24:8: Key holds a half-shloka; the site's verse division is shifted against the usual couplets of this passage.
- 24:10: Key holds a half-shloka; the site's verse division is shifted against the usual couplets of this passage.
- 25:1: Sanskrit for this key begins with the colophon of Book 2, chapter 2; the verse proper opens the description of Bharatavarsha.
- 27:1: Sanskrit for this key begins with the colophon of Book 2, chapter 4, and appears to carry an extra half-verse on the seven patalas; the verse proper opens the account of the netherworlds.
- 27:7: Verse praises Patala as adorned by daitya and danava maidens; explained as hyperbole of the place's allure, kept non-sensual.
- 28:1: Sanskrit for this key begins with the colophon of Book 2, chapter 5; the verse proper opens the account of the hells (2.6); NARAK caveat added.
- 28:2: List of hells; NARAK caveat added.
- 28:3: List of hells; NARAK caveat added.
- 28:4: List of hells; NARAK caveat added.
- 28:5: List of hells; NARAK caveat added.
- 28:6: Hells in Yama's realm; NARAK caveat added.
- 28:7: False witness leads to Raurava; NARAK caveat added.
- 29:1: Sanskrit for this key begins with the colophon of Book 2, chapter 6; the verse proper is Maitreya's question on the upper worlds.
- 30:1: Sanskrit for this key begins with the colophon of Book 2, chapter 7; the verse proper opens the account of the sun's chariot (2.8).
- 30:4: Symbolism of naves and spokes given as one common reading, hedged.
- 30:20: Printed Hindi adds a bracketed six-month gloss that is not in the Sanskrit; divaratrih may also mean night even by day, and both readings are stated.
- 31:1: Sanskrit for this key begins with the colophon of Book 2, chapter 8; the verse proper opens 2.9 with the Shishumara form of Hari.
- 32:1: Sanskrit for this key begins with the colophon of Book 2, chapter 9; the verse proper opens 2.10 with the 180 mandalas of the sun's annual course.
- 33:1: Sanskrit for this key begins with the colophon of Book 2, chapter 10; the verse proper opens 2.11 with Maitreya's question.
- 34:1: Sanskrit for this key begins with the colophon of Book 2, chapter 11; the verse proper opens 2.12 with the moon's chariot.
- 34:2: 'rashmi' can mean ray (as in the printed Hindi) or rein/cord; both senses are mentioned.
- 34:7: The three numbers add up to 36,333; the sum is stated in the explanation.
- 35:1: Sanskrit for this key begins with the colophon of Book 2, chapter 12; the verse proper is Maitreya's opening speech of 2.13.
- 35:9: Sanskrit carries stray dandas and an appended variant half-line (vasudeva namo 'stu te iti rajaha bharato); sense is clear, text needs cleaning.
- 35:12: The Sanskrit says only 'mahanadi'; the Gandaki identification comes from the printed Hindi.
- 35:17: Death of the doe after miscarriage; told plainly, no caveat constant fits.
- 35:25: Half-verse in the site's division; Bharata's thought continues in 35:26.
- 35:26: This key holds one and a half shlokas (continuation of 35:25).
- 35:39: Verse describes Bharata not studying Veda or shastra; explanation states it is not a licence to neglect study.
- 35:43: Verse advises the yogi to invite public disregard; explanation limits it to the yogi's discipline and notes it does not license contempt for society.
- 35:45: Sense of 'kalasamyamam' is uncertain; printed Hindi reads 'at the proper time', the explanation also gives 'merely to pass the time'.
- 35:46: Relatives exploit Bharata's labour; explanation notes the verse reports this without approving it.
- 35:48: Key merges the main half-verse with interpolated lines (attempted sacrifice to Kali, Mahakali slays the offender) and a repeated pada; violence, HINSA added; the insertion does not name who offered him and has garbled words; printed Hindi paraphrases the insertion.
- 35:51: Forced labour (vishti) described; explanation notes the verse reports the custom without approving it.
- 35:57: The king's taunt about the bearer's body; the Sanskrit uses 'tvam', rendered here with respectful address as in the printed Hindi.
- 36:1: Sanskrit begins with the colophon of Book 2, chapter 13, and carries an extra line ('नाहम् इत्यादिवाक्येन ...') that looks like a commentary gloss merged into the verse; the printed Hindi does not translate it.
- 37:1: Sanskrit for this key begins with the colophon of Book 2, chapter 14; the verse proper introduces the Ribhu and Nidagha story.
- 37:3: Sanskrit carries an extra half-verse ('प्रमाणतर्कतः सम्यक् ...') that is an incomplete sentence, probably a commentary gloss merged in; the printed Hindi does not translate it and the explanation gives only its literal words and says its intent is uncertain.
- 37:15: Wife cooks out of regard for her husband's word; presented as shared household hospitality, no caveat added.
- 38:1: Sanskrit for this key begins with the colophon of Book 2, chapter 15; the verse proper is Ribhu's second visit to Nidagha.
- 38:12: The Sanskrit has only 'aruhya' (having climbed); the printed Hindi adds 'on the shoulder'.
- 39:1: Sanskrit for this key begins with the colophon of Book 2, chapter 16; the verse proper is Maitreya's recap that opens Book 3.
- 39:2: Names the origin of the four varnas only as an item in Maitreya's recap; no ranking or duties, so no caveat added.
- 40:1: Sanskrit for this key begins with the colophon of Book 3, chapter 1; the verse proper is Maitreya's request about future manvantaras.
- 40:7: Union of Surya and Sanjna in horse form, from which the Ashvins and Revanta are born; kept brief and non-graphic.
- 41:1: Sanskrit for this key begins with the colophon of Book 3, chapter 2; the verse proper is Maitreya's statement.
- 42:1: Sanskrit for this key begins with the colophon of Book 3, chapter 3; the verse proper is Parashara on the primordial Veda.
- 43:1: Sanskrit for this key begins with the colophon of Book 3, chapter 4. Printed Hindi misaligned with the Sanskrit.
- 43:2: Half-verse only. Printed Hindi misaligned with the Sanskrit.
- 43:3: Printed Hindi misaligned with the Sanskrit.
- 43:4: Printed Hindi misaligned with the Sanskrit.
- 43:5: Printed Hindi misaligned with the Sanskrit.
- 43:6: Half-verse narrating the accidental death of Vaishampayana's young nephew; handled in the text without a caveat constant. Printed Hindi misaligned with the Sanskrit.
- 43:7: Printed Hindi misaligned with the Sanskrit.
- 43:8: Printed Hindi misaligned with the Sanskrit.
- 45:1: Colophon of Book 3, chapter 6 merged in; after Maitreya's question a stray, partly lost line (marked xxxx) about the Veda and varna-dharma follows that does not fit here.
- 45:5: Mentions Yama's torments after death; NARAK caveat added.
- 45:9: Syntax of the verse is compressed; read with 45:12-13 as the Kalinga brahmin relaying a jatismara muni's words, as the printed Hindi does.
- 46:1: Sanskrit for this key begins with the colophon of Book 3, chapter 7, and also carries an extra introductory line (पञ्चाध्यायी विधीयते), probably a commentator's verse merged into the text; the printed Hindi covers only Maitreya's question.
- 46:6: Fruits of worship (earthly wishes, heaven, liberation) promised; PHAL caveat added.
- 46:7: Promise that the worshipper obtains whatever fruit is desired; PHAL caveat added.
- 46:9: Says varna-ashrama conduct is the only way to please Vishnu; VARNA caveat added.
- 47:1: Sanskrit for this key begins with the colophon of Book 3, chapter 8; the verse proper opens the brahmachari's duties (upanayana, ashrama system), so the VARNA caveat is added.
- 48:1: Sanskrit for this key begins with the colophon of Book 3, chapter 9; the verse proper is Sagara's question on a person's rites.
- 48:4: Verse speaks of rites for a son (पुत्रस्य); the explanation notes the sentiment applies to every child.
- 48:5: Ritual detail of the abhyudayika shraddha (feeding Brahmins, rites of the twice-born); VARNA caveat added. Sense of यथावृत्ति and द्विजन्मनाम् is read broadly.
- 49:1: Sanskrit for this key begins with the colophon of Book 3, chapter 10; the verse proper is Sagara's question on the householder's conduct.
- 49:6: Last line: the Sanskrit says balance among the three aims is for removing seen and unseen harm; the printed Hindi states it from the opposite side (lack of balance destroys both).
- 49:8: Half-verse; 'maitra' is explained by the traditional gloss (Mitra as deity of the organ of excretion), i.e. the morning evacuation.
- 49:9: Bodily hygiene rule; kept plain.
- 49:11: Lists the guru and the twice-born among those to be respected; no caveat added.
