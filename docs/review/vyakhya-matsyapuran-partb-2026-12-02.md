# Matsya Purana व्याख्या, part B: review note (cumulative, 02 Dec 2026 21:50 UTC)

## Status

- **Main list (all.json): 240 entries, 100:2 to 106:50**, in reading order, from chapter 100 onward (chapters 7 to 99 are written in another thread). Confidence: 240 high, 0 low, 0 medium. Low only where the Sanskrit itself is corrupt or too obscure to be certain; each low entry says plainly what is uncertain.
- **Second list (all-sense.json): 0 entries.** These verses (chapters 7 to 176) carry only an English OCR placeholder `commentary: "Sense: ..."` and no व्याख्या. Confidence: 0 high, 0 low.
- Only keys with no व्याख्या on current master are included; master's own entries are never overwritten.
- **Model.** Written by Sonnet writers and checked by a separate Sonnet verifier for every verse (Ishank's choice of 2 Dec, 18:12 UTC, "Continue on Sonnet now"). Every entry carries `"model": "claude-sonnet"`. Published without a later recheck, as chosen.

## Batches handed over

- **Batch 1** (main list, files mbv000-015): 240 entries, 100:2 to 106:50 (vrata chapters 100-102, Prayaga mahatmya 103-106). Written by Sonnet, verified by a separate Sonnet verifier; 240 high. Handed over 02 Dec 21:50 UTC.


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

- **HINSA**, 4 entries: 103:5, 103:6, 103:21, 103:22
- **PHAL**, 134 entries: 100:30, 100:33, 100:37, 101:1, 101:3, 101:4, 101:5, 101:6, 101:7, 101:8, 101:9, 101:11, 101:12, 101:13, 101:14, 101:15, 101:16, 101:17, 101:18, 101:20, 101:21, 101:22, 101:23, 101:26, 101:27, 101:28, 101:30, 101:31, 101:32, 101:33, 101:34, 101:35, 101:36, 101:37, 101:38, 101:39, 101:40, 101:41, 101:42, 101:43, 101:44, 101:45, 101:46, 101:47, 101:48, 101:49, 101:50, 101:51, 101:52, 101:53, 101:54, 101:55, 101:56, 101:57, 101:58, 101:59, 101:60, 101:62, 101:63, 101:64, 101:65, 101:66, 101:67, 101:68, 101:69, 101:70, 101:71, 101:72, 101:73, 101:74, 101:75, 101:76, 101:77, 101:78, 101:79, 101:80, 101:81, 101:82, 101:83, 101:84, 102:8, 103:9, 103:25, 104:6, 104:7, 104:11, 104:13, 104:14, 104:15, 104:17, 104:18, 104:20, 105:1, 105:3, 105:4, 105:5, 105:6, 105:7, 105:9, 105:10, 105:11, 105:12, 105:13, 105:14, 105:16, 105:17, 105:18, 105:19, 105:20, 105:21, 105:22, 106:1, 106:9, 106:10, 106:19, 106:21, 106:23, 106:25, 106:26, 106:28, 106:31, 106:33, 106:35, 106:37, 106:38, 106:39, 106:40, 106:41, 106:42, 106:43, 106:45, 106:47, 106:48, 106:49
- **VARNA**, 2 entries: 105:15, 105:22
- **STRI**, 7 entries: 105:21, 106:8, 106:9, 106:37, 106:38, 106:39, 106:41
- **NARAK**, 1 entries: 106:5
- **PRANA**, 7 entries: 104:6, 105:3, 105:4, 105:8, 106:24, 106:34, 106:35

## Low confidence (read these first)

None.

## All other reviewNotes

- 100:7: Sanskrit run-on: the end of this verse and the start of the next are merged in the text.
- 100:11: Birth in a hunter family is described as terrible; the explanation keeps the blame on deeds, not on any community.
- 100:12: Last pada partly garbled ('tvadrik svasa', 'abhishasta'); the sense of utter loneliness is certain, the exact wording about sister and mother is not.
- 100:18: Anangavati is called a courtesan; explanation avoids judging her. Describes a vrata with a salt-mountain gift.
- 100:23: The reason for refusal ('bahusattvavalambanat') is not explained in the Sanskrit; the explanation gives only the literal sense.
- 100:24: Mentions fasting; the practice is made conditional on health.
- 100:29: Final word 'na pujanat' looks like a slip in the text; the sense (worship of Keshava as the cause) is clear from context.
- 100:30: Merit promise (phala-shruti); presented as the tradition's faith.
- 100:32: Mentions Kama's wives Rati and Priti; kept brief and non-graphic. Anangavati called a courtesan; handled without judgement.
- 100:33: Promise of nirvana for a vrata (phala-shruti); presented as the tradition's faith.
- 100:36: Dakshina to brahmins is part of the vrata rule; explanation reads it as generosity, not ranking.
- 100:37: Closing phala-shruti of the chapter; PHAL added.
- 101:1: Sanskrit begins with a page heading 'मत्स्य-पुराण १०१' merged into the verse; speaker not stated in the data; PHAL added for the sins-destroying claim.
- 101:2: Gift of a golden wheel, trident, cow and clothes for a year of nakta.
- 101:3: Sanskrit has a likely slip ('ऽस्माभिः'); PHAL added for the promised fruit.
- 101:4: Rudravrata: sesame cow and golden bull; PHAL added.
- 101:5: Lilavrata; PHAL added.
- 101:6: Pritivrata: abstain from oil massage in the four rainy months; PHAL added.
- 101:7: Verse is an incomplete sentence completed by the next; PHAL added for the promised gifts.
- 101:8: Gaurivrata: worship of a brahmin couple; PHAL added.
- 101:9: Incomplete verse; begins the Kamavrata completed in the next verse; PHAL added.
- 101:11: Incomplete verse, begins Shivavrata; PHAL added.
- 101:12: Conclusion of the Shivavrata; PHAL added.
- 101:13: Incomplete verse, begins Saumyavrata; PHAL added.
- 101:14: Completes Saumyavrata; Shiva and Keshava invoked together; PHAL added.
- 101:15: Incomplete verse, begins Saubhagyavrata (salt abstention and gift of bed and house); PHAL added.
- 101:16: Completes Saubhagyavrata; PHAL added.
- 101:17: Incomplete verse, begins Sarasvatavrata (evening silence); PHAL added.
- 101:18: Completes Sarasvatavrata; PHAL added.
- 101:20: Fruit of Sampadvrata; PHAL added.
- 101:21: First half of Ayurvrata; PHAL added in anticipation of the fruit in the next verse.
- 101:22: Completes Ayurvrata; PHAL added.
- 101:23: Incomplete verse, begins the Kirtivrata (completed in the next verses); PHAL added for the promised fruit.
- 101:26: Concluding verse of Samavrata (the same verse also names the vrata); PHAL added.
- 101:27: Vow involving feeding and gifts to girls; PHAL added; kept respectful, no statement about women's duties.
- 101:28: Completes Viravrata; PHAL added for the promised fruit.
- 101:30: Fruit of Pitrivrata (ancestors saved); PHAL added.
- 101:31: First half of Anandavrata (gift of water); PHAL added.
- 101:32: Completes Anandavrata; PHAL added.
- 101:33: First half of Dhritivrata; PHAL added.
- 101:34: Completes Dhritivrata; PHAL added.
- 101:35: Phala-shruti (ashvamedha merit, kingship); gift of a golden deer.
- 101:36: Phala-shruti (sun-world for a kalpa).
- 101:37: Phala-shruti (Vishnu's abode); chaturmasya observance.
- 101:38: Sentence continues in the next verse; gift of garlands and a ghee-cow.
- 101:39: Completes the previous verse; phala-shruti (Shiva's abode, health).
- 101:40: Sentence continues in the next verse; phala-shruti follows there.
- 101:41: Completes the previous verse; phala-shruti (Rudra's world).
- 101:42: Ritual detail: barley cooked in cow's urine (traditional purificatory rite); phala-shruti continues in next verse.
- 101:43: Completes the previous verse; phala-shruti (Gauri's world, kingship).
- 101:44: Phala-shruti (Varuna's world).
- 101:45: Phala-shruti (Vishnu's abode, kingship, beauty and fame).
- 101:46: Sentence continues in the next two verses; fire oblation.
- 101:47: Middle of a three-verse sentence; phala-shruti follows.
- 101:48: Completes the three-verse sentence; phala-shruti of liberation.
- 101:49: Gift of a cow with gold; phala-shruti (supreme state, no return).
- 101:50: Phala-shruti (Brahma's world); gift of a golden wish-tree.
- 101:51: Month-long fast: editor may add a health note; text has the slip 'यति' for 'याति'.
- 101:52: Phala-shruti (Rudra's world; seven hundred kalpas); gift of a golden earth.
- 101:53: Phala-shruti (Gauri's world); gift of a cow made of jaggery.
- 101:54: Phala-shruti (Brahma's world, 'rajaraja'); fortnight fast and gift of two tawny cows.
- 101:55: Phala-shruti (Shiva's world); gift of a water-pot with food.
- 101:56: Phala-shruti (Indra's city).
- 101:57: Phala-shruti (destruction of all sins).
- 101:58: Phala-shruti (Vishnu's abode, kingship); gift of a golden discus.
- 101:59: Phala-shruti (Lakshmi's world); gift of a pair of cows.
- 101:60: Phala-shruti (sun-world); gift of a milch cow.
- 101:62: Phala-shruti (Vishnu's world); gift of golden fruits and two cows.
- 101:63: Phala-shruti (sun-world); gift of a golden lotus and cows.
- 101:64: Phala-shruti (supreme state).
- 101:65: Phala-shruti (Shiva's abode); release of a bull (vrishotsarga).
- 101:66: Phala-shruti: promise of Shiva's world; cow-gift.
- 101:67: Phala-shruti: Shiva's world; fasting by day, eating at night.
- 101:68: Phala-shruti: Brahmaloka; seven-night fast.
- 101:69: Phala-shruti: Indra's world; sleeping outdoors is an ancient discipline, not advice.
- 101:70: Phala-shruti: Shiva, non-return; uncooked-food vow.
- 101:71: Phala-shruti: hundred kalpas in heaven; gift of a golden chariot.
- 101:72: Phala-shruti: Satyaloka; gift of a golden chariot with elephants.
- 101:73: Phala-shruti: lordship of Yakshas; cow-gift at the close of a fast.
- 101:74: Phala-shruti: Varuna's world; night in water is a literal ancient austerity and is not recommended.
- 101:75: Phala-shruti: moon's world; chandrayana is a demanding fast, not advice.
- 101:76: Phala-shruti: heaven; panchatapa is a severe fire austerity, not advice.
- 101:77: Phala-shruti: good destination after gift of a cow.
- 101:78: Phala-shruti: a kalpa in heaven, then kingship; wet clothes in Magha is a literal austerity, not advice.
- 101:79: Phala-shruti: sun's world; gift of a house.
- 101:80: Phala-shruti: food, cows and moksha; worship of a married couple.
- 101:81: Phala-shruti: Shiva's temple; gift of a salt vessel.
- 101:82: Phala-shruti: Vaishvanara's state; once-a-day meal.
- 101:83: Phala-shruti: lordship of the universe, destruction of great sins; ten cows and gold.
- 101:84: Phala-shruti for reciting and hearing the list of sixty vratas.
- 101:85: Closing of the sixty-vrata teaching, addressed to Narada; the speaker is not named in the data.
- 102:1: Sanskrit begins with the new chapter heading 'मत्स्य-पुराण १०२'; verse proper says bathing brings purity of body and mind.
- 102:5: Names a speaker 'Vayu' as quoted in the verse; the number is three and a half crore.
- 102:8: Ritual promise: Ganga becomes present when the names are recited.
- 102:16: Janeu/upavita posture instruction paraphrased; verse has first-person 'mayā', quoted.
- 102:20: Ritual posture paraphrased (apasavya, left knee); pitri classes only named.
- 102:21: Names of pitri classes only listed; no specific claims beyond the verse.
- 102:22: Names of Yama; tradition's view of death, not a hell passage.
- 102:23: Yama's epithets; Chitragupta's role stated as tradition's view.
- 102:26: Transition from tarpana to sun worship.
- 102:31: Ritual closing; touching a dvija, cow and gold is described as auspicious contact only.
- 103:1: Verse text begins with the page-heading marker 'matsya-purana 103' (a chapter start, not a colophon); first-person narrator quoted.
- 103:4: Mentions war casualties as the king's reflection.
- 103:5: War and killing described as the king's grief; HINSA caveat added.
- 103:6: Despair in grief after the war ('what use is life'); no resolve to die. HINSA caveat for the war context; an editor may wish to check tone.
- 103:9: Phala-shruti style promise (Vishnuloka); sin and release as Yudhishthira's own thought.
- 103:13: The verse does not say how Markandeya learned of the king's state; commentary stays within the text.
- 103:20: Yudhishthira alludes to the war and kinsmen's death; mild Himsa context, no caveat needed.
- 103:21: Violence: Markandeya consoles Yudhishthira about war-guilt; HINSA caveat added.
- 103:22: Violence: kshatriya duty consoling war-guilt; HINSA caveat added.
- 103:25: Phala-shruti begins: Prayaga as remover of sins; PHAL caveat added.
- 104:6: Self-harm theme: praise of dying at Prayaga; PHAL and PRANA added.
- 104:7: Other tirthas said to remove all sin; PHAL added.
- 104:11: Phala-shruti about sins destroyed by remembering Prayaga; PHAL added.
- 104:13: Phala-shruti: sin said to vanish on entering Prayaga; PHAL added. The five kundas are not named in the verse.
- 104:14: Phala-shruti: supreme state by merely remembering the Ganga; PHAL added.
- 104:15: Phala-shruti: purification of seven generations; PHAL added.
- 104:17: Phala-shruti: freedom from sin and fulfilled wishes at the confluence; PHAL added.
- 104:18: Phala-shruti: month-long stay at Prayaga with tarpana; PHAL added.
- 104:20: Phala-shruti: heaven for all beings who touch the Prayaga waters; PHAL added.
- 105:1: Printed page header 'मत्स्य-पुराण १०५' is merged into the Sanskrit; phala-shruti, PHAL added.
- 105:2: Last pada says Prayaga is never to be told; the verse does not give the reason.
- 105:3: Self-harm theme: praise of giving up life between Ganga and Yamuna; PHAL and PRANA added. Sentence completes in the next verse.
- 105:4: Self-harm theme: heavenly reward for dying at the confluence; PHAL and PRANA added.
- 105:5: Heaven description includes women (kept brief and non-graphic); phala-shruti.
- 105:6: Phala-shruti about heaven.
- 105:7: Phala-shruti about rebirth after heaven.
- 105:8: Self-harm theme: commends leaving life while remembering Prayaga; PRANA caveat added.
- 105:9: Phala-shruti about heaven.
- 105:10: Heaven description mentions women; kept non-graphic. Phala-shruti.
- 105:11: Phala-shruti: heaven, fall, kingship.
- 105:12: Phala-shruti: rebirth in a virtuous, wealthy state.
- 105:13: Gift of a cow (phala-shruti); verse is syntactically incomplete without the next ones.
- 105:14: Gift of gold and jewels, fruit of the tirtha (phala-shruti); read with the verses before and after.
- 105:15: Verse addresses the dvija; VARNA caveat added.
- 105:16: Gift of a cow; verse continues into the next two.
- 105:17: Gift of a cow; verse continues from 105:16 and into 105:18.
- 105:18: Gift of a cow; phala-shruti. Verse completes the sentence begun in 105:16.
- 105:19: Phala-shruti about a cow-gift.
- 105:20: Phala-shruti: cow-gift, avoiding hell, Uttarakuru.
- 105:21: Phala-shruti: cow-gift carries dependents (sons, wife, servants); STRI caveat added because the wife is listed among dependents.
- 105:22: Phala-shruti: cow-gift as protection; recipient is the best of the twice-born, so VARNA caveat added.
- 106:1: Sanskrit begins with a page-header artifact (Matsya Purana 106); listener's claim of freedom from sins is phala-shruti.
- 106:3: The Sanskrit uses 'ते'; the speaker is not named in the data.
- 106:5: Hell and ancestors; NARAK caveat added. The phrase 'gavam krosta' is obscure and may be corrupt.
- 106:8: Marriage of a daughter; STRI caveat added. The verse does not mention the bride's own consent.
- 106:9: Phala-shruti; mentions wives and sons as fruits, kept neutral; STRI caveat added.
- 106:10: Phala-shruti about heaven until dissolution.
- 106:15: Stray 'यत्' after 'संस्तुवंश्च' is a digitisation slip; sense certain.
- 106:19: Verse merges two statements; praise of Prayaga as most meritorious (phala-shruti).
- 106:21: Phala-shruti equating bathing with Rajasuya and Ashvamedha.
- 106:23: Phala-shruti; large numbers are traditional glorification.
- 106:24: Self-harm theme: verse praises giving up life at the confluence; caveat added.
- 106:25: Hyperbolic devotional claim about those who have not reached Prayaga; not a condemnation of anyone.
- 106:26: Phala-shruti: freedom from all sins by seeing Prayaga.
- 106:28: Phala-shruti about ferrying ten ancestors and ten descendants.
- 106:31: Phala-shruti: Ashvamedha fruit for three nights' stay.
- 106:33: Phala-shruti: Ashvamedha fruit and heaven for as long as sun and moon last.
- 106:34: Self-harm theme: introduces fruit of giving up life at Urvashi-ramana; caveat added.
- 106:35: Self-harm theme and phala-shruti: years in heaven for giving up life at the tirtha; caveats added.
- 106:37: Phala-shruti and statement about women as a reward; caveats added.
- 106:38: Phala-shruti with royal pleasure imagery and women; caveats added.
- 106:39: Phala-shruti with luxurious household imagery; kept non-graphic; caveats added.
- 106:40: Phala-shruti: kingship for a month of one meal a day.
- 106:41: Phala-shruti with women and gold imagery; caveats added.
- 106:42: Phala-shruti: wealth and return to the tirtha.
- 106:43: Phala-shruti: Brahmaloka for sandhya at Sandhyavata.
- 106:45: Phala-shruti: rebirth in a wealthy family.
- 106:47: Phala-shruti: Ashvamedha fruit and prosperity.
- 106:48: Phala-shruti equating going to the tirtha with Vedic study, truthfulness and ahimsa.
- 106:49: Phala-shruti; Ganga at Vindhya region compared with Kurukshetra.


# Second list (all-sense.json)

## Standing caveats and where they are used


## Low confidence (read these first)

None.

## All other reviewNotes



## Printed Hindi differs from the Sanskrit, or is followed for an obscure word (both lists)

None so far.
