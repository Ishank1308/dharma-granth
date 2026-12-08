# Agni Purana (agnipuran) व्याख्या hand-over

Status: 360 entries in all.json (files agv000-agv120, keys 52:9 to 64:6, not yet on master), 312 high, 48 low, 0 medium. Built against master 0c6d4b4; 1443 keys already on master (published from earlier parts) were left out. updates.json holds 7 of those whose text changed since publishing (loanword sweeps): 3:5, 4:7, 4:9, 9:2, 18:13, 27:36, 46:9.

Parts handed over so far: 5 (see reports.txt). Keys are plain `chapter:verse` (no dotted numbers), so the reader looks them up directly.

## How it was checked

Each part: Sonnet writer agents drafted 3 files of 15 verses each from the Sanskrit (the site has no Hindi for this book; the English on ~6,990 verses is loose and sometimes wrong). Then separate verifier agents (main model), who had not written them, construed every verse from the Sanskrit and the whole chapter, fixed wrong meanings, removed invented details and outside quotations, checked caveats and endings, and set confidence (high, or low only for corrupt or truncated Sanskrit). The lead re-ran chkv.sh on every file (keys, 170-290 words, nukta, first person, repetition, the site register check: 0 sentences to fix) and a loanword scan.

## Data problems in the site text

- The Sanskrit is a digitised printed edition with its apparatus: footnote markers like (१) in ~2,290 verses, and variant-reading blocks ("… इति घ, चिह्नितपुस्तकपाठः") inside ~265 verses. Entries skip them and say so in the reviewNote. Worth stripping from the scripture text in a separate fix.
- Most chapters' first verse starts with the chapter title word (for example मत्स्यावतारवर्णनं); entries treat it as a title.
- The site English is wrong in places, e.g. 10:13-14 (who cut whose ears and nose), 12:21 (Arjuna entrusted to Govinda). Entries follow the Sanskrit.

## Low confidence

