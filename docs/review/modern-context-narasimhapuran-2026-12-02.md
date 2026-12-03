# Narasimha Purana modern context: review note (cumulative)

**Status:** 456 of 3,337 notes written (5:1 to 13:57; 3 runs). More runs follow, one at a time. Each note is the `lifeLesson` field (### आधुनिक संदर्भ, ### आज के जीवन में प्रयोग, ### चिंतन प्रश्न) in `data/hi-commentary/narasimhapuran-rest.json`; the व्याख्या is unchanged.

**How made and checked:** four writers drafted the notes in parallel from the existing व्याख्या, each with a different subject lean so facts do not collide. Every note gives one real fact from outside the verse, one sentence on what the verse itself says, a small practice and a question. A separate verifier then read every note against the verse's व्याख्या, checked each fact (names, years, numbers, references), fixed what was wrong and re-ran the checks. Because the larger model has hit its weekly limit (resets 6 Dec), writers and verifiers are Sonnet subagents, as Ishank chose for the books on 2 Dec.

**Checks every note passed:** `scripts/check-hindi-register.mjs` (0 sentences to fix, no तुम, no first person, no nukta); a word list of Urdu and English words; 146 to 192 words a note; and a repeat check that compares every fact with all 33,479 modern-context notes already published on the site and with the other new notes. The writers dropped more than 30 planned facts that were already used (James Lind, Semmelweis, Brahmagupta's zero and others).

**Caveats:** where a verse needs it, the note carries a standard sentence: purana stories as faith and poetry (PK), creation and yuga numbers as the Purana's own reckoning (SR), statements about women as the social view of the time (WM), war and slaying (HN), merit and phala-shruti (PH), varna (VN), heaven and hell (SN), and safety lines for fasting and pranayama. A modern finding set beside a traditional idea says it is only a resemblance (RK); none is offered as proof.

**These notes are modern readings kept apart from the verse meaning.** The facts were checked from the models' knowledge, not against sources, so the spot-check lists below are worth a human glance.


## Notes the verifiers changed

### 5:1 to 5:38 (files nmml001 to nmml002)

- 5:3: Dropped the invented claim that Gauss "first built the argument, then drew the lines". Gauss's 1796 result was algebraic and he drew no construction. The note now says that.
- 5:8: Reworded a muddled sentence so it is now about 2047 splitting into two smaller primes.
- 5:12: "PCR became possible" overstated what the Taq enzyme did. It now says PCR became practical and automated.
- 5:13: The fact had no turn toward the verse. I added one sentence, trimmed another, and added `RK`.
- 5:16: "Coined" is risky because earlier uses of "biologia" exist. It now says Lamarck and Treviranus each used the word independently in 1802 and the name caught on.
- 5:17: The fact had no turn toward the verse. I added a sentence on creation and growth being different things.
- 5:18: "Infinite list" needs zero, which Severus did not mention. Changed to "a large list".
- 5:19: Added `SR` because the verse is a genealogy.
- 5:22: Gordon was no longer a naval surgeon by 1795, so it now says "Aberdeen physician".
- 5:26: "Smashed" and "contacted" were rendered loosely. They are now "चकनाचूर हुईं" and "सम्पर्क में आईं". Also replaced the English-derived words "फिल्म" and "रिकॉर्ड" with "चलचित्र" and "अभिलेख".
- 5:27: Removed "Batavia". Mayer's blood observation was at Surabaya, so the note now says only that he reached the island of Java.
- 5:28: Added "समान संख्या में" because the Gale–Shapley result assumes equal numbers on both sides.
- 5:29: Changed "18 years 11 days" to "18 years and about 11 days".
- 5:33: Ötzi belongs to the Copper Age, not "pre-Bronze". Changed to "ताम्र-युग".
- 5:35: Added `RK`.
- 5:37: Added a turn sentence and trimmed to stay within the length limit.

### 5:39 to 6:9 (files nmml003 to nmml004)

- 5:43: "भारत में निर्मित पहला जेट लड़ाकू विमान" was wrong, because HAL built jets under licence earlier. It now reads "भारत में रचा गया". The name claim is now only "नाम मरुतों का है".
- 5:44: "प्राचीन काल से दृष्टि की परीक्षा" was an unsupported claim. It now says "अनेक संस्कृतियों में ... माना जाता रहा है".
- 5:48: the Rigveda line "वे ही प्रथम धर्म हुए" now reads "वही प्रथम धर्म-विधान थे", closer to 10.90.16.
- 5:57: the line saying the Garuda statue itself is 15 centuries old was not certain. It now says the temple complex has an inscription more than 15 centuries old.
- 5:59: "अन्न, छाया और रस्सी" became "फल, छाया और रस्सी", since the trees give fruit.
- 5:62: the sentence suggesting lightning was harnessed into hydropower was a false equivalence. It now sets sky lightning beside hydro-generated electricity.
- 5:65: I removed the claim that the Suta's role was to give the text "in pure form". It is now softer.
- 5:67: I removed "गुप्त-वंश से निकली लिपि", since the script description was not certain. I added the PH constant, because the verse carries a phalashruti.
- 6:2: I removed the Agastya mention, which I could not vouch for. It now says Vasishtha is son of Mitra and Varuna, with his birth linked to Urvashi (RV 7.33). The PK constant stays.
- 6:5: the Hindu Marriage Act section 5 conditions now include "जब तक प्रथा उसकी अनुमति न दे". The unsupported line that Kashyapa is the oldest gotra sage became "गोत्र-ऋषियों में कश्यप भी हैं". I also trimmed it from 201 words.
- 6:6: the Abhidhanachintamani kanda order is corrected to देवाधिदेव, देव, मर्त्य, तिर्यक्, नारक, सामान्य.
- 6:9: trimmed slightly.

### 6:10 to 7:2 (files nmml005 to nmml006)

- 6:10: "साढ़े चौदह मिनट पीछे" was too exact, since the February figure is about 14.2. It now reads "चौदह मिनट से कुछ अधिक पीछे".
- 6:16: the Nagarjuni caves carry Dasharatha's inscriptions, not Ashoka's. I limited the note to the Barabar hills, where the 12th and 19th year inscriptions are.
- 6:19: "वरुण का लोकपाल-पद इसी बोध का प्राचीन रूप है" overclaimed. I reworded it as "परम्परागत भाषा" and added RK.
- 6:29: the name was written तनुजा, but Tanya is तान्या.
- 6:30: "हथेली और उँगलियों के क्षेत्र में 27 अस्थियाँ" was imprecise. It now says 27 bones in each hand and wrist (8, 5 and 14).
- 6:35: the PK constant had no space before it, so the text ran together. I added the space and a sentence turning the fact toward the verse, then trimmed other lines for length.
- 6:37: I removed "भटकने पर उसी से लौटते हैं", a claim the starling experiments do not support.
- 6:39: I replaced "सहस्रों श्रद्धालु प्रतिदिन" with "बड़ी संख्या में", and softened "संकट के समय लोग उन्हीं के पास जाते हैं" to "अनेक लोग वहाँ जाते हैं".
- 6:41: I removed the claim that Alberuni took the names from Sanskrit-knowing informants, which I could not vouch for. It now says only that he listed the 18 Puranas.
- 6:42: the name "गर्भधारण-पूर्व और प्रसव-पूर्व" came from the 2003 amendment, not the 1994 Act. It now reads "प्रसव-पूर्व निदान-प्रौद्योगिकी अधिनियम" (1994).
- 6:44 and 6:45: both mention the Vishnu lok / Hari's lok, so I added SN. I trimmed a sentence from each to stay within length.
- 6:45: I replaced the year 1871 with "उन्नीसवीं शताब्दी". I am about 85% sure of 1871, and my rule is no medium-certainty facts.
- 7:2: I removed "इक्कीस" and "7,000 से 10,000 वर्ष". It now says "अनेक" stories and "सात सहस्र वर्ष से भी पहले", which matches the paper's title.

### 7:3 to 7:40 (files nmml007 to nmml008)

- **7:4:** replaced the word जिम्मेदारी with दायित्व.
- **7:5:** removed the claim that no single one of the three means is enough, because Gita 4.34 does not say that. It now says only that they are listed together.
- **7:18:** removed HN, because the verse has no war or killing. Changed "ग्रेनाइट" to "पत्थर", because I could not vouch for the stone type.
- **7:20:** the writer's note had Lev arrested in 1935 and Akhmatova queuing 17 months after that. The 17-month queue followed the 1938 arrest, and the 1935 arrest was brief. It now says "सन् 1938 में पुनः गिरफ्तार".
- **7:21:** removed HN, because the verse is a mother telling her son what the astrologer said.
- **7:22:** deleted the sentence that Montaigne said one familiar with death can steady others, since he does not say that. Replaced it with his point that learning to die frees a person from all subjection.
- **7:23:** added "द्विज" to the list in Gita 17.14.
- **7:27:** the writer's description of Shukla Yajurveda 36.24 was wrong, because "आनन्दित रहना" and "अपराजित" belong to other recensions. It now lists seeing, living, hearing, speaking, not being wretched (अदीनाः), and living beyond a hundred. I rewrote the follow-up sentence to match.
- **7:28:** the writer's "क्या किसान और व्यापारी सुखी हैं" became "कृषि और वाणिज्य (वार्ता) की व्यवस्था सुचारु है", which matches the vārtā verse in Sabha Parva ch. 5. Also changed "रोग-अवस्था" to "स्वास्थ्य-समाचार".
- **7:31:** replaced HN with PK, because the verse is about conquering death by tapas. Replaced "फोन" with "दूरभाष".
- **7:32:** the fact contained the words "यह श्लोक" and called a kural a shloka. Reworded to "यह कुरल … इस वचन में".
- **7:34:** "माह" became "मास".
- **7:35:** the practice line was garbled ("नियम को से"). Fixed it. Corrected the Struldbrug detail so teeth and hair fall by age 90, not at 80 as the note implied.
- **7:36:** "रेगिस्तान" became "मरुस्थल". "खण्डित पैर" became "धड़-रहित पैर" (trunkless legs), and the face is now "रेत में धँसा टूटा मुख". "पत्रिका" became "साप्ताहिक".
- **7:37:** removed the unsupported claim that counting many names keeps attention from wandering. Replaced it with a neutral sentence.
- **7:39:** the Mangala Sutta list has no "श्रद्धा", so I replaced it with "आदर". The 38 blessings, Sutta Nipata 2.4, humility, contentment, gratitude and timely hearing of the Dhamma are correct.
- **7:40:** removed the overclaim that the Vishnudharmottara passage "answers" the question of how and where to worship Vishnu. It now says only that the question connects to art and images.

### 7:41 to 8:3 (files nmml009 to nmml010)

- **7:47:** the link used the wrong tense ("स्थापना करने वाले हैं"). The verse says Markandeya installed Vishnu there. Rewritten to match.
- **7:48:** the link missed the verse's main point, which is worship followed by very hard tapas. Rewritten to say that.
- **7:50:** the closing claim that both Greek and Indian traditions treat this as an ideal was unverifiable. Replaced with a plain comparison to Markandeya.
- **7:54:** "मार्गशीर्ष, अर्थात् मार्गळि" equated two months that do not line up. Now it says only "तमिल पंचांग के मार्गळि मास".
- **7:55:** the fact contained the words "यह श्लोक" (forbidden by the brief) and a questionable 'तत्रैव' remark. Both removed.
- **7:59:** the Holbein sentences ("calm figure stands out") were an unverifiable reading of the woodcuts. Replaced with the safe point that death reaches every rank and station, set beside Markandeya's story.
- **7:60:** the link said they "ask to kill" death. The verse says they will slay death by Vishnu's order. Corrected. I also cut one filler sentence to bring the word count under the limit.
- **7:63:** replaced "मंजिली" (Persian-derived) with "तल".
- **7:68:** the PH constant did not fit, since the fact says nothing about merit. I removed it and added a short, safe sentence that the lotus is a symbol of purity and welfare.
- **7:71:** replaced "कब्र" with "समाधि".
- **7:74:** Nitnem's morning prayers include more than Japji, so the note now says "जपुजी साहिब आदि".
- **7:75:** the fact contained "यह श्लोक भी…". Reworded.
- **8:2:** "the king's main duty is hearing true accounts" over-read the edict. Now it says the king calls listening to the people's reports his duty.
- **8:3:** Pausanias is no longer described as travelling "around Athens". He is now a Greek travel-writer.

### 8:4 to 8:41 (files nmml011 to nmml012)

- 8:5: "within four months" was wrong, since 1 July to 7 Nov is a little over four months. I changed it to "about four months later".
- 8:7: The claim that the sky-colour question was solved only then was overstated. I reworded it to say the answer came by maths once the question was posed narrowly.
- 8:10: Trimmed to cut the word count from 192.
- 8:13 and 8:19: Fixed Hindi grammar in the practice text ("तीन ऐसी अभ्यास" and "आपकी कौन-सा").
- 8:18: "Because of this one event" became "under the influence of this event", since the Clean Air Act had more than one cause.
- 8:22: "Shows that humans always held water sacred" overreached, because the ritual use is an inference. I rewrote it to say the structure shows great care in handling water, and that linking it to ritual bathing is a guess. I also trimmed the note from 195 words.
- 8:28: "प्रमाण है" (is proof) became "दिखाती है" (shows).
- 8:29: Added the missing comma before "इसका आज का रूप है".
- 8:33: "In every language the name differs" is false, because Serbian and Bulgarian share Dunav. It now says "in many languages".
- 8:35: Removed the unsupported claims "watched for many generations" and "the mythic Varaha is a form of this same strength". I replaced them with neutral wording.
- 8:36: Removed the section number "12.19" from the Nirukta reference and wrote "chapter 12", because I could not vouch for the section number. I also changed the sunset practice so it no longer invites looking at the sun.
- 8:38:
  - Replaced "औजार" with "उपकरण" because the word is of Arabic or Persian origin.
  - The Attirampakkam date now says the culture "goes back to about 385,000 years ago", since the 2018 paper's range is 385,000 to 172,000.
  - The tool practice now says to check the edge carefully, not to sharpen it.
- 8:28: Replaced "तैयार रखिए", a flagged word, with "बनाकर रखिए".

### 8:42 to 10:23 (files nmml013 to nmml014)

- 8:44: the link lacked the speaker, so it now says यमराज के शब्दों में. The line "सबसे सरल मार्ग" about Haripath was an overclaim, so it now says हरिनाम-स्मरण की महिमा.
- 8:45: the khal-vandana fact did not match a verse that bows to those who bow to Narasimha. I replaced it with Tulsidas in the Ramcharitmanas Balakanda bowing to all beings, seeing the world as Sita-Rama-filled. The link now names Yama as the speaker.
- 9:1: the Madhurashtakam claims (verse count, "every verse begins with a body part") were not certain, and PH did not fit this verse. I replaced the fact with the Rigveda's division into eight ashtakas of eight adhyayas, and dropped PH. The link now states Yama's order about those who have taken refuge in Madhusudana.
- 9:2: respelled "ऐआकस" as "एआकस".
- 9:3: removed the first-person "हमारे लिए" from the Rigveda line paraphrase.
- 9:4: the 1936 Sotheby sale was described as including "गणित और भौतिकी". It is now "रसविद्या और धर्मशास्त्र".
- 9:7: added SN, because the verse speaks of merit-won human birth.
- 9:8: removed the claim that the Natyashastra assigns the anjali to "देवता, गुरु और बड़ों". It now says only that it is used in salutation.
- 10:3: added DN and replaced PK with it to stay inside the word limit. The note's own sentence "यह कथा की भाषा है" still marks the mongoose as legend. The sentence about the family was also shortened.
- 10:9: removed the Shesha-couch detail. The note now keeps only what I am sure of: the gods, tormented by Ravana, take refuge in Vishnu and he promises birth as Dasharatha's son.
- 10:13: the Jain claim that Vasupujya attained nirvana on Mandar hill was not certain. It now says only that the hill is a sacred site connected with Vasupujya.
- 10:14: this was a repeat of the corpus note (Maimonides, c. 1190, 3:3.2.17), and it also used the first-person "हम". I replaced it with Brihadaranyaka 3.8.8, where Yajnavalkya describes the akshara by negation, and removed RK because there is no longer a modern finding.
- 10:18: replaced the Urdu-derived "जबरन" with "बलपूर्वक".
- 10:19: the link read "बताता है कि आकाशवाणी बताती है". It now says "आकाशवाणी मार्कण्डेय से कहती है".
- 10:21: I changed the transliteration to "जननिय". I also removed "खड़े होकर गाया जाता है", which I could not confirm.

### 10:24 to 11:10 (files nmml015 to nmml016)

- **10:34** (Wundt): the claim that later researchers turned the "attention fixing" practice into rigorous measurement was vague and tied to Wundt's work without support. I replaced it with the safe statement that the trained observers' introspection became a regular experimental method.
- **10:40** (Carnot): "इसी चक्र से यह नियम निकला" made it sound as if Carnot himself stated the second law. It now says the rule became clear later, through understanding of this cycle.
- **10:48** (Plateau): the note said persistence of vision is what made the phenakistoscope work. That explanation is contested, so I dropped it. The note now says only that the device is regarded as an early ancestor of motion pictures. The 1832 date and the invention are certain.
- **11:7** (Clausius): "प्रत्येक व्यवस्था क्रम से बिखरती है" overstated the law. It now says that in an isolated system useful energy declines progressively. I also appended `RK`, because the note sets a scientific finding beside the verse's "अक्षर" and "काल" names.

### 11:11 to 11:48 (files nmml017 to nmml018)

- 11:17: The link said 'शार्ङ्गिणे', but the verse and व्याख्या have 'शार्ङ्गधारिणे'. I fixed the link. I also changed the Greek name to 'गैलैक्सियास'. The claim that the क्षीरसागर is tied to the Milky Way was unsupported. The note now says India named it आकाशगंगा and that the क्षीरसागर of the story is a milk simile. I removed a stray double space.
- 11:20: I added RK, because the goslings finding is set beside the "mother/father" names.
- 11:21: I removed SN, which did not fit a verse that lists friend, guru and witness.
- 11:25: The Aristotle detail was shaky. Aristotle does not give "purpose of the statue" in the Physics. The note now says "दूसरी पुस्तक" and gives bronze as the material cause and the sculptor as the efficient cause. It gives his own example of walking for health for the final cause.
- 11:29: I fixed the typo "ऋतु के के" to "सुहावनी ऋतु के". The first rewrite used मौसम, which the check rejects, so I replaced it.
- 11:31: I fixed the grammar. पृष्ठ is masculine, so it now reads "सोख लेता है... लौटाता है".
- 11:34: "फोन" in the name is now "वॉन". I also changed "the tick sees no image, hears no sound" to "in Uexküll's example the tick is taken as blind and deaf", which is how he described it.
- 11:35: I made the link clause read clearly (it now ends "मन से नित्य प्रभु को प्रणाम").
- 11:37: I added the missing space after "चित्र है।" before the PK text.
- 11:38: "only they could see it" is now "इसे देखने वाले केवल वे और क्रैबट्री माने जाते हैं".
- 11:39: I removed "हमारे" (first person). I also corrected the illusion description: the squares look equal with a same-colour bar, and the illusion returns when the bar is removed.
- 11:41: "had forgotten language" is now "per Rogers's account he could speak only half-words". That is the wording I can stand behind.
- 11:46: I removed the claim from the 1999 Nature paper that lead salts stimulate immunity. I am not sure the 1999 paper made it. The note now says only that the lead compounds were made artificially, so they show Egyptian chemical craft. The lead warning stays.
- 11:47: The cave depth is now "in that measurement (2018) the deepest known cave". The garbled sentence about "गह्वर" is rewritten.

### 11:49 to 12:21 (files nmml019 to nmml020)

(see the verifier report)

### 12:22 to 13:19 (files nmml021 to nmml022)

- 12:26: "निष्कर्ष था" became "विचार था". The claim that they concluded a prohibition alone cannot end addiction was an interpretation of their work, not a finding.
- 12:28: the practice sentence was not addressed to the reader in आप-form. I rewrote it as "नियमित चलिए और पर्याप्त निद्रा लीजिए; इससे शक्ति बनी रहती है।"
- 12:29: I removed "खोपड़ी पर लगे इलेक्ट्रोडों से". Berger's 1924 recording method is uncertain, so the fact now says only that he first recorded the brain's electrical waves in 1924.
- 12:30: I replaced "आल्प्स के वन में घूम रहे थे" with "स्विस पर्वतों के वन से लौटे". Sources differ on whether de Mestral's walk was in the Alps or the Jura.
- 12:32: I dropped the doubtful claim that the Nuremberg council adopted Cordus's Dispensatorium and called it the first official pharmacopoeia.
  - It now says the book was printed in Nuremberg in 1546, after the author's death in 1544, and counts among Europe's early pharmacopoeias.
  - It keeps the "संस्कृता" link, and the sentence about older per-city variation is removed.
- 12:39: the tally-stick sentence wrongly put one half "with the debtor and one in the treasury". Which half the Exchequer kept depended on the transaction, so it now says one half with each party.
  - I also shortened one practice sentence to cut length.
- 13:1: I replaced "तूरिन की घेराबन्दी" with "पीडमोण्ट-अभियान". The siege of Turin versus the Piedmont campaign is uncertain, so the year 1537 stays but the place is stated more safely.
- 13:5: I removed "आठ-आठ कोस". Scholars disagree whether the edict says eight kos or half a kos.
- 13:7: the Rubin and Ford 1970 measurement was of emission regions, not "किनारे के तारे", so the wording is now "बाहरी भागों के दीप्त क्षेत्र".
- 13:8: the Domesday survey is now "राज्य के अधिकांश भाग" ordered by the king, not "पूरे राज्य".
- 13:9: I removed "की रात" and kept the date 10 March 1801.
- 13:13: I removed the VT constant. The verse is about the first outing and first feeding of an infant, not vows or fasting. The doctor-consultation sentence already sits inside the fact.
- 13:5: I replaced the Urdu-derived word "खुदवाए" with "बनवाए".

### 13:20 to 13:57 (files nmml023 to nmml024)

- 13:25: dropped the "480 BCE" bridge-storm date, since I could not vouch for it. The note now says the bridge was broken by a storm during the march against Greece.
- 13:30: the Silappadikaram detail was inexact. Kannaki breaks her anklet to show its rubies, so the note now says that.
- 13:31: the line "दूरदृष्टि उसी विस्मय का पुराना रूप है" read as an equation. I reworded it to say it points toward the same wonder and added `RK` before `PK`.
- 13:33: removed "अपना सब कुछ छोड़ा", which I could not vouch for. It now says Xuanzang came from China by a hard route.
- 13:34: changed "अपने मन की यही भूल लेकर लौटे हैं" to "इसी बोध के साथ लौटे हैं".
- 13:35: Brihadaranyaka 2.4.5 lists drashtavya first, so "सुनने का क्रम पहला" was wrong. It now says the sequence is श्रवण, मनन, निदिध्यासन.
- 13:44: replaced the strained "वैसे ही निरपराध पक्षी…" comparison with one that does not equate the extinction with the story.
- 13:45: two problems. The line "जीना व्यर्थ" as the same principle as the 1956 Act stretched the comparison, so the fact now says only that the verse puts the duty to the mother first. The link also claimed the result that the next verse supplies, so it now defers that to the next verse.
- 13:48: removed "राजकोट", because I was not sure of the place where Gandhi took the vows.
- 13:52: now says "श्वेताम्बर जैन परम्परा" for Samvatsari, since Digambara practice differs. I also removed "मेरा" from the gloss of "Michchhami Dukkadam".

I checked every link against the existing व्याख्या. Apart from 13:45, all matched the verse and speaker.

## Facts to spot-check

### 5:1 to 5:38

- 5:1: Mendeleev 1869 and eka-aluminium. Lecoq de Boisbaudran found gallium in 1875.
- 5:2: Ibn al-Haytham's "Doubts on Ptolemy", written in early 11th-century Cairo.
- 5:3: Gauss, 1796, aged 18, and the regular 17-gon. The note calls it the first new constructible polygon in over 2,000 years.
- 5:4: Dolly was born in 1996 at Roslin from a mammary cell and euthanised in 2003 aged 6.
- 5:5: Agate and colleagues, PNAS 2003, studied a gynandromorph zebra finch. The brain halves matched their cell sex.
- 5:6: Flemming used "mitosis" in 1882 on salamander cells. The Greek word means thread.
- 5:7: Stevens 1905 on Tenebrio, with Wilson reaching a similar result independently.
- 5:8: Regius 1536, 2047 = 23 × 89, called the first such counterexample.
- 5:9: The 1787 nomenclature of Lavoisier and Guyton de Morveau. "Oil of vitriol" became "sulfuric acid".
- 5:10: Witten's 1995 M-theory proposal of an 11-dimensional theory, which remains unproven.
- 5:11: Kadambini Ganguly graduated from Calcutta Medical College in 1886. The note says she is among the first South Asian women with a medical degree.
- 5:12: Brock named Thermus aquaticus in 1969. The note says its enzyme made PCR practical.
- 5:13: The Miller–Urey experiment of 1953.
- 5:14: Milo and colleagues, PLoS Biology 2016. I confirmed 3.0×10^13 is 30 lakh crore and 3.8×10^13 is 38 lakh crore.
- 5:15: Aryabhatiya, ganitapada verse 10, gives circumference 62832 for diameter 20000, and the word "āsanna".
- 5:16: Lamarck and Treviranus both used "biology" independently in 1802.
- 5:17: Thomas Austin released 24 rabbits at Barwon Park, Victoria, in 1859.
- 5:18: Severus Sebokht wrote of the Indians' nine signs around 662.
- 5:19: Charles II of Spain's inbreeding coefficient is 0.254 (2009 study). His line ended in 1700.
- 5:20: Rohde, Olson and Chang, Nature 2004, put the most recent common ancestor of all living humans about 2,000 to 5,000 years back in their simple model.
- 5:21: Galton's 1875 twin study. The note states its conclusion loosely, and it is the least tightly worded of the facts.
- 5:22: Alexander Gordon's 1795 Aberdeen treatise on puerperal fever.
- 5:23: The Leech lattice from the 1960s, kissing number 196,560, with optimality proved in 1979.
- 5:24: The Nuremberg Code of 1947 has ten principles, and the first is voluntary consent.
- 5:25: Kaptchuk and colleagues, PLoS ONE 2010, studied 80 IBS patients over 3 weeks with open-label placebo.
- 5:26: Loftus and Palmer 1974 and the false broken-glass memory a week later.
- 5:27: Mayer sailed as a ship's doctor to Java in 1840 and noticed bright venous blood. His paper appeared in 1842.
- 5:28: Gale and Shapley 1962 on stable marriage. Shapley won the 2012 Nobel.
- 5:29: The Saros cycle of 223 lunar months, about 6585⅓ days, credited to Babylonian astronomers.
- 5:30: The Apollo 11 retroreflector, with the Moon receding about 3.8 cm a year.
- 5:31: Chandrayaan-1's M3 instrument and the 2009 Science water/hydroxyl result.
- 5:32: Berna and colleagues, PNAS 2012, found burned bone and plant ash about 1 million years old at Wonderwerk Cave.
- 5:33: Ötzi was found in 1991 and dated to about 3300 BCE. He carried embers in a birch-bark container wrapped in maple leaves.
- 5:34: Mahavira's Ganitasarasamgraha, about 850, gives the rule for combinations.
- 5:35: Green, Pääbo and colleagues, Science 2010, found 1 to 4 percent Neanderthal ancestry outside Africa. Pääbo won the 2022 Nobel.
- 5:36: Turing's 1936 paper "On Computable Numbers".
- 5:37: Maxwell's 1867 letter to Tait describing the demon.
- 5:38: Verhulst's 1838 logistic growth equation.

### 5:39 to 6:9

- 5:62: Sidrapong 1897 as India's first hydroelectric station. It is a common claim and is hedged with "माना जाता है", but it is the least certain.
- 5:67: the Nepal Skanda Purana palm-leaf manuscript, about 810 CE, as one of the oldest dated Purana manuscripts.
- 5:50: Konark's wheel-spoke shadows telling the time, and the 12 pairs as a symbol of the months. Both are hedged as tradition or "can be read".
- 5:46: Shivaji's Ashta Pradhan formalised at the 1674 coronation, with the eight office names.
- 5:56: Garuda Pancasila feather counts 17, 8, 19 and 45, with 1950 adoption and Sultan Hamid II as designer.
- 5:55: Mehrgarh zebu more common in later layers, and Jarrige excavating from 1974.
- 5:39: first synchronous census on 17 Feb 1881, Plowden as Census Commissioner.
- 5:47: Patel's resolve on 13 Nov 1947, and Rajendra Prasad's consecration on 11 May 1951.
- 5:64: Ashoka Pillar Edict V, 26 years after the consecration. 5:59 is Pillar Edict VII, the wells at every 8 kos.
- 5:58: the "ashvamedha-parakramah" legend on the reverse of Samudragupta's coin.
- 6:4: Kane's History of Dharmashastra, 1930 to 1962, and the Bharat Ratna in 1963.
- 6:6: Hemachandra's Abhidhanachintamani, 6 kandas, 12th century.
- 6:7: Kapilar's Kurinjippattu, 99 flowers.
- 6:8: Valmiki Ramayana, Ayodhyakanda sarga 54.
- 6:9: Tropic of Cancer at about 23.4 degrees, through 8 Indian states.
- 6:1: the Gita sits in Bhishma Parva, with 18 chapters.

Everything is clean.

### 6:10 to 7:2

- 6:10: the equation of time is about +16.4 min in early November and about −14.2 min in mid-February.
- 6:11: Earth is 147.1 million km from the Sun in early January and 152.1 million km in early July.
- 6:12: Carrington and Hodgson saw the flare on 1 Sept 1859, and the magnetic storm followed about 17 hours later.
- 6:16: Ashoka's inscriptions at Barabar date to his 12th year (Sudama and Vishwa Jhopri) and 19th year (Karna Chaupar).
- 6:17: Lalibela has 11 churches, UNESCO listed it in 1978, and the 12th and 13th century dating is the usual one.
- 6:18: Le Corbusier took over the Chandigarh plan in 1951, with sectors of 800 by 1200 m.
- 6:22: Camerarius's mulberry experiments date to 1694.
- 6:24: Seymour and Schultze-Motel (Nature, 1996) found the lotus flower holds 30 to 36 °C. I am fairly confident, but a human should check it.
- 6:25: Chaudhuri and Alikunhi induced carp breeding at Cuttack in 1957.
- 6:34: Poss, Wilson and Keating (Science, 2002) found zebrafish regrow about 20% of the ventricle in about 2 months.
- 6:37: Kramer's starling sun-compass work dates to about 1950, with a 90° mirror shift.
- 6:38: Al-Sufi mentioned the Andromeda "little cloud" around 964.
- 6:39: the Erawan Shrine in Bangkok was built in 1956.
- 6:43: UNESCO listed Mexico's Day of the Dead in 2008.
- 6:44: Czeisler 1999 gave a human clock period of 24 h 11 min.
- 7:1: Barnard's first heart transplant was on 3 Dec 1967, and the patient lived 18 days.
- 7:2: Nunn and Reid 2016 is cited only as a hypothesis about sea-level-rise memory, with no count of stories.

Everything else is clean. I found no verse so unclear that no honest note was possible.

### 7:3 to 7:40

- 7:3: the Razmnama was ordered in 1582, and the illustrated copy is in the City Palace Museum, Jaipur.
- 7:4: Galland met Hanna Diyab in Paris in spring 1709.
- 7:6: the Decameron dates are 1349–1353, and the plague is that of 1348.
- 7:10: Sukthankar's 1936 paper title and the thesis, which I describe as contested.
- 7:14: Uttararamacarita verse 3.47, and the 8th-century date.
- 7:15: Kural 621, in the chapter Idukkan Azhiyamai.
- 7:16: Yijing sailed in 671, spent about ten years at Nalanda, and wrote his record around 691.
- 7:17: Ashoka's Rock Edict III (Girnar) is dated twelve years after the anointing, with the five-yearly tours.
- 7:18: Peter Kollwitz was killed in 1914, and "Grieving Parents" was finished in 1932 and stands at Vladslo.
- 7:20: Requiem was first published in the USSR in 1987, and the 1938 arrest and 17-month queue.
- 7:22: Essays I.20, first published 1580, and the "mourir libère de toute sujétion" idea.
- 7:25: Fan Kuan's scroll is about 2 m tall, and the signature was found in 1958.
- 7:27: Shukla Yajurveda 36.24 wording.
- 7:28: the Sabha Parva ch. 5 "kaccit" questions, including the divide-time-among-dharma-artha-kama verse and the vārtā verse. I am confident in both but did not re-read the text.
- 7:30: Kural 467 is in chapter 47.
- 7:31: The Seventh Seal received the Cannes 1957 Special Jury Prize.
- 7:35: the Struldbrug ages (80 legally dead, 90 teeth and hair).
- 7:36: Ozymandias in The Examiner on 11 January 1818.
- 7:37: Jinasena's Adipurana parva 25, 1008 names, 9th century.
- 7:38: Simhachalam, the sandalwood covering all year, and the nijarupa darshan on Akshaya Tritiya.
- 7:39: Sutta Nipata 2.4 has 38 blessings.
- 7:40: Vishnudharmottara is a Markandeya–Vajra dialogue, and the Chitrasutra line "कलानां प्रवरं चित्रं धर्मकामार्थमोक्षदम्" is in the third khanda.

### 7:41 to 8:3

- 7:44: the Ghosundi-Hathibada inscription is dated to the 1st century BCE, with Gajayana Sarvatata, the ashvamedha and the stone enclosure for Sankarshana and Vasudeva. Some sources date it to the 2nd to 1st century BCE.
- 7:45: Zhang Qian left around 138 BCE and was held by the Xiongnu for about ten years.
- 7:47: Las Pinas bamboo organ, built by Diego Cera, completed 1824.
- 7:48: last Mamankam in 1755 at Tirunavaya.
- 7:51 and 7:58: Guru Granth Sahib compiled in 1604, and Namdev's 61 hymns.
- 7:57: Papyrus of Ani around 1250 BCE, with 42 judges.
- 7:59: Holbein's Dance of Death, Lyon 1538, 41 woodcuts.
- 7:60: Pollilur 1780, with iron-cased Mysore rockets.
- 7:63: Hawa Mahal built 1799, 953 jharokhas.
- 7:64: Ramayana 6.18.33 (the verse numbering varies by edition).
- 7:65: Panini 4.3.98 and the 5th to 4th century BCE date.
- 7:66: Parashara Bhatta in 12th-century Srirangam.
- 7:72: Yadadri temple reopened in 2022.
- 7:73: the Nepal-German manuscript project began in 1970.
- 8:1: Mackenzie was India's first Surveyor General, collecting from around 1800.
- 8:3: Pausanias 1.1.4, altars of "unknown gods" near Phaleron.

Nothing is left unclean. 7:61 gives no dates, and no verse is too unclear for an honest note.

### 8:4 to 8:41

- 8:4: NASA's confidential aviation safety reporting system began in 1976.
- 8:5: Tacoma Narrows bridge opened July 1940 and fell on 7 Nov 1940 in wind of about 65 km/h.
- 8:6: Cook crossed the Antarctic Circle on 17 Jan 1773 and turned back on 30 Jan 1774 at about 71°S. The note says his conclusion was that any southern land was unreachable.
- 8:7: Rayleigh's 1871 scattering law (inverse fourth power of wavelength).
- 8:8: The 2021 cuttlefish delay-of-gratification study, published in a Royal Society journal. The journal is not named, and the foods are paraphrased.
- 8:9: Katy Payne felt throbbing air near elephants at an Oregon zoo in 1984.
- 8:10: The Ming clam, dredged in 2006, with an age of 507 years from shell growth lines. That figure comes from a later revision.
- 8:11: Darwin read his earthworm paper to the Geological Society in 1837; the book is 1881.
- 8:12: Foucault's pendulum at the Panthéon in 1851, on a 67 m wire.
- 8:13: Ferrario et al., Nature Communications 2014, reefs reduce wave energy by about 97%.
- 8:14: Schwendener's 1867 dual hypothesis for lichens.
- 8:15: The shrimp-and-goby partnership. No year or study is named.
- 8:16: Johnston sent an okapi skin and skull to London in 1901.
- 8:17: Newton's 1691 letter to Locke about looking at the sun's reflection in a mirror.
- 8:18: The London smog of 5 to 9 Dec 1952 and the Clean Air Act of 1956.
- 8:19: The Jharia coalfield fires have burned since 1916.
- 8:20: Plotnik and de Waal, PeerJ 2014, elephants consoling at a Thai sanctuary.
- 8:21: Laveran saw the malaria parasite on 6 Nov 1880 at Constantine and won the 1907 Nobel Prize.
- 8:22: The Great Bath at Mohenjo-daro is about 12 m by 7 m, over 2 m deep, with a bitumen layer. "About 4,500 years old" is a rough date.
- 8:23: Penzias and Wilson at Holmdel in 1964, including the pigeon droppings.
- 8:24: Tiktaalik found in 2004 on Ellesmere Island, described in 2006, about 375 million years old.
- 8:25: Speke reached Lake Victoria on 3 Aug 1858.
- 8:26: Brent et al., Current Biology 2015, on post-reproductive female killer whales leading salmon foraging.
- 8:27: The Caldwells' 1965 signature-whistle work and King and Janik 2013 on dolphins answering copies of their own whistle.
- 8:28: Derinkuyu was found in 1963 when a resident discovered a room behind a wall.
- 8:29: Cabo Pulmo became a park in 1995; biomass rose 463% from 1999 to 2009.
- 8:30: Hugh Smith's 1935 Science article on synchronous fireflies in Siam.
- 8:31: Lake Suigetsu has annual layers covering more than 50,000 years, used to correct radiocarbon dating.
- 8:32: George Mason students in 2012 put out flames with sound of about 30 to 60 Hz; names given as Viet Tran and Seth Robertson.
- 8:33: The Danube runs through ten countries; the local names listed are Donau, Duna, Dunav and Dunărea.
- 8:34: Eratosthenes, dated "third century BCE", with a shadow of about 7 degrees and no stadia figure.
- 8:35: The Leang Tedongnge pig painting, at least 45,500 years old, reported in Science Advances in 2021.
- 8:36: Rigveda 1.154 and Yaska's Nirukta (chapter 12) give two readings of Vishnu's three steps.
- 8:37: Onam falls in the month Chingam when the moon is at Thiruvonam nakshatra.
- 8:38: Attirampakkam, Nature 2018, tools going back to about 385,000 years.
- 8:39: Dhanushkodi cyclone of 22 to 23 Dec 1964 and the train swept away.
- 8:40: Koller's 1884 demonstration of cocaine as an eye anaesthetic in Vienna.
- 8:41: Merian's 1705 Surinam insect book, based on a two-year trip.

### 8:42 to 10:23

- 8:42: the Gospel of Nicodemus, second part, has the descent into Hades.
- 8:43: Enma comes from Yama through the Chinese Yanluo.
- 8:44: Haripath is attributed to Dnyaneshwar, 13th century.
- 8:45: Ramcharitmanas Balakanda has "सीय राममय सब जग जानी" in the vandana passage. I cited no verse number.
- 8:46: the Jigoku-zoshi hell scrolls date to about the 12th century.
- 9:1: the Rigveda has 8 ashtakas of 8 adhyayas each.
- 9:2: Plato, Gorgias 523–524, has Zeus appointing Minos, Rhadamanthys and Aeacus as judges.
- 9:3: Rigveda 10.14 has the line "यमो नो गातुं प्रथमो विवेद".
- 9:4: Newton's papers were sold at Sotheby's in 1936, and Keynes bought many lots.
- 9:5: Kumarasambhava 1.3 has "एको हि दोषो गुणसन्निपाते निमज्जतीन्दोः किरणेष्विवाङ्कः".
- 9:6: Plato, Apology 21d.
- 9:7: sandalwood is a hemiparasite, and its heartwood oil takes years to form.
- 9:8: the Natyashastra's samyuta hastas begin with Anjali. No chapter is cited.
- 9:9: the Hanuman Chalisa has 40 chaupais, 2 opening dohas and 1 closing doha, and the quoted line is "जो यह पढ़ै हनुमान चलीसा, होय सिद्धि साखी गौरीसा".
- 9:10: the Shukasaptati has 70 tales, and Nakhshabi's Tutinama dates to the 14th century.
- 10:1: the Vana Parva's Markandeyasamasya upaparva has the child on a banyan leaf.
- 10:2: Rigveda 10.85 has 47 mantras, and one blesses the bride as "सम्राज्ञी".
- 10:3: the Ashvamedhika Parva has the half-golden mongoose, and the sattu family is in Kurukshetra.
- 10:4: Xuanzang attended Harsha's assembly at Prayaga in the 7th century.
- 10:5: Gita 11.8.
- 10:6: Tirukkural 261–270 is the tapas chapter.
- 10:7: marigold is native to Mexico and Central America.
- 10:8: the Hathigumpha inscription opens "नमो अरहन्तानं, नमो सव-सिधानं".
- 10:9: Raghuvamsa canto 10 has the gods taking refuge in Vishnu, and his promise to be born as Dasharatha's son.
- 10:10: the Colossus of Rhodes was about 33 m high, built in the 3rd century BCE, and felled by an earthquake.
- 10:11: Shakuntala's list of witnesses in the Adi Parva.
- 10:12: "Thiruvananthapuram" means the sacred city of Ananta.
- 10:13: Mandar hill in Banka, Bihar, has a Madhusudan temple, and Jains connect it with Vasupujya.
- 10:14: Brihadaranyaka 3.8.8, "अस्थूलम् अनण्वह्रस्वम् अदीर्घम्", and "अचक्षुष्कम् अश्रोत्रम्".
- 10:15: Hooke's Micrographia of 1665 coined "cell" for cork.
- 10:16: Odyssey 14.327–328 has Odysseus consulting the Dodona oak.
- 10:17: "मन चंगा तो कठौती में गंगा" is popularly attributed to Ravidas, and the story is given as a folk tale.
- 10:18: the Khotan Dharmapada was found around 1892, in Kharoshthi on birch bark, in Gandhari Prakrit.
- 10:19: the Aditya Hridayam has about 31 verses and is taught by Agastya in the Yuddhakanda.
- 10:20: Sukhmani Sahib has 24 ashtapadis.
- 10:21: Kuvempu's "Jaya Bharata Jananiya Tanujate" was declared the Karnataka state song in 2004.
- 10:22: the Adi Parva calls the work "Jaya".
- 10:23: the Chalukya emblem was a boar, and southern gold coins were called "varaha".

### 10:24 to 11:10

- 10:29: pitch poured 1927, stem cut 1930, first drop December 1938.
- 10:32: about 200 wing shapes tested in the autumn 1901 wind tunnel.
- 10:35: Ravidat and "three" friends (Lascaux, 12 Sept 1940); paintings about 17,000 years old.
- 10:36: Zhaozhou bridge built about 605 CE, span about 37 m.
- 10:38: Sanders is dated "1960s" (J. V. Sanders, circa 1964).
- 10:39: Varna gold is described as among the oldest known worked gold (5th millennium BCE).
- 10:45: Gompertz's 1825 paper (exponential rise of adult mortality).
- 10:46: Mahalanabis, 1971 camps; the note says only that mortality fell "greatly", with no number.
- 10:50: Yongle Encyclopedia, about 22,000 chapters and more than 11,000 volumes.
- 10:51: coelacanth caught December 1938 off East London; the note says "about 66 million years" for the group.
- 11:2: Arecibo message, 16 Nov 1974, 1679 bits, aimed at the Hercules star cluster (M13).
- 11:5: Bowlby's 1951 WHO report; the "permanent intimate relationship" paraphrase is loose.

Nothing is left unclean. Every verse's sense was clear enough for an honest note.

### 11:11 to 11:48

- 11:12: Al-Kindi's perfumery and distillation book, 9th century.
- 11:13: Langlois and Roggman 1990, composite faces.
- 11:14: Amazon discharge of about 209,000 m³/s, about one fifth of river water reaching the oceans.
- 11:16: Mohorovičić 1909, Kupa valley earthquake.
- 11:17: Galileo 1610, Sidereus Nuncius.
- 11:18: Rama Setu shoals about 48 km, from Pamban Island to Mannar Island.
- 11:19: Hanle observatory at about 4,500 m with the 2 m Himalayan Chandra Telescope.
- 11:20: Lorenz 1935, imprinting in goslings.
- 11:21: St Christopher's Hospice, Sydenham, 1967; Saunders was nurse, then social worker, then doctor.
- 11:23: Burntcoat Head tidal range about 16 m; Bay of Fundy natural period about 13 hours.
- 11:24: Mount St Helens, 18 May 1980; prairie lupine.
- 11:26: bar-tailed godwit, 2007, 11,680 km in about 8 days. The later flight that exceeded it is the 2022 godwit flight of about 13,560 km.
- 11:27: Great Banyan at Howrah; main trunk removed 1925.
- 11:29: LeMone's estimate of about 500 tonnes of water in a 1 km³ fair-weather cumulus.
- 11:30: refractive index of diamond 2.42, critical angle about 24 degrees; glass about 42 degrees.
- 11:32: Darwin, Insectivorous Plants, 1875; two touches within about 20 seconds close the flytrap.
- 11:34: Uexküll coined Umwelt in 1909.
- 11:35: Kon-Tiki left Peru on 28 April 1947, 101 days, landed at Raroia, six men.
- 11:36: Lituya Bay, 9 July 1958, runup about 524 m.
- 11:37: king cobra can exceed 5 m.
- 11:38: Horrocks, 24 November 1639 (Julian), which is 4 December (Gregorian); Crabtree also saw it.
- 11:39: Adelson checker-shadow illusion, 1995.
- 11:40: Khaldoun and colleagues, Nature 2005; the force to pull out a foot is about that needed to lift a medium car.
- 11:41: Selkirk marooned 1704, rescued February 1709 by Woodes Rogers.
- 11:42: container spill of January 1992, about 28,800 toys; Ebbesmeyer tracked them.
- 11:43: Manx shearwater, 1952, Boston to Skomer, about 5,000 km in about 12.5 days.
- 11:44: Oparin 1924.
- 11:45: Tham Luang, June 2018, about 2.5 weeks, one former Navy diver died.
- 11:46: Walter et al., Nature 1999, synthetic lead compounds in Egyptian kohl.
- 11:47: Veryovkina cave, 2,212 m, 2018.
- 11:48: Cavendish 1798, density about 5.45.

### 11:49 to 12:21

- 11:49: Panini 8.1.4 "nityavipsayoh"; "ग्रामे ग्रामे" is only an illustrative example.
- 11:50: Mandakranta has 17 syllables with pauses after the 4th and 10th, and the Meghaduta is in it throughout.
- 11:51: Gita 11.44 "tasmat pranamya pranidhaya kayam".
- 11:52: Bhagavata 9.4.18.
- 11:53: Augustine's Confessions 1.1, dated to the late 4th century.
- 11:54: Shakuntala opens with a nandi verse, then the sutradhara and nati.
- 11:55: Gita 11.47 "maya prasannena".
- 11:56: Grimm "The Fisherman and His Wife" is in the 1812 first volume. The escalation sequence is summarised.
- 11:57: Bodhicaryavatara 10.55, 8th century.
- 11:58: Cicero, Pro Plancio 80, 54 BCE.
- 11:59: Odyssey 9, the lotus-eaters.
- 11:60: Bhagavata 3.29.13.
- 11:61: Psalm 91. The claim is vague but true.
- 11:62: Narada Bhakti Sutra 2 and 3.
- 11:63: Luke 24:31.
- 11:64: Panchatantra frame, with six months and the three princes.
- 11:65: Revelation 1:3.
- 12:1: Ecclesiastes 1:8.
- 12:2: Keats's sonnet, 1816, with Cowden Clarke and the astronomer simile.
- 12:3: Bhagavata 1.1.19.
- 12:4: Violinschule 1756 and Nannerl's notebook 1759. The notebook has Wolfgang's earliest pieces in Leopold's hand.
- 12:5: Republic book 2, the ring of Gyges.
- 12:6: Rigveda 10.10 has 14 verses.
- 12:7: Theogony 371 to 374.
- 12:8: Twelfth Night, c.1601 to 1602, with the recognition in act 5 by father's name and Messaline.
- 12:9: Rigveda 10.95 has 18 verses; Vikramorvashiyam has 5 acts.
- 12:10: Aristotle Rhetoric 1.2.
- 12:11: Antigone, c.441 BCE.
- 12:12: Othello 3.3, a paraphrase of Iago.
- 12:13: King Lear 1.1, c.1605 to 1606, "bond".
- 12:14: Kaikeyi in the Ayodhyakanda.
- 12:15: Sappho fragment 31, preserved by Longinus.
- 12:16: Ovid Metamorphoses 9, Byblis.
- 12:17: Analects 2.3.
- 12:18: Vana Parva, Arjuna and Urvashi, with Indra limiting the curse to one year.
- 12:19: Wolf 1966, sim-pua marriages in Taiwan, with no numbers given.
- 12:20: Genesis 25:22 to 26.
- 12:21: Aristarchus marked suspect Homeric lines with signs instead of deleting them.

### 12:22 to 13:19

- 12:22: Keizer, Lindenberg and Steg, Science 2008, Groningen. Littering rate 69% against 33%.
- 12:23: T. Duckett Jones's criteria for rheumatic fever, 1944.
- 12:24: Pronovost, NEJM 2006. Median infection rate 2.7 per 1000 catheter-days falling to 0 at three months, with nurses empowered to stop the doctor.
- 12:25: Tenerife 1977, 583 deaths, and the crew-resource-management training that followed.
- 12:26: Dole and Nyswander started methadone in 1964, with results published in 1965 (JAMA).
- 12:27: Thaler and Benartzi 2004, savings rate 3.5% to 13.6% over 40 months.
- 12:28: Pascal's essay on conics in 1640 at age 16, and his death at 39.
- 12:29: Berger's first human EEG in 1924, paper in 1929.
- 12:30: de Mestral 1941, patent 1955. The place is now stated only as "Swiss mountain forest".
- 12:31: Gale and Shapley 1962, Shapley's Nobel in 2012.
- 12:32: Cordus's Dispensatorium printed in Nuremberg in 1546, and Cordus's death in 1544.
- 12:33: Lachmann's Lucretius edition, 1850.
- 12:34: Skytree finished 2012, 634 m, central shaft inspired by the shinbashira. The damping description is loose.
- 12:35: Thames Tunnel begun 1825, floods in 1827 and 1828, resumed 1835, opened 1843.
- 12:36: Euler's Basel problem solution announced in 1735.
- 12:37: Chandrasekhar and Eddington at the Royal Astronomical Society in January 1935, Nobel in 1983.
- 12:38: Dutch Hunger Winter 1944-45, with later higher diabetes and heart-disease risk after exposure in the womb.
- 12:39: Exchequer tallies burned in 1834.
- 12:40: Hilbert, Paris, 8 August 1900. 23 problems, ten presented in the lecture.
- 13:1: Paré, 1537, egg yolk with rose oil and turpentine. The exact site is uncertain, so the note only says the Piedmont campaign.
- 13:2: Galileo's Dialogue, 1632, speakers Salviati, Sagredo and Simplicio.
- 13:3: Gilbert White, Natural History of Selborne, 1789.
- 13:4: Greenwich time ball, 1833, dropped at 1 pm.
- 13:5: Ashoka's Pillar Edict VII (banyans, mango groves, wells and rest-houses).
- 13:6: Du Châtelet's Principia translation printed in 1759, and her death in 1749.
- 13:7: Rubin and Ford 1970, Andromeda rotation.
- 13:8: Domesday survey of 1086 (ploughs, meadow, mills).
- 13:9: First British census on 10 March 1801, names recorded from 1841.
- 13:10: MRC Vitamin Study, Lancet 1991, 72% reduction in recurrence of neural tube defects.
- 13:11: Guthrie's PKU test, Massachusetts mandate in 1963.
- 13:12: 1787 chemical nomenclature, with "oil of vitriol" becoming sulphuric acid.
- 13:13: LEAP trial, NEJM 2015, 640 infants, aged 4 to 11 months at entry, assessed at 5 years.
- 13:14: Binet and Simon, 1905.
- 13:15: Cocoanut Grove fire, 28 November 1942, 492 deaths. Lindemann's paper, 1944.
- 13:16: Berkman and Syme 1979, Alameda County, 4,725 adults, 9 years.
- 13:17: Upper Ganges Canal opened 1854, planned by Cautley, headworks at Haridwar.
- 13:18: Golden spike, 10 May 1869, Promontory, Utah.
- 13:19: Cepeda et al. 2006, Psychological Bulletin. 184 articles, 317 experiments, 839 assessments.

### 13:20 to 13:57

- 13:20: India's 2007 Maintenance and Welfare of Parents and Senior Citizens Act, with the tribunal route.
- 13:21: Mohenjo-daro Great Bath, about 12 × 7 × 2.4 m, with a bitumen lining.
- 13:22: Bird and Emery, Current Biology 2009, rooks raising the water level with stones.
- 13:23: US Guano Islands Act, 1856.
- 13:24: Dhammapada 222, anger as a runaway chariot (paraphrased).
- 13:25: Herodotus 7.35, 300 lashes and fetters, no date now.
- 13:26: Pabbajja Sutta, Bimbisara offers Siddhartha a kingdom.
- 13:27: Rigveda 10.117.6.
- 13:28: John 13:1–17, and "Maundy" from the Latin mandatum.
- 13:29: Ellsworth, Carlsmith and Henson, 1972, the staring study at traffic lights.
- 13:30: Silappadikaram, the anklet and Madurai (epic account).
- 13:31: Mariner 4, 1965, about 9,800 km, about 8 bits per second.
- 13:32: Buddhist Vinaya, no solid food after noon.
- 13:33: Xuanzang with Shilabhadra at Nalanda.
- 13:34: Ubhayabharati as judge of the Shankara–Mandana Mishra debate (traditional account).
- 13:35: Brihadaranyaka 2.4.5.
- 13:36: Kural 34.
- 13:37: Dashrath Manjhi, 1960–1982, Gehlaur, about 55 km cut to about 15 km.
- 13:38: Penzias and Wilson, 1964, Holmdel, Nobel Prize 1978.
- 13:39: Jaratkaru and the ancestors hanging in the cave (Mahabharata Adi Parva).
- 13:40: Matuposaka Jataka.
- 13:41: Kalpasutra, Mahavira's vow in the womb, diksha at 30.
- 13:42: Anguttara Nikaya, dvika nipata, the parents' debt.
- 13:43: Analects 2.7.
- 13:44: Martha, 1 September 1914, Cincinnati Zoo, "billions" of birds.
- 13:45: Hindu Adoptions and Maintenance Act 1956, section 20.
- 13:46: Singapore Maintenance of Parents Act, 1995.
- 13:47: Shivaji's coronation on 6 June 1674, and Jijabai's death in June 1674.
- 13:48: Gandhi's three vows before Becharji Swami in 1888, administered by his mother Putlibai.
- 13:49: Tattvarthasutra 9.22, nine kinds of prayaschitta.
- 13:50: Manu 2.145.
- 13:51: Kabir's doha about the date palm.
- 13:52: Samvatsari, "Michchhami Dukkadam".
- 13:53: Ibn Battuta on the Delhi Sultanate foot post and horse post.
- 13:54: Aitareya Brahmana 7.15, "charaiveti".
- 13:55: Guru Amar Das and "pehle pangat, phir sangat".
- 13:56: Dowry Prohibition Act, 1961.
- 13:57: Manu 9.138.
