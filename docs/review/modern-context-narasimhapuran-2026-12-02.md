# Narasimha Purana modern context: review note (cumulative)

**Status:** 152 of 3,337 notes written (5:1 to 7:40; run 1). More runs follow, one at a time. Each note is the `lifeLesson` field (### आधुनिक संदर्भ, ### आज के जीवन में प्रयोग, ### चिंतन प्रश्न) in `data/hi-commentary/narasimhapuran-rest.json`; the व्याख्या is unchanged.

**How made and checked:** four writers drafted the notes in parallel from the existing व्याख्या, each with a different subject lean so facts do not collide. Every note gives one real fact from outside the verse, one sentence on what the verse itself says, a small practice and a question. A separate verifier then read every note against the verse's व्याख्या, checked each fact (names, years, numbers, references), fixed what was wrong and re-ran the checks. Because the larger model has hit its weekly limit (resets 6 Dec), writers and verifiers are Sonnet subagents, as Ishank chose for the books on 2 Dec.

**Checks every note passed:** `scripts/check-hindi-register.mjs` (0 sentences to fix, no तुम, no first person, no nukta); a word list of Urdu and English words; 146 to 192 words a note; and a repeat check that compares every fact with all 33,479 modern-context notes already published on the site and with the other new notes. The writers dropped more than 30 planned facts that were already used (James Lind, Semmelweis, Brahmagupta's zero and others).

**Caveats:** where a verse needs it, the note carries a standard sentence: purana stories as faith and poetry (PK), creation and yuga numbers as the Purana's own reckoning (SR), statements about women as the social view of the time (WM), war and slaying (HN), merit and phala-shruti (PH), varna (VN), heaven and hell (SN), and safety lines for fasting and pranayama. A modern finding set beside a traditional idea says it is only a resemblance (RK); none is offered as proof.

**These notes are modern readings kept apart from the verse meaning.** The facts were checked from the models' knowledge, not against sources, so the spot-check lists below are worth a human glance.

## Notes the verifiers changed

### Files nmml001 and nmml002 (5:1 to 5:38)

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
### Files nmml003 and nmml004 (5:39 to 6:9)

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
### Files nmml005 and nmml006 (6:10 to 7:2)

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
### Files nmml007 and nmml008 (7:3 to 7:40)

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