- 52:12: Cryptic mantra-code (tantric symbol words); the exact sense of 'अग्नि', 'दीर्घाष्टक' and 'जाति' here is uncertain. Presented as the Purana's description of a rite, not a prescription.
- 52:13: Cryptic mantra-code; 'मन्दिर', 'अग्नि', 'सुवर्ण', 'रसक' are tantric symbol words whose letters are not fixed by this verse. Sense uncertain.
- 53:2: The number meant by 'मूर्तिभिः' (three or eight) and so the division of the length are uncertain; the text says so.
- 53:9: 53:9-12 describe the marking lines (लक्षण) on the linga in very compressed technical Sanskrit; the exact placement of the lines is uncertain and the text says so.
- 53:10: 'वैयमन' is obscure and 'उत्तरे' ambiguous (largest linga or upper part); the text says so.
- 53:11: Sanskrit carries the edition's variant-reading footnotes; the verse proper is explained. Which part is meant and what line results are not stated; the text says so.
- 53:12: Which two lines are joined ('तयोः') is not stated; the text says so.
- 54:14: Cutting rule in numeral code; which parts are removed from which measure is uncertain, and the text says so.
- 54:15: The numbers 'विंशति' and 'त्रियुग' are not tied to a stated part; the text says so.
- 54:20: The phrase 'षट्सु चाष्टोत्तरेषु च' cannot be construed with certainty; sense given is tentative.
- 54:21: The four type names in the second half ('भागेश', 'अमीश', 'देवेज्य', 'तुल्य') are not explained and 'अमीश' looks corrupt; the text says so.
- 54:23: The compressed opening phrase and the 'three tattvas' are not spelled out in the verse; the tattva names are from Shaiva tradition, flagged as such in the text.
- 54:27: Compressed numerals; exact proportions and even the split of the four type names cannot be derived with certainty; the text says so.
- 54:29: Sanskrit carries the edition's variant-reading footnotes; the verse proper is explained. 'स्थौल्याद्यवधूतं' is unclear (a variant reading is used to explain it) and 'जिन' is read tentatively as the numeral 24.
- 54:30: Very compressed counting verse; 'भक्तैः' is read as 'divided' (not 'devotees', as the site English has) and 'जिन' as the numeral 24, both tentatively; a manuscript reading is used for 'नाद्ये'.
- 54:31: Compressed numbers and the referent of '14,000 and 1,400' are not given; sense tentative.
- 54:32: Compressed geometry; printed 'चिन्त्यात्' read with the variant 'छिन्द्यात्' (cut); the referent of 'three set in the middle' is not stated.
- 54:40: Compressed numerals and variant readings; the exact ratios cannot be derived from the verse.
- 54:41: Compressed terms 'मूर्ति', 'अग्नि', 'पद' used as number-words; the resulting division is not clear.
- 54:43: 'भुजाक्षिभिः' may be number-words (2, 2) or arms and eyes; 'कराभ्यां मुकुलीकृत्य' has a variant 'कर्णाभ्यां कुण्डलीकृत्य'; both stated as uncertain.
- 54:45: 'कर्णपादाधिकाः' and 'पश्चिमोर्जितम्' are obscure (the latter possibly a corruption of 'west left out'); stated as uncertain.
- 54:47: Sanskrit carries the edition's variant-reading footnotes mid-key; the verse proper is explained. Sense of 'भुजहीनं' and the fifth part of the arm is uncertain.
- 55:2: Compressed ratios; which measure is taken as base is not clear.
- 55:5: Referent of 'ईश' is unclear (possibly the spout's shaft, ईषा, not the linga); variant readings marked on it.
- 56:3: Compressed numbers and divisions for the pavilion; sentence continues in the next key.
- 57:6: 'दिक्षु वाय्वादौ' (marked with a variant footnote) does not fit the eight-direction sequence that ends with Damodara in the northeast; the direction of each name is left open in the text.
- 57:26: Last verse of ch. 57 ends on the gerund 'कृत्वा' with no main verb; whether the emblems are fashioned of gold or placed in a gold vessel, and what follows, is not stated.
- 58:18: 'के ददेत्' carries a variant footnote and is unclear ('on the head'?); the verse also gives no object or act for the 'मा नस्तोके' mantra. Uncertainty stated in the text.
- 58:30: 'शकलीकृतिः' is unclear (possibly सकलीकरण, nyasa, but unconfirmed) and the first half-line has no verb; both points are stated in the text.
- 59:39: The phrase 'मूलञ्च दशमाक्षरम्' is ambiguous (ten-syllable mula, or the tenth syllable), and how twelve vowels yield the anga-mantras is not stated; said in the text.
- 59:44: 'सबलं त्रितयम्' (the triad in the nave) is not explained in the verse; its content is uncertain, as the text says.
- 59:57: Reading of 'सामाधिपानां' and the syntax of the closing phrase are uncertain, as the text says; 'हेमगाम्' may be a golden cow or gold and a cow.
- 60:29: First line 'यात्रावर्षादिकं दृष्ट्वा' is obscure (variant 'कृत्वा'); the uncertainty is stated in the text.
- 61:6: Reference of 'चतुर्मुखं' (Brahma, or 'on four sides') is ambiguous; stated in the text.
- 61:11: Meaning of 'वैराजभूतान्तं' is uncertain; the sense is given with that caution.
- 61:14: The words 'वृकल' and 'ग्रहगुप्तां' are unclear in the printed text; sense given with caution.
- 61:16: Whether 'गरुत्मतः' names the four figures (Garudas) or adds Garudas to the four Vighneshvaras is unclear; stated in the text.
- 61:21: The first half of the verse is obscure in the printed text (especially 'पाषाणादिष्वेव जलं'); sense given with caution.
- 61:29: Second line ('विम्बार्धमानं दण्डस्य त्रिभागेनाथ', variant 'चक्रन्तु') does not say clearly what is measured; the uncertainty is stated in the text.
- 61:31: The third measure ('तृतीयार्धेन') is unclear in the printed text; sense given with caution.
- 61:35: The first half ('ध्वजे चार्धेन विज्ञेया पताका मानवर्जिता') is obscure: the pataka is both 'by half' and 'without measure'; sense given with caution.
- 61:42: The epithet 'बलाबलां' is doubtful in the printed text (the same word recurs at 63:9); left unexplained, the rest of the verse is clear.
- 62:7: Text is compressed and partly unclear ('सौवर्णकर्दमात्', 'मन्त्रेणापः सृजन् क्षितिम्'); the Ishana head-bath and the 81 pots are clear, the rest is tentative.
- 62:13: 'मालात्' (probably 'मूलात्') and 'स्वर्गादि भावयेत्' are unclear; the closing rite and gifts are clear. Sanskrit carries the edition's variant-reading footnotes; the verse proper is explained.
- 63:9: 'बलाबलां' is doubtful (perhaps 'चलाचलां', movable and fixed images; same word at 61:42) and 'इन्द्रादिकां' is oddly feminine; the announcement of book consecration is clear.
- 63:10: Terse syntax ('लेख्यञ्च लिखितं पुस्तं गुरुर्विद्यां हरिं यजेत्'); sense of the guru worshipping Vidyā and Hari with the book on a reed-leaf seat is tentative.
- 63:20: Syntax runs across 63:20-21 and the first line is compressed; sense of 'as many leaves and letters as there are' is tentative. Phala-shruti caveat added.
- 64:5: 'भद्रके … स्वस्तिके' (shapes of what?) and 'चाप्यकुण्डे' are unclear; pots at the door, fire-installation and full oblation are clear.

## Caveats (constant: keys)

- ABHICHAR (2): 63:2, 63:3
- HINSA (3): 52:16, 63:2, 63:3
- JYOTISH (3): 54:24, 54:25, 54:26
- PHAL (16): 53:7, 54:1, 54:2, 54:4, 54:35, 56:2, 60:34, 60:35, 61:17, 61:18, 61:33, 61:34, 61:50, 63:19, 63:20, 63:21

## Review notes (177; 33 of them only about edition footnotes)

- 52:10: Two pieces of the weapon compounds ('विश्वभय', 'कार्ध') are unclear in print; the text says so and explains only the certain weapons.
- 52:11: Printed 'प्रेताशनः' may stand for 'प्रेतासनः' (seated on a corpse); the text gives both and says the reading is uncertain.
- 52:12: Cryptic mantra-code (tantric symbol words); the exact sense of 'अग्नि', 'दीर्घाष्टक' and 'जाति' here is uncertain. Presented as the Purana's description of a rite, not a prescription.
- 52:13: Cryptic mantra-code; 'मन्दिर', 'अग्नि', 'सुवर्ण', 'रसक' are tantric symbol words whose letters are not fixed by this verse. Sense uncertain.
- 52:15: The closing phrase 'स्कन्दगणादर्शशलाकया' (Lalita's attributes) has an unclear construction; the text says so. Gauri's two- and four-armed forms read as alternatives.
- 52:16: 'सशहस्ता' is probably a slip for 'दशहस्ता'. Slaying of the buffalo (Mahisha) in the iconography; caveat added.
- 53:2: The number meant by 'मूर्तिभिः' (three or eight) and so the division of the length are uncertain; the text says so.
- 53:3: 'वर्णार्धम्' is read as a slip for 'कर्णार्धम्' (half the diagonal), the standard way to cut an octagon from a square; the next verse confirms the octagon.
- 53:7: Printed 'चिस्तरः' is read as a slip for 'विस्तरः'. Promise of fruit; caveat added.
- 53:9: 53:9-12 describe the marking lines (लक्षण) on the linga in very compressed technical Sanskrit; the exact placement of the lines is uncertain and the text says so.
- 53:10: 'वैयमन' is obscure and 'उत्तरे' ambiguous (largest linga or upper part); the text says so.
- 53:12: Which two lines are joined ('तयोः') is not stated; the text says so.
- 53:16: The purpose of the central hollow is not stated; the text says so.
- 53:17: The drainage purpose is the tradition's reading of the 'खात' and its downward slope; the verse itself does not mention water.
- 53:18: 'विकाराङ्गं' is read as the numeral word for sixteen (vikara = 16), supported by 55:6.
- 53:21: The second half-verse is compressed (what the first third measures is unclear); the text says so.
- 53:22: The opening measure of the spout ('मूलेङ्गुल्यग्रविस्तारम्') is compressed; the text says so.
- 54:1: Promise of increased intellect; caveat added.
- 54:2: 'भूतये' promises prosperity from a cloth linga; caveat added.
- 54:3: The ranking of materials is the Purana's; it does not make worship of humbler materials invalid (see 54:1-2).
- 54:4: Promise of worldly enjoyment and liberation; caveat added.
- 54:5: The sense of 'वर्धयेत्' in the first half is uncertain; the text says so.
- 54:6: The sense of 'वामे' at the start is unclear; the text says so.
- 54:8: Printed 'पञ्चशाङ्गुलं' is read as a slip for 'पञ्चदशाङ्गुलं' (15 angulas), confirmed by 54:11-12.
- 54:12: 'षद्वादि' is read as a slip for 'षडादि'.
- 54:14: Cutting rule in numeral code; which parts are removed from which measure is uncertain, and the text says so.
- 54:15: The numbers 'विंशति' and 'त्रियुग' are not tied to a stated part; the text says so.
- 54:16: The second half (what is reduced by a quarter) is not clear from the Sanskrit; the text says so.
- 54:18: The middle phrase 'द्व्यन्तरो वामवामञ्च' is unclear; the text says so and explains the certain parts.
- 54:20: The phrase 'षट्सु चाष्टोत्तरेषु च' cannot be construed with certainty; sense given is tentative.
- 54:21: The four type names in the second half ('भागेश', 'अमीश', 'देवेज्य', 'तुल्य') are not explained and 'अमीश' looks corrupt; the text says so.
- 54:23: The compressed opening phrase and the 'three tattvas' are not spelled out in the verse; the tattva names are from Shaiva tradition, flagged as such in the text.
- 54:24: Auspiciousness by remainders; caveat added. Printed 'सुरैः' is probably 'स्वरैः' (seven notes), since 54:25 gives the results by note; 'कृतिं' may mean the square or just the count.
- 54:25: Printed 'परे शुभाः' (others auspicious) conflicts with the usual aya scheme; the text suggests 'परेऽशुभाः'. Caveat added.
- 54:26: Continues the auspicious list; caveat added.
- 54:27: Compressed numerals; exact proportions and even the split of the four type names cannot be derived with certainty; the text says so.
- 54:30: Very compressed counting verse; 'भक्तैः' is read as 'divided' (not 'devotees', as the site English has) and 'जिन' as the numeral 24, both tentatively; a manuscript reading is used for 'नाद्ये'.
- 54:31: Compressed numbers and the referent of '14,000 and 1,400' are not given; sense tentative.
- 54:35: Verse announces fruits that differ by the worshipper's desire; PHAL caveat added.
- 54:39: Printed 'अनाद्य' is probably 'अनाढ्य' (the wealthy-type linga named earlier); marked as a probable slip.
- 54:41: Compressed terms 'मूर्ति', 'अग्नि', 'पद' used as number-words; the resulting division is not clear.
- 54:42: Face-carving measure; 'अर्कांश' read as one-twelfth (sun = 12), from tradition.
- 54:45: 'कर्णपादाधिकाः' and 'पश्चिमोर्जितम्' are obscure (the latter possibly a corruption of 'west left out'); stated as uncertain.
- 55:2: Compressed ratios; which measure is taken as base is not clear.
- 55:9: Printed 'शिष्णूक्तं' read as a slip for 'विष्णूक्तं' (the measure given for Vishnu's image).
- 56:2: Verse says consecration is done by those seeking desired fruits; PHAL caveat added.
- 56:3: Compressed numbers and divisions for the pavilion; sentence continues in the next key.
- 56:8: Four arch names (Sushobhana E, Subhadra S, Sukarma W, Suhotra N); 'आप्ये' read as west, 'सौम्ये' as north.
- 56:10: Printed 'कुर्याद्द्विचक्षणः' read as 'कुर्यात् विचक्षणः' (skilled person).
- 56:12: Colours read as those of the direction flags from context; the closing 'श्वेतवर्णादिकक्रमात्' is unclear.
- 56:15: 'कालमण्डनवर्जिताः' read tentatively as 'without dark patches'; the rest (128 pots) is clear.
- 56:19: Printed 'आगच्छाग्रे' read as 'आगच्छ अग्ने' (vocative of Agni).
- 56:26: Printed 'चार्वेदोन्' looks garbled (probably 'च अर्चयेत्'); the sense is clear from context.
- 57:1: Printed 'प्रोक्षोघ्नान्' read as a stray repetition of 'रक्षोघ्नान्'.
- 57:10: Second half-line has no verb of its own; it is construed with 57:11 'दक्षिणे न्यसेत्' (south pot), not with the east pot.
- 57:12: Verse has no verb; the list is completed and placed by 57:13 'अपरे न्यसेत्'.
- 57:26: Last verse of ch. 57 ends on the gerund 'कृत्वा' with no main verb; whether the emblems are fashioned of gold or placed in a gold vessel, and what follows, is not stated.
- 58:2: Kautuka in this verse is tied on the image's right hand (58:3 adds the preceptor's), not the preceptor's.
- 58:16: 'सौम्य' is read as the northern pot (Soma's quarter), giving the four directional pots of 57:8 across 58:16-17; the draft had read it as a 'gentle' eastern pot.
- 58:17: 'कुर्यादुद्वर्तनं हरेः' is read as opening the next step (unguent-rubbing with the herbs of 58:18), not as a bath from the western pot.
- 58:21: 'हिरण्मयेन' may be a golden vessel or, more likely in this mantra-by-mantra list, a mantra name; both readings are given.
- 58:24: Exact sense of 'सकलीपुष्पं' is unclear; explained only as a flower offering.
- 58:29: Draft had the image carried 'from the bed'; 'शय्याया मण्डपे' is read as 'to the bed pavilion', since the bath was on the bhadrapitha and the bed rites follow in 58:30 and 58:34.
- 58:30: 'शकलीकृतिः' is unclear (possibly सकलीकरण, nyasa, but unconfirmed) and the first half-line has no verb; both points are stated in the text.
- 58:32: 'पाददेशे त्रिपादिति' is construed with the utensils that follow (feet of the bed, matching 'शिरोदेशे' in 58:34); 'अम्बिका' as a utensil is unidentified.
- 59:2: Verse has only gerunds; the sentence runs on into 59:3 ('योजयेत्'), which begins the dissolution of the elements.
- 59:3: Ritual meditation on dissolving the elements; the fire seed-syllable is not named in the verse.
- 59:4: Ritual meditation dissolving the elements into their tanmatras; the 'साध्य' powers are named but not explained in the verse.
- 59:6: The verb 'अभ्यष्ट' is rare; its sense (the Lord turns to and pervades maya to create) is fixed by the next verse.
- 59:7: Pancharatra vyuha creation scheme; wording of the first half is slightly unclear in the printed text.
- 59:8: Pancharatra creation scheme; Aniruddha (rasa) and Brahma (gandha) are created separately, yet the second line treats them as one creator with a singular verb.
- 59:9: Cosmic egg passage; the half-line 'शक्तिरात्मोपसंहृता' is rendered literally, without elaboration.
- 59:10: Technical Pancharatra-Samkhya terms; the jiva's name can be split as 'व्याहृति' or 'अव्याहृति'; both noted in the text.
- 59:11: 'अष्टमूर्तिकी' is left unexplained as the verse does not say (one manuscript reads 'अष्टवृत्तिकी').
- 59:17: Nyasa of letters on body sites; presented as the Purana's procedure.
- 59:18: Nyasa of letters on body sites; presented as the Purana's procedure.
- 59:19: Nyasa of letters on body sites; the reasons for the placements are the commentary's reading, not stated in the verse.
- 59:20: Nyasa of letters on body sites; presented as the Purana's procedure.
- 59:21: Nyasa of letters on body sites; smell's tanmatra is placed on the shanks, not the nose, as printed.
- 59:22: Nyasa of letters on body sites; presented as the Purana's procedure.
- 59:23: Nyasa of letters on body sites; the finite verb sits in the next key.
- 59:24: Nyasa of letters; the tattva of 'घ' (water) is not named but is fixed by the sequence.
- 59:25: End of the 25-letter nyasa; the count of 25 comes from the whole sequence (verses 16-25), not from this verse alone.
- 59:26: Ritual meditation; the second half omits its noun (nadis, implied by the feminine plural); the main verb is in the next key.
- 59:27: Ritual meditation; the sixteen kalas are read as the moon's, as verse 43 of this chapter confirms.
- 59:28: Mantra text; the bija syllable is only named as a syllable; one manuscript reads 'क्रूंकार' for 'हकार'.
- 59:29: Mantra text; the bija syllables vary across manuscripts ('नाञ्च' read as 'नां च'); the five names are clear.
- 59:30: Ritual assignment of five shaktis to attendances; the fifth is in the next key.
- 59:31: Ritual meditation; 'प्रत्यर्चा' is read as the image or its worship, and the seed syllable is not glossed.
- 59:32: Ritual instruction; the mula mantra is quoted from the verse.
- 59:33: Nyasa on the image: the first half lists the sites for the mula mantra of 59:32, the second half begins the twelve names (Keshava to Damodara, 59:33-36).
- 59:35: Nyasa of Vishnu's names on the image; 'कक्ष्या' read as the girdle region. Name meanings are the general tradition.
- 59:36: Nyasa of Vishnu's names; 'दक्षिणायाम्' read with 'जङ्घायाम्' of 59:35 (the right shank). The list of six limbs is the traditional one, not in the verse.
- 59:37: Ritual instruction; 'आदिर्मूर्तेः' read as the primal (Vasudeva) image; the alternative continues in the next key.
- 59:38: Ritual instruction; the sentence runs into the next key.
- 59:39: The phrase 'मूलञ्च दशमाक्षरम्' is ambiguous (ten-syllable mula, or the tenth syllable), and how twelve vowels yield the anga-mantras is not stated; said in the text.
- 59:40: Ritual instruction; 'आदि' in 'गन्धादिना' is not itemised in the verse.
- 59:41: Ritual meditation; 'सगात्रम्' qualifies the seat (its limbs), not the deity.
- 59:42: Ritual meditation; the wheel is joined with the vowels; whose 'back' is meant is not stated.
- 59:44: 'सबलं त्रितयम्' (the triad in the nave) is not explained in the verse; its content is uncertain, as the text says.
- 59:46: Ritual instruction; the seeds of the twelve-syllable mantra are not listed in the verse.
- 59:47: Ritual instruction; the word 'द्विज' names the performer, and no claim about eligibility is made.
- 59:48: The verb 'अर्चयेत्' comes from 59:47: Purusha-sukta for the image, Shri-sukta for the pedestal.
- 59:54: Whose limbs are touched is not stated; the image is inferred from context. Sentence continues in the next key.
- 59:55: Three manuscripts read 'चतस्रः स्थापयेच्च गाः' (four cows) for the four rivers; the printed reading is explained.
- 59:57: Reading of 'सामाधिपानां' and the syntax of the closing phrase are uncertain, as the text says; 'हेमगाम्' may be a golden cow or gold and a cow.
- 60:1: First key of a new chapter; chapter title named in one clause.
- 60:2: 'चाण्डज' read as 'च अण्डज' (vocative to Brahma); the half-line construes with 60:3 (placement of the pedestal).
- 60:3: 'नपुंसकशिला' is a technical term for a class of stone, explained as such.
- 60:9: Eight-syllable mantra identified from tradition, not named in the verse.
- 60:10: Reads 'त्वमग्ने द्युभिः' and 'गायत्र्या' as two mantras for the samidh offering.
- 60:12: Exact form of the carrier 'ब्रह्मयान' is not described; the text says so.
- 60:16: Vamana story is referred to as the well-known background, not as content of the verse.
- 60:18: Reference of 'स्वं' in the half-verse is ambiguous; reading follows context.
- 60:19: 'पञ्चविंशतितत्त्वगं' admits two readings (in the 25 tattvas / as the 25th); both noted.
- 60:24: Whose heart is touched (image or officiant) is not stated; image read from context.
- 60:28: Subject of the first half taken as the main deity; context-based reading.
- 60:34: 'अवारितान् फलान्' read as the guru's blessing of unhindered results of the rite; PHAL caveat added.
- 61:6: Reference of 'चतुर्मुखं' (Brahma, or 'on four sides') is ambiguous; stated in the text.
- 61:10: 'सम्पातसञ्चितं' read as sprinkled with the ghee residue (sampata) of the homa, the usual sense of the ritual term.
- 61:11: Meaning of 'वैराजभूतान्तं' is uncertain; the sense is given with that caution.
- 61:12: 'तद्ववद् भूतं घटं' is garbled; read as 'likewise the pot thus prepared', alternative noted.
- 61:14: The words 'वृकल' and 'ग्रहगुप्तां' are unclear in the printed text; sense given with caution.
- 61:16: Whether 'गरुत्मतः' names the four figures (Garudas) or adds Garudas to the four Vighneshvaras is unclear; stated in the text.
- 61:17: Phala-shruti: merit of a temple-maker promised in terms of atoms and years; caveat added.
- 61:18: Phala-shruti: crore-fold merit from the banner promised; caveat added.
- 61:21: The first half of the verse is obscure in the printed text (especially 'पाषाणादिष्वेव जलं'); sense given with caution.
- 61:30: Reads 'नारसिंहेन तार्क्ष्येण' with 'मूर्तिमता' (figure of Narasimha and Garuda at the chakra's centre), not as mantras; the subject 'चक्र' comes from 61:29.
- 61:31: The third measure ('तृतीयार्धेन') is unclear in the printed text; sense given with caution.
- 61:33: Phala claim ('पापनाशनं', destroys sin); caveat added.
- 61:34: Phala claim ('सर्वदः', the great flag gives all); caveat added. 'हीनतोर्चितः' is read as 'हीनतोऽर्चितः': a flag a quarter smaller is also approved.
- 61:35: The first half ('ध्वजे चार्धेन विज्ञेया पताका मानवर्जिता') is obscure: the pataka is both 'by half' and 'without measure'; sense given with caution.
- 61:42: The epithet 'बलाबलां' is doubtful in the printed text (the same word recurs at 63:9); left unexplained, the rest of the verse is clear.
- 61:50: Phala-shruti: heaven and then mighty kingship promised for the gift of a banner; caveat added.
- 62:7: Text is compressed and partly unclear ('सौवर्णकर्दमात्', 'मन्त्रेणापः सृजन् क्षितिम्'); the Ishana head-bath and the 81 pots are clear, the rest is tentative.
- 63:2: Mantra for tearing enemies apart in battle and against hostile mantras; HINSA and ABHICHAR caveats added.
- 63:4: 'शान्तिकरः' (masculine) cannot qualify the mace; the two possible readings are stated.
- 63:9: 'बलाबलां' is doubtful (perhaps 'चलाचलां', movable and fixed images; same word at 61:42) and 'इन्द्रादिकां' is oddly feminine; the announcement of book consecration is clear.
- 63:10: Terse syntax ('लेख्यञ्च लिखितं पुस्तं गुरुर्विद्यां हरिं यजेत्'); sense of the guru worshipping Vidyā and Hari with the book on a reed-leaf seat is tentative.
- 63:15: 'देवाद्यं' is ambiguous and left open in the text; the rest of the verse is clear.
- 63:19: Phala-shruti: unending fruit promised for giving a book; caveat added.
- 63:20: Syntax runs across 63:20-21 and the first line is compressed; sense of 'as many leaves and letters as there are' is tentative. Phala-shruti caveat added.
- 63:21: Phala-shruti: years in Viṣṇu's world, uplift of 21 generations and absorption in the Supreme promised for giving scriptures; caveat added.
- 64:5: 'भद्रके … स्वस्तिके' (shapes of what?) and 'चाप्यकुण्डे' are unclear; pots at the door, fire-installation and full oblation are clear.

Footnote-only notes: 52:9, 53:11, 54:29, 54:32, 54:37, 54:40, 54:43, 54:47, 55:5, 55:8, 56:11, 57:2, 57:3, 57:6, 57:22, 58:18, 59:5, 59:13, 59:16, 59:34, 59:43, 59:45, 60:4, 60:25, 60:29, 60:35, 61:1, 61:7, 61:8, 61:29, 61:36, 62:13, 63:3
