# Kurma Purana व्याख्या: review note for the 122 English-only verses

**Status:** all 122 verses whose only `commentary` is an English or OCR "Sense: ..." line now have a Hindi व्याख्या (file all-sense.json, keys from kq_miss.json, 24:6 to 90:39). Confidence: 122 high, 0 low, 0 medium. None of these keys is in all.json, and none has a व्याख्या on master (checked against 2a12e81). The existing English `commentary` is left as it is.

**How checked:** same as the main list. Each entry was drafted from the Sanskrit (the English Sense line was ignored as unreliable) and then verified by a separate reader, who set high or low. Every file passed `chkv.sh` at handover. Written and verified by Sonnet subagents (the larger model had hit its weekly limit; Ishank chose to continue on Sonnet).

## Low confidence (Sanskrit corrupt or ambiguous)

- none

## Caveats added

- **HINSA** (3): 83:5, 83:6, 83:43
- **PHAL** (19): 36:11, 36:12, 36:13, 36:15, 47:10, 47:15, 47:17, 47:25, 47:31, 47:35, 47:38, 83:10, 83:20, 83:42, 90:34, 90:35, 90:37, 90:38, 90:39
- **VARNA** (24): 47:9, 47:18, 47:23, 47:29, 47:36, 77:36, 83:1, 83:5, 83:9, 83:10, 83:11, 83:12, 83:13, 83:14, 83:15, 83:18, 83:19, 83:21, 83:30, 83:32, 83:34, 83:35, 83:36, 83:43
- **STRI** (16): 67:36, 83:12, 83:24, 83:25, 83:26, 83:27, 83:28, 83:29, 83:30, 83:31, 83:32, 83:33, 83:34, 83:35, 83:36, 83:37
- **NARAK** (1): 67:13
- **ATMA** (11): 36:11, 36:12, 36:13, 83:1, 83:2, 83:12, 83:13, 83:14, 83:22, 83:23, 83:24

## Other entries with a review note

