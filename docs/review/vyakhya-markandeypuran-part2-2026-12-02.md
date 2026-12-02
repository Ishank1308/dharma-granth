# Markandeya Purana व्याख्या: review note (batch 1, 2 Dec 2026)

## Status

- **Main list, 465 new entries: 15:68 to 23:30** (files mkv049 to mkv079, indexes 721 to 1185 of mk_miss.json). Confidence: 465 high, 0 low, 0 medium.
- **Second list ("Sense" verses), 117 new entries: 7:1 to 8:49** (`all-sense.json`, files mksv000 to mksv008). These verses carry an English placeholder `commentary: "Sense: ..."` (Pargiter text, often on the wrong verse) and had no व्याख्या. Confidence: 117 high.
- Every key was checked against current master f685f0f: none of these keys has a व्याख्या on master. Master's 721 Markandeya entries (4:1 to 15:67, PR #490) are not in these files and are not touched.
- Still to come: 23:31 to 40:5 (files 080 to 128, drafted, verification running) and 40:6 to 90:12 (files 129 to 281, 2,286 verses, being written one run at a time).

## How checked

- **Drafting.** Writers worked from one brief (voice of docs/vyakhya-guide.md, 170 to 290 words, three movements, the Warmth rule for the closing practice).
- **Independent verification.** A second set of readers, who did not write the drafts, compared every entry with the Sanskrit on eight points: speaker; meaning (subject, names, numbers, negations); quoted key words really in the verse and correctly glossed; outside quotations kept only when certain, word for word; outside story details marked as the well-known story; no invented events, names or etymologies; warm, open closing; sensitive content carrying its caveat. They made many substantive corrections (wrong construals such as 15:76 'यत् किञ्चित्', 7:26 शार्दूल = tiger, 7:60 who condemns whom; invented details removed in 15:72, 15:73, 7:45, 7:50, 7:65, 8:24, 8:44; repeated closings rewritten). Their reports are in reports.txt.
- **Mechanical checks, all 40 files, after verification:** keys match the verse list exactly; 170 to 290 words without caveats; no nukta letters other than ड़ and ढ़; no first person or तुम outside quotations (the only hits are the name तुम्बुरु in 21:60 to 21:63); no repeated openings or sentences inside a file; loan-word list; `scripts/check-hindi-register.mjs` reports `sentences to fix 0` for every file.
- **Not done:** review by a human Sanskrit reader. The lists below say where to look first.

## Data problems found in the source (not fixed here)

- Chapters 1 to 3 are empty in the published data.
- Chapters 7 and 8 carry English "Sense:" placeholders in the `commentary` field, attached to the wrong verses; the site may show them. The new व्याख्या follows the Sanskrit.
- Printed English (Pargiter) is often attached to the wrong verse; the व्याख्या ignores it.
- Several keys begin with the previous chapter's colophon; each has a reviewNote.
- Later batches: chapter 32's printed Hindi is misplaced OCR from another story; data chapter 66 holds only verses 53 to 65 of printed adhyaya 69 (printed adhyayas 66 to 68 are missing), so from data chapter 66 on the chapter number is the printed adhyaya minus 3.

# Main list (all.json)

## Standing caveats and where they are used

- **HINSA**, 37 entries: 17:13, 17:14, 18:14, 18:16, 18:19, 18:21, 18:27, 18:34, 18:35, 18:36, 18:37, 18:38, 18:54, 18:55, 19:22, 19:23, 20:52, 21:6, 21:7, 21:33, 21:35, 21:36, 21:37, 21:49, 21:81, 21:82, 21:83, 21:84, 21:85, 21:86, 21:87, 21:89, 22:18, 22:41, 22:43, 22:45, 23:15
- **PHAL**, 7 entries: 15:73, 15:76, 15:77, 16:39, 16:44, 19:12, 19:34
- **VARNA**, 3 entries: 16:56, 16:59, 21:31
- **STRI**, 39 entries: 16:15, 16:16, 16:17, 16:18, 16:24, 16:25, 16:26, 16:31, 16:54, 16:55, 16:60, 16:61, 16:62, 16:63, 16:66, 16:67, 16:80, 16:83, 16:84, 17:21, 18:30, 18:31, 18:50, 19:4, 21:66, 21:68, 21:71, 21:73, 21:75, 21:76, 21:101, 22:32, 22:33, 22:34, 22:35, 22:36, 22:39, 22:45, 23:12
- **NARAK**, 14 entries: 15:68, 15:69, 15:70, 15:71, 15:72, 15:73, 15:74, 15:75, 15:76, 15:77, 15:79, 15:80, 15:81, 18:7
- **SPARSH**, 2 entries: 17:25, 18:32
- **MAMSA**, 1 entries: 19:10

## Low confidence (read these first)

None.

## All other reviewNotes

