# Matsya Purana व्याख्या, part B: review note (cumulative, 02 Dec 2026 22:46 UTC)

## Status

- **Main list (all.json): 480 entries, 114:40 to 123:34**, in reading order, covering chapters 100 to 149 (chapters 7 to 99 and 150 to 176 are written in other threads). Confidence: 471 high, 9 low, 0 medium. Low only where the Sanskrit itself is corrupt or too obscure to be certain; each low entry says plainly what is uncertain.
- **Second list (all-sense.json): 0 entries.** These verses (chapters 7 to 176) carry only an English OCR placeholder `commentary: "Sense: ..."` and no व्याख्या. Confidence: 0 high, 0 low.
- Only keys with no व्याख्या on current master are included; master's own entries are never overwritten.
- **Model.** Written by Sonnet writers and checked by a separate Sonnet verifier for every verse (Ishank's choice of 2 Dec, 18:12 UTC, "Continue on Sonnet now"). Every entry carries `"model": "claude-sonnet"`. Published without a later recheck, as chosen.

## Batches handed over

- **Batch 1** (main list, files mbv000-015): 240 entries, 100:2 to 106:50 (vrata chapters 100-102, Prayaga mahatmya 103-106). Written by Sonnet, verified by a separate Sonnet verifier; 240 high. Handed over 02 Dec 21:50 UTC.
- **Batch 2** (main list, files mbv016-031): 240 entries, 106:51 to 114:39 (end of Prayaga mahatmya, start of bhuvanakosha). Written by Sonnet, verified by a separate Sonnet verifier; 236 high, 4 low (corrupt or verbless Sanskrit). Handed over 02 Dec 22:12 UTC.
- **Batch 3** (main list, files mbv032-047): 240 entries, 114:40 to 120:17 (bhuvanakosha, Pururava's tapas on the Himalaya). Written by Sonnet, verified by a separate Sonnet verifier; 238 high, 2 low. Also in this handover: English loanwords (फोन, मोबाइल) replaced by दूरभाष in batch 2 entries of mbv019 (108:25-109:7). Handed over 02 Dec 22:29 UTC.
- **Batch 4** (main list, files mbv048-063): 240 entries, 120:18 to 123:34 (Pururava's boon, Kailasa and the Ganga's descent, the dvipas). Written by Sonnet, verified by a separate Sonnet verifier; 233 high, 7 low. Printed Hindi in chapters 122-123 belongs to another passage and was not followed. Handed over 02 Dec 22:46 UTC.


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

- **HINSA**, 1 entries: 122:16
- **PHAL**, 10 entries: 115:1, 115:13, 115:14, 116:7, 116:9, 116:21, 116:23, 117:16, 118:70, 120:48
- **VARNA**, 7 entries: 121:43, 121:51, 122:28, 122:38, 122:42, 122:99, 123:23

## Low confidence (read these first)

- 114:69: Last pada 'न च जानन्ति मानवाः' has no object and the text is probably corrupt.
- 120:11: Celestial water-play scene; kept brief. Grammar of the Sanskrit is uncertain (plural subject with singular verb), so who sees whom is left open.
- 121:23: Sanskrit is slightly corrupt around 'सा चक्षुसी'; the referent of तयोः is uncertain.
- 121:66: Second half of the verse looks corrupt; only the lake name and location are treated as certain.
- 121:80: The sense of 'uditasya' in the first line is uncertain; general sense given.
- 122:13: Sanskrit word shabdamrityuh is obscure and the phrasing is partly corrupt; the sense of that part is uncertain. Printed Hindi belongs to another passage.
- 122:63: Sanskrit is corrupt or displaced: the first half does not complete in sense; only the doubled interval is clear. Printed Hindi belongs to a different passage.
- 122:99: Varna/ashrama mentioned; first half of the Sanskrit is defective (negation apparently dropped; sense taken from context, 'graha' unclear). Printed Hindi in source is misaligned and was ignored.
- 123:29: Sanskrit is visibly corrupt (ऋषद्वसन्त्यो, ऋषिरत्येव रमणे); only 'four kinds of people in the regions' and a varsha etymology are readable.

## All other reviewNotes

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
- 120:18: Pleasure-park scene of apsaras and gandharvas; kept short and non-graphic.
- 120:19: Verse compound sakhidattajanudeshe is hard to resolve; gist clear. Pleasure-park scene, non-graphic.
- 120:20: Pleasure-park scene; desire kept brief and non-graphic.
- 120:21: Simile of the lake compared to an intimate scene; kept brief and non-graphic.
- 120:23: Pleasure-park scene of women adorning themselves; non-graphic.
- 120:24: Pleasure-park scene; non-graphic.
- 120:25: Pleasure-park scene; desire kept brief.
- 120:27: Mentions intoxicating drink (maireya) in a celestial pleasure scene; caveat that it is not commended.
- 120:28: Light pleasure-park scene.
- 120:29: Light pleasure-park scene.
- 120:30: Mentions intoxicating drink in a celestial pleasure scene; not commended.
- 120:32: Evening dance of apsaras before Janardana; non-graphic.
- 120:33: Pleasure-park scene continued; desire not described.
- 120:34: Description of a pleasure grotto; non-graphic.
- 120:38: Speaker of this verse (the king replying) is inferred from the next verse, where 'so be it' is said to him.
- 120:39: Speaker reading: 'so be it' is said by the gandharvas and apsaras to the king (uktas taih).
- 120:41: Fasting vow on water alone described; note added that it should not be forced or imitated by the unwell.
- 120:47: Verse is a continuation across two verses; sentence completes in the next.
- 120:48: Fruit-of-worship statement (granting of all wishes); presented as tradition's faith; PHAL added.
- 121:1: Sanskrit begins with a stray book-title fragment (digitisation slip).
- 121:9: Sanskrit repeats the river names; text appears slightly corrupt or merged from two verses.
- 121:27: Ancestors' bones in Ganga water; the verse is a descendant's wish, not a commendation of ending one's life.
- 121:36: Speaker of this verse is not named in the data; it may be Brahma, stated as such only tentatively.
- 121:40: Names of the seven streams; identification of Sita/Chakshu with modern rivers not asserted.
- 121:43: Ethnonym list including 'mleccha'; VARNA caveat added.
- 121:47: Obscure ethnonyms; some readings uncertain.
- 121:51: Uses the word 'arya' for janapadas; VARNA caveat added.
- 121:53: Unfamiliar ethnonyms; only literal readings given.
- 121:56: Unfamiliar place and tribe names; only literal readings given.
- 121:58: Unfamiliar ethnonyms; only literal readings given.
- 121:59: Name shaimimandalakostha unfamiliar; sense of ending in a great lake is clear.
- 121:62: The phrase 'yajnadapetah' is rendered literally; the verse gives no reason for it.
- 121:74: One word of the Sanskrit ('udgayata') is a digitisation slip; the sense is certain.
- 121:76: Two words ('divi san') look like a digitisation slip; the main sense is unaffected.
- 122:1: Stray page header 'मत्स्य-पुराण १२२' in the Sanskrit. The printed Hindi belongs to an unrelated passage (a battle) and was ignored.
- 122:6: One word ('mahachitah') is unusual; the sense of the verse is unaffected.
- 122:11: The verse names two mountains, Narada and Parvata; no link to the sages is claimed.
- 122:12: Printed Hindi in the source belongs to a different passage (Taraka story); explained from the Sanskrit. Shakadvipa geography.
- 122:14: Names of shalmala and asta mountains; first line read plainly from the Sanskrit. Printed Hindi belongs to another passage.
- 122:15: Printed Hindi belongs to another passage; explained from the Sanskrit. Garuda-amrita story referred to in plain terms.
- 122:16: Violence: Varaha slaying Hiranyaksha, mentioned as place-lore; caveat added. Printed Hindi belongs to another passage.
- 122:20: List of varsha names. Printed Hindi belongs to another passage (Taraka story); explained from the Sanskrit.
- 122:21: Printed Hindi belongs to another passage; explained from the Sanskrit. Names of varshas.
- 122:22: Printed Hindi in the source is mostly a chapter-end summary of a different story; explained from the Sanskrit. List of varsha names.
- 122:23: Both names refer to the same varsha (tadeva). Printed Hindi belongs to another passage (Taraka story); explained from the Sanskrit.
- 122:24: Printed Hindi in the source belongs to another passage (commentary note and Taraka story); explained from the Sanskrit. Varsha names.
- 122:25: Names of varshas; the Sanskrit is readable though names such as Mainaka, Dhava are unfamiliar. Printed Hindi belongs to another passage.
- 122:26: Printed Hindi in the source belongs to another passage (Taraka story and hymn); explained from the Sanskrit.
- 122:27: Printed Hindi belongs to another passage (hymn to Brahma); explained from the Sanskrit. Shaka tree and the Shakadvipa name.
- 122:28: Varna mention: caveat added. Printed Hindi in the source belongs to another passage (hymn to Brahma); explained from the Sanskrit.
- 122:29: Printed Hindi belongs to another passage (Taraka story); explained from the Sanskrit. River names follow in later keys.
- 122:31: Names of the second and third rivers (second: Tapahsiddha/Sati; third: Nanda/Pavani); printed Hindi belongs to a different passage; explained from the Sanskrit.
- 122:32: Names of the fourth and fifth rivers; the printed Hindi belongs to a different passage; explained from the Sanskrit.
- 122:33: Names of the sixth and seventh rivers; the printed Hindi belongs to a different passage (hymn to Brahma); explained from the Sanskrit.
- 122:34: Printed Hindi belongs to a different passage; explained from the Sanskrit. River-glory verse.
- 122:35: Printed Hindi belongs to a different passage (hymn and Brahma's address to the gods); explained from the Sanskrit.
- 122:36: Printed Hindi belongs to a different passage (address of Brahma to the gods); explained from the Sanskrit.
- 122:37: Printed Hindi belongs to a different passage; explained from the Sanskrit. Names of countries begin here and continue.
- 122:38: Varna/ashrama mention; VARNA caveat added. The seventh country name is only hinted by 'navaih saha'. Printed Hindi belongs to a different passage.
- 122:39: Printed Hindi belongs to a different passage; explained from the Sanskrit. Ideal-land description; the claim of deathlessness is presented as the text's idealisation.
- 122:40: Printed Hindi belongs to a different passage (Brahma's address to Indra and the gods); explained from the Sanskrit. Yuga cosmology.
- 122:41: Printed Hindi belongs to a different passage (Brahma's address to the gods); explained from the Sanskrit. The phrase about the five islands follows the text.
- 122:42: Mentions varna-ashrama and sankara (mixture); VARNA caveat added. Printed Hindi belongs to a different passage.
- 122:43: Printed Hindi belongs to a different passage (Brahma, Vayu and the gods); explained from the Sanskrit.
- 122:44: Printed Hindi belongs to a different passage; explained from the Sanskrit. Ideal-land description; kala read as death/Yama.
- 122:45: Start of the Kushadvipa description; printed Hindi belongs to a different passage; explained from the Sanskrit.
- 122:46: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:47: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:48: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:49: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:50: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:51: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:52: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:53: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:54: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:55: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:57: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:58: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:59: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:60: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:61: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit. Verse is a grammatical etymology of the name Mandara.
- 122:62: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:64: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:65: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:66: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:67: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:68: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:69: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:70: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:71: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:72: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:73: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:74: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:75: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:76: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:77: Geography list verse; the printed Hindi in the source belongs to a different story (OCR misalignment) and was ignored.
- 122:78: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:79: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:80: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:81: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:82: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:83: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:84: Geography list verse; the referent of 'Vamana' is unclear in the Sanskrit; printed Hindi in source is misaligned and was ignored.
- 122:85: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:86: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:87: Mentions complexion (gaura) as a descriptive epithet; caveat given in the text. Printed Hindi in source is misaligned and was ignored.
- 122:88: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:89: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:90: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:91: Geography list verse; the first half's connection to the second is unclear in the Sanskrit; printed Hindi in source is misaligned and was ignored.
- 122:92: Geography list verse; the printed Hindi in the source belongs to a different story (OCR misalignment) and was ignored.
- 122:93: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:94: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:95: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:96: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:97: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:98: The first half continues the previous verse (Indra guarding the gems); the grammatical link is inferred from context.
- 122:100: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:101: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:102: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:103: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:104: Mentions a sea of sura (liquor) as a cosmographic name only. Printed Hindi in source is misaligned and was ignored.
- 123:2: Chapter 123 begins with a new island (name not given in this verse); printed Hindi absent. Geography list verse.
- 123:3: Geography list verse; printed Hindi absent.
- 123:15: Numbers are given as printed (27 thousand, 24 yojanas); editor may compare with other editions.
- 123:23: Varna/ashrama mention (absence of the varnashrama order in the ideal islands); VARNA caveat added.


# Second list (all-sense.json)

## Standing caveats and where they are used


## Low confidence (read these first)

None.

## All other reviewNotes



## Printed Hindi differs from the Sanskrit, or is followed for an obscure word (both lists)

- 122:1: Stray page header 'मत्स्य-पुराण १२२' in the Sanskrit. The printed Hindi belongs to an unrelated passage (a battle) and was ignored.
- 122:12: Printed Hindi in the source belongs to a different passage (Taraka story); explained from the Sanskrit. Shakadvipa geography.
- 122:13: Sanskrit word shabdamrityuh is obscure and the phrasing is partly corrupt; the sense of that part is uncertain. Printed Hindi belongs to another passage.
- 122:14: Names of shalmala and asta mountains; first line read plainly from the Sanskrit. Printed Hindi belongs to another passage.
- 122:15: Printed Hindi belongs to another passage; explained from the Sanskrit. Garuda-amrita story referred to in plain terms.
- 122:16: Violence: Varaha slaying Hiranyaksha, mentioned as place-lore; caveat added. Printed Hindi belongs to another passage.
- 122:20: List of varsha names. Printed Hindi belongs to another passage (Taraka story); explained from the Sanskrit.
- 122:21: Printed Hindi belongs to another passage; explained from the Sanskrit. Names of varshas.
- 122:22: Printed Hindi in the source is mostly a chapter-end summary of a different story; explained from the Sanskrit. List of varsha names.
- 122:23: Both names refer to the same varsha (tadeva). Printed Hindi belongs to another passage (Taraka story); explained from the Sanskrit.
- 122:24: Printed Hindi in the source belongs to another passage (commentary note and Taraka story); explained from the Sanskrit. Varsha names.
- 122:25: Names of varshas; the Sanskrit is readable though names such as Mainaka, Dhava are unfamiliar. Printed Hindi belongs to another passage.
- 122:26: Printed Hindi in the source belongs to another passage (Taraka story and hymn); explained from the Sanskrit.
- 122:27: Printed Hindi belongs to another passage (hymn to Brahma); explained from the Sanskrit. Shaka tree and the Shakadvipa name.
- 122:28: Varna mention: caveat added. Printed Hindi in the source belongs to another passage (hymn to Brahma); explained from the Sanskrit.
- 122:29: Printed Hindi belongs to another passage (Taraka story); explained from the Sanskrit. River names follow in later keys.
- 122:31: Names of the second and third rivers (second: Tapahsiddha/Sati; third: Nanda/Pavani); printed Hindi belongs to a different passage; explained from the Sanskrit.
- 122:32: Names of the fourth and fifth rivers; the printed Hindi belongs to a different passage; explained from the Sanskrit.
- 122:33: Names of the sixth and seventh rivers; the printed Hindi belongs to a different passage (hymn to Brahma); explained from the Sanskrit.
- 122:34: Printed Hindi belongs to a different passage; explained from the Sanskrit. River-glory verse.
- 122:35: Printed Hindi belongs to a different passage (hymn and Brahma's address to the gods); explained from the Sanskrit.
- 122:36: Printed Hindi belongs to a different passage (address of Brahma to the gods); explained from the Sanskrit.
- 122:37: Printed Hindi belongs to a different passage; explained from the Sanskrit. Names of countries begin here and continue.
- 122:38: Varna/ashrama mention; VARNA caveat added. The seventh country name is only hinted by 'navaih saha'. Printed Hindi belongs to a different passage.
- 122:39: Printed Hindi belongs to a different passage; explained from the Sanskrit. Ideal-land description; the claim of deathlessness is presented as the text's idealisation.
- 122:40: Printed Hindi belongs to a different passage (Brahma's address to Indra and the gods); explained from the Sanskrit. Yuga cosmology.
- 122:41: Printed Hindi belongs to a different passage (Brahma's address to the gods); explained from the Sanskrit. The phrase about the five islands follows the text.
- 122:42: Mentions varna-ashrama and sankara (mixture); VARNA caveat added. Printed Hindi belongs to a different passage.
- 122:43: Printed Hindi belongs to a different passage (Brahma, Vayu and the gods); explained from the Sanskrit.
- 122:44: Printed Hindi belongs to a different passage; explained from the Sanskrit. Ideal-land description; kala read as death/Yama.
- 122:45: Start of the Kushadvipa description; printed Hindi belongs to a different passage; explained from the Sanskrit.
- 122:46: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:47: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:48: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:49: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:50: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:51: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:52: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:53: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:54: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:55: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:57: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:58: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:59: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:60: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:61: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit. Verse is a grammatical etymology of the name Mandara.
- 122:62: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:63: Sanskrit is corrupt or displaced: the first half does not complete in sense; only the doubled interval is clear. Printed Hindi belongs to a different passage.
- 122:64: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:65: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:66: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:67: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:68: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:69: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:70: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:71: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:72: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:73: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:74: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:75: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:76: Printed Hindi here belongs to a different passage (Taraka story); explained from the Sanskrit.
- 122:77: Geography list verse; the printed Hindi in the source belongs to a different story (OCR misalignment) and was ignored.
- 122:78: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:79: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:80: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:81: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:82: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:83: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:84: Geography list verse; the referent of 'Vamana' is unclear in the Sanskrit; printed Hindi in source is misaligned and was ignored.
- 122:85: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:86: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:87: Mentions complexion (gaura) as a descriptive epithet; caveat given in the text. Printed Hindi in source is misaligned and was ignored.
- 122:88: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:89: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:90: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:91: Geography list verse; the first half's connection to the second is unclear in the Sanskrit; printed Hindi in source is misaligned and was ignored.
- 122:92: Geography list verse; the printed Hindi in the source belongs to a different story (OCR misalignment) and was ignored.
- 122:93: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:94: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:95: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:96: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:97: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:99: Varna/ashrama mentioned; first half of the Sanskrit is defective (negation apparently dropped; sense taken from context, 'graha' unclear). Printed Hindi in source is misaligned and was ignored.
- 122:100: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:101: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:102: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:103: Geography list verse; printed Hindi in source is misaligned (different story) and was ignored.
- 122:104: Mentions a sea of sura (liquor) as a cosmographic name only. Printed Hindi in source is misaligned and was ignored.
- 123:2: Chapter 123 begins with a new island (name not given in this verse); printed Hindi absent. Geography list verse.
- 123:3: Geography list verse; printed Hindi absent.
