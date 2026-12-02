# Vamana Purana व्याख्या, second list ("Sense" verses): review note

## Status

- 360 of 1739 entries so far, keys 4:1 to 11:45 in list order. These are verses whose only note on the site is a garbled OCR English line ("Sense: ...", the `commentary` field, often shifted onto the wrong verse) and which have no व्याख्या. None of these keys is on master (checked against master f685f0f); the 3,845 main-list keys are already on master from Ishank's other tool and are not touched.
- Confidence after independent verification: 350 high, 10 low, none medium. Low only where the Sanskrit is corrupt or truly ambiguous; each says what is uncertain.
- 184 entries carry a reviewNote.

## How checked

- **Drafting:** writers worked from one brief (docs/vyakhya-guide.md voice, 200 to 280 words, three movements) from the GRETIL Sanskrit, ignoring the OCR English.
- **Independent verification:** for every group of three files a separate reader who had not written them checked each entry against the Sanskrit on seven points (meaning, quoted words, outside quotations, outside story details, invented details, caveats, warmth), fixed faults and set high or low. Reports are in reports.txt.
- **Mechanical checks on every file after verification:** keys match the list; 170 to 290 words without caveats; no nukta letters except ड़/ढ़; no first person or तुम outside quotations; no repeated openings or sentences in a file; loan-word list; `scripts/check-hindi-register.mjs` gives `sentences to fix 0`.
- **Not done:** review by a human Sanskrit reader.

## Data problems in the source (not fixed here)

- The `commentary` field on these verses is garbled OCR English, usually shifted by one or more verses. It should be hidden or removed once the व्याख्या is live.
- Some keys start with the previous chapter's colophon; each has a reviewNote. GRETIL typing slips are named in the entries where they matter.

## Standing caveats and where they are used

- **HINSA** (war and killing), 123 entries: 4:23, 4:24, 4:25, 4:26, 4:27, 4:28, 4:29, 4:31, 4:32, 4:33, 4:34, 4:35, 4:36, 4:37, 4:38, 4:42, 4:43, 4:44, 4:45, 4:46, 4:47, 4:48, 4:49, 4:50, 4:51, 5:10, 5:12, 5:15, 7:52, 7:53, 7:54, 7:55, 7:56, 7:57, 7:58, 7:59, 7:60, 7:61, 7:62, 7:63, 7:65, 8:6, 8:20, 8:22, 8:52, 9:7, 9:30, 9:31, 9:32, 9:33, 9:34, 9:35, 9:36, 9:37, 9:38, 9:39, 9:40, 9:41, 9:42, 9:43, 9:44, 9:45, 9:46, 9:47, 9:48, 9:49, 9:50, 9:51, 9:52, 10:1, 10:2, 10:3, 10:4, 10:5, 10:6, 10:7, 10:8, 10:9, 10:11, 10:12, 10:13, 10:14, 10:15, 10:16, 10:17, 10:18, 10:19, 10:20, 10:21, 10:22, 10:23, 10:24, 10:25, 10:26, 10:27, 10:28, 10:29, 10:30, 10:31, 10:32, 10:33, 10:34, 10:35, 10:36, 10:37, 10:38, 10:39, 10:40, 10:41, 10:42, 10:43, 10:44, 10:45, 10:46, 10:47, 10:48, 10:49, 10:50, 10:51, 10:52, 10:53, 10:54, 10:55

- **STRI** (statements about women), 2 entries: 6:62, 6:63

- **VARNA** (varna duties), 2 entries: 7:24, 7:25

- **PHAL** (promises of merit), 1 entries: 7:33

## Low confidence (read these first)

