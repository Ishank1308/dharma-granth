# Matsya Purana व्याख्या, part B: review note (cumulative, 02 Dec 2026 22:29 UTC)

## Status

- **Main list (all.json): 480 entries, 106:51 to 120:17**, in reading order, covering chapters 100 to 149 (chapters 7 to 99 and 150 to 176 are written in other threads). Confidence: 474 high, 6 low, 0 medium. Low only where the Sanskrit itself is corrupt or too obscure to be certain; each low entry says plainly what is uncertain.
- **Second list (all-sense.json): 0 entries.** These verses (chapters 7 to 176) carry only an English OCR placeholder `commentary: "Sense: ..."` and no व्याख्या. Confidence: 0 high, 0 low.
- Only keys with no व्याख्या on current master are included; master's own entries are never overwritten.
- **Model.** Written by Sonnet writers and checked by a separate Sonnet verifier for every verse (Ishank's choice of 2 Dec, 18:12 UTC, "Continue on Sonnet now"). Every entry carries `"model": "claude-sonnet"`. Published without a later recheck, as chosen.

## Batches handed over

- **Batch 1** (main list, files mbv000-015): 240 entries, 100:2 to 106:50 (vrata chapters 100-102, Prayaga mahatmya 103-106). Written by Sonnet, verified by a separate Sonnet verifier; 240 high. Handed over 02 Dec 21:50 UTC.
- **Batch 2** (main list, files mbv016-031): 240 entries, 106:51 to 114:39 (end of Prayaga mahatmya, start of bhuvanakosha). Written by Sonnet, verified by a separate Sonnet verifier; 236 high, 4 low (corrupt or verbless Sanskrit). Handed over 02 Dec 22:12 UTC.
- **Batch 3** (main list, files mbv032-047): 240 entries, 114:40 to 120:17 (bhuvanakosha, Pururava's tapas on the Himalaya). Written by Sonnet, verified by a separate Sonnet verifier; 238 high, 2 low. Also in this handover: English loanwords (फोन, मोबाइल) replaced by दूरभाष in batch 2 entries of mbv019 (108:25-109:7). Handed over 02 Dec 22:29 UTC.


## How checked

- **Drafting.** Writers worked from one brief (voice of docs/vyakhya-guide.md, 170 to 290 words, plain sense early, three movements, the Warmth rule for the closing practice).
- **Independent verification.** A second set of readers, who did not write the drafts, compared every entry with the Sanskrit: speaker (none invented); meaning (subject, names, numbers, negations); quoted key words really in the verse and correctly glossed; no invented events, names or etymologies; outside story details marked as the well-known story; warm, open closing; sensitive content carrying its caveat. Their reports are in reports.txt.
- **Mechanical checks on every file after verification:** keys match the verse list exactly; 170 to 290 words without caveats; no nukta letters other than ड़ and ढ़; no first person or तुम outside quotations; no repeated openings or sentences inside a file; loan-word list; `scripts/check-hindi-register.mjs` reports `sentences to fix 0`.
- **Not done:** review by a human Sanskrit reader. The lists below say where to look first.

## Data facts about the source (not fixed here)

- From chapter 100 on, only about 243 of 4,638 verses have printed Hindi; the rest are Sanskrit only, so the व्याख्या works directly from the Sanskrit.
- The data rarely carries speaker lines (उवाच); the व्याख्या names a speaker only when the verse or its chapter makes it certain.
- Praise of giving up the body at a tirtha (Prayaga chapters) carries the standing PRANA caveat.

# Main list (all.json)

## Standing caveats and where they are used

- **PHAL**, 68 entries: 106:52, 106:53, 106:54, 106:55, 106:58, 107:2, 107:3, 107:4, 107:5, 107:6, 107:8, 107:9, 107:10, 107:11, 107:12, 107:13, 107:14, 107:15, 107:16, 107:17, 107:18, 107:19, 107:21, 108:3, 108:5, 108:6, 108:9, 108:11, 108:14, 108:17, 108:20, 108:21, 108:24, 108:25, 108:28, 108:31, 108:32, 108:33, 108:34, 109:2, 109:12, 109:19, 110:3, 110:11, 110:15, 110:16, 110:18, 110:20, 111:5, 111:11, 112:6, 112:9, 112:10, 112:11, 112:14, 112:15, 112:19, 112:20, 114:33, 115:1, 115:13, 115:14, 116:7, 116:9, 116:21, 116:23, 117:16, 118:70
- **VARNA**, 8 entries: 110:15, 113:14, 113:15, 113:16, 113:37, 114:11, 114:12, 114:13
- **STRI**, 1 entries: 109:20
- **NARAK**, 3 entries: 108:17, 109:22, 109:24
- **PRANA**, 14 entries: 106:54, 107:4, 107:5, 107:9, 107:12, 107:13, 107:15, 107:17, 107:18, 108:2, 108:3, 108:28, 108:31, 109:12

## Low confidence (read these first)

- 109:14: Sanskrit of the first half is garbled (abrahma); sense of the analogy kept, wording uncertain.
- 109:20: Sanskrit is incomplete (a list of eight objects with no verb); STRI added because women appear in the list.
- 113:23: Meaning of 'rishabha' is unclear in this verse; the four mountain names are clear but the sentence cannot be read with certainty.
- 113:56: Sanskrit visibly corrupt (speaker and sense uncertain); only the plain reading is given. Printed Hindi belongs to the Diti story and does not match.
- 114:69: Last pada 'न च जानन्ति मानवाः' has no object and the text is probably corrupt.
- 120:11: Celestial water-play scene; kept brief. Grammar of the Sanskrit is uncertain (plural subject with singular verb), so who sees whom is left open.

## All other reviewNotes

- 106:52: Phala-shruti (merit of bones kept in the Ganga).
- 106:53: Two sentences appear merged in the Sanskrit; phala-shruti.
- 106:54: Phala-shruti; mentions dying at the three tirthas, not commended (self-harm caveat).
- 106:57: Yuga-wise ranking of tirthas, traditional view.
- 106:58: Phala-shruti; chapter-closing exhortation.
- 107:2: Phala-shruti; fasting rule, health caveat in text.
- 107:3: Phala-shruti comparing tirtha-memory to gifts.
- 107:4: Self-harm theme: commendation of dying in the Ganga; phala-shruti about hell.
- 107:5: Heaven imagery following praise of dying in the Ganga; phala-shruti; self-harm caveat.
- 107:6: Phala-shruti; rebirth in wealthy family.
- 107:8: Phala-shruti comparing bathing to gift of 100,000 cows.
- 107:9: Obscure ascetic fire practice (karshagni); possible self-harm reading, not commended.
- 107:10: Phala-shruti; hyperbolic number idiom.
- 107:11: Phala-shruti.
- 107:12: Self-harm theme: jala-pravesha may be read as drowning; read here as bathing at the eclipse.
- 107:13: Continues the jala-pravesha verse; phala-shruti; self-harm caveat added.
- 107:14: Phala-shruti; Sanskrit has a digitisation slip (नृषि for ऋषि).
- 107:15: Self-harm theme: extreme fire ascetic practice described; not commended.
- 107:16: Phala-shruti.
- 107:17: Self-harm theme: offering one's body to birds; not commended.
- 107:18: Continues the self-harm-adjacent verse (body offered to birds); phala-shruti.
- 107:19: Phala-shruti.
- 107:21: Phala-shruti; end of chapter 107.
- 108:1: Chapter heading 'मत्स्य-पुराण १०८' is merged into the verse; speaker Yudhishthira follows the Prayaga frame.
- 108:2: Self-harm theme: question on anashaka (fasting unto death) at the tirtha; question only.
- 108:3: Self-harm theme: anashaka (fast unto death) at Prayaga; PRANA caveat added.
- 108:5: Phala-shruti on merit and liberation; PHAL caveat added.
- 108:6: Listener's doubt about great merit from small effort; PHAL caveat added.
- 108:9: Phala-shruti: merit of an Ashvamedha at each step; PHAL caveat added.
- 108:11: Phala-shruti; faithless and sin-struck persons do not reach Prayaga; PHAL caveat added.
- 108:14: Phala-shruti: a month of bathing at Prayaga frees from sin; PHAL caveat added.
- 108:17: Phala-shruti: ancestors rescued from hell; PHAL and NARAK caveats added.
- 108:20: Phala-shruti: freedom from sin by seeing the sage; PHAL caveat added.
- 108:21: Phala-shruti on hearing and reciting; PHAL caveat added.
- 108:24: Phala-shruti: names of Ganga and Yamuna destroy sin; PHAL caveat added.
- 108:25: Phala-shruti; PHAL caveat added.
- 108:27: Names of tirthas on the Yamuna; the tirtha called 'naraka' is named as such in the text.
- 108:28: Self-harm theme: dying at a tirtha is praised; PRANA and PHAL caveats added.
- 108:31: Phala-shruti and praise of dying at tirthas; PHAL and PRANA caveats added.
- 108:32: Phala-shruti; equal fruit of Ganga and Yamuna; PHAL caveat added.
- 108:33: Phala-shruti: lifelong sin destroyed at once; PHAL caveat added.
- 108:34: Phala-shruti for reading and hearing at dawn; PHAL caveat added.
- 109:1: Chapter heading 'मत्स्य-पुराण १०९' merged into the verse text; the verse is Brahma's report of tirthas.
- 109:2: Phala-shruti: Somatirtha bath saves a hundred persons; PHAL caveat added.
- 109:3: Speaker not given in the data; the verse belongs to a list of tirthas that the next verses question.
- 109:7: Mild condemnatory language ('sinners') about faithless or impure persons; speaker not given in the data.
- 109:11: Merit-of-gifts claim; the sentence continues in the next verse.
- 109:12: Self-harm theme: commends dying at Prayaga; PRANA and PHAL added.
- 109:19: Merit-of-gifts language (PHAL).
- 109:22: Hell reference (NARAK).
- 109:24: NARAK used; hell language.
- 110:1: Chapter heading 'मत्स्य-पुराण ११०' is merged into the verse text.
- 110:3: Number-based glory of Prayaga (PHAL).
- 110:6: Literal text has Prayaga in the accusative with no subject; sense fixed by the full parallel in the same chapter (110:19).
- 110:11: Number-based glory of Prayaga (PHAL); figure differs from 110:3 (30 koti vs 3 koti).
- 110:15: Phalashruti (merit for study); verse names the dvija as student.
- 110:16: Phalashruti (jatismaratva, heaven).
- 110:18: Phalashruti (ancestors delivered); speaker Markandeya, listener Yudhishthira.
- 110:19: Comparative praise of Prayaga; hyperbole of the mahatmya genre.
- 110:20: Phalashruti; closing summary of the Prayaga mahatmya.
- 111:1: Sanskrit begins with a stray book-title heading (Matsya-Purana 111); speaker inferred as Yudhishthira.
- 111:5: Phalashruti; echo of Gita 13.27 phrase.
- 111:11: Phalashruti (freedom from hell); tirtha promises.
- 111:13: Pronoun 'tat' read as Prayaga from the chapter's frame.
- 112:1: Sanskrit begins with a stray book-title heading (Matsya-Purana 112).
- 112:5: Gift (mahadana) mentioned; no phala claim in the verse.
- 112:6: Phalashruti (final merit of reading the mahatmya).
- 112:9: Phalashruti (pilgrimage or residence at Prayaga).
- 112:10: Phalashruti; gives ethical qualifications for tirtha-fruit.
- 112:11: Phalashruti; ethical qualifications for tirtha-fruit.
- 112:14: Promise of merit equal to sacrifices (phala-shruti); PHAL caveat added.
- 112:15: Pilgrimage said to surpass sacrifices (phala-shruti); PHAL caveat added.
- 112:19: Supreme peace promised for bathing (phala-shruti); PHAL caveat added.
- 112:20: Fulfilment promised for bathing at Prayaga (phala-shruti); PHAL caveat added. Speaker identified from the next verse.
- 113:1: Stray page heading in Sanskrit text; printed Hindi (OCR) belongs to other verses and was ignored; new chapter begins here.
- 113:2: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:3: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:4: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:5: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:6: Printed Sanskrit lacks the negative 'na' before 'tarkena sadhayet' (apparent digitisation slip); sense follows the paired lines.
- 113:7: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:8: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:9: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:10: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:11: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:12: Word 'ulbamaya' is figurative (womb-like covering); sense of the verse is clear; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:13: Round and four-sided terms appear together; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:14: Varna symbolism of Meru's colours; VARNA caveat added; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:15: Varna and colour symbolism including shudra; VARNA caveat added; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:16: Varna symbolism (kshatra, north side); VARNA caveat added; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:17: Colours of mountains; which adjective belongs to which mountain follows the name order; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:18: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:19: Name of the region (Ilavrita) and its central position are traditional; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:20: Phrase 'vedyardham' read as half-altar comparison; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:21: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:22: Sentence runs into next verse; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:24: Printed Hindi attached to this key belongs to other verses (list of rishis); written from the Sanskrit. Numbers are as the Sanskrit gives them.
- 113:25: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit. Numbers are as the Sanskrit gives them.
- 113:26: Printed Hindi attached to this key belongs to other verses (rishi lists); written from the Sanskrit.
- 113:27: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:28: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:29: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:30: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:31: Sanskrit last name reads shRiNgashAkaMkura (likely corrupt for Shringavan/Shringashakunkura); sense of order is clear. Printed Hindi belongs to other verses.
- 113:32: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:33: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:34: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:35: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit. Numbers are as the Sanskrit gives them.
- 113:36: Numbers as the Sanskrit gives them; the dimension of the one thousand is not stated in the verse. Printed Hindi attached to this key belongs to other verses.
- 113:37: Mentions the four varna colours of Meru; VARNA caveat added. Printed Hindi attached to this key belongs to other verses.
- 113:38: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:39: Printed Hindi attached to this key is a chapter-end line of an earlier chapter and does not belong to this verse; written from the Sanskrit.
- 113:40: Printed Hindi attached to this key belongs to other passages (it includes a chapter-end line); written from the Sanskrit. Numbers are as the Sanskrit gives them.
- 113:41: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:42: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:43: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:44: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:45: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:46: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:47: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit. The reading of 'vipule' and the order of the trees follows the printed Sanskrit.
- 113:48: Numbers are as the Sanskrit gives them; sarvatah samah is read as equal measure on all sides. Printed Hindi attached to this key belongs to other passages.
- 113:49: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit. 'kalanalah' is taken as a people's name.
- 113:50: Describes the beauty of women only as a comparison with the blue lotus; no caveat needed. Printed Hindi attached to this key belongs to other passages.
- 113:51: Long-life claim is the Purana's poetic description of the country; printed Hindi attached to this key belongs to other passages.
- 113:52: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:53: Describes colours and beauty of people of Bhadrashva as a comparison; no ranking intended. Printed Hindi attached to this key belongs to other passages.
- 113:54: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:55: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:57: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:58: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:59: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:60: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:61: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:62: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:63: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:64: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:65: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:66: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:67: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:68: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:69: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:70: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:71: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:72: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:73: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:74: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:75: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:76: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:77: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:78: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:79: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 114:1: Sanskrit begins with a stray heading 'matsya-purana 114' (no chapter-end colophon). Printed Hindi absent.
- 114:2: Printed Hindi absent; no issues.
- 114:4: Printed Hindi absent; no issues.
- 114:5: Etymology of Bharata is the text's own (nirukti); printed Hindi absent.
- 114:11: Names peoples at the borders (mlecchas, yavanas, kiratas); VARNA-style caveat added so the passage is not read as ranking communities.
- 114:12: Varna description; VARNA caveat added. The compound idyayutavanijyadi is unclear in the text.
- 114:13: Varna duties; VARNA caveat added.
- 114:14: The term sankalpapancama is obscure; reading given as tentative.
- 114:16: The sense of antariksajitam is not certain from the text.
- 114:21: List of river names.
- 114:22: List of river names.
- 114:24: List of river names; some forms look corrupt.
- 114:25: List of river names.
- 114:26: List of river names.
- 114:27: List of river names; Vaitarani here is an ordinary river name.
- 114:28: List of river names.
- 114:29: List of river names.
- 114:30: List of river names.
- 114:31: List of river names; possible repeated name Tamraparni.
- 114:33: Phala-shruti about rivers removing sins; PHAL caveat added.
- 114:34: List of janapadas.
- 114:35: List of janapada names; some names are unclear.
- 114:36: List of janapada names; Andhaka vs Andhra not certain.
- 114:38: The Rama referred to is unclear in the text.
- 114:40: List of peoples; 'शूद्राः' here is a people's name in the list, not a varna statement.
- 114:43: Some names in this verse are garbled by digitisation; sense of the list is clear.
- 114:44: Several compound names are unclear in the digitised text; sense of the list is certain.
- 114:47: Some names are unclear in the digitised text.
- 114:49: 'तापस' may be a people or ascetics; both readings noted.
- 114:55: Names in this list may also read as descriptive epithets; no pejorative sense intended.
- 114:56: Many names in the list are uncertain in form.
- 114:63: Descriptions of lifespans and golden complexion are traditional puranic idealisation.
- 114:65: Idealised description of a mythical region; not a literal account.
- 114:70: Idealised mythic description.
- 115:1: Heading artifact merged into verse text; speaker not named in data. Phala-shruti caveat added.
- 115:5: Brief note on Urvashi's attachment kept non-graphic.
- 115:9: Speaker/addressee unclear in data; nested dialogue.
- 115:11: Verse continues into the next; vrata detail follows.
- 115:13: Karma-fruit claim about fasting and oil bath; presented as tradition's belief.
- 115:14: Vrata rule; presented as tradition's custom; claim that oil bath destroys beauty carries the phala caveat.
- 115:19: Verse is a short half-line; Airavati is named here.
- 116:1: Stray page header 'मत्स्य-पुराण ११६' merged into the verse text.
- 116:7: Phala-shruti: sin-destroying and heaven-ladder claims for the river, presented as faith.
- 116:9: Phala-shruti: heaven-path claim presented as faith.
- 116:10: Poetic personification of the river as a woman (non-graphic).
- 116:11: Poetic personification of the river as a woman; Sanskrit has a run-on of several verse-halves.
- 116:12: Poetic personification of the river as a woman, non-graphic; Sanskrit 'पयोधर' imagery kept brief.
- 116:14: Textual slip in Sanskrit ('ताम् अप्सरो-विनिर्मुक्तं' should agree with 'कुङ्कुमम्'); read through; non-graphic.
- 116:16: Mentions sandal paste of celestial women; non-graphic, noted for editor.
- 116:18: Mention of desire (kama) among deer, brief and non-graphic.
- 116:19: Verb 'लभन्ते' takes its object from the previous verse; sense read as a continuation.
- 116:20: Lists forest dwellers (Pulindas), kings and tigers as visitors; no ranking implied.
- 116:21: Wish-fulfilment claim for the good, a phala-shruti statement.
- 116:23: Phala-shruti: sin-destroying claim for devotees, presented as faith.
- 116:25: Closing verse of the long river description; Sanskrit is awkward but sense is clear.
- 117:10: Gandharva flower-beds; kept non-graphic, only a scenic reading.
- 117:16: Phala-shruti (darshan destroys sins); PHAL caveat added.
- 118:7: Several tree names (prachinamalaka, dhanaka, samarataka) are unfamiliar; read as names only, no identification given.
- 118:10: List of trees; some names are plant names whose modern identification is uncertain.
- 118:11: List of trees; some names are of uncertain identification.
- 118:12: List of plants; 'सुकलिङ्ग' and 'निकोटक' are little-known names, kept as names without identification.
- 118:14: List of flowering plants; some names have uncertain identification.
- 118:15: List of plants; several names are of uncertain identification.
- 118:16: List of trees; some names have uncertain identification.
- 118:17: List of plants; some names have uncertain identification.
- 118:18: List of plants; 'पालीवन' and other names have uncertain identification.
- 118:19: List of plants; 'हिमवर' and other names have uncertain identification.
- 118:20: List of plants; 'बिम्ब', 'प्रतिबिम्ब' and some other names are of uncertain identification.
- 118:21: List of plants; 'तृणशून्य' and a few other names have uncertain identification.
- 118:22: List of plants; some names have uncertain identification.
- 118:23: List of plants; some names have uncertain identification.
- 118:25: List of plants; 'कंकोल' and some other names have uncertain identification.
- 118:26: List of plants; some names have uncertain identification.
- 118:27: List of vines; 'नर्तिका' and some names have uncertain identification.
- 118:28: List of vegetable vines; some names have uncertain identification.
- 118:29: Very long list of vegetables, herbs and grains; many names have uncertain identification.
- 118:31: Health and ageing claims are traditional praise of herbs, not medical advice.
- 118:32: List of grasses and canes; some names have uncertain identification.
- 118:33: List of grasses and cotton; some names have uncertain identification.
- 118:34: List of plants; description of lawns and banana groves.
- 118:35: List of fragrant plants; 'इरापुष्प' and some names have uncertain identification.
- 118:36: List of plants; 'शुक' and some names have uncertain identification.
- 118:39: List of colours and plants; some names have uncertain identification.
- 118:41: List of aquatic plants; 'करट' and some names have uncertain identification.
- 118:49: Text is a list of bird names, some uncertain to identify.
- 118:55: Text partly garbled (e.g. 'द्रुममनोहरान्'); list of animal names, some identifications uncertain.
- 118:56: List of animal names, partly uncertain.
- 118:57: List of animal names, some unidentifiable; sense of the whole is certain.
- 118:62: Last word 'कण्टकम्' unclear; subject of 'क्षरन्ति' taken from the following verse.
- 118:66: Second half of the verse is elliptical; sense taken from context.
- 118:69: Last compounds are terse; sense taken from context.
- 118:70: Phala-shruti style claim (destruction of all sins); PHAL caveat added.
- 119:1: Text begins with the running chapter heading 'मत्स्य-पुराण ११९'; not a colophon.
- 119:2: Sanskrit has a few digitisation slips (run-together words); sense is clear.
- 119:8: Sanskrit syntax is run together in the edition; rendered by sense.
- 119:10: Second half of the Sanskrit read as 'not [merely] filled with diamonds', completed by the next verse; sense follows.
- 119:13: List of gem names; some names (karkotaka) are obscure but the text is not corrupt.
- 119:14: Obscure mineral names and an unclear 'sheshasya'; list sense is certain, individual identifications are not.
- 119:15: List of gem names; some obscure ('jyotirasa', 'varnantima') but the text is not corrupt.
- 119:16: Run-together first word makes some gem names uncertain; the rest of the list is readable.
- 119:17: List of gem names.
- 119:18: Single-line verse; star-pearl imagery. The svati-pearl tradition is mentioned only as tradition.
- 119:20: Dhanu is an old measure (about four hands); the size is stated as in the text.
- 119:21: Loose syntax (no verb) and an unclear 'biladvarasama'; the sense (golden region of the lovely island) is readable.
- 119:30: Sanskrit has a likely slip ('lakshayut' for Lakshmi); rendered by sense.
- 119:43: Austerity of fasting described; not endorsed as practice; mentioned briefly.
- 119:44: Fasting austerity (water only); described as one ascetic's feat, no endorsement added.
- 120:1: Opens a long scene of celestial couples at play; kept brief and non-graphic.
- 120:4: Celestial love-play scene; kept to a brief, non-graphic note.
- 120:5: Celestial love-play scene; kept brief.
- 120:6: Celestial love-play scene; kept brief.
- 120:7: Celestial love-play scene; kept brief.
- 120:8: Celestial love-play scene; kept brief and non-graphic.
- 120:9: Celestial love-play scene; romantic content kept to a short, non-graphic note.
- 120:10: Celestial love-play scene; kept brief.
- 120:12: Celestial water-play scene; kept brief.
- 120:13: Celestial water-play scene; kept brief and non-graphic.
- 120:14: Celestial water-play scene; kept brief.
- 120:16: Celestial water-play scene; romantic content kept to a short, non-graphic note.
- 120:17: Celestial water-play scene; sensual detail kept to a brief, non-graphic note.


# Second list (all-sense.json)

## Standing caveats and where they are used


## Low confidence (read these first)

None.

## All other reviewNotes



## Printed Hindi differs from the Sanskrit, or is followed for an obscure word (both lists)

- 113:1: Stray page heading in Sanskrit text; printed Hindi (OCR) belongs to other verses and was ignored; new chapter begins here.
- 113:2: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:3: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:4: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:5: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:7: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:8: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:9: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:10: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:11: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:12: Word 'ulbamaya' is figurative (womb-like covering); sense of the verse is clear; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:13: Round and four-sided terms appear together; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:14: Varna symbolism of Meru's colours; VARNA caveat added; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:15: Varna and colour symbolism including shudra; VARNA caveat added; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:16: Varna symbolism (kshatra, north side); VARNA caveat added; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:17: Colours of mountains; which adjective belongs to which mountain follows the name order; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:18: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:19: Name of the region (Ilavrita) and its central position are traditional; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:20: Phrase 'vedyardham' read as half-altar comparison; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:21: Printed Hindi (OCR) belongs to other verses and was ignored.
- 113:22: Sentence runs into next verse; printed Hindi (OCR) belongs to other verses and was ignored.
- 113:24: Printed Hindi attached to this key belongs to other verses (list of rishis); written from the Sanskrit. Numbers are as the Sanskrit gives them.
- 113:25: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit. Numbers are as the Sanskrit gives them.
- 113:26: Printed Hindi attached to this key belongs to other verses (rishi lists); written from the Sanskrit.
- 113:27: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:28: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:29: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:30: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:31: Sanskrit last name reads shRiNgashAkaMkura (likely corrupt for Shringavan/Shringashakunkura); sense of order is clear. Printed Hindi belongs to other verses.
- 113:32: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:33: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:34: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:35: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit. Numbers are as the Sanskrit gives them.
- 113:36: Numbers as the Sanskrit gives them; the dimension of the one thousand is not stated in the verse. Printed Hindi attached to this key belongs to other verses.
- 113:37: Mentions the four varna colours of Meru; VARNA caveat added. Printed Hindi attached to this key belongs to other verses.
- 113:38: Printed Hindi attached to this key belongs to other verses; written from the Sanskrit.
- 113:39: Printed Hindi attached to this key is a chapter-end line of an earlier chapter and does not belong to this verse; written from the Sanskrit.
- 113:40: Printed Hindi attached to this key belongs to other passages (it includes a chapter-end line); written from the Sanskrit. Numbers are as the Sanskrit gives them.
- 113:41: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:42: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:43: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:44: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:45: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:46: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:47: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit. The reading of 'vipule' and the order of the trees follows the printed Sanskrit.
- 113:48: Numbers are as the Sanskrit gives them; sarvatah samah is read as equal measure on all sides. Printed Hindi attached to this key belongs to other passages.
- 113:49: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit. 'kalanalah' is taken as a people's name.
- 113:50: Describes the beauty of women only as a comparison with the blue lotus; no caveat needed. Printed Hindi attached to this key belongs to other passages.
- 113:51: Long-life claim is the Purana's poetic description of the country; printed Hindi attached to this key belongs to other passages.
- 113:52: Printed Hindi attached to this key belongs to other passages; written from the Sanskrit.
- 113:53: Describes colours and beauty of people of Bhadrashva as a comparison; no ranking intended. Printed Hindi attached to this key belongs to other passages.
- 113:54: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:55: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:56: Sanskrit visibly corrupt (speaker and sense uncertain); only the plain reading is given. Printed Hindi belongs to the Diti story and does not match.
- 113:57: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:58: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:59: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:60: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:61: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:62: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:63: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:64: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:65: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:66: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:67: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:68: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:69: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:70: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:71: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:72: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:73: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:74: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:75: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:76: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:77: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:78: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 113:79: Printed Hindi belongs to the Diti/Vajranga story and does not match this verse; written from the Sanskrit.
- 114:1: Sanskrit begins with a stray heading 'matsya-purana 114' (no chapter-end colophon). Printed Hindi absent.
- 114:2: Printed Hindi absent; no issues.
- 114:4: Printed Hindi absent; no issues.
- 114:5: Etymology of Bharata is the text's own (nirukti); printed Hindi absent.
