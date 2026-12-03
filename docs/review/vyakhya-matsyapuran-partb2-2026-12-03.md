# Matsya Purana व्याख्या, part B: review note (cumulative, 03 Dec 2026 00:12 UTC)

## Status

- **Main list (all.json): 240 entries, 136:16 to 140:48**, in reading order, covering chapters 100 to 149 (chapters 7 to 99 and 150 to 176 are written in other threads). Confidence: 234 high, 6 low, 0 medium. Low only where the Sanskrit itself is corrupt or too obscure to be certain; each low entry says plainly what is uncertain.
- **Second list (all-sense.json): 0 entries.** These verses (chapters 7 to 176) carry only an English OCR placeholder `commentary: "Sense: ..."` and no व्याख्या. Confidence: 0 high, 0 low.
- Only keys with no व्याख्या on current master are included; master's own entries are never overwritten.
- **Model.** Written by Sonnet writers and checked by a separate Sonnet verifier for every verse (Ishank's choice of 2 Dec, 18:12 UTC, "Continue on Sonnet now"). Every entry carries `"model": "claude-sonnet"`. Published without a later recheck, as chosen.

## Batches handed over

- **Batch 1** (main list, files mbv000-015): 240 entries, 100:2 to 106:50 (vrata chapters 100-102, Prayaga mahatmya 103-106). Written by Sonnet, verified by a separate Sonnet verifier; 240 high. Handed over 02 Dec 21:50 UTC.
- **Batch 2** (main list, files mbv016-031): 240 entries, 106:51 to 114:39 (end of Prayaga mahatmya, start of bhuvanakosha). Written by Sonnet, verified by a separate Sonnet verifier; 236 high, 4 low (corrupt or verbless Sanskrit). Handed over 02 Dec 22:12 UTC.
- **Batch 3** (main list, files mbv032-047): 240 entries, 114:40 to 120:17 (bhuvanakosha, Pururava's tapas on the Himalaya). Written by Sonnet, verified by a separate Sonnet verifier; 238 high, 2 low. Also in this handover: English loanwords (फोन, मोबाइल) replaced by दूरभाष in batch 2 entries of mbv019 (108:25-109:7). Handed over 02 Dec 22:29 UTC.
- **Batch 4** (main list, files mbv048-063): 240 entries, 120:18 to 123:34 (Pururava's boon, Kailasa and the Ganga's descent, the dvipas). Written by Sonnet, verified by a separate Sonnet verifier; 233 high, 7 low. Printed Hindi in chapters 122-123 belongs to another passage and was not followed. Handed over 02 Dec 22:46 UTC.
- **Batch 5** (main list, files mbv064-079): 240 entries, 123:35 to 126:42 (dvipas, tattvas, the sun's course and chariot). Written by Sonnet, verified by a separate Sonnet verifier; 237 high, 3 low. Also: Urdu words यानी and नक्शा replaced with अर्थात् and मानचित्र in 52 entries of batches 2-5 (fixed_keys_urdu.txt). Handed over 02 Dec 23:07 UTC.
- **Batch 6** (main list, files mbv080-095): 240 entries, 126:43 to 131:36 (the moon and planets, Dhruva and the Shishumara, the start of the Tripura story). Written by Sonnet, verified by a separate Sonnet verifier; 237 high, 3 low. Handed over 02 Dec 23:28 UTC.
- **Batch 7** (main list, files mbv096-111): 240 entries, 131:37 to 136:15 (Tripura: the gods' appeal, the cosmic chariot, the siege begins). Written by Sonnet, verified by a separate Sonnet verifier; 234 high, 6 low. Handed over 02 Dec 23:49 UTC.
- **Batch 8** (main list, files mbv112-127): 240 entries, 136:16 to 140:48 (Tripura: the battle, the burning, the aftermath). Written by Sonnet, verified by a separate Sonnet verifier (re-run after a container restart); 234 high, 6 low. Handed over 03 Dec 00:11 UTC.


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

- **HINSA**, 151 entries: 136:19, 136:20, 136:26, 136:27, 136:28, 136:30, 136:33, 136:34, 136:35, 136:36, 136:37, 136:38, 136:39, 136:40, 136:41, 136:42, 136:43, 136:44, 136:45, 136:46, 136:47, 136:49, 136:50, 136:52, 136:53, 136:54, 136:55, 136:56, 136:57, 136:58, 136:59, 136:60, 136:61, 136:62, 136:63, 136:64, 136:65, 136:66, 136:67, 136:68, 137:1, 137:2, 137:3, 137:4, 137:5, 137:6, 137:7, 137:21, 137:27, 137:28, 137:29, 137:30, 137:31, 137:32, 137:33, 137:34, 137:35, 137:36, 138:1, 138:2, 138:3, 138:4, 138:5, 138:6, 138:7, 138:8, 138:9, 138:10, 138:11, 138:12, 138:13, 138:14, 138:15, 138:16, 138:17, 138:18, 138:19, 138:20, 138:21, 138:22, 138:23, 138:24, 138:25, 138:26, 138:27, 138:28, 138:29, 138:30, 138:31, 138:32, 138:33, 138:34, 138:35, 138:36, 138:37, 138:38, 138:39, 138:40, 138:43, 138:44, 138:45, 138:46, 138:54, 138:55, 139:1, 139:4, 139:5, 139:7, 139:11, 139:45, 140:5, 140:6, 140:7, 140:8, 140:9, 140:10, 140:11, 140:12, 140:13, 140:14, 140:15, 140:16, 140:17, 140:18, 140:19, 140:20, 140:21, 140:22, 140:23, 140:24, 140:25, 140:26, 140:27, 140:29, 140:30, 140:31, 140:32, 140:33, 140:34, 140:35, 140:36, 140:37, 140:38, 140:39, 140:40, 140:41, 140:42, 140:43, 140:45, 140:46, 140:47
- **STRI**, 1 entries: 139:37

## Low confidence (read these first)

- 137:17: Second half of the Sanskrit (वृतं बुधैः) is unclear or corrupt; sense given with caution.
- 137:34: Violence; Sanskrit grammar of the second half is ambiguous (who attacks whom); caveat added.
- 138:38: Sanskrit text is obscure and the grammar of the names unclear; sense approximate; HINSA caveat added.
- 138:39: Text is corrupt or elliptical (subject unclear); sense approximate; HINSA caveat added.
- 138:50: Last pada is corrupt ('tarako', 'tapati'); the praise is clear but the end of the sentence is uncertain.
- 139:32: Second half of the first line ('kamasya banaih sukrtam nidhanam') is unclear; general sense only.

## All other reviewNotes

- 136:18: Opening half of the Sanskrit is compressed (who greets whom is not clear); the main sense, Vidyunmali rises and addresses Maya, is certain.
- 136:19: Violence: asura war-resolve; HINSA added.
- 136:20: Violence: asura war-resolve; HINSA added.
- 136:24: The word 'महानिधि' is not explained in the verse; the link to the pool is only inference.
- 136:26: Violence: asuras urged to fight; HINSA added.
- 136:27: Violence: war drum before battle; HINSA added.
- 136:28: Violence: army rushes to battle; HINSA added.
- 136:30: Violence: army arms for battle; HINSA added.
- 136:33: Violence: the hosts of Shiva rush to battle; HINSA added.
- 136:34: Violence: battle begins; HINSA added.
- 136:35: Violence: weapons clash; HINSA added.
- 136:36: Violence: battle imagery; HINSA added.
- 136:37: Violence: wounded warriors; hell appears only as a simile; HINSA added.
- 136:38: Violence: severed heads, kept brief; HINSA added.
- 136:39: Violence: weapons and the fallen; HINSA added.
- 136:40: Violence: battle; the compound 'युद्धगान्धर्व' has more than one possible reading, the general sense is clear.
- 136:41: Violence: warriors' taunts; HINSA added.
- 136:42: Violence: wounded followers of Shiva; HINSA added.
- 136:43: Violence: asuras slain; HINSA added.
- 136:44: Violence: bodies thrown into the pool; HINSA added.
- 136:45: Violence: asuras revived by the pool; HINSA added.
- 136:46: Battle verse; HINSA caveat added.
- 136:47: Battle verse; HINSA caveat added.
- 136:48: The simile in the second half-line (agragraha-samnibhah) is obscure in the printed text; sense taken from context.
- 136:49: Battle verse; HINSA caveat added.
- 136:50: Battle verse; HINSA caveat added.
- 136:51: Omens/battle context; no caveat needed.
- 136:52: Battle verse; HINSA caveat added.
- 136:53: Battle verse; HINSA caveat added.
- 136:54: Battle verse; HINSA caveat added.
- 136:55: Battle verse; HINSA caveat added.
- 136:56: Battle verse; HINSA caveat added.
- 136:57: Battle verse; HINSA caveat added.
- 136:58: Battle verse; HINSA caveat added.
- 136:59: Battle verse; HINSA caveat added.
- 136:60: Battle verse; HINSA caveat added.
- 136:61: Battle verse; HINSA caveat added.
- 136:62: Battle verse; HINSA caveat added.
- 136:63: Battle verse; HINSA caveat added.
- 136:64: Battle verse; syntax of the long compound is dense, sense taken from context. HINSA caveat added.
- 136:65: Battle verse; HINSA caveat added.
- 136:66: Battle verse with blood imagery; HINSA caveat added.
- 136:67: Battle verse; second-half simile is obscure in the printed text. HINSA caveat added.
- 136:68: Battle verse; last line's subject is ambiguous in the Sanskrit. HINSA caveat added.
- 137:1: Starts with a stray page-header ('Matsya-purana 137'), not a colophon; battle context, HINSA caveat added.
- 137:2: Battle aftermath; HINSA caveat added.
- 137:3: Battle aftermath; HINSA caveat added.
- 137:4: Battle aftermath; HINSA caveat added.
- 137:5: Verse is a participial clause completed in the next verses; battle context; HINSA caveat added.
- 137:6: Syntax is incomplete (continues in next verse); battle aftermath; HINSA caveat added.
- 137:7: Battle aftermath; speaker is Maya per the previous verse; HINSA caveat added.
- 137:12: Simile of a lifeless woman; no statement about women intended.
- 137:21: Violence: war strategy; caveat added.
- 137:27: Violence: armed march to battle; caveat added.
- 137:28: Violence: armed march to battle; caveat added. The epithet 'amarāmaragurum' is slightly irregular but clearly refers to Shiva.
- 137:29: Violence: war description; caveat added.
- 137:30: Violence: battle clamour; caveat added.
- 137:31: Violence: war metaphor of hunting; caveat added. Speaker taken as Shiva from the next verse and from 137:36.
- 137:32: Violence: god of destruction announces attack; caveat added.
- 137:33: Violence; compound-heavy text, sense given cautiously.
- 137:35: Speaker corrected to Shiva addressing Indra (clear from the next verse); battle context, caveat added.
- 137:36: Violence: Indra advances to attack; caveat added.
- 138:1: Page header merged into the Sanskrit; battle verse, caveat added.
- 138:2: War story (march against Tripura); HINSA caveat added.
- 138:3: War story; HINSA caveat added.
- 138:4: War story; HINSA caveat added.
- 138:5: War story; HINSA caveat added.
- 138:6: War story; HINSA caveat added.
- 138:7: War story; HINSA caveat added.
- 138:8: War story; HINSA caveat added.
- 138:9: War story; HINSA caveat added.
- 138:10: War story; HINSA caveat added.
- 138:11: War story; HINSA caveat added.
- 138:12: War story; direct taunts of warriors; HINSA caveat added.
- 138:13: War story; battle cries; HINSA caveat added.
- 138:14: War story; casualties; HINSA caveat added.
- 138:15: War story; casualties; HINSA caveat added.
- 138:16: War story; falling dead bodies; HINSA caveat added.
- 138:17: War story; sea creatures drawn by blood; HINSA caveat added.
- 138:18: War story; sea creatures; HINSA caveat added.
- 138:19: War story; HINSA caveat added.
- 138:20: War story; HINSA caveat added.
- 138:21: War story; HINSA caveat added.
- 138:22: War story; HINSA caveat added.
- 138:23: War story; HINSA caveat added.
- 138:24: War story; simile of the aged sun on the setting peak; HINSA caveat added.
- 138:25: War story; HINSA caveat added.
- 138:26: War story; HINSA caveat added.
- 138:27: War story; HINSA caveat added.
- 138:28: War story; destruction of homes; HINSA caveat added.
- 138:29: War story; grief of residents; HINSA caveat added.
- 138:30: War story; HINSA caveat added.
- 138:31: War story; summary verse of the battle; HINSA caveat added.
- 138:32: Battle description; HINSA caveat added.
- 138:33: Battle description; HINSA caveat added.
- 138:34: Battle description; 'sukhena gantum' lacks a negation, sense supplied from context; HINSA caveat added.
- 138:35: Battle description; 'rirakso' read as 'rirakshu'; HINSA caveat added.
- 138:36: Battle description; 'chatan' read as 'shatayan'; HINSA caveat added.
- 138:37: Battle description; HINSA caveat added.
- 138:40: Shiva's stance in the Tripura battle; HINSA caveat added.
- 138:41: Etiological detail attached to Shiva's footing.
- 138:42: Etiological detail (horses' udders, cows' teeth).
- 138:43: Battle description (Nandi stops Taraka); HINSA caveat added.
- 138:44: Battle description (Nandi strikes Taraka); HINSA caveat added.
- 138:45: Battle description (Taraka attacks Nandi); word order is tangled but sense is clear; HINSA caveat added.
- 138:46: Battle description (Taraka slain); subject of the first half is not named; HINSA caveat added.
- 138:48: Maya's questions; last pada read as two questions.
- 138:54: Battle description; HINSA caveat added.
- 138:55: Battle description (Vidyunmali and Maya clear the ganas); HINSA caveat added.
- 138:57: Printed 'ditijaih' read as 'divijaih' (gods), following the previous verse; sense certain.
- 139:1: Sanskrit begins with a chapter heading (Matsya-purana 139), not a closing colophon; battle context; HINSA caveat added.
- 139:2: First-person speech of Maya is rendered inside quotes; the Upanishad line is cited from Katha 1.3.14.
- 139:3: Refers to the Tripura legend of the three cities aligning once under Pushya; no violence described.
- 139:4: Planning for the Tripura battle; HINSA caveat added; kokila cue is as in the verse.
- 139:5: War planning against Shiva's arrow; HINSA caveat added.
- 139:7: War planning against Shiva; HINSA caveat added.
- 139:11: Resolve to slay Rudra; HINSA caveat added.
- 139:12: Difficult word order in the second half-verse.
- 139:14: Revelry begins; kept brief and non-graphic.
- 139:15: Some words look digitisation-corrupted (first half-verse).
- 139:20: Last line of the verse looks corrupt; sense given in general terms.
- 139:21: Last line of the verse is corrupt; read through in general terms.
- 139:22: Revelry of the asuras; kept brief and non-graphic.
- 139:23: Kama and desire mentioned briefly; 'vinodita' is a hard word.
- 139:24: Desire imagery; kept non-graphic.
- 139:27: Romantic scene; kept brief and non-graphic.
- 139:28: Desire imagery; kept brief and non-graphic.
- 139:29: Drinking and desire; kept brief.
- 139:31: Last pada 'punar-viraktah' is slightly uncertain; intimate content kept brief.
- 139:37: Sensual content in a drunken-revel scene; kept brief and non-graphic; STRI caveat added.
- 139:41: Syntax of this verse is somewhat complex; sense is clear.
- 139:45: Foreshadowing of the battle; HINSA caveat added.
- 140:1: Stray page heading at the start of the Sanskrit text.
- 140:5: Battle narrative; HINSA caveat added.
- 140:6: List of weapons; HINSA caveat added.
- 140:7: Battle verse; HINSA caveat added.
- 140:8: Battle verse; HINSA caveat added.
- 140:9: Battle verse; last simile (abalavayava) is brief; HINSA caveat added.
- 140:10: Battle verse; HINSA caveat added.
- 140:11: Battle verse; HINSA caveat added.
- 140:12: Battle verse; HINSA caveat added.
- 140:13: Battle verse; HINSA caveat added.
- 140:14: List verse (weapons) continuing into next verse; HINSA caveat added.
- 140:15: Battle verse; HINSA caveat added.
- 140:16: Battle verse; HINSA caveat added.
- 140:17: Battle verse; HINSA caveat added.
- 140:18: Violence: Tripura war duel begins; caveat added.
- 140:19: Violence: battle context; caveat added.
- 140:20: Violence: battle context. The Sanskrit runs Vidyunmali's challenge into the start of a reply; flagged for the editor.
- 140:21: Violence: battle context; caveat added.
- 140:22: Violence plus a taunt about 'jati-dosha' (inborn asura nature); explained as not about any human community.
- 140:23: Violence: battle context; caveat added.
- 140:24: Violence: heroic boasting in battle; caveat added.
- 140:25: Violence: battle context; caveat added.
- 140:26: Violence: battle context, brief; caveat added.
- 140:27: Violence: battle context; caveat added.
- 140:29: Violence: battle context; caveat added.
- 140:30: Violence: battle context; caveat added.
- 140:31: Violence: battle context; caveat added.
- 140:32: Violence: battle context; caveat added.
- 140:33: Violence: battle context; 'vishirah' is not fully specified in the verse and the sage's curse is only an allusion.
- 140:34: Violence: battle context; caveat added.
- 140:35: Violence: battle context; the verb 'vinishkramya' looks like a scribal slip for 'vinishkrishya'; sense certain.
- 140:36: Violence: death of Vidyunmali; caveat added.
- 140:37: Violence: aftermath of battle; caveat added.
- 140:38: Violence: battle context; caveat added. Maya as builder of Tripura is from the well-known story, marked as such.
- 140:39: Violence: casualties in battle, kept brief; caveat added.
- 140:40: Violence: battle context; caveat added. Identification of the gods follows tradition and the next verse.
- 140:41: Violence: battle context; caveat added. The grammar of 'nagam tu nagadhipateh shatakṣam' is compressed; read as Indra's elephant.
- 140:42: Violence: battle context; 'chakradhara' as Vishnu is traditional, not explicit in the verse.
- 140:43: Violence: battle context; caveat added.
- 140:44: Tripura story; the alignment of the three cities is the well-known tradition, marked as such.
- 140:45: Violence: the arrow released at Tripura; caveat added.
- 140:46: Violence: burning of Tripura begins; caveat added.
- 140:47: Violence: Shiva's remorse after the arrow; caveat added. The reason (Maya as devotee) comes from the next verse.
- 140:48: Aftermath of the Tripura arrow; Shiva's reply comes in the next verse.


# Second list (all-sense.json)

## Standing caveats and where they are used


## Low confidence (read these first)

None.

## All other reviewNotes



## Printed Hindi differs from the Sanskrit, or is followed for an obscure word (both lists)

None so far.