- 4:49: Violence; caveat added. The simile 'yatha madhum minavapuh surendrah' alludes to a story not told here; its sense is guessed.
- 5:4: Sanskrit is defective (stray 'cacha', no clear main verb); the sense of what the gods did with the purodasha is guessed.
- 7:57: Battle counts; the split of सप्तर्षिमुख्यो and द्विचतुः is uncertain, as the text says.
- 9:17: Text has कर्ममल; read as कर्णमल (ear-wax of Rudra), an emendation stated in the text.
- 9:19: Gandharvas listed as vehicles of the Rudras is unclear (gandharva may mean horse here; 9:22 has gandharvas on foot); sense partly uncertain.
- 9:22: Text 'सुकारूढाश्च कवयो' is unclear; read as शुक (parrots), and the group meant by कवयः is uncertain.
- 10:32: Violence: Varuna, trampled, grips the elephant; second half of the verse is unclear and the reading is tentative; caveat added.
- 11:25: 'अशौण्डीर्य' is ambiguous (lack of valour or lack of haughtiness); both readings given. 'शकरर्चनम्' read as 'शङ्करार्चनम्'.
- 11:41: The figure 'कोट्यश्चतस्रो लक्षाणां द्विपञ्चाशच्च' is unclear and does not fit the doubling sequence; rendered tentatively.
- 11:42: The second line 'लक्षमण्डकटाहेन समन्तादिभिपूरितम्' looks corrupt; only the main sense (bounded by the shell of the cosmic egg) is given.

## Sensitive entries an editor should read