- 36:11: Offering the body to birds at Prayaga; ATMA and PHAL caveats added.
- 36:12: Fruit of the body-offering of 36:11 (heaven, then a righteous king); ATMA and PHAL caveats added.
- 36:13: Phala-shruti continuing the body-offering of 36:11; ATMA and PHAL caveats added.
- 36:15: Phala-shruti for the Rinapramochana tirtha; PHAL caveat added.
- 38:17: Sanskrit omits the ordinal for the second varsha; the site Hindi supplies it from the previous verse.
- 38:19: Hindi on the site breaks off mid-list; the rest of the sons are in the next verse.
- 39:26: Sanskrit has OCR damage (ऽपुयूर्ध्वं, ध्रु वः); read as ऽप्यूर्ध्वं and ध्रुवः.
- 47:1: Begins with the colophon of Purva-vibhaga adhyaya 46; the verse proper starts the Plakshadvipa description.
- 47:6: Sanskrit text has a corruption (पितामहपुपासते for पितामहमुपासते).
- 47:9: Varna classification in a mythic island; VARNA caveat added.
- 47:10: Promise of union (sayujya) and likeness (sarupya); PHAL caveat added.
- 47:15: Names of rivers described as sin-removing; PHAL caveat added.
- 47:17: Union/likeness/same-world fruits promised; PHAL caveat added.
- 47:18: Varna and colour classification on a mythic island, includes the word vrishala; VARNA caveat added.
- 47:21: Site Hindi says seven rivers (आदि सात), but the Sanskrit names six.
- 47:23: Varna names on a mythic island; the meaning of मन्देह is unclear; VARNA caveat added.
- 47:25: Union/likeness/same-world fruits promised; PHAL caveat added.
- 47:29: Varna names on a mythic island; VARNA caveat added.
- 47:30: Sanskrit has हेमैः where होमैः is meant, per the site Hindi.
- 47:31: Four forms of liberation promised by Shiva's grace; PHAL caveat added.
- 47:35: Health and freedom from sorrow promised from drinking the rivers' water; PHAL caveat added.
- 47:36: Names the four peoples of Shakadvipa with the varna mapping; VARNA caveat added. Hindi reads मानस for मानवा.
- 47:38: Phala for worship (four kinds of closeness to the Sun); PHAL caveat added.
- 47:44: Sanskrit prints निर्बोजयोगेन (OCR slip for निर्बीज); the Hindi has निर्बीज. Read as निर्बीज.
- 47:47: Shiva-devotees inside Shvetadvipa; the verse mixes Shaiva marks with Garuda as vehicle.
- 47:50: Print reads संसुक्तम् (likely संयुक्तम्). Line shows three padas of extra length.
- 59:1: Chapter-end colophon (Ishvara Gita adhyaya 7 of Uparivibhaga) merged into the verse; the next adhyaya begins.
- 67:13: Hindi glosses अलिङ्गी as 'अधिकाररहित' (interpretive); verse condemns hypocrisy in ascetic dress, not ascetics. Rebirth as a lower being is the threatened result; NARAK caveat added.
- 67:36: Traditional impurity rule about menstruating women (udakya); STRI caveat added.
- 70:8: Printed Hindi belongs to a different verse (a footnote on three shraddhas); this entry follows the Sanskrit.
- 77:36: Brahmin-centred worship rule; VARNA caveat added. Printed 'सतस्यां' looks corrupt; sense taken from the Hindi.
- 83:1: Chapter-end colophon (Uparivibhaga adhyaya 31) merged into the verse; prescribes death by drinking molten liquor as expiation; ATMA and VARNA caveats added.
- 83:2: Continues the expiation for drinking liquor; ATMA caveat added. Hindi adds 'मरने पर'.
- 83:3: Gentler alternative expiation (meditation on Narayana). The twelve years in the Hindi is not in the Sanskrit line.
- 83:4: Hindi adds 'ब्राह्मण के' before सुवर्ण, which the Sanskrit does not say.
- 83:5: Describes a king striking a thief with a pestle as expiation; HINSA and VARNA caveats added.
- 83:6: Penal-expiation instruments carried by the offender; the sentence completes in 83:7. HINSA caveat added.
- 83:7: Completes the sentence begun in 83:6; penal confession scene.
- 83:9: Brahmahatya-vow as penance for gold theft; the 12-year term in the Hindi is not in the Sanskrit. VARNA caveat added.
- 83:10: Expiation by Ashvamedha avabhritha or gold-gift; PHAL and VARNA caveats added.
- 83:11: Year-long krichchra for a brahmin gold-thief; VARNA caveat added.
- 83:12: Sexual transgression with a guru's wife and a self-inflicted fiery penance, kept brief and non-graphic; ATMA, STRI and VARNA caveats added.
- 83:13: Self-mutilation and walking south until death as expiation; kept brief and non-graphic; ATMA and VARNA caveats added.
- 83:14: Alternatives including death in defence of the guru and thorny-branch embrace; ATMA and VARNA caveats added.
- 83:15: Repeats expiation alternatives; VARNA caveat added.
- 83:16: Severe fasting austerity (one meal in four days); sentence continues in 83:17. No caveat constant fits; text warns against reading it as neglect of health.
- 83:17: Completes the thorny-branch/ground-sleeping penance of 83:14-16; chandrayana mentioned only by name in the verse.
- 83:18: Expiation for association with 'patita' (fallen) persons; VARNA caveat added.
- 83:19: Tapta-krichchra and proportional penance for association with the fallen; VARNA caveat added.
- 83:20: Closes the expiation list with tirtha-travel as atonement; PHAL caveat added.
- 83:21: Lists the four mahapatakas plus association; sentence completes in the next verse. VARNA caveat added.
- 83:22: Self-immolation or fasting to death prescribed as expiation for mahapataka; ATMA caveat added.
- 83:23: Verse prescribes burning one's body at tirthas for deliberate mahapataka; ATMA caveat added.
- 83:24: Incest expiation (fire-entry) stated non-graphically; ATMA and STRI caveats added.
- 83:25: Expiation for forbidden unions with kin, stated non-graphically; STRI caveat added.
- 83:26: Continuation of the expiation for forbidden unions; STRI caveat added.
- 83:27: Expiation for adultery with a brother's wife, stated non-graphically; STRI caveat added.
- 83:28: Expiation for forbidden unions with cousins, stated non-graphically; STRI caveat added.
- 83:29: Expiation list for adultery with a friend's wife or a sister-in-law, stated non-graphically; STRI caveat added.
- 83:30: Menstruating woman and a candali; VARNA and STRI caveats added, stated non-graphically.
- 83:31: Gotra/pravara prohibition in expiation, stated non-graphically; STRI caveat added.
- 83:32: Verse on a maiden being defiled; stated non-graphically. STRI and VARNA caveats added; editor should read first.
- 83:33: Brief, non-graphic note on sexual impurity expiation; STRI caveat added.
- 83:34: Brief, non-graphic note covering a courtesan and a cow; STRI and VARNA caveats added.
- 83:35: Brief, non-graphic note on bestiality and a fallen woman; STRI and VARNA caveats added.
- 83:36: List names women by occupation and jati (candali-type labels); VARNA and STRI caveats added.
- 83:37: Brahmacharin's lapse; the expiation (donkey hide, begging) stated briefly and non-graphically; STRI caveat added.
- 83:38: Continuation of the avakirni's expiation; no sensitive caveat needed beyond context.
- 83:39: Brahmacharin's expiation via brahmahatya-vrata; stated briefly.
- 83:40: Brahmacharin's lapses including nocturnal emission, stated briefly and non-graphically.
- 83:41: Japa-based expiation for the avakirni; continues into 83:42.
- 83:42: Gayatri japa expiation with promise of freedom from sin; PHAL caveat added.
- 83:43: Expiation for killing a kshatriya unintentionally; VARNA and HINSA caveats added.
- 90:34: Phalashruti for bathing at Chandrabhaga; PHAL caveat added.
- 90:35: Phalashruti: Sangameshvara bathing equal to all sacrifices; PHAL caveat added.
- 90:37: Phalashruti: akshaya phala for bathing and giving; PHAL caveat added.
- 90:38: Phalashruti: freedom from all sins and Surya-loka for the poor, sick and sinful; PHAL caveat added.
- 90:39: Phalashruti: svargaloka for bathing at Margeshvara; PHAL caveat added.