- 15:68: Scene in hell; NARAK caveat added.
- 15:69: Indra on hell as the fruit of karma; NARAK caveat added.
- 15:70: Scene in hell; NARAK caveat added.
- 15:71: Scene in hell; NARAK caveat added.
- 15:72: Scene in hell; NARAK caveat added.
- 15:73: Merit multiplied by compassion in hell; NARAK and PHAL caveats added.
- 15:74: Hell as working off one's karma; NARAK caveat added.
- 15:75: Scene in hell; NARAK caveat added.
- 15:76: King gives away his merit to free sinners from hell; NARAK and PHAL caveats added.
- 15:77: Sinners freed from hell by the king's merit; NARAK and PHAL caveats added.
- 15:79: The son reveals he was among those freed from hell; rebirth by karma; NARAK caveat added.
- 15:80: Summary of hells and rebirths by sin; NARAK caveat added.
- 15:81: Close of the account of hells; NARAK caveat added.
- 16:1: Sanskrit for this key begins with the colophon of adhyaya 15 (Pitaputrasamvada); the verse proper opens adhyaya 16 with the father's words.
- 16:6: Sanskrit has the slip 'दुः शसंयोग' for 'दुःखसंयोग'; read accordingly.
- 16:7: Sanskrit has the slip 'नेदृगः खम्' for 'नेदृग्दुःखम्'; read accordingly.
- 16:8: Sanskrit syntax of this verse is compressed; the sense is clear and agrees with the printed Hindi.
- 16:11: Sanskrit has the slip 'निगजड' for 'निगड' (fetter); read accordingly.
- 16:14: Illness attributed to sins of past births; explanation adds that this does not license judging the sick.
- 16:15: Wife's devoted service to a sick husband (pativrata ideal); STRI caveat added.
- 16:16: Wife's intimate nursing of a sick husband; STRI caveat added.
- 16:17: A husband's harshness toward his serving wife; text says the verse does not justify it; STRI caveat added.
- 16:18: Praise of the wife's devotion to an abusive husband; text notes it is not a rule to endure harshness; STRI caveat added.
- 16:19: Start of Kaushika's request to be taken to a courtesan; GRETIL slip शोलो for शीलो.
- 16:20: Kaushika's desire for a courtesan; kept non-graphic and without judging her.
- 16:21: Kaushika's obsession continues; Gita 2.62 quoted.
- 16:22: Physical description of the courtesan and an emotional threat; kept short and non-graphic.
- 16:23: Kaushika's admission of crooked desire.
- 16:24: Introduces the pativrata wife; sentence continues into 16:25; text says it is not a rule to fulfil every wish; STRI caveat added.
- 16:25: GRETIL slip गाग्ं (read as गाढं, sense certain); wife carries husband to the courtesan; STRI caveat added.
- 16:26: Wife's night journey for her husband's wish; STRI caveat added.
- 16:27: Mandavya impaled though innocent; GRETIL slip यौर for चौर; sentence continues into 16:28.
- 16:28: Kaushika strikes Mandavya with his foot in the dark.
- 16:29: Mandavya's angry words; sentence continues into 16:30.
- 16:30: Mandavya's curse of death at sunrise.
- 16:31: The pativrata's counter-vow stopping sunrise; STRI caveat added.
- 16:33: Devas' speech begins (no speaker line in the Sanskrit).
- 16:36: Devas name the pativrata's word as the cause; GRETIL slip स्त्रान for स्नान.
- 16:38: Gita 3.11 quoted.
- 16:39: Devas promise to fulfil the desires of worshippers; PHAL caveat added.
- 16:41: Gita 3.12 quoted; sentence continues into 16:42.
- 16:42: Devas pollute the elements to destroy wrongdoers; text says this does not license judging victims of disaster or illness.
- 16:43: Calamities as punishment for wrongdoers; text explicitly rejects blaming the sick or afflicted.
- 16:44: Promise of meritorious worlds; GRETIL slip योकान् for लोकान्; Gita 3.13 quoted; PHAL caveat added.
- 16:45: OCR slip व्युष्टिसंस्थैतम् (read संस्थितम्); व्युष्टि may mean dawn or the fruit of rites, the explanation notes both and the verse's sense is clear.
- 16:49: Sanskrit has the slip 'अनुभूयां' for 'अनसूयां'.
- 16:50: Sanskrit 'प्रोहेष्टं' is a slip for 'प्राहेष्टं' (प्राह इष्टम्); sense certain.
- 16:53: 'कुशलं पृष्टा' read literally (Anasuya, asked her welfare, then spoke); printed Hindi has her speak after the greeting.
- 16:54: Wife's devotion to husband as above all gods; STRI caveat added.
- 16:55: Service of husband as a wife's path to fulfilment; STRI caveat added.
- 16:56: Earning wealth by one's varna-dharma; VARNA caveat added.
- 16:59: Worlds attained according to one's jati; VARNA caveat added.
- 16:60: Women share half of men's merit through service of husband; STRI caveat added.
- 16:61: Says women need no separate sacrifice, shraddha or fast; STRI caveat added; printed Hindi softens 'नास्ति' to 'आवश्यक नहीं'.
- 16:62: Husband as a wife's supreme refuge; STRI caveat added.
- 16:63: Wife enjoys half the fruit of husband's worship through service; STRI caveat added.
- 16:66: Husband as a woman's only refuge; STRI caveat added; note added that the husband's cruelty is not a model.
- 16:67: 'For a woman the husband is god'; STRI caveat added; quotes Manusmriti 3.56 as balance.
- 16:69: Sanskrit has the slip 'त्वद्वाख्या' for 'त्वद्वाक्या'.
- 16:80: Power attributed to a wife's service of her husband; STRI caveat added. 'tapasah kim cirena te' read as in the printed Hindi.
- 16:83: Husband described as a wife's highest deity; STRI caveat added.
- 16:84: Wife's constant worship of husband as the ground of her power; STRI caveat added.
- 17:1: Sanskrit for this key begins with the colophon of adhyaya 16 (Anasuyavaraprapti); the verse proper opens adhyaya 17.
- 17:2: Conjugal desire and conception; kept brief and non-graphic.
- 17:4: 'rajopetam' read as endowed with rajoguna, matching sattva and tamas for the other two sons, as in the printed Hindi.
- 17:8: Durvasa's anger at the Haihaya king; framed descriptively, no endorsement of anger.
- 17:9: Durvasa's wish to burn the Haihaya king; anger described, not commended.
- 17:13: Slaying of daityas; HINSA caveat added.
- 17:14: Durvasa burning those who slight him; HINSA caveat added.
- 17:15: First half ambiguous: printed Hindi has Atri restoring Soma's status; the Sanskrit may mean Soma, Atri's son, resumed it himself.
- 17:20: Physical description of the woman (later identified as Lakshmi) kept non-graphic.
- 17:21: The verse links a woman's presence with a yogi's apparent fall; STRI caveat added.
- 17:22: Dattatreya drinking wine; text states plainly that the episode does not commend drinking.
- 17:23: Drinking and pleasures described as the disciples' perception; does not commend them.
- 17:24: Yogi untouched by drinking; text cautions that this does not license imitation.
- 17:25: Simile of wind in a chandala's house (purity notion); SPARSH caveat added; chapter's last verse has an extra line.
- 18:1: Sanskrit begins with the colophon of adhyaya 17 (Dattatreyotpatti); the verse proper opens adhyaya 18.
- 18:5: Printed Hindi adds 'without protecting'; explanation follows the Sanskrit (a share beyond the fixed one, or all the merchants' goods).
- 18:7: King's hell for taking tax without protecting; NARAK caveat added.
- 18:9: Sanskrit has an extra half-line; printed Hindi covers all three lines.
- 18:14: Indra slaying the daityas; HINSA caveat added.
- 18:16: Deva-asura war; HINSA caveat added.
- 18:19: Gods seek to destroy the daitya army; HINSA caveat added.
- 18:21: Boon for slaying the daityas; HINSA caveat added.
- 18:23: Dattatreya is shown drinking (surapana); the story calls him untainted, no endorsement of intoxication. 'साध्यसाधनम्' read from the Sanskrit context (the obeisance as the means), not as the printed Hindi's 'stated aim and means'.
- 18:27: The gods ask for the slaying of the danavas; HINSA caveat added.
- 18:28: Dattatreya calls himself addicted to wine and impure; read, with the story, as a test of the gods' faith, not an endorsement.
- 18:30: Dattatreya says association with 'this woman' made him impure; presented as a test the story itself refutes; STRI caveat added.
- 18:31: Sexual theme (continuous indulgence as a fault), kept short and non-graphic; framed as part of the test; STRI caveat added.
- 18:32: Simile names brahmana and chandala (sunlight touches both and stays pure); read as overcoming touch-impurity; SPARSH caveat added.
- 18:34: Call to battle against the asuras; HINSA caveat added.
- 18:35: Destruction of the asuras by Dattatreya's glance; HINSA caveat added.
- 18:36: Battle between devas and daityas; HINSA caveat added.
- 18:37: Gods struck down by the daityas in battle; HINSA caveat added.
- 18:38: Daityas pursue the gods into the ashram; HINSA caveat added.
- 18:40: Physical description of Lakshmi (piina-shroni-payodhara, 'all womanly virtues'); kept brief and non-graphic.
- 18:41: Desire of the daityas on seeing Lakshmi; kept non-graphic. Sanskrit 'शेसु' is likely a slip for 'शेकुः'.
- 18:42: Daityas resolve to abduct Lakshmi; the verse itself calls it a sin; non-graphic.
- 18:43: Daityas call Lakshmi a 'jewel of women' to be possessed; presented critically as their error.
- 18:44: Daityas plan the abduction; non-graphic.
- 18:45: Abduction of Lakshmi by the daityas; the verse calls her 'sadhvi'; non-graphic.
- 18:47: 'नवमन्यम्' can be read as 'ninth' (printed Hindi) or 'new, other'; Sanskrit also has the slip 'सथानान्य' for 'स्थानान्य'.
- 18:49: Symbolic list of Lakshmi's stations in the body; the symbolic readings are flagged in the text as one possible reading.
- 18:50: Lists a wife among the 'gifts' of Lakshmi to a man; guhya placement kept brief; STRI caveat added.
- 18:54: Command to slay the daityas; HINSA caveat added.
- 18:55: Slaying of the daityas; HINSA caveat added.
- 18:58: Sanskrit has the slips 'रोजेन्द्र' for 'राजेन्द्र' and feminine 'ताम्' where Dattatreya ('तम्') is meant.
- 19:1: Sanskrit for this key begins with the colophon of adhyaya 18 (Gargavakya); the verse proper is Kartavirya going to Dattatreya's ashram.
- 19:2: 'मधु' rendered as wine (मद्य) in the printed Hindi, in keeping with the Dattatreya episode.
- 19:3: Sanskrit 'मुनिर्भूतं' looks like a slip (probably 'भूपं', the king); the sense is clear.
- 19:4: Dattatreya's self-censure about wine and the woman beside him (Lakshmi); framed as a test; STRI caveat added.
- 19:6: Speaker label 'जड उवाच' (the son Sumati) inside the narration.
- 19:10: Lists meat and wine among offerings in Dattatreya's worship; MAMSA caveat added (worship, not shraddha). Sentence runs over 19:10 to 19:12.
- 19:12: Phala-shruti (sons, wife, wealth for worship); PHAL caveat. Second half admits two parsings with the same gist (protection of worshippers from those who despise them); both noted.
- 19:13: Sanskrit has the slip 'यन्मसेप्सितम्' (for मनसेप्सितम्).
- 19:15: 'परानुसरणे ज्ञानम्' is obscure; printed Hindi reads it as knowing others' minds.
- 19:19: Sanskrit opening 'यत्र ते कीर्तिताः' looks corrupt; sense follows the printed Hindi.
- 19:22: Royal decree of death for anyone else bearing arms; HINSA caveat added. Printed Hindi reads 'दस्यु' as one of two categories; Sanskrit treats the armed person as a dasyu.
- 19:23: Sanskrit as transmitted lacks the negation ('no one bore arms'); sense follows the printed Hindi. HINSA caveat (follows the death decree).
- 19:25: Sanskrit has OCR slips (द्स्यु, व्यालाग्रि for दस्यु, व्यालाग्नि); the sentence runs on into 19:26.
- 19:34: Promise of happiness and crossing samsara through contemplation; PHAL caveat added.
- 20:1: Sanskrit for this key begins with the colophon of adhyaya 19 (Dattatreyiya); the verse proper begins the story of king Shatrujit.
- 20:11: Sanskrit has OCR slips (स्त्रान, वस्त्रगन्धानुसयुक्तां, भागभुजिक्रियाम्); the sense is clear and matches the printed Hindi.
- 20:21: Sanskrit has the slip 'सम्बोग' for सम्भोग; read here as shared enjoyment and company, as the printed Hindi does.
- 20:24: Sanskrit 'शास्त्रशीले समं मन्ये' can also be read as praising the one in whom learning and character are balanced; the explanation follows the printed Hindi.
- 20:30: Niti maxim about harming enemies; framed as the duty of a ruler or protector, not personal revenge, with Gita 12.13 cited.
- 20:35: Sanskrit has the slip 'पथापि' for तथापि.
- 20:38: Sanskrit has the slip 'पितीलिकः' for पिपीलिकः.
- 20:42: Sanskrit has the slip 'कश्चिदिद्वजोत्तमः' for कश्चिद् द्विजोत्तमः.
- 20:46: Sanskrit slips: 'दग्धं' for दग्धुं and 'समर्थस्त्वं' ('you are able') against the printed Hindi ('I am able'); the second line fixes the sense, explained in the text.
- 20:52: Announces the slaying of the danava; HINSA caveat added.
- 21:1: Sanskrit for this key begins with the colophon of adhyaya 20 (Kuvalayashviya, in the Pita-putra-samvada); the verse proper is Ashvatara asking his sons.
- 21:6: Prince shoots the danava in boar form; HINSA caveat added.
- 21:7: Wounded danava flees; HINSA caveat added.
- 21:11: Last syllables of the second line ('नापि नम्') are garbled; the main sense (boar unseen, a bright Patala seen) is clear and matches the printed Hindi.
- 21:16: Description of Madalasa with an erotic simile (Rati, kamayukta); kept short and non-graphic.
- 21:17: Physical description of Madalasa (includes bodily epithets); kept non-graphic. 'नन्वङ्गीं' is a slip for 'तन्वङ्गीं'.
- 21:18: Physical description of Madalasa (nakha-shikha); kept non-graphic.
- 21:19: Simile of Kama (Ananga) for Madalasa; kept non-graphic.
- 21:20: Romantic attraction; kept non-graphic.
- 21:26: 'सख्युः' (masculine form) is used for the female friend; sense is clear from the next verse.
- 21:27: Three-line verse.
- 21:28: Sanskrit 'नाम्नरा' is a digitisation slip for 'नाम्ना'.
- 21:30: Sanskrit 'मयां' is a digitisation slip for 'मया'.
- 21:31: Simile 'शूद्रो वेदश्रुतीमिव'; printed Hindi softens 'शूद्र' to 'अनधिकारी'; VARNA caveat added.
- 21:32: Self-harm theme: Madalasa was about to end her life; story does not commend it, support suggested.
- 21:33: Prophecy that whoever pierces the danava will be her husband; HINSA caveat added.
- 21:34: Sanskrit 'नाम्नरा' is a digitisation slip for 'नाम्ना'.
- 21:35: Mentions Kundala's husband slain by the danava Shumbha; HINSA caveat added.
- 21:36: The danava pierced by an arrow; HINSA caveat added.
- 21:37: Sanskrit 'ताडितः' means struck/wounded; printed Hindi says 'मारा गया', but Pataleketu is alive later in the chapter. HINSA caveat added.
- 21:38: Sentence runs on into 21:39; printed Hindi joins the two verses.
- 21:42: Sanskrit 'प्रभी' is a digitisation slip for 'प्रभो'.
- 21:48: Sanskrit 'कोषऽपि' is a digitisation slip for 'को ऽपि'.
- 21:49: Prince shoots the boar-danava; HINSA caveat added.
- 21:50: Sanskrit reads सक्रीडो, probably a slip for स क्रोडः (the boar).
- 21:53: The middle line (समस्ता पूज्यपक्षो वै) looks garbled; sense taken from the printed Hindi.
- 21:55: Sanskrit (एनां, वचनानुगे) has Kundala speak to Madalasa; the printed Hindi has her address the prince.
- 21:60: Prince defers to his father; the printed Hindi's 'उनके कुलगुरु' is ambiguous, Sanskrit तत्कुले गुरुम् read as guru of that (Madalasa's) family.
- 21:65: Kundala's tirtha resolve (washing away sin) presented as her own faith.
- 21:66: Kundala's self-deprecating remark that women cannot instruct; STRI caveat added.
- 21:68: Husband's duty to support and protect the wife; wife as helper; STRI caveat added.
- 21:71: States a wife cannot pursue dharma without a husband; STRI caveat added.
- 21:73: Wealth lost 'without a wife or with a bad wife'; STRI caveat added.
- 21:74: Mentions kama within marriage; kept brief and non-graphic.
- 21:75: Sanskrit साध्वीं भार्यां नरो ऽवति (man protects the virtuous wife) differs from the printed Hindi (virtuous wife protects the man); STRI caveat added.
- 21:76: States a woman has no continuity of the trivarga without a husband; STRI caveat added.
- 21:81: Battle scene (danava army); HINSA caveat added.
- 21:82: Battle scene; HINSA caveat added.
- 21:83: Battle scene; HINSA caveat added.
- 21:84: Battle scene; HINSA caveat added. Sanskrit has the slip असिखक्ति for असिशक्ति.
- 21:85: Battle scene; HINSA caveat added. Sentence continues into 21:86.
- 21:86: Slaying of the danavas by fire, with the Sagara simile; HINSA caveat added.
- 21:87: Mentions the slaying of the asuras; HINSA caveat added.
- 21:89: Mentions the slaying of the danavas; HINSA caveat added.
- 21:96: Father praising protection of brahmins; read as protection of ascetics, no caveat.
- 21:97: Second half has small slips (तद्धन्यो ऽस्म्य बाल त्वमहमेव गुणाधिकम्); sense clear from धन्यो ऽस्मि, गुणाधिकम् and 21:98.
- 21:99: Strong nīti rhetoric (धिग्जन्म); explained as exhortation.
- 21:101: Ranks a man known through his mother's side as lowest; STRI caveat added and the ranking set in context.
- 21:102: Sanskrit slip घन्धर्व for गन्धर्व; foreshadowing of Talaketu's deceit mentioned in general terms.
- 21:103: Marital life (रेमे); kept brief and non-graphic.
- 21:104: Six-pada verse (three lines), not a corruption; describes the bride's daily obeisance to her in-laws, framed as respect owed by all.
- 22:1: Sanskrit begins with the colophon of adhyaya 21 (Madalasaparinayana); the verse proper is the king sending his son to protect the brahmins.
- 22:3: Danavas called पापयोनयः; clarified as mythic beings, not any human community.
- 22:15: Sanskrit has 'एकमुक्तः' for 'एवमुक्तः' (digitisation slip).
- 22:16: Sanskrit 'तत्परम्' (thereafter) may stand for 'तत्पुरम्', which the printed Hindi follows; sense clear either way.
- 22:18: Violent (fabricated) death in battle; HINSA caveat added.
- 22:19: Mentions shudra ascetics (handled neutrally, no ranking stated, no caveat); Self-harm theme: ending anticipates Madalasa's death.
- 22:21: Printed Hindi softens 'नृशंसेन दुष्कृतकारिणा' to 'मुझ अभागे'; explanation notes the Sanskrit.
- 22:23: Sanskrit 'दत्भूमौ' looks like a slip for 'तद्भूमौ'.
- 22:25: Self-harm theme: Madalasa dies on hearing the false news; framed as the tragedy of deception, support suggested. Sanskrit 'निहन्त' for 'निहतं'.
- 22:29: Sanskrit 'कृतकृत्यत्वाम्नम्ये' is a slip for 'कृतकृत्यत्वान्मन्ये'; verse leads into the king's praise of Madalasa's death (22:32-35).
- 22:30: Opening 'मच्छ्रु श्रुपुर्' is a digitisation slip for 'मच्छुश्रूषुः'; sense certain.
- 22:32: Statement about women ('no deity but the husband') praising Madalasa's death; STRI caveat; self-harm theme.
- 22:33: Calls a widow's life pitiable; STRI caveat, explanation affirms the dignity of widowed persons.
- 22:34: Praises a wife following her husband in death; STRI caveat, explanation rejects it as an ideal; self-harm theme.
- 22:35: Says women who die with the husband are not to be mourned; STRI caveat, rejected as an ideal; self-harm theme, support suggested.
- 22:36: King praises a wife's devotion in the context of Madalasa's death; STRI caveat and a line that self-sacrifice is not commended (self-harm theme).
- 22:39: Mother's chastity invoked as proof of a son's valour; STRI caveat added.
- 22:41: Mother rejoices at a (false) report of her son's death in battle; HINSA caveat and clarification added.
- 22:42: Harsh statement that those who die of illness are 'fruitless offspring'; framed as heroic hyperbole and explicitly not endorsed.
- 22:43: Glorification of death in battle; HINSA caveat added.
- 22:45: Motherhood's fulfilment tied to a son's victory or death in battle; STRI and HINSA caveats added.
- 23:1: Sanskrit for this key begins with the colophon of adhyaya 22 (Madalasaviyoga); the verse proper is the prince reaching his city.
- 23:4: Printed Hindi renders 'hatās te paripanthinaḥ' as a wish ('may be destroyed'); Sanskrit reads as accomplished.
- 23:8: Grief over Madalasa's death (self-harm theme in the background).
- 23:9: Self-harm theme: prince's self-reproach after Madalasa's death; support suggested.
- 23:10: Self-harm theme: survivor's guilt; clarified that the story does not commend ending one's life, support suggested.
- 23:12: Self-harm theme; the verse calls dying after one's husband 'praiseworthy for women': STRI caveat and explicit non-endorsement added.
- 23:13: Gender norm that men should not weep; contextualised and not endorsed.
- 23:15: Self-harm theme resolved (prince chooses to live); mention of crushing enemies, HINSA caveat added.
- 23:16: Sanskrit 'भागस्य' read as 'भोगस्य' with the printed Hindi; the sentence runs on into verse 17.
- 23:17: Self-harm theme (Madalasa's death on hearing false news); 'मया नृशंस्यं' read as 'मयानृशंस्यं' (आनृशंस्य).
- 23:26: Sanskrit has a small slip ('व्यवसथिता' for 'व्यवस्थिता').


# Second list (all-sense.json)

## Standing caveats and where they are used

- **VARNA**, 1 entries: 8:13
- **STRI**, 3 entries: 7:24, 8:22, 8:24
- **NARAK**, 1 entries: 8:15

## Low confidence (read these first)

None.

## All other reviewNotes

- 7:1: Sanskrit for this key begins with the colophon of adhyaya 6 (Baladeva-brahmahatya); the verse proper introduces King Harishchandra.
- 7:3: Second half can be read two ways (no childbearing before maturity, as the printed Hindi; or no girl dying before youth); both are given, read as care for women's lives; no caveat constant.
- 7:7: Sanskrit 'प्रागसिद्धा भवादीनां विद्याः' (run together in the source, साध्यति for साधयति) means vidyas not attained before even by Bhava (Shiva) and others; printed Hindi reads 'अणिमा आदि विद्याएँ'; the explanation follows the Sanskrit and mentions the printed reading.
- 7:13: Threat of killing spoken by the possessed king; framed in prose as anger, not as a model; no caveat constant.
- 7:20: Gift to brahmanas explained as support for those devoted to learning, alongside all in need; no caveat constant.
- 7:21: 'निर्वेष्टुकामः' follows the printed Hindi (wishing to marry), a recognised sense of nir-viś.
- 7:24: Wife and son listed among things the king offers to give; STRI caveat added.
- 7:28: Mentions in passing the later sale of the king, queen and son; stated briefly.
- 7:39: GRETIL reads 'तभवेत्', evidently for 'न भवेत्'; the explanation follows the printed Hindi.
- 7:43: Sanskrit speaker line reads 'हरिचन्द्र' (typo for हरिश्चन्द्र).
- 7:48: Sentence runs on into 7:49; the printed Hindi also breaks mid-sentence.
- 7:49: Continues the sentence of 7:48 and begins one completed in 7:50.
- 7:50: GRETIL reads 'यान्तयग्रे कुञ्जचरस्थिताः', evidently for 'यान्त्यग्रे कुञ्जरस्थिताः'; sentence runs on into 7:51.
- 7:58: Sanskrit reads 'प्राक्रष्टुम्', evidently for 'प्रकर्ष्टुम्'.
- 7:60: Violence against the queen (Vishvamitra strikes Shaivya); framed as condemned; in 7:62-63 the Vishvedevas call Vishvamitra sinful for deposing the king.
- 7:61: Follows the striking of the queen; explanation states the silence is not acceptance of abuse.
- 7:62: The gods call the sage Vishvamitra 'very sinful' after he strikes the queen; presented as their reaction, not a verdict.
- 7:63: Six-pada verse; 'येनायां' read as 'येनायं'.
- 8:1: Sanskrit for this key begins with the colophon of adhyaya 7 (Draupadeyotpatti) and the heading of adhyaya 8; the verse proper is Jaimini asking about Harishchandra.
- 8:3: 'बलापुत्रया' read as 'बालपुत्रया' (digitisation slip).
- 8:4: Sentence runs on into the next verse (8:5).
- 8:7: The king offers his wife and son to the sage; a sentence notes this does not treat people as property.
- 8:8: Half-verse completing the king's offer in 8:7.
- 8:10: 'दनार्धं' read as 'दिनार्धं' (digitisation slip).
- 8:13: The rule that a kshatriya may not accept gifts is a varna duty; VARNA caveat added.
- 8:14: Self-harm theme: the king considers giving up his life; the entry says the story does not commend it and suggests speaking to someone.
- 8:15: Rebirth as a worm for withholding a brahmin's due (NARAK caveat); self-harm theme continues from 8:14, resolved here by the king's choice to live.
- 8:22: The queen's 'I have borne a child' (completed in 8:24) implies a wife's purpose is fulfilled by a son; STRI caveat added.
- 8:24: Queen offers herself for sale and says women's fruit is a son; STRI caveat added and the sale framed as the story's extreme trial.
- 8:30: Printed Hindi renders 'अपध्यानम्' (someone's ill-will) as 'किस पाप का कुप्रभाव'; explanation notes both.
- 8:32: Sanskrit vocative 'देव' is read by the printed Hindi as 'दैव' (fate).
- 8:38: Second half of the verse begins the next sentence (the king revived with ice-cold water); 'वर्धन्ते' is a small grammatical slip for 'वर्धते'.
- 8:43: Sanskrit 'अनार्त्ये' looks like a slip for 'अनार्ये'; Vishvamitra's harsh accusations, described as part of the test.
- 8:44: Printed Hindi renders 'सद्भावः श्रूयतामयम्' freely ('राजा में सद्भाव कहाँ?'); both readings noted.
- 8:47: Queen urges her own sale to save the king from the curse; framed as the story's extreme trial, not a model.
- 8:49: Six-pada verse continuing the king's words from 8:48; concerns the sale of the queen, framed as the story's extreme trial.


## Printed Hindi differs from the Sanskrit (both lists)

- 16:8: Sanskrit syntax of this verse is compressed; the sense is clear and agrees with the printed Hindi.
- 16:53: 'कुशलं पृष्टा' read literally (Anasuya, asked her welfare, then spoke); printed Hindi has her speak after the greeting.
- 16:61: Says women need no separate sacrifice, shraddha or fast; STRI caveat added; printed Hindi softens 'नास्ति' to 'आवश्यक नहीं'.
- 16:80: Power attributed to a wife's service of her husband; STRI caveat added. 'tapasah kim cirena te' read as in the printed Hindi.
- 17:4: 'rajopetam' read as endowed with rajoguna, matching sattva and tamas for the other two sons, as in the printed Hindi.
- 17:15: First half ambiguous: printed Hindi has Atri restoring Soma's status; the Sanskrit may mean Soma, Atri's son, resumed it himself.
- 18:5: Printed Hindi adds 'without protecting'; explanation follows the Sanskrit (a share beyond the fixed one, or all the merchants' goods).
- 18:9: Sanskrit has an extra half-line; printed Hindi covers all three lines.
- 18:23: Dattatreya is shown drinking (surapana); the story calls him untainted, no endorsement of intoxication. 'साध्यसाधनम्' read from the Sanskrit context (the obeisance as the means), not as the printed Hindi's 'stated aim and means'.
- 18:47: 'नवमन्यम्' can be read as 'ninth' (printed Hindi) or 'new, other'; Sanskrit also has the slip 'सथानान्य' for 'स्थानान्य'.
- 19:2: 'मधु' rendered as wine (मद्य) in the printed Hindi, in keeping with the Dattatreya episode.
- 19:15: 'परानुसरणे ज्ञानम्' is obscure; printed Hindi reads it as knowing others' minds.
- 19:19: Sanskrit opening 'यत्र ते कीर्तिताः' looks corrupt; sense follows the printed Hindi.
- 19:22: Royal decree of death for anyone else bearing arms; HINSA caveat added. Printed Hindi reads 'दस्यु' as one of two categories; Sanskrit treats the armed person as a dasyu.
- 19:23: Sanskrit as transmitted lacks the negation ('no one bore arms'); sense follows the printed Hindi. HINSA caveat (follows the death decree).
- 20:11: Sanskrit has OCR slips (स्त्रान, वस्त्रगन्धानुसयुक्तां, भागभुजिक्रियाम्); the sense is clear and matches the printed Hindi.
- 20:21: Sanskrit has the slip 'सम्बोग' for सम्भोग; read here as shared enjoyment and company, as the printed Hindi does.
- 20:24: Sanskrit 'शास्त्रशीले समं मन्ये' can also be read as praising the one in whom learning and character are balanced; the explanation follows the printed Hindi.
- 20:46: Sanskrit slips: 'दग्धं' for दग्धुं and 'समर्थस्त्वं' ('you are able') against the printed Hindi ('I am able'); the second line fixes the sense, explained in the text.
- 21:11: Last syllables of the second line ('नापि नम्') are garbled; the main sense (boar unseen, a bright Patala seen) is clear and matches the printed Hindi.
- 21:31: Simile 'शूद्रो वेदश्रुतीमिव'; printed Hindi softens 'शूद्र' to 'अनधिकारी'; VARNA caveat added.
- 21:37: Sanskrit 'ताडितः' means struck/wounded; printed Hindi says 'मारा गया', but Pataleketu is alive later in the chapter. HINSA caveat added.
- 21:38: Sentence runs on into 21:39; printed Hindi joins the two verses.
- 21:53: The middle line (समस्ता पूज्यपक्षो वै) looks garbled; sense taken from the printed Hindi.
- 21:55: Sanskrit (एनां, वचनानुगे) has Kundala speak to Madalasa; the printed Hindi has her address the prince.
- 21:60: Prince defers to his father; the printed Hindi's 'उनके कुलगुरु' is ambiguous, Sanskrit तत्कुले गुरुम् read as guru of that (Madalasa's) family.
- 21:75: Sanskrit साध्वीं भार्यां नरो ऽवति (man protects the virtuous wife) differs from the printed Hindi (virtuous wife protects the man); STRI caveat added.
- 22:16: Sanskrit 'तत्परम्' (thereafter) may stand for 'तत्पुरम्', which the printed Hindi follows; sense clear either way.
- 22:21: Printed Hindi softens 'नृशंसेन दुष्कृतकारिणा' to 'मुझ अभागे'; explanation notes the Sanskrit.
- 23:4: Printed Hindi renders 'hatās te paripanthinaḥ' as a wish ('may be destroyed'); Sanskrit reads as accomplished.
- 23:16: Sanskrit 'भागस्य' read as 'भोगस्य' with the printed Hindi; the sentence runs on into verse 17.
- 7:3: Second half can be read two ways (no childbearing before maturity, as the printed Hindi; or no girl dying before youth); both are given, read as care for women's lives; no caveat constant.
- 7:7: Sanskrit 'प्रागसिद्धा भवादीनां विद्याः' (run together in the source, साध्यति for साधयति) means vidyas not attained before even by Bhava (Shiva) and others; printed Hindi reads 'अणिमा आदि विद्याएँ'; the explanation follows the Sanskrit and mentions the printed reading.
- 7:21: 'निर्वेष्टुकामः' follows the printed Hindi (wishing to marry), a recognised sense of nir-viś.
- 7:39: GRETIL reads 'तभवेत्', evidently for 'न भवेत्'; the explanation follows the printed Hindi.
- 7:48: Sentence runs on into 7:49; the printed Hindi also breaks mid-sentence.
- 8:30: Printed Hindi renders 'अपध्यानम्' (someone's ill-will) as 'किस पाप का कुप्रभाव'; explanation notes both.
- 8:32: Sanskrit vocative 'देव' is read by the printed Hindi as 'दैव' (fate).
- 8:44: Printed Hindi renders 'सद्भावः श्रूयतामयम्' freely ('राजा में सद्भाव कहाँ?'); both readings noted.