- **4:10**: Sati's death from grief (handled as not an example to follow; closes with advice to seek support).
- **6:43 to 6:68**: Kama's arrows, Shiva's longing, and the Darukavana episode (non-graphic; 6:62 and 6:63 carry STRI).
- **7:5 to 7:12**: Urvashi's description, kept non-graphic.
- **7:24 and 7:25**: varna duties under Prahlada's rule (VARNA).
- **8:36 and 8:52**: Prahlada's despair, and his praise of the slayer of his own father.
- **9:42 and 9:52**: rakshasas eating the slain (non-graphic); heroes slain in battle going to heaven (framed as the tradition's belief).
- **9:36 and 9:48**: quote the Gita (7.14 and 2.45); check the citations are welcome.
- **10:37**: compares a fallen warrior to the Ashvamedha animal, with a note that this does not endorse animal sacrifice.
- **11:16 and 11:26**: the rakshasas' "dharma" that includes jealousy and violating other men's wives.
- **7:22**: mentions Hiranyakashipu's death briefly without HINSA; an editor may add it.

## All reviewNotes

- 4:1: Sanskrit for this key begins with the colophon of chapter 3; the verse proper says Daksha did not invite Shiva because he had become Kapali.
- 4:10: Sati's death from wounded grief on hearing she was not invited; framed so it does not present the death as an example to follow.
- 4:15: Jaya's sentence runs on into the next verse; 'श्रत्वा' read as a slip for 'श्रुत्वा'.
- 4:18: Text 'गात्ररोमोद्भाव' read as 'गात्ररोमोद्भवाः'.
- 4:21: Text 'त्रिरशूलधृक्' read as 'त्रिशूलधृक्'.
- 4:22: Text 'मडगारि' read as 'मृगारि' (lion).
- 4:23: Violence: Dharma attacks Virabhadra at the gate of Daksha's sacrifice; caveat added.
- 4:24: Violence: Virabhadra takes up his trident against Dharma; caveat added.
- 4:25: Violence: Virabhadra, four-armed, charges Dharma; caveat added.
- 4:26: Violence: Dharma takes an eight-armed form to fight Virabhadra; text 'अष्टभुनजो' read as 'अष्टभुजो'; caveat added.
- 4:27: Violence: list of Dharma's eight weapons as he seeks to kill Virabhadra; caveat added.
- 4:28: Violence: Virabhadra rains arrows on Dharma to kill him; caveat added.
- 4:29: Violence: Dharma and Virabhadra wounded and blood-stained in combat; caveat added.
- 4:31: Violence: the gods take up arms against Virabhadra in the sacrificial enclosure; caveat added.
- 4:32: Violence: list of gods arming against Virabhadra; caveat added.
- 4:33: Violence: further list of beings arming against Virabhadra; 'चक्रधर' as a group is unclear; caveat added.
- 4:34: Violence: kings of the solar and lunar lines join the fight; text 'वैवस्ताद्' read as 'वैवस्वताद्'; caveat added.
- 4:35: Violence: daityas and danavas join the attack on Virabhadra; text 'दीतिजा' read as 'दितिजा'; caveat added.
- 4:36: Violence: Virabhadra attacks the assembled gods with arrows; caveat added.
- 4:37: Violence: Virabhadra cuts down the gods' weapons; caveat added.
- 4:38: Violence: the gods are struck down and retreat; text 'अर्कुत' read as 'अकुर्वत'; caveat added.
- 4:42: Violence: Vishnu shoots armour-piercing arrows at Virabhadra; caveat added.
- 4:43: Violence and a simile comparing failed arrows to suppliants turned away by a 'नास्तिक'; explained neutrally without disparaging any belief; caveat added.
- 4:44: Violence: Vishnu turns to divine missiles against Virabhadra; caveat added.
- 4:45: Violence: Virabhadra wards off Vishnu's missiles; caveat added.
- 4:46: Violence: Vishnu hurls his mace and Virabhadra strikes it down; caveat added.
- 4:47: Violence: Vishnu and Virabhadra fight at Daksha's sacrifice; 'Halayudha' read as an epithet of Vishnu from context; caveat added.
- 4:48: Violence: Vishnu hurls the discus at Virabhadra; caveat added.
- 4:49: Violence; caveat added. The simile 'yatha madhum minavapuh surendrah' alludes to a story not told here; its sense is guessed.
- 4:50: Violence: Vishnu lifts and crushes Virabhadra on the ground; caveat added.
- 4:51: Violence: the discus comes out of Virabhadra's mouth with blood; caveat added.
- 4:52: Text reads 'virabhadro' where the sense needs the accusative 'virabhadram'.
- 5:4: Sanskrit is defective (stray 'cacha', no clear main verb); the sense of what the gods did with the purodasha is guessed.
- 5:10: Violence: Shiva strikes down gods and asuras and Pusha attacks him; caveat added.
- 5:12: Violence: Pusha's hands bleed in Shiva's grip at Daksha's sacrifice; caveat added.
- 5:15: Violence: Shiva releases the bleeding Pusha; text slip 'sanniribhya' read as 'sanniriksya'; caveat added.
- 5:38: Names Scorpio as the genitals of Shiva's time-body; handled briefly and non-graphically.
- 5:40: The second line repeats 'dhanishtardham shatabhisha' from 5.41; Shatabhisha belongs to Aquarius, so that word is a copying slip (sense certain from 5.41 and the standard reckoning).
- 5:41: Last word 'vishrate' read as 'vishrute'.
- 6:1: Sanskrit for this key begins with the colophon of chapter 5; the verse proper introduces Dharma and his wife, daughter of Daksha.
- 6:34: Shiva's grief and longing for Sati; read as lila in the traditional way.
- 6:43: The word 'pacam' is corrupt; the archer is identified as Kama from context (6.27, 6.45), so the sense is certain.
- 6:44: Final word 'vivasate' is doubtful; read as 'wandered' or 'passed the time'.
- 6:57: The verb प्रादुवचत् is read as a slip for प्राद्रवत् (fled); check the reading.
- 6:58: Start of the Darukavana episode; sensitive context, kept neutral.
- 6:59: Darukavana episode: Shiva asks the sages for alms.
- 6:62: Darukavana: the sages' wives are agitated except Arundhati and Anasuya; STRI caveat added.
- 6:63: Sexual content of the Darukavana episode, kept short and non-graphic; STRI caveat added.
- 6:66: Darukavana: the sages' curse and the fall of Shiva's linga; sensitive, presented as the text's origin of linga worship.
- 6:83: Reads भक्तः as a slip for भवतः (your); check the reading.
- 6:89: Lineage list; notes that the disciples span the four varnas (6:88-91).
- 6:102: The word भुपुटा is unclear (perhaps बहुपुटा); the text says so.
- 6:103: The phrase स्वयमाचरितानि is unclear; both readings (made by or adopted by the god) are given.
- 7:1: Sanskrit for this key begins with the colophon of chapter 6; the verse proper is Narayana welcoming Kama at Badarikashrama.
- 7:5: Start of Kama's description of Urvashi's beauty (7:5-12); kept restrained.
- 7:6: Description of Urvashi's face through Kama's eyes; non-graphic.
- 7:7: Bodily description of Urvashi (bosom), kept short and non-graphic; part of the reading is unclear.
- 7:8: Bodily description of Urvashi, kept non-graphic.
- 7:9: Bodily description of Urvashi through a nature simile, kept restrained.
- 7:10: Bodily description of Urvashi through the churning-of-the-ocean simile, kept non-graphic.
- 7:11: Bodily description of Urvashi through traditional similes, kept non-graphic.
- 7:12: Bodily description of Urvashi ends at the feet; kept non-graphic.
- 7:16: The sense of अवष्टभ्य is unclear; the text says so.
- 7:24: Varna: duties of brahmanas, vaishyas and shudras under Prahlada's rule; caveat added.
- 7:25: Varna: the four varnas keep to their duties and the gods receive their share; caveat added.
- 7:27: Kekaralohita may be an epithet (squint-eyed, red) or the serpent's name.
- 7:33: Chyavana calls the Narmada tirtha 'of great fruit'; PHAL caveat added.
- 7:44: The compound नागोपवीतकान् (arrows with serpents as sacred threads?) is unclear; the uncertainty is stated in the text.
- 7:52: Prahlada vows in anger to defeat Nara-Narayana in battle; HINSA caveat added.
- 7:53: Start of the battle between Prahlada and Nara; HINSA caveat added.
- 7:54: Battle: Nara's arrows cut down by Prahlada; HINSA caveat added.
- 7:55: Battle: Nara, angered, releases varied arrows; HINSA caveat added.
- 7:56: Battle: alternating arrow counts 1 to 6; HINSA caveat added.
- 7:57: Battle counts; the split of सप्तर्षिमुख्यो and द्विचतुः is uncertain, as the text says.
- 7:58: Battle: arrow counts rising to 72; HINSA caveat added.
- 7:59: Battle: counts in hundreds, then countless; the implied hundreds for six and ten are inferred; HINSA caveat added.
- 7:60: Battle: Nara covers the sky with arrows, Prahlada cuts them; HINSA caveat added.
- 7:61: Battle: Nara and Prahlada turn to divine weapons; HINSA caveat added.
- 7:62: Battle: Brahma's and Shiva's weapons collide and fall; पुरुषोत्तमेव read as पुरुषोत्तमेन; HINSA caveat added.
- 7:63: Battle: Prahlada leaps from his chariot with a mace against Narayana; caveat added.
- 7:65: Battle: Prahlada charges Narayana with his mace; chapter 7 ends here; caveat added.
- 8:6: Battle: Narayana cuts down Prahlada's arrows and wounds him; caveat added.
- 8:20: Battle: Prahlada hurls a mudgara at Narayana; caveat added.
- 8:22: Battle: Prahlada hurls a prasa at Narayana; नराग्र्याय read as Narayana; caveat added.
- 8:36: Prahlada's 'how can one like me live' after a failed vow could be read as despair; the vyakhya reads कायशोधन through the next verse (purifying bath and japa).
- 8:38: Text has दैत्यपतिं विष्णुं; read as विष्णुः (Vishnu speaking).
- 8:52: Praise names the slaying of Hiranyaksha and of Prahlada's father Hiranyakashipu; caveat added.
- 9:1: Sanskrit for this key begins with the colophon of chapter 8; the verse proper is Narada's question about blind Andhaka.
- 9:2: Text has ललो, read as ततो.
- 9:7: Andhaka's conquest of the earth's kings; caveat added.
- 9:12: Text has यभ, read as यक्ष.
- 9:13: Text has धर्मत्र, read as धर्मज्ञ.
- 9:15: Text has रुद्रहस्तलोत्पन्नो, read as रुद्रहस्ततलोत्पन्नो (born of Rudra's palm).
- 9:17: Text has कर्ममल; read as कर्णमल (ear-wax of Rudra), an emendation stated in the text.
- 9:19: Gandharvas listed as vehicles of the Rudras is unclear (gandharva may mean horse here; 9:22 has gandharvas on foot); sense partly uncertain.
- 9:22: Text 'सुकारूढाश्च कवयो' is unclear; read as शुक (parrots), and the group meant by कवयः is uncertain.
- 9:30: Violence: Bala and Vritra rush the gods' armies; caveat added.
- 9:31: Violence: the battle of gods and asuras begins; caveat added.
- 9:32: Violence: confusion of battle in which fighters kill their own side; caveat added.
- 9:33: Violence: chariot, elephant and cavalry clash in battle; caveat added.
- 9:34: Violence: foot soldiers strike each other in battle; caveat added.
- 9:35: Violence: a river of blood flows on the battlefield; caveat added.
- 9:36: Violence: extended metaphor of the river of blood; caveat added.
- 9:37: Violence: metaphor of weapons and entrails in the river of blood; caveat added.
- 9:38: Violence: carrion birds and beasts on the battlefield; caveat added.
- 9:39: Violence: heroes plunge into the river of blood; caveat added.
- 9:40: Violence: warriors wade through blood killing one another; caveat added.
- 9:41: Violence: rakshasas and pishachas rejoice in the slaughter; caveat added.
- 9:42: Violence: graphic description of rakshasas feeding on the slain, kept non-graphic; slip 'वनिस्फुरन्ति' read as विस्फुरन्ति (metre).
- 9:43: Violence: the wounded and dying on a battlefield like a cremation ground; caveat added.
- 9:44: Violence: battle compared to a dice game with lives as stakes; grammar of the last pada is loose but the sense is clear; caveat added.
- 9:45: Violence: Andhaka meets Indra in single combat; caveat added.
- 9:46: Violence: Prahlada faces Yama in single combat; caveat added.
- 9:47: Violence: daitya leaders pair off against the guardian gods; caveat added.
- 9:48: Violence: remaining daityas and danavas engage the gods in duels; reading वसूरगेश्वरान् is a conjecture; caveat added.
- 9:49: Violence: warriors taunt each other and loose arrows; caveat added.
- 9:50: Violence: warriors make the river of blood flow; caveat added.
- 9:51: Violence: the river of blood feeds rakshasas as gods and asuras fight for the three worlds; caveat added.
- 9:52: Violence: heroes slain facing the enemy are led to heaven by apsaras (traditional belief, framed as such); caveat added.
- 10:1: Sanskrit for this key begins with the colophon of chapter 9; the verse proper is Indra taking up his bow; violence caveat added.
- 10:2: Violence: Andhaka shoots arrows at Indra; caveat added.
- 10:3: Violence: Indra and Andhaka exchange arrows; caveat added.
- 10:4: Violence: Indra hurls the vajra at Andhaka; caveat added.
- 10:5: Violence: the vajra burns Andhaka's arrows; first line is two syllables short (a word seems lost) but the sense is clear; caveat added.
- 10:6: Violence: Andhaka leaps from his chariot before the vajra; caveat added.
- 10:7: Violence: the vajra burns Andhaka's chariot and charioteer; caveat added.
- 10:8: Violence: Andhaka strikes down the vajra with his fist; caveat added.
- 10:9: Violence: Indra showers arrows and Andhaka charges; caveat added.
- 10:11: Violence: Andhaka fells Indra's elephant with blows; caveat added.
- 10:12: Violence: Indra leaps from his fallen elephant and withdraws to Amaravati; caveat added.
- 10:13: Violence: Andhaka routs the gods' army after Indra withdraws; text slip 'पातयामा द्रत्येन्द्रः' read as 'पातयामास दैत्येन्द्रः'; caveat added.
- 10:14: Violence: Yama attacks Prahlada in the deva-asura battle; caveat added.
- 10:15: Violence: Prahlada (a leading daitya warrior here) shoots at Yama; caveat added.
- 10:16: Violence: Yama shatters Prahlada's arrows and hurls his staff; caveat added.
- 10:17: Violence: Yama's staff blazes like the fire of dissolution; caveat added.
- 10:18: Violence: the daityas cry out that Prahlada has been slain; caveat added.
- 10:19: Violence: Andhaka reassures the daityas and scorns Yama; caveat added.
- 10:20: Violence: Andhaka seizes Yama's staff; text slips noted and read in the explanation; caveat added.
- 10:21: Violence: Andhaka whirls Yama's staff and roars; caveat added.
- 10:22: Violence: battle context; the daitya leaders cheer Andhaka for saving Prahlada; caveat added.
- 10:23: Violence: Yama withdraws from the battle before Andhaka; caveat added.
- 10:24: Violence: Prahlada cuts through the gods' army; caveat added.
- 10:25: Violence: Varuna binds and strikes the asuras; Virochana engages him; caveat added.
- 10:26: Violence: list of weapons Virochana uses against Varuna; caveat added.
- 10:27: Violence: Varuna fells Virochana and binds his elephant; caveat added.
- 10:28: Violence: Virochana breaks Varuna's nooses and grapples with him; caveat added.
- 10:29: Violence: Virochana's elephant tramples Varuna; 'तदाव्ययः' unclear (two readings given, sense unaffected); caveat added.
- 10:30: Violence: the Moon shoots the elephant to rescue Varuna; caveat added.
- 10:31: Violence: the wounded elephant tramples Varuna again; 'दुष्टः' probably 'रुष्टः'; caveat added.
- 10:32: Violence: Varuna, trampled, grips the elephant; second half of the verse is unclear and the reading is tentative; caveat added.
- 10:33: Violence: Varuna hurls Virochana and his elephant into the sky; caveat added.
- 10:34: Violence: Virochana falls, compared to Sukeshi's city felled by the Sun; caveat added.
- 10:35: Violence: Varuna moves to kill Virochana; the daityas cry out; caveat added.
- 10:36: Violence: the daityas cry that Virochana is slain and call for rescue; caveat added.
- 10:37: Violence, and a simile of a sacrificial animal at the Ashvamedha; neutral note that it does not endorse animal sacrifice; caveat added.
- 10:38: Violence: Jambha and the daitya chiefs charge Varuna; caveat added.
- 10:39: Violence: Varuna releases Virochana and turns on Jambha's band; caveat added.
- 10:40: Violence: Varuna fells five daitya chiefs; list of names; caveat added.
- 10:41: Violence: the daityas flee and Andhaka comes to fight Varuna; caveat added.
- 10:42: Violence: Andhaka turns Varuna's noose and mace back on him; caveat added.
- 10:43: Violence: Varuna retreats into the ocean and Andhaka crushes the gods' army; caveat added.
- 10:44: Violence: Agni burns the asura army and Maya comes against him; caveat added.
- 10:45: Violence: Agni and Vayu strike Maya and seize Shambara; reading of who is struck follows the next verse; caveat added.
- 10:46: Violence: Maya falls pierced and Shambara burns; caveat added.
- 10:47: Violence: Shambara cries out while burning; caveat added.
- 10:48: Violence: Andhaka reacts in anger to the defeat of Maya and Shambara; caveat added.
- 10:49: Violence: the daitya warriors ask Andhaka to save Shambara from Agni; caveat added.
- 10:50: Violence: Andhaka charges Agni with an iron club; caveat added.
- 10:51: Violence: Agni crushes Shambara when Andhaka challenges him; caveat added.
- 10:52: Violence: Andhaka strikes Agni, who releases Shambara and turns on him; caveat added.
- 10:53: Violence: Andhaka strikes Agni again and Agni flees; caveat added.
- 10:54: Violence: Andhaka drives the remaining gods from the field; list of divine groups; caveat added.
- 10:55: Violence: Andhaka's victory over the gods' army; caveat added.
- 11:1: Sanskrit for this key begins with the colophon of chapter 10; the verse proper is Narada's question. 'सुकेशिनकरो' read as 'सुकेशिनगरो'.
- 11:16: The sages list jealousy and battle-skill as the daityas' 'dharma'; explained as a description of their nature, not a licence.
- 11:17: 'भक्तिर्द्वाभ्यामपि' (devotion to both) does not name the two; read as Vishnu and Shiva from context.
- 11:22: 'आर्थो' in the Sanskrit read as 'आर्षो' (the dharma of the rishis).
- 11:23: The list of human dharma runs on into 11:24.
- 11:25: 'अशौण्डीर्य' is ambiguous (lack of valour or lack of haughtiness); both readings given. 'शकरर्चनम्' read as 'शङ्करार्चनम्'.
- 11:26: Sensitive: the rakshasa 'dharma' includes violating others' wives and greed for others' wealth; text states it is a description of adharma, not a licence.
- 11:36: 'वलयासृतिः' read as 'वलयाकृतिः' (ring-shaped).
- 11:40: The figure (40 crore 95 lakh yojanas) is read as 40 crore + 90 + 5 lakh; it matches the doubling sequence.
- 11:41: The figure 'कोट्यश्चतस्रो लक्षाणां द्विपञ्चाशच्च' is unclear and does not fit the doubling sequence; rendered tentatively.
- 11:42: The second line 'लक्षमण्डकटाहेन समन्तादिभिपूरितम्' looks corrupt; only the main sense (bounded by the shell of the cosmic egg) is given.
