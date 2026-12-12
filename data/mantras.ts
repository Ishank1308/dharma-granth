/**
 * Canonical Mantras & Shanti Suktas of Dharma Granth
 * Authentic Sanskrit, IAST, padaccheda, word-by-word meaning, Hindi and English translations,
 * and scriptural coordinates adhering to classical Vedic and Upanishadic standards.
 */

export interface MantraWordMeaning {
  sanskrit: string;
  iast: string;
  hindi: string;
  english: string;
}

export interface MantraFAQ {
  question: string;
  answer: string;
}

export interface SacredMantra {
  id: string;
  slug: string;
  title: string;
  titleHi: string;
  sanskrit: string;
  transliteration: string;
  category: 'vedic' | 'shanti' | 'stotra';
  categoryLabel: string;
  categoryLabelHi: string;
  rishi?: string;
  devata?: string;
  chhandas?: string;
  source: string;
  sourceCoordinates: string;
  sourceHref?: string;
  wordMeanings: MantraWordMeaning[];
  hindiMeaning: string;
  englishMeaning: string;
  significance: string;
  significanceHi: string;
  faqs: MantraFAQ[];
}

export const SACRED_MANTRAS: SacredMantra[] = [
  {
    id: 'gayatri-mantra',
    slug: 'gayatri-mantra',
    title: 'Gayatri Mantra',
    titleHi: 'गायत्री मन्त्र',
    sanskrit: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात् ॥',
    transliteration: 'oṃ bhūr bhuvaḥ svaḥ tatsaviturvareṇyaṃ bhargo devasya dhīmahi dhiyo yo naḥ pracodayāt',
    category: 'vedic',
    categoryLabel: 'Vedic Mahamantra',
    categoryLabelHi: 'वैदिक महामन्त्र',
    rishi: 'महर्षि विश्वामित्र (Rishi Vishvamitra)',
    devata: 'सविता / परब्रह्म (Savita / Divine Light of Creation)',
    chhandas: 'गायत्री (Gāyatrī — 24 syllables)',
    source: 'Rigveda',
    sourceCoordinates: 'Rigveda 3.62.10; Shukla Yajurveda 36.3',
    sourceHref: '/scripture/nityakarmakriya/chapter/1/',
    wordMeanings: [
      { sanskrit: 'ॐ', iast: 'oṃ', hindi: 'परब्रह्म का वाचक प्रणव नाद', english: 'The primordial sound of the Supreme Brahman' },
      { sanskrit: 'भूः', iast: 'bhūḥ', hindi: 'प्राणस्वरूप, भूलोक (भौतिक जगत)', english: 'The physical realm of earthly existence / embodiment of vital life' },
      { sanskrit: 'भुवः', iast: 'bhuvaḥ', hindi: 'दुःखनाशक, अन्तरिक्षलोक', english: 'The mental / atmospheric plane / dispeller of sorrow' },
      { sanskrit: 'स्वः', iast: 'svaḥ', hindi: 'आनन्दस्वरूप, द्युलोक (स्वर्गलोक)', english: 'The celestial spiritual plane / embodiment of supreme bliss' },
      { sanskrit: 'तत्', iast: 'tat', hindi: 'उस परमात्मा का', english: 'That Divine Reality' },
      { sanskrit: 'सवितुः', iast: 'savituḥ', hindi: 'सम्पूर्ण सृष्टि के उत्पादक सविता का', english: 'Of the Divine Creator and Sun' },
      { sanskrit: 'वरेण्यम्', iast: 'vareṇyam', hindi: 'वरण करने योग्य, सर्वश्रेष्ठ', english: 'Most adorable, worthy of highest reverence' },
      { sanskrit: 'भर्गः', iast: 'bhargaḥ', hindi: 'पापनाशक, अज्ञानहारी दिव्य तेज', english: 'The spiritual radiance that destroys sins and ignorance' },
      { sanskrit: 'देवस्य', iast: 'devasya', hindi: 'प्रकाशमान परमात्मा का', english: 'Of the radiant Divine Lord' },
      { sanskrit: 'धीमहि', iast: 'dhīmahi', hindi: 'हम ध्यान करते हैं', english: 'We meditate upon' },
      { sanskrit: 'धियः', iast: 'dhiyaḥ', hindi: 'बुद्धियों व विचारों को', english: 'Our intellect, understanding and actions' },
      { sanskrit: 'यः', iast: 'yaḥ', hindi: 'जो परमात्मा', english: 'Who' },
      { sanskrit: 'नः', iast: 'naḥ', hindi: 'हमारी', english: 'Our' },
      { sanskrit: 'प्रचोदयात्', iast: 'pracodayāt', hindi: 'सन्मार्ग में प्रेरित व प्रकाशित करे', english: 'May inspire and awaken toward truth' },
    ],
    hindiMeaning: 'हम उस प्राणस्वरूप, दुःखनाशक, सुखस्वरूप, श्रेष्ठ, तेजस्वी, पापनाशक, देवस्वरूप परमात्मा का ध्यान करते हैं। वह परमात्मा हमारी बुद्धि को सन्मार्ग की ओर प्रेरित करे।',
    englishMeaning: 'We meditate upon the supreme, adorable divine radiance of Savita (the cosmic creator and source of light); may that Divine Being stimulate and illuminate our intellect toward the path of truth.',
    significance: 'The Gayatri Mantra is the crown jewel of the Vedas, revered as the Mother of Vedic wisdom. It seeks not personal wealth or egoistic victory, but the universal awakening of the higher intellect (Dhi) so that our thoughts and actions align with cosmic truth.',
    significanceHi: 'गायत्री मन्त्र वेदों का मुकुटमणि है, जिसे वेदों की जननी कहा गया है। यह व्यक्तिगत भोग या अहंकार की प्रार्थना नहीं, बल्कि बुद्धि को सन्मार्ग और सत्य की ओर जागृत करने की सार्वभौमिक प्रार्थना है।',
    faqs: [
      {
        question: 'What is the exact meaning of the Gayatri Mantra in Hindi and English?',
        answer: 'The Gayatri Mantra is a prayer addressed to Savita, the Divine Solar consciousness: "We meditate upon the supreme, adorable divine radiance of the Creator; may that Divine Being illuminate our intellect." In Hindi: "हम उस प्राणस्वरूप, दुःखनाशक, श्रेष्ठ, पापनाशक परमात्मा के तेज का ध्यान करते हैं, जो हमारी बुद्धि को सन्मार्ग में प्रेरित करे।"',
      },
      {
        question: 'What is the scriptural source of the Gayatri Mantra?',
        answer: 'The Gayatri Mantra is revealed in the Rigveda (Mandala 3, Sukta 62, Mantra 10) by Maharshi Vishvamitra. It is also found in the Shukla Yajurveda (36.3) and recited across all Vedic daily prayers (Sandhyavandana).',
      },
      {
        question: 'What do the Vyahrtis (Bhur Bhuvah Svah) signify in the Gayatri Mantra?',
        answer: 'The three sacred Vyahrtis represent the threefold universe: Bhur (the earthly physical plane), Bhuvas (the mental and subtle plane), and Svar (the celestial, spiritual realm of pure bliss). Reciting them harmonizes the body, mind, and spirit.',
      },
    ],
  },
  {
    id: 'mahamrityunjaya',
    slug: 'mahamrityunjaya',
    title: 'Maha Mrityunjaya Mantra',
    titleHi: 'महामृत्युंजय मन्त्र',
    sanskrit: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥',
    transliteration: 'oṃ tryambakaṃ yajāmahe sugandhiṃ puṣṭivardhanam | urvārukamiva bandhanānmṛtyormukṣīya māmṛtāt ||',
    category: 'vedic',
    categoryLabel: 'Vedic Mahamantra',
    categoryLabelHi: 'वैदिक महामन्त्र',
    rishi: 'महर्षि वशिष्ठ / मार्कण्डेय (Rishi Vasishtha / Markandeya)',
    devata: 'त्र्यम्बक शिव (Lord Shiva, the Three-Eyed Reality)',
    chhandas: 'अनुष्टुप् (Anuṣṭubh)',
    source: 'Rigveda',
    sourceCoordinates: 'Rigveda 7.59.12; Shukla Yajurveda 3.60',
    sourceHref: '/scripture/mahanarayana/chapter/1/',
    wordMeanings: [
      { sanskrit: 'ॐ', iast: 'oṃ', hindi: 'परम सत्ता का वाचक प्रणव', english: 'The primordial divine syllable' },
      { sanskrit: 'त्र्यम्बकम्', iast: 'tryambakam', hindi: 'तीन नेत्रों वाले (भूत, वर्तमान, भविष्य के साक्षी) भगवान् शिव', english: 'The Three-Eyed Lord who sees the threefold reality' },
      { sanskrit: 'यजामहे', iast: 'yajāmahe', hindi: 'हम पूजा, ध्यान व आराधना करते हैं', english: 'We worship, honor and revere' },
      { sanskrit: 'सुगन्धिम्', iast: 'sugandhim', hindi: 'दिव्य सुगन्ध से युक्त, परम पवित्र', english: 'Fragrant with divine grace and pure consciousness' },
      { sanskrit: 'पुष्टिवर्धनम्', iast: 'puṣṭivardhanam', hindi: 'जीवन-शक्ति और आध्यात्मिक सामर्थ्य को पुष्ट करने वाले', english: 'The nourisher and sustainer of all spiritual vitality' },
      { sanskrit: 'उर्वारुकम्', iast: 'urvārukam', hindi: 'पका हुआ खरबूजा / ककड़ी', english: 'A ripe melon / cucumber' },
      { sanskrit: 'इव', iast: 'iva', hindi: 'के समान', english: 'Like / just as' },
      { sanskrit: 'बन्धनात्', iast: 'bandhanāt', hindi: 'बेल के बन्धन से (डंठल से)', english: 'From its stem or stalk' },
      { sanskrit: 'मृत्योः', iast: 'mṛtyoḥ', hindi: 'मृत्यु व संसार के बन्धन से', english: 'From mortality and cyclic fear' },
      { sanskrit: 'मुक्षीय', iast: 'mukṣīya', hindi: 'हमें मुक्त करें', english: 'May I be liberated and released' },
      { sanskrit: 'मा', iast: 'mā', hindi: 'नहीं (कदापि नहीं)', english: 'Never / not' },
      { sanskrit: 'अमृतात्', iast: 'amṛtāt', hindi: 'अमरता (मोक्ष) से', english: 'From immortality and supreme liberation' },
    ],
    hindiMeaning: 'हम तीनों लोकों के स्वामी, दिव्य सुगन्ध और जीवन-शक्ति को पुष्ट करने वाले भगवान् शिव की आराधना करते हैं। जिस प्रकार पका हुआ खरबूजा अपनी बेल के बन्धन से अनायास ही मुक्त हो जाता है, उसी प्रकार हम मृत्यु के बन्धन से मुक्त हों, किन्तु अमरता (मोक्ष) से कभी वंचित न हों।',
    englishMeaning: 'We worship the Three-Eyed Lord Shiva, who is fragrant and who nourishes and sustains all beings. Just as a ripe melon naturally detaches from its vine without rupture, may we be liberated from the bondage of mortality, but never from the eternal nectar of immortality.',
    significance: 'The final metaphor of the Mahamrityunjaya Mantra is one of the most sublime in world literature: "urvārukam iva" — like a ripe cucumber releasing from its vine. Liberation (Moksha) is not a violent tearing; it is the gentle, natural release of mature wisdom when attachment falls away naturally.',
    significanceHi: 'इस मन्त्र का अंतिम रूपक "उर्वारुकमिव" भारतीय दर्शन का अनुपम दृष्टान्त है। मोक्ष जीवन का हिंसक अन्त नहीं, बल्कि ज्ञान की परिपक्वता से सांसारिक आसक्ति का स्वाभाविक, बिना किसी खिंचाव का विमुक्तीकरण है।',
    faqs: [
      {
        question: 'What is the meaning of the metaphor "urvarukam iva" in the Mahamrityunjaya Mantra?',
        answer: 'Urvarukam means a cucumber or melon. When it ripens completely on the vine, it detaches gracefully on its own without tearing the vine. The mantra asks Lord Shiva that when our life is fully ripe with wisdom and dharma, we may release peacefully from the mortal body into immortality.',
      },
      {
        question: 'What are the benefits of chanting the Mahamrityunjaya Mantra?',
        answer: 'According to classical scriptures (Rigveda and Shiva Purana), the Mahamrityunjaya Mantra dispels fear of death, shields against untoward accidents, confers peace during times of physical and mental distress, and grants spiritual liberation (Moksha).',
      },
      {
        question: 'Where does the Mahamrityunjaya Mantra originate?',
        answer: 'It is found in the Rigveda (Mandala 7, Sukta 59, Mantra 12) revealed to Maharshi Vasishtha. It is also preserved in Shukla Yajurveda (Vajasaneyi Samhita 3.60) and Taittiriya Aranyaka (Mahanarayana Upanishad).',
      },
    ],
  },
  {
    id: 'asato-ma-sadgamaya',
    slug: 'asato-ma-sadgamaya',
    title: 'Pavamana Shanti Mantra',
    titleHi: 'पवमान शान्ति मन्त्र (असतो मा सद्गमय)',
    sanskrit: 'ॐ असतो मा सद्गमय । तमसो मा ज्योतिर्गमय । मृत्योर्मा अमृतं गमय ॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
    transliteration: 'oṃ asato mā sadgamaya | tamaso mā jyotirgamaya | mṛtyormā amṛtaṃ gamaya || oṃ śāntiḥ śāntiḥ śāntiḥ ||',
    category: 'shanti',
    categoryLabel: 'Upanishadic Shanti Mantra',
    categoryLabelHi: 'उपनिषद् शान्ति मन्त्र',
    rishi: 'महर्षि याज्ञवल्क्य (Rishi Yajnavalkya)',
    devata: 'परब्रह्म परमात्मा (Pure Supreme Consciousness)',
    chhandas: 'वैदिक गद्य-पद्य (Vedic Invocation)',
    source: 'Brihadaranyaka Upanishad',
    sourceCoordinates: 'Brihadaranyaka Upanishad 1.3.28',
    sourceHref: '/scripture/brihadaranyaka/chapter/1/',
    wordMeanings: [
      { sanskrit: 'ॐ', iast: 'oṃ', hindi: 'परम सत्ता का वाचक', english: 'The primordial Brahman' },
      { sanskrit: 'असतः', iast: 'asataḥ', hindi: 'असत्य व नश्वर जगत से', english: 'From the unreal, ephemeral existence' },
      { sanskrit: 'मा', iast: 'mā', hindi: 'मुझको', english: 'Me' },
      { sanskrit: 'सत्', iast: 'sat', hindi: 'सत्य, शाश्वत तत्त्व की ओर', english: 'To the Real, Eternal Reality' },
      { sanskrit: 'गमय', iast: 'gamaya', hindi: 'ले चलें', english: 'Lead / guide' },
      { sanskrit: 'तमसः', iast: 'tamasaḥ', hindi: 'अज्ञान रूपी अंधकार से', english: 'From darkness of ignorance' },
      { sanskrit: 'ज्योतिः', iast: 'jyotiḥ', hindi: 'ज्ञान रूपी प्रकाश की ओर', english: 'To the divine light of self-knowledge' },
      { sanskrit: 'मृत्योः', iast: 'mṛtyoḥ', hindi: 'मृत्यु के भय से', english: 'From mortality' },
      { sanskrit: 'अमृतम्', iast: 'amṛtam', hindi: 'अमरत्व (मोक्ष) की ओर', english: 'To immortality' },
    ],
    hindiMeaning: 'हे प्रभु! मुझे असत्य (नश्वर प्रपञ्च) से सत्य (शाश्वत तत्त्व) की ओर ले चलें। मुझे अज्ञान रूपी अंधकार से ज्ञान रूपी दिव्य प्रकाश की ओर ले चलें। मुझे नश्वर मृत्यु के बन्धन से अमरत्व (मोक्ष) की ओर ले चलें।',
    englishMeaning: 'Lead me from the unreal to the real; lead me from the darkness of ignorance to the light of spiritual knowledge; lead me from the fear of death to the nectar of immortality. Om Peace, Peace, Peace.',
    significance: 'The Pavamana Mantra is the quintessential prayer of Sanatana Dharma. As Sage Shankara explains in his commentary, "Asat" is our mistaken identification with the perishable body-mind; "Sat" is the eternal witness (Atman). The prayer seeks progression from limitation to infinite freedom.',
    significanceHi: 'पवमान मन्त्र सनातन धर्म की सर्वोच्च प्रार्थना है। आदि शंकराचार्य के भाष्य अनुसार "असत्" नाशवान देह-भाव है और "सत्" शाश्वत आत्मा। यह मन्त्र नश्वरता से शाश्वत मोक्ष की ओर यात्रा का संकल्प है।',
    faqs: [
      {
        question: 'What is the scriptural origin of "Asato Ma Sadgamaya"?',
        answer: 'It originates from the Brihadaranyaka Upanishad (1.3.28) belonging to the Shukla Yajurveda, where it is known as the Pavamana Abhyaroha recitation.',
      },
      {
        question: 'What do the three phrases in the Pavamana Mantra represent?',
        answer: 'The three progressive petitions represent: 1) discernment between the changing world and unchanging reality (Sat-Asat Viveka), 2) removal of spiritual ignorance (Avidya) by the dawn of knowledge (Jyoti), and 3) liberation from the fear of mortality into eternal Atmic bliss (Amrita).',
      },
    ],
  },
  {
    id: 'purnamadah',
    slug: 'purnamadah',
    title: 'Purnamadah Shanti Mantra',
    titleHi: 'पूर्णमदः पूर्णमिदम् शान्ति मन्त्र',
    sanskrit: 'ॐ पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते । पूर्णस्य पूर्णमादाय पूर्णमेवावशिष्यते ॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
    transliteration: "oṃ pūrṇamadaḥ pūrṇamidaṃ pūrṇātpūrṇamudacyate | pūrṇasya pūrṇamādāya pūrṇamevāvaśiṣyate || oṃ śāntiḥ śāntiḥ śāntiḥ ||",
    category: 'shanti',
    categoryLabel: 'Upanishadic Shanti Mantra',
    categoryLabelHi: 'उपनिषद् शान्ति मन्त्र',
    source: 'Isha & Brihadaranyaka Upanishad',
    sourceCoordinates: 'Isha Upanishad Shanti Patha; Brihadaranyaka Upanishad 5.1.1',
    sourceHref: '/scripture/ishavasya/',
    wordMeanings: [
      { sanskrit: 'पूर्णम्', iast: 'pūrṇam', hindi: 'अखण्ड, परिपूर्ण, अनन्त', english: 'Whole, complete, infinite' },
      { sanskrit: 'अदः', iast: 'adaḥ', hindi: 'वह (अदृश्य परब्रह्म)', english: 'That (unmanifest transcendent Brahman)' },
      { sanskrit: 'इदम्', iast: 'idam', hindi: 'यह (दृश्यमान जगत)', english: 'This (manifest universe)' },
      { sanskrit: 'पूर्णात्', iast: 'pūrṇāt', hindi: 'उस पूर्ण परब्रह्म से', english: 'From that infinite Whole' },
      { sanskrit: 'उदच्यते', iast: 'udacyate', hindi: 'उत्पन्न होता है, प्रकट होता है', english: 'Becomes manifest / emanates' },
      { sanskrit: 'आदाय', iast: 'ādāya', hindi: 'निकाल लेने पर भी', english: 'Taking away / realizing' },
      { sanskrit: 'अवशिष्यते', iast: 'avaśiṣyate', hindi: 'शेष बचता है', english: 'Remains as it is' },
    ],
    hindiMeaning: 'वह (अदृश्य परब्रह्म) भी पूर्ण है और यह (दृश्यमान जगत्) भी पूर्ण है। पूर्ण से ही पूर्ण की उत्पत्ति होती है। पूर्ण में से पूर्ण को निकाल लेने पर भी पूर्ण ही शेष बचता है।',
    englishMeaning: 'That (unmanifest Brahman) is infinite and whole; this (manifest universe) is also infinite and whole. From the infinite Whole, the infinite Whole emerges. Taking the infinite Whole from the infinite Whole, the infinite Whole alone remains.',
    significance: 'This mantra encapsulates the mathematics of infinity and the non-dual truth of Vedanta. The creation of the universe does not diminish Brahman, just as infinity minus infinity remains infinite. The Divine is whole before creation, during creation, and upon dissolution.',
    significanceHi: 'यह मन्त्र अद्वैत वेदान्त का गणितीय रहस्य है। अनन्त में से अनन्त की सृष्टि होने पर भी मूल अनन्त में तनिक भी कमी नहीं आती। परब्रह्म सृष्टि से पूर्व, सृष्टि के समय और प्रलय के पश्चात् भी अखण्ड पूर्ण ही रहता है।',
    faqs: [
      {
        question: 'What is the philosophical meaning of Purnamadah Purnamidam?',
        answer: 'It teaches that the Supreme Reality (Brahman) is an indivisible, infinite Whole. When this visible universe emerges from Brahman, Brahman does not lose anything; both cause and effect are inherently the same infinite consciousness.',
      },
    ],
  },
  {
    id: 'sahana-vavatu',
    slug: 'sahana-vavatu',
    title: 'Sahana Vavatu Shanti Mantra',
    titleHi: 'सह नाववतु (गुरु-शिष्य शान्ति मन्त्र)',
    sanskrit: 'ॐ सह नाववतु । सह नौ भुनक्तु । सह वीर्यं करवावहै । तेजस्वि नावधीतमस्तु मा विद्विषावहै ॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
    transliteration: 'oṃ saha nāvavatu | saha nau bhunaktu | saha vīryaṃ karavāvahai | tejasvi nāvadhītamastu mā vidviṣāvahai || oṃ śāntiḥ śāntiḥ śāntiḥ ||',
    category: 'shanti',
    categoryLabel: 'Upanishadic Shanti Mantra',
    categoryLabelHi: 'उपनिषद् शान्ति मन्त्र',
    source: 'Taittiriya & Katha Upanishad',
    sourceCoordinates: 'Taittiriya Upanishad 2.1; Katha Upanishad 1.1',
    sourceHref: '/scripture/taittiriya/',
    wordMeanings: [
      { sanskrit: 'सह', iast: 'saha', hindi: 'साथ-साथ', english: 'Together' },
      { sanskrit: 'नौ', iast: 'nau', hindi: 'हम दोनों की (गुरु और शिष्य की)', english: 'Both of us (teacher and student)' },
      { sanskrit: 'अवतु', iast: 'avatu', hindi: 'रक्षा करें', english: 'May He protect' },
      { sanskrit: 'भुनक्तु', iast: 'bhunaktu', hindi: 'पालन-पोषण करें', english: 'May He nourish' },
      { sanskrit: 'वीर्यम्', iast: 'vīryam', hindi: 'अध्ययन का सामर्थ्य व ओज', english: 'Spiritual vigor and capacity' },
      { sanskrit: 'करवावहै', iast: 'karavāvahai', hindi: 'हम दोनों सम्पादित करें', english: 'May we generate / exert together' },
      { sanskrit: 'तेजस्वि', iast: 'tejasvi', hindi: 'तेजस्वी, फलदायी', english: 'Brilliant and illuminating' },
      { sanskrit: 'अधीतम्', iast: 'adhītam', hindi: 'पढ़ा हुआ ज्ञान', english: 'Studied knowledge' },
      { sanskrit: 'अस्तु', iast: 'astu', hindi: 'हो', english: 'May it be' },
      { sanskrit: 'मा विद्विषावहै', iast: 'mā vidviṣāvahai', hindi: 'हम परस्पर कभी द्वेष न करें', english: 'May we never dispute or harbor ill-will' },
    ],
    hindiMeaning: 'परमेश्वर हम दोनों (गुरु और शिष्य) की साथ-साथ रक्षा करें। हम दोनों का साथ-साथ पोषण करें। हम दोनों मिलकर महान् आध्यात्मिक सामर्थ्य अर्जित करें। हमारा अध्ययन किया हुआ ज्ञान तेजस्वी हो। हम कभी परस्पर द्वेष या कलह न करें।',
    englishMeaning: 'May the Supreme Being protect us both (teacher and student) together. May He nourish us both together. May we work together with great energy. May our study be brilliant and enlightened. May we never harbor ill-will or dispute among ourselves.',
    significance: 'The timeless invocation for learning and collaborative pursuit of sacred knowledge. It emphasizes that true education requires harmony, mutual respect, and absence of rivalry between master and disciple.',
    significanceHi: 'विद्याध्ययन का यह सनातन मन्त्र गुरु और शिष्य के मध्य परस्पर विश्वास, स्नेह और सहयोग की नींव रखता है। सच्चा ज्ञान तभी फलित होता है जब अहंकार और ईर्ष्या का सर्वथा त्याग हो।',
    faqs: [
      {
        question: 'Why is "Ma Vidvishavahai" so critical in the Sahana Vavatu mantra?',
        answer: 'Subtle differences in understanding between teacher and student can create friction or resentment. The prayer explicitly invokes grace to prevent misunderstanding, preserving the pure sanctity of spiritual transmission.',
      },
    ],
  },
  {
    id: 'sarve-bhavantu-sukhinah',
    slug: 'sarve-bhavantu-sukhinah',
    title: 'Sarve Bhavantu Sukhinah',
    titleHi: 'सर्वे भवन्तु सुखिनः (विश्व-कल्याण प्रार्थना)',
    sanskrit: 'ॐ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः । सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
    transliteration: 'oṃ sarve bhavantu sukhinaḥ sarve santu nirāmayāḥ | sarve bhadrāṇi paśyantu mā kaścidduḥkhabhāgbhavet || oṃ śāntiḥ śāntiḥ śāntiḥ ||',
    category: 'shanti',
    categoryLabel: 'Universal Welfare Prayer',
    categoryLabelHi: 'विश्व-कल्याण मन्त्र',
    source: 'Brihadaranyaka Upanishad tradition & Garuda Purana',
    sourceCoordinates: 'Classical Vedic Benediction',
    wordMeanings: [
      { sanskrit: 'सर्वे', iast: 'sarve', hindi: 'सभी प्राणी', english: 'All beings' },
      { sanskrit: 'भवन्तु', iast: 'bhavantu', hindi: 'हों', english: 'May become / be' },
      { sanskrit: 'सुखिनः', iast: 'sukhinaḥ', hindi: 'सुखी व सन्तुष्ट', english: 'Happy and joyful' },
      { sanskrit: 'सन्तु', iast: 'santu', hindi: 'रहें', english: 'May be' },
      { sanskrit: 'निरामयाः', iast: 'nirāmayāḥ', hindi: 'रोग-मुक्त, स्वस्थ', english: 'Free from illness / healthy' },
      { sanskrit: 'भद्राणि', iast: 'bhadrāṇi', hindi: 'कल्याणकारी व शुभ', english: 'Auspiciousness, goodness and nobility' },
      { sanskrit: 'पश्यन्तु', iast: 'paśyantu', hindi: 'देखें, अनुभव करें', english: 'May perceive and experience' },
      { sanskrit: 'मा', iast: 'mā', hindi: 'नहीं', english: 'Not' },
      { sanskrit: 'कश्चित्', iast: 'kaścit', hindi: 'कोई भी', english: 'Anyone / any being' },
      { sanskrit: 'दुःखभाक्', iast: 'duḥkhabhāk', hindi: 'दुःख का भागी', english: 'Partaker of sorrow' },
      { sanskrit: 'भवेत्', iast: 'bhavet', hindi: 'बने', english: 'Should be' },
    ],
    hindiMeaning: 'संसार के सभी प्राणी सुखी हों, सभी निरोगी (रोग-मुक्त) हों, सभी का कल्याण हो और किसी भी प्राणी को लेशमात्र भी दुःख का भागी न बनना पड़े।',
    englishMeaning: 'May all sentient beings be happy; may all beings be free from illness and distress; may all perceive what is auspicious and good; may no one experience sorrow or suffering. Om Peace, Peace, Peace.',
    significance: 'The highest expression of Sarve Bhavantu Sukhinah is Vasudhaiva Kutumbakam — treating all creation as one family without sectarian, national, or species distinction.',
    significanceHi: 'यह प्रार्थना "वसुधैव कुटुम्बकम्" के सार्वभौमिक सत्य की पराकाष्ठा है, जिसमें बिना किसी भेद के समस्त चराचर जगत के स्वास्थ्य और कल्याण की कामना की गई है।',
    faqs: [
      {
        question: 'What is the message of Sarve Bhavantu Sukhinah?',
        answer: 'It is the quintessential Sanatana Dharma benediction wishing peace, health, and happiness for all living beings across the universe, praying that no creature should suffer.',
      },
    ],
  },
  {
    id: 'nirvana-shatakam',
    slug: 'nirvana-shatakam',
    title: 'Nirvana Shatakam',
    titleHi: 'निर्वाणषट्कम् (शिवोऽहम्)',
    sanskrit: `मनोबुद्ध्यहङ्कारचित्तानि नाहं न च श्रोत्रजिह्वे न च घ्राणनेत्रे ।
न च व्योम भूमिर्न तेजो न वायुश्चिदानन्दरूपः शिवोऽहं शिवोऽहम् ॥ 1 ॥
न च प्राणसंज्ञो न वै पञ्चवायुर्न वा सप्तधातुर्न वा पञ्चकोशः ।
न वाक्पाणिपादं न चोपस्थपायू चिदानन्दरूपः शिवोऽहं शिवोऽहम् ॥ 2 ॥
न मे द्वेषरागौ न मे लोभमोहौ मदो नैव मे नैव मात्सर्यभावः ।
न धर्मो न चार्थो न कामो न मोक्षश्चिदानन्दरूपः शिवोऽहं शिवोऽहम् ॥ 3 ॥
न पुण्यं न पापं न सौख्यं न दुःखं न मन्त्रो न तीर्थं न वेदा न यज्ञाः ।
अहं भोजनं नैव भोज्यं न भोक्ता चिदानन्दरूपः शिवोऽहं शिवोऽहम् ॥ 4 ॥
न मृत्युर्न शङ्का न मे जातिभेदः पिता नैव मे नैव माता न जन्म ।
न बन्धुर्न मित्रं गुरुर्नैव शिष्यश्चिदानन्दरूपः शिवोऽहं शिवोऽहम् ॥ 5 ॥
अहं निर्विकल्पो निराकाररूपो विभुत्वाच्च सर्वत्र सर्वेन्द्रियाणाम् ।
न चासङ्गतं नैव मुक्तिर्न मेयश्चिदानन्दरूपः शिवोऽहं शिवोऽहम् ॥ 6 ॥`,
    transliteration: `manobuddhyahaṅkāracittāni nāhaṃ na ca śrotrajihve na ca ghrāṇanetre |
na ca vyoma bhūmirna tejo na vāyuścidānandarūpaḥ śivo'haṃ śivo'ham || 1 ||
na ca prāṇasaṃjño na vai pañcavāyurna vā saptadhāturna vā pañcakośaḥ |
na vākpāṇipādaṃ na copasthapāyū cidānandarūpaḥ śivo'haṃ śivo'ham || 2 ||
na me dveṣarāgau na me lobhamohau mado naiva me naiva mātsaryabhāvaḥ |
na dharmo na cārtho na kāmo na mokṣaścidānandarūpaḥ śivo'haṃ śivo'ham || 3 ||
na puṇyaṃ na pāpaṃ na saukhyaṃ na duḥkhaṃ na mantro na tīrthaṃ na vedā na yajñāḥ |
ahaṃ bhojanaṃ naiva bhojyaṃ na bhoktā cidānandarūpaḥ śivo'haṃ śivo'ham || 4 ||
na mṛtyurna śaṅkā na me jātibhedaḥ pitā naiva me naiva mātā na janma |
na bandhurna mitraṃ gururnaiva śiṣyaścidānandarūpaḥ śivo'haṃ śivo'ham || 5 ||
ahaṃ nirvikalpo nirākārarūpo vibhutvācca sarvatra sarvendriyāṇām |
na cāsaṅgataṃ naiva muktirna meyaścidānandarūpaḥ śivo'haṃ śivo'ham || 6 ||`,
    category: 'stotra',
    categoryLabel: 'Advaita Vedanta Stotram',
    categoryLabelHi: 'अद्वैत वेदान्त स्तोत्र',
    rishi: 'आदि शंकराचार्य (Adi Shankaracharya)',
    devata: 'शुद्ध आत्मचैतन्य (Shiva / Pure Consciousness)',
    chhandas: 'भुजङ्गप्रयात (Bhujangaprayata)',
    source: 'Adi Shankara Stotra Sangraha',
    sourceCoordinates: 'Verses 1–6 (complete)',
    wordMeanings: [
      { sanskrit: 'मनः-बुद्धि-अहङ्कार-चित्तानि', iast: 'mano-buddhy-ahaṅkāra-cittāni', hindi: 'मन, बुद्धि, अहंकार और चित्त (अन्तःकरण)', english: 'Mind, intellect, ego, and memory' },
      { sanskrit: 'न अहम्', iast: 'na aham', hindi: 'मैं नहीं हूँ', english: 'I am not' },
      { sanskrit: 'न च श्रोत्र-जिह्वे', iast: 'na ca śrotra-jihve', hindi: 'न मैं कान हूँ, न जीभ', english: 'Neither the sense of hearing nor taste' },
      { sanskrit: 'न च घ्राण-नेत्रे', iast: 'na ca ghrāṇa-netre', hindi: 'न मैं नासिका हूँ, न आँखें', english: 'Neither the sense of smell nor sight' },
      { sanskrit: 'न च व्योम भूमिः', iast: 'na ca vyoma bhūmiḥ', hindi: 'न मैं आकाश हूँ, न पृथ्वी', english: 'Neither space nor earth' },
      { sanskrit: 'न तेजः न वायुः', iast: 'na tejaḥ na vāyuḥ', hindi: 'न मैं अग्नि हूँ, न वायु', english: 'Neither fire nor air' },
      { sanskrit: 'चिदानन्दरूपः', iast: 'cidānandarūpaḥ', hindi: 'विशुद्ध चैतन्य और आनन्द-स्वरूप', english: 'The nature of pure consciousness and absolute bliss' },
      { sanskrit: 'शिवोऽहम्', iast: 'śivo\'ham', hindi: 'मैं ही शिव (कल्याणकारी आत्मा) हूँ', english: 'I am Shiva (the auspicious Witness)' },
    ],
    hindiMeaning: `1. मैं मन, बुद्धि, अहंकार और चित्त नहीं हूँ; न कान और जीभ हूँ, न नासिका और नेत्र। न आकाश हूँ, न पृथ्वी, न अग्नि, न वायु। मैं चैतन्य और आनन्द-स्वरूप शिव हूँ, मैं शिव हूँ।
2. न मैं प्राण कहलाने वाला हूँ, न पाँच वायु; न शरीर की सात धातुएँ हूँ, न पाँच कोश। न वाणी, हाथ और पैर हूँ, न उपस्थ और गुदा। मैं चैतन्य और आनन्द-स्वरूप शिव हूँ, मैं शिव हूँ।
3. मुझमें न द्वेष है न राग, न लोभ है न मोह; न मद है, न ईर्ष्या का भाव। धर्म, अर्थ, काम और मोक्ष भी मैं नहीं हूँ। मैं चैतन्य और आनन्द-स्वरूप शिव हूँ, मैं शिव हूँ।
4. मैं न पुण्य हूँ न पाप, न सुख न दुःख; न मन्त्र, न तीर्थ, न वेद, न यज्ञ। मैं न भोजन हूँ, न भोग्य वस्तु, न भोगने वाला। मैं चैतन्य और आनन्द-स्वरूप शिव हूँ, मैं शिव हूँ।
5. न मेरी मृत्यु है, न मुझे कोई भय, न मुझमें जाति का भेद; न मेरा कोई पिता है, न माता, न मेरा जन्म ही हुआ। न बन्धु है, न मित्र, न गुरु, न शिष्य। मैं चैतन्य और आनन्द-स्वरूप शिव हूँ, मैं शिव हूँ।
6. मैं सब विकल्पों से रहित और निराकार हूँ; सर्वव्यापक होने से मैं सब जगह, सब इन्द्रियों के पीछे विद्यमान हूँ। न मुझमें कोई आसक्ति है, न मेरे लिए पाने को कोई मुक्ति है, और न मुझे मापा जा सकता है। मैं चैतन्य और आनन्द-स्वरूप शिव हूँ, मैं शिव हूँ।`,
    englishMeaning: `1. I am not the mind, the intellect, the ego or the memory; not the ears or the tongue, not the nose or the eyes; not space, earth, fire or air. I am consciousness and bliss: I am Shiva, I am Shiva.
2. I am not what is called the life-breath, nor the five vital airs; not the seven tissues of the body, nor its five sheaths; not speech, hands or feet, nor the organs of generation and excretion. I am consciousness and bliss: I am Shiva, I am Shiva.
3. I have no aversion and no attachment, no greed and no delusion, no pride and no envy. I am not dharma, nor wealth, nor desire, nor even liberation. I am consciousness and bliss: I am Shiva, I am Shiva.
4. I am neither merit nor sin, neither pleasure nor pain; not mantra, not pilgrimage, not the Vedas, not sacrifice. I am not the eating, nor what is eaten, nor the one who eats. I am consciousness and bliss: I am Shiva, I am Shiva.
5. For me there is no death and no fear, no division of birth or caste; no father, no mother, and no birth at all; no kin, no friend, no teacher and no disciple. I am consciousness and bliss: I am Shiva, I am Shiva.
6. I am free of every mental modification and without form; being all-pervading, I am present everywhere, behind all the senses. Nothing clings to me, there is no liberation for me to gain, and I cannot be measured. I am consciousness and bliss: I am Shiva, I am Shiva.`,
    significance: 'Composed when a young Shankaracharya encountered Sage Govinda Bhagavatpada and was asked "Who are you?". Rather than giving a bodily or caste identity, he sang these verses affirming pure, non-dual consciousness.',
    significanceHi: 'जब गुरु गोविन्द भगवत्पाद ने आदि शंकराचार्य से पूछा "तुम कौन हो?", तब उन्होंने देह या कुल का परिचय न देकर यह स्तोत्र गाया, जो आत्मा के शुद्ध साक्षी भाव (शिवोऽहम्) की घोषणा करता है।',
    faqs: [
      {
        question: 'What is the core teaching of Nirvana Shatakam?',
        answer: 'Nirvana Shatakam teaches Neti-Neti (not this, not this): disidentifying from the physical body, the senses, the intellect, and the ego, and realizing that our true nature is immortal, non-dual consciousness and bliss (Shivoham).',
      },
    ],
  },
  {
    id: 'shiva-tandava',
    slug: 'shiva-tandava',
    title: 'Shiva Tandava Stotram',
    titleHi: 'शिवताण्डवस्तोत्रम्',
    sanskrit: `जटाटवीगलज्जलप्रवाहपावितस्थले गलेऽवलम्ब्य लम्बितां भुजङ्गतुङ्गमालिकाम् ।
डमड्डमड्डमड्डमन्निनादवड्डमर्वयं चकार चण्डताण्डवं तनोतु नः शिवः शिवम् ॥ 1 ॥
जटाकटाहसम्भ्रमभ्रमन्निलिम्पनिर्झरीविलोलवीचिवल्लरीविराजमानमूर्द्धनि ।
धगद्धगद्धगज्ज्वलल्ललाटपट्टपावके किशोरचन्द्रशेखरे रतिः प्रतिक्षणं मम ॥ 2 ॥
धराधरेन्द्रनन्दिनीविलासबन्धुबन्धुरस्फुरद्दिगन्तसन्ततिप्रमोदमानमानसे ।
कृपाकटाक्षधोरणीनिरुद्धदुर्धरापदि क्वचिद्दिगम्बरे मनो विनोदमेतु वस्तुनि ॥ 3 ॥
जटाभुजङ्गपिङ्गलस्फुरत्फणामणिप्रभाकदम्बकुङ्कुमद्रवप्रलिप्तदिग्वधूमुखे ।
मदान्धसिन्धुरासुरत्वगुत्तरीयमेदुरे मनो विनोदमद्भुतं बिभर्तु भूतभर्तरि ॥ 4 ॥
सहस्रलोचनप्रभृत्यशेषलेखशेखरप्रसूनधूलिधोरणीविधूसराङ्घ्रिपीठभूः ।
भुजङ्गराजमालया निबद्धजाटजूटकः श्रिये चिराय जायतां चकोरबन्धुशेखरः ॥ 5 ॥
ललाटचत्वरज्वलद्धनञ्जयस्फुलिङ्गभानिपीतपञ्चसायकं नमन्निलिम्पनायकम् ।
सुधामयूखलेखया विराजमानशेखरं महः कपालि सम्पदे सरिज्जटालमस्तु नः ॥ 6 ॥
करालभालपट्टिकाधगद्धगद्धगज्ज्वलद्धनञ्जयाहुतीकृतप्रचण्डपञ्चसायके ।
धराधरेन्द्रनन्दिनीकुचाग्रचित्रपत्रकप्रकल्पनैकशिल्पिनि त्रिलोचने रतिर्मम ॥ 7 ॥
नवीनमेघमण्डलीनिरुद्धदुर्धरस्फुरत्कुहूनिशीथिनीतमःप्रबन्धबद्धकन्धरः ।
निलिम्पनिर्झरीधरस्तनोतु कृत्तिसिन्धुरः कलानिधानबन्धुरः श्रियं जगद्धुरन्धरः ॥ 8 ॥
प्रफुल्लनीलपङ्कजप्रपञ्चकालिमप्रभावलम्बिकण्ठकन्दलीरुचिप्रबद्धकन्धरम् ।
स्मरच्छिदं पुरच्छिदं भवच्छिदं मखच्छिदं गजच्छिदान्धकच्छिदं तमन्तकच्छिदं भजे ॥ 9 ॥
अखर्वसर्वमङ्गलाकलाकदम्बमञ्जरीरसप्रवाहमाधुरीविजृम्भणामधुव्रतम् ।
स्मरान्तकं पुरान्तकं भवान्तकं मखान्तकं गजान्तकान्धकान्तकं तमन्तकान्तकं भजे ॥ 10 ॥
जयत्वदभ्रविभ्रमभ्रमद्भुजङ्गमश्वसद्विनिर्गमत्क्रमस्फुरत्करालभालहव्यवाट् ।
धिमिद्धिमिद्धिमिद्ध्वनन्मृदङ्गतुङ्गमङ्गलध्वनिक्रमप्रवर्तितप्रचण्डताण्डवः शिवः ॥ 11 ॥
दृषद्विचित्रतल्पयोर्भुजङ्गमौक्तिकस्रजोर्गरिष्ठरत्नलोष्ठयोः सुहृद्विपक्षपक्षयोः ।
तृणारविन्दचक्षुषोः प्रजामहीमहेन्द्रयोः समप्रवृत्तिकः कदा सदाशिवं भजाम्यहम् ॥ 12 ॥
कदा निलिम्पनिर्झरीनिकुञ्जकोटरे वसन् विमुक्तदुर्मतिः सदा शिरःस्थमञ्जलिं वहन् ।
विमुक्तलोललोचनाललामभाललग्नकं शिवेति मन्त्रमुच्चरन् कदा सुखी भवाम्यहम् ॥ 13 ॥
निलिम्पनाथनागरीकदम्बमौलमल्लिकानिगुम्फनिर्भरक्षरन्मधूष्णिकामनोहरः ।
तनोतु नो मनोमुदं विनोदिनीमहर्निशं परश्रियः परं पदं तदङ्गजत्विषां चयः ॥ 14 ॥
प्रचण्डवाडवानलप्रभाशुभप्रचारणी महाष्टसिद्धिकामिनीजनावहूतजल्पना ।
विमुक्तवामलोचनाविवाहकालिकध्वनिः शिवेति मन्त्रभूषणा जगज्जयाय जायताम् ॥ 15 ॥
इमं हि नित्यमेवमुक्तमुत्तमोत्तमं स्तवं पठन्स्मरन्ब्रुवन्नरो विशुद्धिमेति सन्ततम् ।
हरे गुरौ सुभक्तिमाशु याति नान्यथा गतिं विमोहनं हि देहिनां सुशङ्करस्य चिन्तनम् ॥ 16 ॥
पूजावसानसमये दशवक्त्रगीतं यः शम्भुपूजनपरं पठति प्रदोषे ।
तस्य स्थिरां रथगजेन्द्रतुरङ्गयुक्तां लक्ष्मीं प्रसादसमये प्रददाति शम्भुः ॥ 17 ॥`,
    transliteration: `jaṭāṭavīgalajjalapravāhapāvitasthale gale'valambya lambitāṃ bhujaṅgatuṅgamālikām |
ḍamaḍḍamaḍḍamaḍḍamanninādavaḍḍamarvayaṃ cakāra caṇḍatāṇḍavaṃ tanotu naḥ śivaḥ śivam || 1 ||
jaṭākaṭāhasambhramabhramannilimpanirjharīvilolavīcivallarīvirājamānamūrddhani |
dhagaddhagaddhagajjvalallalāṭapaṭṭapāvake kiśoracandraśekhare ratiḥ pratikṣaṇaṃ mama || 2 ||
dharādharendranandinīvilāsabandhubandhurasphuraddigantasantatipramodamānamānase |
kṛpākaṭākṣadhoraṇīniruddhadurdharāpadi kvaciddigambare mano vinodametu vastuni || 3 ||
jaṭābhujaṅgapiṅgalasphuratphaṇāmaṇiprabhākadambakuṅkumadravapraliptadigvadhūmukhe |
madāndhasindhurāsuratvaguttarīyamedure mano vinodamadbhutaṃ bibhartu bhūtabhartari || 4 ||
sahasralocanaprabhṛtyaśeṣalekhaśekharaprasūnadhūlidhoraṇīvidhūsarāṅghripīṭhabhūḥ |
bhujaṅgarājamālayā nibaddhajāṭajūṭakaḥ śriye cirāya jāyatāṃ cakorabandhuśekharaḥ || 5 ||
lalāṭacatvarajvaladdhanañjayasphuliṅgabhānipītapañcasāyakaṃ namannilimpanāyakam |
sudhāmayūkhalekhayā virājamānaśekharaṃ mahaḥ kapāli sampade sarijjaṭālamastu naḥ || 6 ||
karālabhālapaṭṭikādhagaddhagaddhagajjvaladdhanañjayāhutīkṛtapracaṇḍapañcasāyake |
dharādharendranandinīkucāgracitrapatrakaprakalpanaikaśilpini trilocane ratirmama || 7 ||
navīnameghamaṇḍalīniruddhadurdharasphuratkuhūniśīthinītamaḥprabandhabaddhakandharaḥ |
nilimpanirjharīdharastanotu kṛttisindhuraḥ kalānidhānabandhuraḥ śriyaṃ jagaddhurandharaḥ || 8 ||
praphullanīlapaṅkajaprapañcakālimaprabhāvalambikaṇṭhakandalīruciprabaddhakandharam |
smaracchidaṃ puracchidaṃ bhavacchidaṃ makhacchidaṃ gajacchidāndhakacchidaṃ tamantakacchidaṃ bhaje || 9 ||
akharvasarvamaṅgalākalākadambamañjarīrasapravāhamādhurīvijṛmbhaṇāmadhuvratam |
smarāntakaṃ purāntakaṃ bhavāntakaṃ makhāntakaṃ gajāntakāndhakāntakaṃ tamantakāntakaṃ bhaje || 10 ||
jayatvadabhravibhramabhramadbhujaṅgamaśvasadvinirgamatkramasphuratkarālabhālahavyavāṭ |
dhimiddhimiddhimiddhvananmṛdaṅgatuṅgamaṅgaladhvanikramapravartitapracaṇḍatāṇḍavaḥ śivaḥ || 11 ||
dṛṣadvicitratalpayorbhujaṅgamauktikasrajorgariṣṭharatnaloṣṭhayoḥ suhṛdvipakṣapakṣayoḥ |
tṛṇāravindacakṣuṣoḥ prajāmahīmahendrayoḥ samapravṛttikaḥ kadā sadāśivaṃ bhajāmyaham || 12 ||
kadā nilimpanirjharīnikuñjakoṭare vasan vimuktadurmatiḥ sadā śiraḥsthamañjaliṃ vahan |
vimuktalolalocanālalāmabhālalagnakaṃ śiveti mantramuccaran kadā sukhī bhavāmyaham || 13 ||
nilimpanāthanāgarīkadambamaulamallikānigumphanirbharakṣaranmadhūṣṇikāmanoharaḥ |
tanotu no manomudaṃ vinodinīmaharniśaṃ paraśriyaḥ paraṃ padaṃ tadaṅgajatviṣāṃ cayaḥ || 14 ||
pracaṇḍavāḍavānalaprabhāśubhapracāraṇī mahāṣṭasiddhikāminījanāvahūtajalpanā |
vimuktavāmalocanāvivāhakālikadhvaniḥ śiveti mantrabhūṣaṇā jagajjayāya jāyatām || 15 ||
imaṃ hi nityamevamuktamuttamottamaṃ stavaṃ paṭhansmaranbruvannaro viśuddhimeti santatam |
hare gurau subhaktimāśu yāti nānyathā gatiṃ vimohanaṃ hi dehināṃ suśaṅkarasya cintanam || 16 ||
pūjāvasānasamaye daśavaktragītaṃ yaḥ śambhupūjanaparaṃ paṭhati pradoṣe |
tasya sthirāṃ rathagajendraturaṅgayuktāṃ lakṣmīṃ prasādasamaye pradadāti śambhuḥ || 17 ||`,
    category: 'stotra',
    categoryLabel: 'Classical Stotram',
    categoryLabelHi: 'शास्त्रीय स्तोत्र',
    rishi: 'रावण (Composed by Ravana)',
    devata: 'नटराज शिव (Lord Shiva, Master of the Cosmic Dance)',
    chhandas: 'पञ्चचामर (Pancacamara metre)',
    source: 'Traditionally attributed to Ravana',
    sourceCoordinates: 'Verses 1–15 with phala-shruti (complete)',
    wordMeanings: [
      { sanskrit: 'जटा-अटवी', iast: 'jaṭā-aṭavī', hindi: 'सघन वन-समान जटाओं से', english: 'Dense forest of matted hair' },
      { sanskrit: 'गलत्-जल-प्रवाह-पावित-स्थले', iast: 'galat-jala-pravāha-pāvita-sthale', hindi: 'बहते हुए गंगाजल से पवित्र कण्ठ प्रदेश में', english: 'Whose throat is purified by the flowing streams of celestial water' },
      { sanskrit: 'भुजङ्ग-तुङ्ग-मालिकाम्', iast: 'bhujaṅga-tuṅga-mālikām', hindi: 'विशाल सर्पों की लटकती हुई माला को', english: 'The garland of great serpents draped around the neck' },
      { sanskrit: 'डमड्-डमड्-निनादवत्', iast: 'ḍamaḍ-ḍamaḍ-ninādavat', hindi: 'डम-डम की दिव्य ध्वनि करते हुए', english: 'Resounding with the powerful rhythm of Damaru' },
      { sanskrit: 'चकार चण्डताण्डवम्', iast: 'cakāra caṇḍatāṇḍavam', hindi: 'जिन्होंने प्रचण्ड ताण्डव नृत्य किया', english: 'Who performed the fierce cosmic dance' },
      { sanskrit: 'तनोतु नः शिवः शिवम्', iast: 'tanotu naḥ śivaḥ śivam', hindi: 'वे भगवान् शिव हमारा परम कल्याण करें', english: 'May that Shiva extend supreme auspiciousness unto us' },
    ],
    hindiMeaning: `1. जिनकी वन जैसी घनी जटाओं से बहती गंगा की धारा से पवित्र हुए कण्ठ में बड़े-बड़े सर्पों की माला लटक रही है, और जिन्होंने डमरू की डम-डम ध्वनि के साथ प्रचण्ड ताण्डव किया, वे शिव हमारा कल्याण करें।
2. जिनके मस्तक पर जटा रूपी कड़ाह में घूमती गंगा की चंचल लहरें शोभा पाती हैं, जिनके ललाट पर धक-धक करती अग्नि जल रही है और जिनके सिर पर बाल चन्द्रमा है, उन शिव में मेरा प्रेम हर क्षण बढ़ता रहे।
3. जिनका मन पर्वतराज की पुत्री पार्वती की लीलाओं के साथी, सब दिशाओं में फैले सौन्दर्य से आनन्दित रहता है, और जिनकी कृपा-दृष्टि की धारा कठिन से कठिन विपत्ति को रोक देती है, उन दिगम्बर शिव में मेरा मन आनन्द पाए।
4. जटाओं के पीले-भूरे सर्पों के फणों की मणियों की चमक दिशा रूपी वधुओं के मुख पर मानो कुंकुम का लेप करती है, और जो मदमस्त गजासुर की खाल का उत्तरीय ओढ़े हैं, उन प्राणियों के स्वामी में मेरा मन अद्भुत आनन्द पाए।
5. इन्द्र आदि सब देवताओं के मुकुटों के फूलों की धूल से जिनके चरणों की चौकी धूसर हो गई है, और जिनकी जटा सर्पराज की माला से बँधी है, वे चन्द्रशेखर शिव हमें चिरकाल तक समृद्धि दें।
6. जिनके ललाट रूपी आँगन में जलती अग्नि की चिनगारियों ने कामदेव को भस्म कर दिया, जिन्हें देवराज इन्द्र नमस्कार करते हैं, जिनका मस्तक चन्द्रमा की कला से सुशोभित है, उन कपालधारी शिव का गंगा से भरी जटाओं वाला तेज हमारी सम्पत्ति बने।
7. जिनके विकराल ललाट पर धक-धक जलती अग्नि में प्रचण्ड कामदेव की आहुति दे दी गई, और जो पर्वतराज की पुत्री के वक्ष पर चित्र-रचना करने वाले एकमात्र कलाकार हैं, उन त्रिनेत्र शिव में मेरा प्रेम बना रहे।
8. जिनका कण्ठ नए मेघों से घिरी अमावस की आधी रात के अँधेरे जैसा श्याम है, जो गंगा को धारण करते हैं, गजचर्म ओढ़ते हैं, चन्द्रमा से सुन्दर लगते हैं और जगत का भार उठाते हैं, वे शिव हमें श्री प्रदान करें।
9. जिनका कण्ठ खिले नीले कमलों की श्यामल आभा जैसा चमकता है, और जो कामदेव, त्रिपुर, संसार-बन्धन, दक्ष के यज्ञ, गजासुर, अन्धकासुर और यमराज का भी अन्त करने वाले हैं, उन शिव को मैं भजता हूँ।
10. जो सर्वमंगला पार्वती की कलाओं रूपी कदम्ब-मंजरी से बहते रस की मधुरता का पान करने वाले भ्रमर हैं, और जो काम, त्रिपुर, भव, यज्ञ, गजासुर, अन्धक और यम का भी अन्त करने वाले हैं, उन शिव को मैं भजता हूँ।
11. जिनके विकराल ललाट पर विशाल आकाश में घूमते सर्पों की फुफकार से भड़की अग्नि दहक रही है, और मृदंग की धिमि-धिमि की मंगल ध्वनि के क्रम पर जिनका प्रचण्ड ताण्डव चल रहा है, उन शिव की जय हो।
12. पत्थर और सुन्दर शय्या, साँप और मोतियों की माला, बहुमूल्य रत्न और मिट्टी का ढेला, मित्र और शत्रु, तिनका और कमलनयनी सुन्दरी, साधारण प्रजा और पृथ्वी का सम्राट, इन सबको समान भाव से देखता हुआ मैं कब सदाशिव को भजूँगा?
13. कब मैं गंगा के तट की कुंजों की किसी गुफा में रहता हुआ, दुर्बुद्धि से मुक्त होकर, सिर पर हाथ जोड़े, चंचल दृष्टि छोड़कर शिव के ललाट में ध्यान लगाए, 'शिव' मन्त्र का जप करता हुआ सुखी होऊँगा?
14. देवांगनाओं की चोटियों में गुँथी मल्लिका की मालाओं से झरते मधु की सुगन्ध से मनोहर, परम शोभा के धाम शिव के अंगों की कान्ति का समूह हमारे मन को दिन-रात आनन्द दे।
15. प्रचण्ड बड़वानल-सी तेजस्वी और मंगलमय, आठ महासिद्धियों के बीच पुकारी गई, सुन्दर नेत्रों वाली पार्वती के विवाह के समय गूँजी, 'शिव' मन्त्र से सुशोभित वह ध्वनि जगत की विजय के लिए हो।
16. जो मनुष्य इस श्रेष्ठ स्तोत्र को प्रतिदिन पढ़ता, स्मरण करता और बोलता है, वह सदा शुद्ध होता है और गुरु रूप हर में शीघ्र ही भक्ति पाता है; इसके सिवा कोई गति नहीं, क्योंकि शंकर का चिन्तन देहधारियों का मोह दूर करता है।
17. पूजा के अन्त में प्रदोष के समय जो दशमुख रावण के गाए इस शिव-पूजन रूपी स्तोत्र का पाठ करता है, शिव प्रसन्न होकर उसे रथ, हाथी और घोड़ों से युक्त स्थिर लक्ष्मी प्रदान करते हैं।`,
    englishMeaning: `1. His neck made holy by the Ganga streaming from the forest of his matted hair, a garland of great serpents hanging there, he danced the fierce Tandava to the dam-dam of his drum: may that Shiva bring us good.
2. His head shines with the restless waves of the heavenly river whirling in the cauldron of his locks; fire blazes on his forehead; the young moon is his crest. May my love for him grow every moment.
3. His mind delights in the beauty that shines in every direction, companion to the play of the Mountain's daughter; the stream of his gracious glance holds back the hardest misfortune. May my mind find its joy in that sky-clad Lord.
4. The light of the gems on the hoods of the tawny serpents in his hair paints the faces of the directions as if with saffron; he wears the hide of the maddened elephant-demon as his upper cloth. May my mind find wonderful joy in that lord of all beings.
5. The footstool of his feet is grey with pollen from the flowers on the crowns of Indra and all the gods; his matted hair is bound with the king of serpents. May he whose crest is the moon grant lasting prosperity.
6. The sparks of the fire blazing on the courtyard of his forehead swallowed the god of love; the lord of the gods bows to him; the crescent moon adorns his crest. May that radiance, the skull-bearer with river-laden locks, be our wealth.
7. In the fire blazing on his fearsome forehead the mighty god of love was offered up; he alone is the artist who draws ornamental designs on the breast of the Mountain's daughter. May my love rest in the three-eyed Lord.
8. His neck is dark as a new-moon midnight closed in by fresh rain clouds; he bears the heavenly river and wears the elephant's hide; the moon makes him lovely; he carries the weight of the world. May he spread prosperity.
9. His neck glows with the dark lustre of blooming blue lotuses. He cut down Kama, the three cities, worldly bondage, Daksha's sacrifice, the elephant-demon, Andhaka and even Death: him I worship.
10. Like a bee he drinks the sweetness flowing from the blossoms of the arts of the all-auspicious Goddess; he is the end of Kama, the three cities, worldly existence, the sacrifice, the elephant-demon, Andhaka and Death himself: him I worship.
11. Fire flares on his fearsome forehead, fanned by the breath of serpents whirling across the vast sky; his fierce Tandava moves to the auspicious dhimi-dhimi of the great drum. Victory to Shiva.
12. A stone and a fine bed, a serpent and a pearl necklace, a precious gem and a clod of earth, friend and foe, a blade of grass and a lotus-eyed beauty, a common subject and an emperor: when will I look on all of these alike and worship Sadashiva?
13. When will I be happy, living in a hollow of the groves on the bank of the heavenly river, free of ill thoughts, hands joined above my head, my restless eyes stilled and fixed on the Lord's forehead, chanting the mantra 'Shiva'?
14. May the radiance of his limbs, the highest seat of supreme beauty, lovely with the fragrant honey dripping from the jasmine woven into the hair of the celestial women, give our minds joy day and night.
15. Bright and auspicious as the fire beneath the ocean, called out among the eight great powers, heard at the wedding of the lovely-eyed Goddess: may that sound, adorned with the mantra 'Shiva', bring victory to the world.
16. Whoever reads, remembers and recites this finest of hymns every day is ever purified and soon gains devotion to Hara, the teacher. There is no other way, for thinking of Shankara removes the delusion of embodied beings.
17. Whoever recites this hymn of worship, sung by the ten-headed Ravana, at the close of worship in the evening twilight, Shambhu, pleased, grants lasting fortune with chariots, elephants and horses.`,
    significance: 'A masterpiece of Sanskrit meter and alliteration composed by Ravana under Mount Kailash. Its pulsating Panchacamara rhythm mirrors the cosmic dance of creation and dissolution.',
    significanceHi: 'संस्कृत छन्द और अनुप्रास का यह शिखर ग्रन्थ रावण द्वारा रचित है। इसका पञ्चचामर छन्द सृष्टि और प्रलय के महानाद को प्रतिध्वनित करता है।',
    faqs: [
      {
        question: 'Who composed the Shiva Tandava Stotram?',
        answer: 'According to tradition and the Shiva Purana, it was composed by Ravana while praising Lord Shiva with profound poetic mastery under Mount Kailash.',
      },
    ],
  },
  {
    id: 'purusha-sukta',
    slug: 'purusha-sukta',
    title: 'Purusha Sukta',
    titleHi: 'पुरुषसूक्तम्',
    sanskrit: `सहस्रशीर्षा पुरुषः सहस्राक्षः सहस्रपात् ।
स भूमिं विश्वतो वृत्वाऽत्यतिष्ठद्दशाङ्गुलम् ॥ 1 ॥
पुरुष एवेदं सर्वं यद्भूतं यच्च भव्यम् ।
उतामृतत्वस्येशानो यदन्नेनातिरोहति ॥ 2 ॥
एतावानस्य महिमाऽतो ज्यायाँश्च पूरुषः ।
पादोऽस्य विश्वा भूतानि त्रिपादस्यामृतं दिवि ॥ 3 ॥
त्रिपादूर्ध्व उदैत्पुरुषः पादोऽस्येहाभवत्पुनः ।
ततो विष्वङ्व्यक्रामत्साशनानशने अभि ॥ 4 ॥
तस्माद्विराळजायत विराजो अधि पूरुषः ।
स जातो अत्यरिच्यत पश्चाद्भूमिमथो पुरः ॥ 5 ॥
यत्पुरुषेण हविषा देवा यज्ञमतन्वत ।
वसन्तो अस्यासीदाज्यं ग्रीष्म इध्मः शरद्धविः ॥ 6 ॥
तं यज्ञं बर्हिषि प्रौक्षन्पुरुषं जातमग्रतः ।
तेन देवा अयजन्त साध्या ऋषयश्च ये ॥ 7 ॥
तस्माद्यज्ञात्सर्वहुतः सम्भृतं पृषदाज्यम् ।
पशून्ताँश्चक्रे वायव्यानारण्यान्ग्राम्याश्च ये ॥ 8 ॥
तस्माद्यज्ञात्सर्वहुत ऋचः सामानि जज्ञिरे ।
छन्दांसि जज्ञिरे तस्माद्यजुस्तस्मादजायत ॥ 9 ॥
तस्मादश्वा अजायन्त ये के चोभयादतः ।
गावो ह जज्ञिरे तस्मात्तस्माज्जाता अजावयः ॥ 10 ॥
यत्पुरुषं व्यदधुः कतिधा व्यकल्पयन् ।
मुखं किमस्य कौ बाहू का ऊरू पादा उच्येते ॥ 11 ॥
ब्राह्मणोऽस्य मुखमासीद्बाहू राजन्यः कृतः ।
ऊरू तदस्य यद्वैश्यः पद्भ्यां शूद्रो अजायत ॥ 12 ॥
चन्द्रमा मनसो जातश्चक्षोः सूर्यो अजायत ।
मुखादिन्द्रश्चाग्निश्च प्राणाद्वायुरजायत ॥ 13 ॥
नाभ्या आसीदन्तरिक्षं शीर्ष्णो द्यौः समवर्तत ।
पद्भ्यां भूमिर्दिशः श्रोत्रात्तथा लोकाँ अकल्पयन् ॥ 14 ॥
सप्तास्यासन्परिधयस्त्रिः सप्त समिधः कृताः ।
देवा यद्यज्ञं तन्वाना अबध्नन्पुरुषं पशुम् ॥ 15 ॥
यज्ञेन यज्ञमयजन्त देवास्तानि धर्माणि प्रथमान्यासन् ।
ते ह नाकं महिमानः सचन्त यत्र पूर्वे साध्याः सन्ति देवाः ॥ 16 ॥`,
    transliteration: `sahasraśīrṣā puruṣaḥ sahasrākṣaḥ sahasrapāt |
sa bhūmiṃ viśvato vṛtvā'tyatiṣṭhaddaśāṅgulam || 1 ||
puruṣa evedaṃ sarvaṃ yadbhūtaṃ yacca bhavyam |
utāmṛtatvasyeśāno yadannenātirohati || 2 ||
etāvānasya mahimā'to jyāyām̐śca pūruṣaḥ |
pādo'sya viśvā bhūtāni tripādasyāmṛtaṃ divi || 3 ||
tripādūrdhva udaitpuruṣaḥ pādo'syehābhavatpunaḥ |
tato viṣvaṅvyakrāmatsāśanānaśane abhi || 4 ||
tasmādvirāḻajāyata virājo adhi pūruṣaḥ |
sa jāto atyaricyata paścādbhūmimatho puraḥ || 5 ||
yatpuruṣeṇa haviṣā devā yajñamatanvata |
vasanto asyāsīdājyaṃ grīṣma idhmaḥ śaraddhaviḥ || 6 ||
taṃ yajñaṃ barhiṣi praukṣanpuruṣaṃ jātamagrataḥ |
tena devā ayajanta sādhyā ṛṣayaśca ye || 7 ||
tasmādyajñātsarvahutaḥ sambhṛtaṃ pṛṣadājyam |
paśūntām̐ścakre vāyavyānāraṇyāngrāmyāśca ye || 8 ||
tasmādyajñātsarvahuta ṛcaḥ sāmāni jajñire |
chandāṃsi jajñire tasmādyajustasmādajāyata || 9 ||
tasmādaśvā ajāyanta ye ke cobhayādataḥ |
gāvo ha jajñire tasmāttasmājjātā ajāvayaḥ || 10 ||
yatpuruṣaṃ vyadadhuḥ katidhā vyakalpayan |
mukhaṃ kimasya kau bāhū kā ūrū pādā ucyete || 11 ||
brāhmaṇo'sya mukhamāsīdbāhū rājanyaḥ kṛtaḥ |
ūrū tadasya yadvaiśyaḥ padbhyāṃ śūdro ajāyata || 12 ||
candramā manaso jātaścakṣoḥ sūryo ajāyata |
mukhādindraścāgniśca prāṇādvāyurajāyata || 13 ||
nābhyā āsīdantarikṣaṃ śīrṣṇo dyauḥ samavartata |
padbhyāṃ bhūmirdiśaḥ śrotrāttathā lokām̐ akalpayan || 14 ||
saptāsyāsanparidhayastriḥ sapta samidhaḥ kṛtāḥ |
devā yadyajñaṃ tanvānā abadhnanpuruṣaṃ paśum || 15 ||
yajñena yajñamayajanta devāstāni dharmāṇi prathamānyāsan |
te ha nākaṃ mahimānaḥ sacanta yatra pūrve sādhyāḥ santi devāḥ || 16 ||`,
    category: 'vedic',
    categoryLabel: 'Vedic Sukta',
    categoryLabelHi: 'वैदिक सूक्त',
    rishi: 'ऋषि नारायण (Rishi Narayana)',
    devata: 'विराट् पुरुष (The Cosmic Person / Supreme Reality)',
    chhandas: 'अनुष्टुप् (Anuṣṭubh)',
    source: 'Rigveda',
    sourceCoordinates: 'Rigveda 10.90.1–16 (complete)',
    sourceHref: '/scripture/mahanarayana/chapter/1/',
    wordMeanings: [
      { sanskrit: 'सहस्रशीर्षा', iast: 'sahasraśīrṣā', hindi: 'हजारों (असंख्य) सिरों वाला', english: 'Having thousands of heads' },
      { sanskrit: 'पुरुषः', iast: 'puruṣaḥ', hindi: 'सर्वव्यापक विराट् पुरुष (परब्रह्म)', english: 'The Supreme Cosmic Person' },
      { sanskrit: 'सहस्राक्षः', iast: 'sahasrākṣaḥ', hindi: 'हजारों आँखों वाला', english: 'Having thousands of eyes' },
      { sanskrit: 'सहस्रपात्', iast: 'sahasrapāt', hindi: 'हजारों पैरों वाला', english: 'Having thousands of feet' },
      { sanskrit: 'सः', iast: 'saḥ', hindi: 'उसने', english: 'He' },
      { sanskrit: 'भूमिम्', iast: 'bhūmim', hindi: 'संपूर्ण ब्रह्मांड व पृथ्वी को', english: 'The entire universe and earth' },
      { sanskrit: 'विश्वतः', iast: 'viśvataḥ', hindi: 'सब ओर से', english: 'From all directions / completely' },
      { sanskrit: 'वृत्वा', iast: 'vṛtvā', hindi: 'व्याप्त करके, आच्छादित कर', english: 'Encompassing and pervading' },
      { sanskrit: 'अत्यतिष्ठत्', iast: 'atyatiṣṭhat', hindi: 'परे स्थित है', english: 'Transcends / extends beyond' },
      { sanskrit: 'दशाङ्गुलम्', iast: 'daśāṅgulam', hindi: 'दस अंगुल परिमाण से (अनन्त में)', english: 'By ten fingers (into the transcendent realm)' },
    ],
    hindiMeaning: `1. पुरुष के हज़ारों सिर, हज़ारों आँखें और हज़ारों पैर हैं। वह पृथ्वी को सब ओर से घेरकर भी उससे दस अंगुल ऊपर स्थित है।
2. जो कुछ हो चुका है और जो होने वाला है, यह सब पुरुष ही है। वह अमरता का भी स्वामी है, जो अन्न से (भोजन से पलने वाले जगत से) भी परे उठ जाता है।
3. इतनी उसकी महिमा है, और पुरुष इससे भी बड़ा है। सारे प्राणी उसका एक चरण हैं; उसके तीन चरण द्युलोक में अमर हैं।
4. तीन चरणों वाला पुरुष ऊपर उठ गया; उसका एक चरण यहाँ बार-बार प्रकट हुआ। वहाँ से वह खाने वाले और न खाने वाले, चेतन और जड़, सब में चारों ओर फैल गया।
5. उससे विराट् उत्पन्न हुआ, और विराट् से पुरुष। उत्पन्न होकर वह आगे और पीछे पृथ्वी से भी बढ़कर फैल गया।
6. जब देवताओं ने पुरुष को ही हवि बनाकर यज्ञ किया, तब वसन्त उसका घी था, ग्रीष्म ईंधन और शरद् हवि।
7. सबसे पहले उत्पन्न उस यज्ञ रूपी पुरुष का उन्होंने कुशा पर अभिषेक किया। उसी से देवताओं, साध्यों और ऋषियों ने यज्ञ किया।
8. उस सर्वहुत यज्ञ से दही मिला घी इकट्ठा हुआ। उसी से वायु में रहने वाले, वन के और गाँव के पशु बने।
9. उस सर्वहुत यज्ञ से ऋचाएँ और साम उत्पन्न हुए; उसी से छन्द उत्पन्न हुए और उसी से यजुस्।
10. उससे घोड़े और वे पशु उत्पन्न हुए जिनके दोनों जबड़ों में दाँत हैं; उससे गायें उत्पन्न हुईं, और उसी से बकरियाँ और भेड़ें।
11. जब उन्होंने पुरुष का विभाजन किया, तो कितने भागों में उसकी कल्पना की? उसका मुख क्या था, भुजाएँ क्या, जंघाएँ क्या, और पैर क्या कहलाए?
12. ब्राह्मण उसका मुख था, राजन्य उसकी भुजाएँ बने, जो वैश्य है वह उसकी जंघाएँ थीं, और पैरों से शूद्र उत्पन्न हुआ। (यह समाज को एक ही देह के अंगों के रूप में देखने का सृष्टि-रूपक है।)
13. उसके मन से चन्द्रमा उत्पन्न हुआ, आँख से सूर्य, मुख से इन्द्र और अग्नि, और प्राण से वायु।
14. उसकी नाभि से अन्तरिक्ष हुआ, सिर से द्युलोक, पैरों से पृथ्वी और कानों से दिशाएँ; इस प्रकार उन्होंने लोकों की रचना की।
15. जब देवताओं ने यज्ञ फैलाते हुए पुरुष को ही पशु के रूप में बाँधा, तब उसकी सात परिधियाँ थीं और इक्कीस समिधाएँ बनाई गईं।
16. देवताओं ने यज्ञ से ही यज्ञ किया; वे ही पहले धर्म (विधान) थे। वे महिमाशाली उस स्वर्ग को प्राप्त हुए जहाँ पहले के साध्य देवता रहते हैं।`,
    englishMeaning: `1. The Purusha has a thousand heads, a thousand eyes, a thousand feet. Covering the earth on every side, he stands beyond it by ten fingers' breadth.
2. The Purusha is all this, whatever has been and whatever is to be. He is lord of immortality too, rising beyond all that grows by food.
3. Such is his greatness, and the Purusha is greater still. All beings are one quarter of him; three quarters of him are the immortal in heaven.
4. With three quarters the Purusha rose up; one quarter of him came into being here again and again. From there he spread out in every direction, into what eats and what does not.
5. From him Viraj was born, and from Viraj the Purusha. Once born, he reached beyond the earth, behind and before.
6. When the gods performed the sacrifice with the Purusha as the offering, spring was its butter, summer its fuel, autumn its oblation.
7. They sprinkled on the sacred grass that sacrifice, the Purusha born first of all. With him the gods, the Sadhyas and the seers made offering.
8. From that sacrifice, offered whole, the clotted butter was gathered. From it he made the creatures of the air, of the forest and of the village.
9. From that sacrifice, offered whole, the verses (Rik) and the chants (Saman) were born; from it the metres were born; from it the sacrificial formulas (Yajus) arose.
10. From it horses were born, and all animals with teeth in both jaws; from it cattle were born; from it goats and sheep.
11. When they divided the Purusha, into how many parts did they arrange him? What was his mouth, what his arms, what are his thighs and feet called?
12. The Brahmin was his mouth, the Rajanya was made his arms, his thighs were the Vaishya, from his feet the Shudra was born. (The hymn pictures society as the limbs of a single body.)
13. The moon was born from his mind, the sun from his eye; from his mouth Indra and Agni, from his breath the wind.
14. From his navel came the mid-air, from his head the sky took shape, from his feet the earth, from his ear the directions: so they fashioned the worlds.
15. Seven were its enclosing sticks, thrice seven its fuel sticks, when the gods, spreading out the sacrifice, bound the Purusha as the offering.
16. With the sacrifice the gods offered the sacrifice: these were the first ordinances. Those great ones reached the vault of heaven, where the ancient Sadhyas, the gods, dwell.`,
    significance: 'The foundational Vedic hymn of cosmic unity. It reveals that all beings are limbs of the one universal Divinity — teaching that reverence for nature and humanity is direct worship of God.',
    significanceHi: 'पुरुष सूक्त वेदों का ब्रह्माण्डीय एकता का उद्घोष है। यह दर्शाता है कि समस्त सृष्टि एक ही विराट् परमेश्वर का स्वरूप है, अतः प्रत्येक प्राणी के प्रति आदर ईश्वर की प्रत्यक्ष आराधना है।',
    faqs: [
      {
        question: 'What is the central theme of the Purusha Sukta?',
        answer: 'The Purusha Sukta celebrates the organic spiritual unity of the universe, describing how the single Cosmic Person pervades all manifest creation and simultaneously transcends it infinitely.',
      },
    ],
  },
  {
    id: 'hanuman-chalisa',
    slug: 'hanuman-chalisa',
    title: 'Hanuman Chalisa',
    titleHi: 'श्री हनुमान चालीसा',
    sanskrit: `दोहा:
श्रीगुरु चरन सरोज रज निज मनु मुकुरु सुधारि ।
बरनउँ रघुबर बिमल जसु जो दायकु फल चारि ॥
बुद्धिहीन तनु जानिके सुमिरौं पवन-कुमार ।
बल बुधि बिद्या देहु मोहिं हरहु कलेस बिकार ॥
चौपाई:
जय हनुमान ज्ञान गुन सागर । जय कपीस तिहुँ लोक उजागर ॥ 1 ॥
राम दूत अतुलित बल धामा । अंजनि-पुत्र पवनसुत नामा ॥ 2 ॥
महाबीर बिक्रम बजरंगी । कुमति निवार सुमति के संगी ॥ 3 ॥
कंचन बरन बिराज सुबेसा । कानन कुंडल कुंचित केसा ॥ 4 ॥
हाथ बज्र औ ध्वजा बिराजै । काँधे मूँज जनेऊ साजै ॥ 5 ॥
संकर सुवन केसरीनंदन । तेज प्रताप महा जग बंदन ॥ 6 ॥
बिद्यावान गुनी अति चातुर । राम काज करिबे को आतुर ॥ 7 ॥
प्रभु चरित्र सुनिबे को रसिया । राम लखन सीता मन बसिया ॥ 8 ॥
सूक्ष्म रूप धरि सियहिं दिखावा । बिकट रूप धरि लंक जरावा ॥ 9 ॥
भीम रूप धरि असुर सँहारे । रामचंद्र के काज सँवारे ॥ 10 ॥
लाय सजीवन लखन जियाये । श्रीरघुबीर हरषि उर लाये ॥ 11 ॥
रघुपति कीन्ही बहुत बड़ाई । तुम मम प्रिय भरतहि सम भाई ॥ 12 ॥
सहस बदन तुम्हरो जस गावैं । अस कहि श्रीपति कंठ लगावैं ॥ 13 ॥
सनकादिक ब्रह्मादि मुनीसा । नारद सारद सहित अहीसा ॥ 14 ॥
जम कुबेर दिगपाल जहाँ ते । कबि कोबिद कहि सके कहाँ ते ॥ 15 ॥
तुम उपकार सुग्रीवहिं कीन्हा । राम मिलाय राज पद दीन्हा ॥ 16 ॥
तुम्हरो मंत्र बिभीषन माना । लंकेस्वर भए सब जग जाना ॥ 17 ॥
जुग सहस्र जोजन पर भानू । लील्यो ताहि मधुर फल जानू ॥ 18 ॥
प्रभु मुद्रिका मेलि मुख माहीं । जलधि लाँघि गये अचरज नाहीं ॥ 19 ॥
दुर्गम काज जगत के जेते । सुगम अनुग्रह तुम्हरे तेते ॥ 20 ॥
राम दुआरे तुम रखवारे । होत न आज्ञा बिनु पैसारे ॥ 21 ॥
सब सुख लहै तुम्हारी सरना । तुम रच्छक काहू को डर ना ॥ 22 ॥
आपन तेज सम्हारो आपै । तीनों लोक हाँक तें काँपै ॥ 23 ॥
भूत पिसाच निकट नहिं आवै । महाबीर जब नाम सुनावै ॥ 24 ॥
नासै रोग हरै सब पीरा । जपत निरंतर हनुमत बीरा ॥ 25 ॥
संकट तें हनुमान छुड़ावै । मन क्रम बचन ध्यान जो लावै ॥ 26 ॥
सब पर राम तपस्वी राजा । तिन के काज सकल तुम साजा ॥ 27 ॥
और मनोरथ जो कोई लावै । सोइ अमित जीवन फल पावै ॥ 28 ॥
चारों जुग परताप तुम्हारा । है परसिद्ध जगत उजियारा ॥ 29 ॥
साधु संत के तुम रखवारे । असुर निकंदन राम दुलारे ॥ 30 ॥
अष्ट सिद्धि नौ निधि के दाता । अस बर दीन जानकी माता ॥ 31 ॥
राम रसायन तुम्हरे पासा । सदा रहो रघुपति के दासा ॥ 32 ॥
तुम्हरे भजन राम को पावै । जनम जनम के दुख बिसरावै ॥ 33 ॥
अंत काल रघुबर पुर जाई । जहाँ जन्म हरि-भक्त कहाई ॥ 34 ॥
और देवता चित्त न धरई । हनुमत सेइ सर्ब सुख करई ॥ 35 ॥
संकट कटै मिटै सब पीरा । जो सुमिरै हनुमत बलबीरा ॥ 36 ॥
जै जै जै हनुमान गोसाईं । कृपा करहु गुरु देव की नाईं ॥ 37 ॥
जो सत बार पाठ कर कोई । छूटहि बंदि महा सुख होई ॥ 38 ॥
जो यह पढ़ै हनुमान चालीसा । होय सिद्धि साखी गौरीसा ॥ 39 ॥
तुलसीदास सदा हरि चेरा । कीजै नाथ हृदय महँ डेरा ॥ 40 ॥
दोहा:
पवन तनय संकट हरन मंगल मूरति रूप ।
राम लखन सीता सहित हृदय बसहु सुर भूप ॥`,
    transliteration: `dohā:
śrīguru carana saroja raja nija manu mukuru sudhāri |
baranaum̐ raghubara bimala jasu jo dāyaku phala cāri ||
buddhihīna tanu jānike sumirauṃ pavana-kumāra |
bala budhi bidyā dehu mohiṃ harahu kalesa bikāra ||
caupāī:
jaya hanumāna jñāna guna sāgara | jaya kapīsa tihum̐ loka ujāgara || 1 ||
rāma dūta atulita bala dhāmā | aṃjani-putra pavanasuta nāmā || 2 ||
mahābīra bikrama bajaraṃgī | kumati nivāra sumati ke saṃgī || 3 ||
kaṃcana barana birāja subesā | kānana kuṃḍala kuṃcita kesā || 4 ||
hātha bajra au dhvajā birājai | kām̐dhe mūm̐ja janeū sājai || 5 ||
saṃkara suvana kesarīnaṃdana | teja pratāpa mahā jaga baṃdana || 6 ||
bidyāvāna gunī ati cātura | rāma kāja karibe ko ātura || 7 ||
prabhu caritra sunibe ko rasiyā | rāma lakhana sītā mana basiyā || 8 ||
sūkṣma rūpa dhari siyahiṃ dikhāvā | bikaṭa rūpa dhari laṃka jarāvā || 9 ||
bhīma rūpa dhari asura sam̐hāre | rāmacaṃdra ke kāja sam̐vāre || 10 ||
lāya sajīvana lakhana jiyāye | śrīraghubīra haraṣi ura lāye || 11 ||
raghupati kīnhī bahuta baḍāī | tuma mama priya bharatahi sama bhāī || 12 ||
sahasa badana tumharo jasa gāvaiṃ | asa kahi śrīpati kaṃṭha lagāvaiṃ || 13 ||
sanakādika brahmādi munīsā | nārada sārada sahita ahīsā || 14 ||
jama kubera digapāla jahām̐ te | kabi kobida kahi sake kahām̐ te || 15 ||
tuma upakāra sugrīvahiṃ kīnhā | rāma milāya rāja pada dīnhā || 16 ||
tumharo maṃtra bibhīṣana mānā | laṃkesvara bhae saba jaga jānā || 17 ||
juga sahasra jojana para bhānū | līlyo tāhi madhura phala jānū || 18 ||
prabhu mudrikā meli mukha māhīṃ | jaladhi lām̐ghi gaye acaraja nāhīṃ || 19 ||
durgama kāja jagata ke jete | sugama anugraha tumhare tete || 20 ||
rāma duāre tuma rakhavāre | hota na ājñā binu paisāre || 21 ||
saba sukha lahai tumhārī saranā | tuma racchaka kāhū ko ḍara nā || 22 ||
āpana teja samhāro āpai | tīnoṃ loka hām̐ka teṃ kām̐pai || 23 ||
bhūta pisāca nikaṭa nahiṃ āvai | mahābīra jaba nāma sunāvai || 24 ||
nāsai roga harai saba pīrā | japata niraṃtara hanumata bīrā || 25 ||
saṃkaṭa teṃ hanumāna chuḍāvai | mana krama bacana dhyāna jo lāvai || 26 ||
saba para rāma tapasvī rājā | tina ke kāja sakala tuma sājā || 27 ||
aura manoratha jo koī lāvai | soi amita jīvana phala pāvai || 28 ||
cāroṃ juga paratāpa tumhārā | hai parasiddha jagata ujiyārā || 29 ||
sādhu saṃta ke tuma rakhavāre | asura nikaṃdana rāma dulāre || 30 ||
aṣṭa siddhi nau nidhi ke dātā | asa bara dīna jānakī mātā || 31 ||
rāma rasāyana tumhare pāsā | sadā raho raghupati ke dāsā || 32 ||
tumhare bhajana rāma ko pāvai | janama janama ke dukha bisarāvai || 33 ||
aṃta kāla raghubara pura jāī | jahām̐ janma hari-bhakta kahāī || 34 ||
aura devatā citta na dharaī | hanumata sei sarba sukha karaī || 35 ||
saṃkaṭa kaṭai miṭai saba pīrā | jo sumirai hanumata balabīrā || 36 ||
jai jai jai hanumāna gosāīṃ | kṛpā karahu guru deva kī nāīṃ || 37 ||
jo sata bāra pāṭha kara koī | chūṭahi baṃdi mahā sukha hoī || 38 ||
jo yaha paḍhai hanumāna cālīsā | hoya siddhi sākhī gaurīsā || 39 ||
tulasīdāsa sadā hari cerā | kījai nātha hṛdaya maham̐ ḍerā || 40 ||
dohā:
pavana tanaya saṃkaṭa harana maṃgala mūrati rūpa |
rāma lakhana sītā sahita hṛdaya basahu sura bhūpa ||`,
    category: 'stotra',
    categoryLabel: 'Devotional Stotra / Awadhi Hymn',
    categoryLabelHi: 'भक्ति स्तोत्र व चालीसा',
    rishi: 'गोस्वामी तुलसीदास (Goswami Tulsidas)',
    devata: 'श्री हनुमान जी (Bhagavan Hanuman)',
    chhandas: 'दोहा एवं चौपाई (Doha & Chaupai)',
    source: 'Awadhi Devotional Literature',
    sourceCoordinates: 'Opening dohas, 40 chaupais and closing doha (complete)',
    sourceHref: '/scripture/ramcharitmanas/chapter/5/',
    wordMeanings: [
      { sanskrit: 'श्रीगुरु चरन सरोज रज', iast: 'śrīguru carana saroja raja', hindi: 'श्री गुरु के चरण-कमलों की पावन धूलि से', english: "With the dust of the holy Guru's lotus feet" },
      { sanskrit: 'निज मनु मुकुरु', iast: 'nija manu mukuru', hindi: 'अपने मन रूपी दर्पण को', english: "The mirror of one's own mind" },
      { sanskrit: 'सुधारि', iast: 'sudhāri', hindi: 'निर्मल व शुद्ध करके', english: 'Having cleansed and polished' },
      { sanskrit: 'बरनउँ', iast: 'baranau', hindi: 'वर्णन करता हूँ', english: 'I narrate / celebrate' },
      { sanskrit: 'रघुबर बिमल जसु', iast: 'raghubara bimala jasu', hindi: 'श्री रघुनाथ जी का निर्मल यश', english: 'The spotless glory of Sri Ramachandra' },
      { sanskrit: 'जो दायकु फल चारि', iast: 'jo dāyaku phala cāri', hindi: 'जो धर्म, अर्थ, काम और मोक्ष रूपी चार फल देने वाला है', english: 'Which bestows the four supreme fruits (Purusharthas)' },
      { sanskrit: 'बुद्धिहीन तनु जानिके', iast: 'buddhihīna tanu jānike', hindi: 'स्वयं को ज्ञान व बुद्धि से हीन जानकर', english: 'Knowing myself to be deficient in wisdom' },
      { sanskrit: 'सुमिरौं पवन-कुमार', iast: 'sumirau pavana-kumāra', hindi: 'पवनपुत्र श्री हनुमान का स्मरण करता हूँ', english: 'I meditate upon Hanuman, son of the Wind God' },
      { sanskrit: 'बल बुधि बिद्या देहु मोहिं', iast: 'bala budhi bidyā dehu mohi', hindi: 'मुझे बल, सद्बुद्धि और आत्मविद्या प्रदान कीजिए', english: 'Grant me strength, wisdom, and spiritual insight' },
      { sanskrit: 'हरहु कलेस बिकार', iast: 'harahu kalesa bikāra', hindi: 'मेरे समस्त क्लेशों और मानसिक विकारों को हर लीजिए', english: 'And dispel all my afflictions and inner impurities' },
    ],
    hindiMeaning: `दोहा 1. श्री गुरु के चरण-कमलों की धूल से अपने मन रूपी दर्पण को स्वच्छ करके मैं श्री रघुनाथ जी के निर्मल यश का वर्णन करता हूँ, जो धर्म, अर्थ, काम और मोक्ष, चारों फल देने वाला है।
दोहा 2. अपने को बुद्धिहीन जानकर मैं पवनपुत्र हनुमान का स्मरण करता हूँ। हे प्रभु, मुझे बल, बुद्धि और विद्या दीजिए और मेरे क्लेश और विकार दूर कीजिए।
1. हे हनुमान, आपकी जय हो; आप ज्ञान और गुणों के सागर हैं। हे वानरराज, आपकी जय हो; आपकी कीर्ति तीनों लोकों में फैली है।
2. आप श्री राम के दूत हैं, अतुलित बल के धाम हैं, और अंजनी-पुत्र तथा पवनसुत के नाम से जाने जाते हैं।
3. आप महावीर, पराक्रमी और वज्र जैसे अंग वाले हैं; आप दुर्बुद्धि दूर करते हैं और सद्बुद्धि वालों के साथी हैं।
4. आपका रंग सोने जैसा है, आप सुन्दर वेश में शोभित हैं, कानों में कुण्डल हैं और बाल घुँघराले हैं।
5. आपके हाथ में वज्र और ध्वजा शोभा पाते हैं और कन्धे पर मूँज का जनेऊ सजा है।
6. आप शंकर के अंश और केसरी के पुत्र हैं; आपका तेज और प्रताप महान है और सारा जगत आपकी वन्दना करता है।
7. आप विद्वान, गुणवान और अत्यन्त चतुर हैं, और श्री राम का काम करने को सदा उत्सुक रहते हैं।
8. आप प्रभु का चरित्र सुनने के रसिक हैं; राम, लक्ष्मण और सीता आपके मन में बसते हैं।
9. आपने छोटा रूप धरकर सीता जी को दर्शन दिए और विकराल रूप धरकर लंका जलाई।
10. आपने भयंकर रूप धरकर राक्षसों का संहार किया और श्री रामचन्द्र के काम पूरे किए।
11. आपने संजीवनी बूटी लाकर लक्ष्मण को जीवित किया, तो श्री रघुवीर ने प्रसन्न होकर आपको हृदय से लगा लिया।
12. श्री रघुनाथ ने आपकी बहुत प्रशंसा की और कहा कि तुम मुझे भरत के समान प्रिय भाई हो।
13. 'हज़ार मुखों वाले शेषनाग तुम्हारा यश गाते हैं', ऐसा कहकर लक्ष्मीपति श्री राम ने आपको गले लगा लिया।
14. सनक आदि ऋषि, ब्रह्मा आदि देवता, मुनिश्रेष्ठ, नारद, सरस्वती और शेषनाग भी आपका गुणगान करते हैं।
15. यम, कुबेर और दिशाओं के रक्षक जहाँ आपका यश पूरा नहीं कह पाते, वहाँ कवि और विद्वान उसे कैसे कह सकते हैं।
16. आपने सुग्रीव पर उपकार किया; उन्हें श्री राम से मिलाया और राजपद दिलाया।
17. विभीषण ने आपकी सलाह मानी और वे लंका के राजा बने, यह सारा संसार जानता है।
18. सहस्र युग योजन की दूरी पर स्थित सूर्य को आपने मीठा फल समझकर निगल लिया।
19. प्रभु की अँगूठी मुँह में रखकर आपने समुद्र लाँघ लिया, इसमें कोई आश्चर्य नहीं।
20. संसार में जितने भी कठिन काम हैं, वे सब आपकी कृपा से सरल हो जाते हैं।
21. आप श्री राम के द्वार के रखवाले हैं; आपकी आज्ञा के बिना वहाँ कोई प्रवेश नहीं कर सकता।
22. आपकी शरण में आने वाला सब सुख पाता है; जब आप रक्षक हैं तो किसी का डर नहीं।
23. अपना तेज आप ही सँभाल सकते हैं; आपकी एक हुंकार से तीनों लोक काँप उठते हैं।
24. जहाँ महावीर हनुमान का नाम सुनाया जाता है, वहाँ भूत-पिशाच पास नहीं आते।
25. वीर हनुमान का निरन्तर जप करने से रोग नष्ट होते हैं और सारी पीड़ा दूर होती है।
26. जो मन, कर्म और वचन से हनुमान जी का ध्यान करता है, उसे वे संकट से छुड़ा लेते हैं।
27. तपस्वी राजा श्री राम सबसे श्रेष्ठ हैं, और उनके सब काम आपने ही सँवारे।
28. जो कोई और कोई भी मनोरथ लेकर आता है, वह जीवन का अपार फल पाता है।
29. चारों युगों में आपका प्रताप है; आपकी प्रसिद्धि से सारा जगत प्रकाशित है।
30. आप साधु-सन्तों के रक्षक, राक्षसों का नाश करने वाले और श्री राम के दुलारे हैं।
31. माता जानकी ने आपको यह वर दिया है कि आप आठ सिद्धियाँ और नौ निधियाँ दे सकते हैं।
32. आपके पास राम-नाम रूपी रसायन है; आप सदा श्री रघुनाथ के दास बने रहें।
33. आपका भजन करके मनुष्य श्री राम को पाता है और जन्म-जन्म के दुख भूल जाता है।
34. अन्त समय में वह श्री राम के धाम जाता है, और जहाँ भी जन्म ले, हरि-भक्त कहलाता है।
35. दूसरे देवताओं को मन में न लाकर भी, केवल हनुमान जी की सेवा से सब सुख मिल जाते हैं।
36. जो बलवान वीर हनुमान का स्मरण करता है, उसके संकट कट जाते हैं और सब पीड़ा मिट जाती है।
37. हे स्वामी हनुमान, आपकी जय हो, जय हो, जय हो; गुरुदेव की तरह मुझ पर कृपा कीजिए।
38. जो कोई इसका सौ बार पाठ करता है, वह बन्धनों से छूट जाता है और महान सुख पाता है।
39. जो यह हनुमान चालीसा पढ़ता है, उसे सिद्धि मिलती है; इसके साक्षी स्वयं गौरीपति शंकर हैं।
40. तुलसीदास सदा हरि के सेवक हैं; हे नाथ, मेरे हृदय में निवास कीजिए।
अन्तिम दोहा. हे पवनपुत्र, संकट हरने वाले, मंगल की मूर्ति, देवताओं के राजा, आप राम, लक्ष्मण और सीता सहित मेरे हृदय में बसिए।`,
    englishMeaning: `Doha 1. Cleaning the mirror of my mind with the dust of my Guru's lotus feet, I sing the spotless glory of Raghuvara, which gives the four fruits of life: dharma, wealth, desire fulfilled and liberation.
Doha 2. Knowing myself to be without wisdom, I call to mind the son of the Wind. Give me strength, understanding and knowledge, and take away my troubles and faults.
1. Victory to Hanuman, ocean of wisdom and virtue. Victory to the lord of the monkeys, whose fame lights up the three worlds.
2. You are Rama's messenger, home of matchless strength, known as Anjani's son and the son of the Wind.
3. Great hero, mighty, with a body strong as a thunderbolt, you drive away bad thinking and stand beside those whose thinking is good.
4. Golden in colour, handsomely dressed, with earrings and curly hair.
5. In your hands shine the thunderbolt and the banner; a sacred thread of munja grass adorns your shoulder.
6. Born of Shankara's grace, son of Kesari, your radiance and might are great, and the whole world honours you.
7. Learned, virtuous and very wise, you are always eager to do Rama's work.
8. You delight in hearing the Lord's story; Rama, Lakshmana and Sita live in your heart.
9. Taking a tiny form you showed yourself to Sita; taking a fearsome form you set Lanka ablaze.
10. Taking a terrible form you destroyed the demons and accomplished Ramachandra's tasks.
11. You brought the life-giving herb and revived Lakshmana, and Raghuvira, overjoyed, held you to his heart.
12. Raghupati praised you greatly: 'You are as dear to me as my brother Bharata.'
13. 'The thousand-mouthed serpent sings your glory,' said the Lord of Lakshmi, and embraced you.
14. Sanaka and the sages, Brahma and the gods, the great munis, Narada, Sarasvati and the king of serpents all sing your praise.
15. Where Yama, Kubera and the guardians of the directions cannot tell it all, how can poets and scholars?
16. You did Sugriva a great service: you brought him to Rama and gave him back his throne.
17. Vibhishana took your counsel and became king of Lanka, as the whole world knows.
18. The sun, thousands of yojanas away, you swallowed, taking it for a sweet fruit.
19. With the Lord's ring in your mouth you leapt across the ocean; no wonder in that.
20. Every hard task in the world becomes easy by your grace.
21. You guard Rama's door; no one enters without your leave.
22. Whoever takes refuge in you finds every joy; with you as protector there is nothing to fear.
23. Only you can contain your own power; the three worlds tremble at your roar.
24. Ghosts and evil spirits come nowhere near when the great hero's name is spoken.
25. Disease is destroyed and all pain removed by constantly repeating the name of brave Hanuman.
26. Hanuman frees from trouble whoever holds him in mind, deed and word.
27. Rama, the ascetic king, is above all, and it was you who carried out all his work.
28. Whoever comes to you with any other wish receives the boundless fruit of life.
29. Your glory shines through all four ages; your fame lights up the world.
30. You protect the holy and the good, destroy the demons, and are Rama's beloved.
31. You give the eight powers and nine treasures; this boon was granted to you by Mother Janaki.
32. You hold the elixir of Rama's name; may you always remain Raghupati's servant.
33. By worshipping you one reaches Rama and forgets the sorrows of many lives.
34. At the end one goes to Raghuvara's abode, and wherever one is born is known as Hari's devotee.
35. Even without holding any other god in mind, serving Hanuman brings every happiness.
36. Troubles are cut away and all pain ends for whoever remembers mighty, heroic Hanuman.
37. Victory, victory, victory to Lord Hanuman: be gracious to me as my Guru is.
38. Whoever recites this a hundred times is freed from bondage and finds great joy.
39. Whoever reads this Hanuman Chalisa gains perfection; Shiva, Lord of Gauri, is witness.
40. Tulsidas is forever Hari's servant: Lord, make your home in my heart.
Closing doha. Son of the Wind, remover of troubles, embodiment of blessing, king of the gods: dwell in my heart with Rama, Lakshmana and Sita.`,
    significance: 'The supreme hymn of devotion, unshakeable courage, and dedicated service. Goswami Tulsidas demonstrates that surrender to divine dharma removes inner fear, despair, and obstacles.',
    significanceHi: 'हनुमान चालीसा भक्ति, निष्ठा और आत्म-संयम का परम स्तोत्र है। तुलसीदास जी ने इसमें दर्शाया है कि अहंकार-रहित सेवा और राम-स्मरण से असंभव कार्य भी सुगम हो जाते हैं।',
    faqs: [
      {
        question: 'What are the four fruits (फल चारि) mentioned in the opening doha of Hanuman Chalisa?',
        answer: 'The four fruits are the classical Purusharthas: Dharma (righteous duty), Artha (honest prosperity), Kama (wholesome desires), and Moksha (spiritual liberation).',
      },
      {
        question: 'Who composed the Hanuman Chalisa and in what language?',
        answer: 'Goswami Tulsidas composed it in the 16th century CE in the Awadhi language (a literary dialect of Hindi).',
      },
    ],
  },
  {
    id: 'aditya-hridaya-stotra',
    slug: 'aditya-hridaya-stotra',
    title: 'Aditya Hridaya Stotra',
    titleHi: 'आदित्यहृदयस्तोत्रम्',
    sanskrit: `ततो युद्धपरिश्रान्तं समरे चिन्तया स्थितम् ।
रावणं चाग्रतो दृष्ट्वा युद्धाय समुपस्थितम् ॥ 1 ॥
दैवतैश्च समागम्य द्रष्टुमभ्यागतो रणम् ।
उपगम्याब्रवीद् राममगस्त्यो भगवांस्तदा ॥ 2 ॥
राम राम महाबाहो शृणु गुह्यं सनातनम् ।
येन सर्वानरीन् वत्स समरे विजयिष्यसे ॥ 3 ॥
आदित्यहृदयं पुण्यं सर्वशत्रुविनाशनम् ।
जयावहं जपं नित्यमक्षयं परमं शिवम् ॥ 4 ॥
सर्वमङ्गलमाङ्गल्यं सर्वपापप्रणाशनम् ।
चिन्ताशोकप्रशमनमायुर्वर्धनमुत्तमम् ॥ 5 ॥
रश्मिमन्तं समुद्यन्तं देवासुरनमस्कृतम् ।
पूजयस्व विवस्वन्तं भास्करं भुवनेश्वरम् ॥ 6 ॥
सर्वदेवात्मको ह्येष तेजस्वी रश्मिभावनः ।
एष देवासुरगणाल्ँ लोकान् पाति गभस्तिभिः ॥ 7 ॥
एष ब्रह्मा च विष्णुश्च शिवः स्कन्दः प्रजापतिः ।
महेन्द्रो धनदः कालो यमः सोमो ह्यपां पतिः ॥ 8 ॥
पितरो वसवः साध्या अश्विनौ मरुतो मनुः ।
वायुर्वह्निः प्रजाः प्राण ऋतुकर्ता प्रभाकरः ॥ 9 ॥
आदित्यः सविता सूर्यः खगः पूषा गभस्तिमान् ।
सुवर्णसदृशो भानुर्हिरण्यरेता दिवाकरः ॥ 10 ॥
हरिदश्वः सहस्रार्चिः सप्तसप्तिर्मरीचिमान् ।
तिमिरोन्मथनः शम्भुस्त्वष्टा मार्तण्डकोऽंशुमान् ॥ 11 ॥
हिरण्यगर्भः शिशिरस्तपनोऽहस्करो रविः ।
अग्निगर्भोऽदितेः पुत्रः शङ्खः शिशिरनाशनः ॥ 12 ॥
व्योमनाथस्तमोभेदी ऋग्यजुःसामपारगः ।
घनवृष्टिरपां मित्रो विन्ध्यवीथीप्लवङ्गमः ॥ 13 ॥
आतपी मण्डली मृत्युः पिङ्गलः सर्वतापनः ।
कविर्विश्वो महातेजा रक्तः सर्वभवोद्भवः ॥ 14 ॥
नक्षत्रग्रहताराणामधिपो विश्वभावनः ।
तेजसामपि तेजस्वी द्वादशात्मन् नमोऽस्तु ते ॥ 15 ॥
नमः पूर्वाय गिरये पश्चिमायाद्रये नमः ।
ज्योतिर्गणानां पतये दिनाधिपतये नमः ॥ 16 ॥
जयाय जयभद्राय हर्यश्वाय नमो नमः ।
नमो नमः सहस्रांशो आदित्याय नमो नमः ॥ 17 ॥
नम उग्राय वीराय सारङ्गाय नमो नमः ।
नमः पद्मप्रबोधाय प्रचण्डाय नमोऽस्तु ते ॥ 18 ॥
ब्रह्मेशानाच्युतेशाय सूरायादित्यवर्चसे ।
भास्वते सर्वभक्षाय रौद्राय वपुषे नमः ॥ 19 ॥
तमोघ्नाय हिमघ्नाय शत्रुघ्नायामितात्मने ।
कृतघ्नघ्नाय देवाय ज्योतिषां पतये नमः ॥ 20 ॥
तप्तचामीकराभाय हरये विश्वकर्मणे ।
नमस्तमोऽभिनिघ्नाय रुचये लोकसाक्षिणे ॥ 21 ॥
नाशयत्येष वै भूतं तमेव सृजति प्रभुः ।
पायत्येष तपत्येष वर्षत्येष गभस्तिभिः ॥ 22 ॥
एष सुप्तेषु जागर्ति भूतेषु परिनिष्ठितः ।
एष चैवाग्निहोत्रं च फलं चैवाग्निहोत्रिणाम् ॥ 23 ॥
देवाश्च क्रतवश्चैव क्रतूनां फलमेव च ।
यानि कृत्यानि लोकेषु सर्वेषु परमप्रभुः ॥ 24 ॥
एनमापत्सु कृच्छ्रेषु कान्तारेषु भयेषु च ।
कीर्तयन् पुरुषः कश्चिन्नावसीदति राघव ॥ 25 ॥
पूजयस्वैनमेकाग्रो देवदेवं जगत्पतिम् ।
एतत् त्रिगुणितं जप्त्वा युद्धेषु विजयिष्यति ॥ 26 ॥
अस्मिन् क्षणे महाबाहो रावणं त्वं जहिष्यसि ।
एवमुक्त्वा ततोऽगस्त्यो जगाम स यथागतम् ॥ 27 ॥
एतच्छ्रुत्वा महातेजा नष्टशोकोऽभवत् तदा ।
धारयामास सुप्रीतो राघवः प्रयतात्मवान् ॥ 28 ॥
आदित्यं प्रेक्ष्य जप्त्वेदं परं हर्षमवाप्तवान् ।
त्रिराचम्य शुचिर्भूत्वा धनुरादाय वीर्यवान् ॥ 29 ॥
रावणं प्रेक्ष्य हृष्टात्मा जयार्थं समुपागमत् ।
सर्वयत्नेन महता वृतस्तस्य वधेऽभवत् ॥ 30 ॥
अथ रविरवदन्निरीक्ष्य रामं मुदितमनाः परमं प्रहृष्यमाणः ।
निशिचरपतिसङ्क्षयं विदित्वा सुरगणमध्यगतो वचस्त्वरेति ॥ 31 ॥`,
    transliteration: `tato yuddhapariśrāntaṃ samare cintayā sthitam |
rāvaṇaṃ cāgrato dṛṣṭvā yuddhāya samupasthitam || 1 ||
daivataiśca samāgamya draṣṭumabhyāgato raṇam |
upagamyābravīd rāmamagastyo bhagavāṃstadā || 2 ||
rāma rāma mahābāho śṛṇu guhyaṃ sanātanam |
yena sarvānarīn vatsa samare vijayiṣyase || 3 ||
ādityahṛdayaṃ puṇyaṃ sarvaśatruvināśanam |
jayāvahaṃ japaṃ nityamakṣayaṃ paramaṃ śivam || 4 ||
sarvamaṅgalamāṅgalyaṃ sarvapāpapraṇāśanam |
cintāśokapraśamanamāyurvardhanamuttamam || 5 ||
raśmimantaṃ samudyantaṃ devāsuranamaskṛtam |
pūjayasva vivasvantaṃ bhāskaraṃ bhuvaneśvaram || 6 ||
sarvadevātmako hyeṣa tejasvī raśmibhāvanaḥ |
eṣa devāsuragaṇālm̐ lokān pāti gabhastibhiḥ || 7 ||
eṣa brahmā ca viṣṇuśca śivaḥ skandaḥ prajāpatiḥ |
mahendro dhanadaḥ kālo yamaḥ somo hyapāṃ patiḥ || 8 ||
pitaro vasavaḥ sādhyā aśvinau maruto manuḥ |
vāyurvahniḥ prajāḥ prāṇa ṛtukartā prabhākaraḥ || 9 ||
ādityaḥ savitā sūryaḥ khagaḥ pūṣā gabhastimān |
suvarṇasadṛśo bhānurhiraṇyaretā divākaraḥ || 10 ||
haridaśvaḥ sahasrārciḥ saptasaptirmarīcimān |
timironmathanaḥ śambhustvaṣṭā mārtaṇḍako'ṃśumān || 11 ||
hiraṇyagarbhaḥ śiśirastapano'haskaro raviḥ |
agnigarbho'diteḥ putraḥ śaṅkhaḥ śiśiranāśanaḥ || 12 ||
vyomanāthastamobhedī ṛgyajuḥsāmapāragaḥ |
ghanavṛṣṭirapāṃ mitro vindhyavīthīplavaṅgamaḥ || 13 ||
ātapī maṇḍalī mṛtyuḥ piṅgalaḥ sarvatāpanaḥ |
kavirviśvo mahātejā raktaḥ sarvabhavodbhavaḥ || 14 ||
nakṣatragrahatārāṇāmadhipo viśvabhāvanaḥ |
tejasāmapi tejasvī dvādaśātman namo'stu te || 15 ||
namaḥ pūrvāya giraye paścimāyādraye namaḥ |
jyotirgaṇānāṃ pataye dinādhipataye namaḥ || 16 ||
jayāya jayabhadrāya haryaśvāya namo namaḥ |
namo namaḥ sahasrāṃśo ādityāya namo namaḥ || 17 ||
nama ugrāya vīrāya sāraṅgāya namo namaḥ |
namaḥ padmaprabodhāya pracaṇḍāya namo'stu te || 18 ||
brahmeśānācyuteśāya sūrāyādityavarcase |
bhāsvate sarvabhakṣāya raudrāya vapuṣe namaḥ || 19 ||
tamoghnāya himaghnāya śatrughnāyāmitātmane |
kṛtaghnaghnāya devāya jyotiṣāṃ pataye namaḥ || 20 ||
taptacāmīkarābhāya haraye viśvakarmaṇe |
namastamo'bhinighnāya rucaye lokasākṣiṇe || 21 ||
nāśayatyeṣa vai bhūtaṃ tameva sṛjati prabhuḥ |
pāyatyeṣa tapatyeṣa varṣatyeṣa gabhastibhiḥ || 22 ||
eṣa supteṣu jāgarti bhūteṣu pariniṣṭhitaḥ |
eṣa caivāgnihotraṃ ca phalaṃ caivāgnihotriṇām || 23 ||
devāśca kratavaścaiva kratūnāṃ phalameva ca |
yāni kṛtyāni lokeṣu sarveṣu paramaprabhuḥ || 24 ||
enamāpatsu kṛcchreṣu kāntāreṣu bhayeṣu ca |
kīrtayan puruṣaḥ kaścinnāvasīdati rāghava || 25 ||
pūjayasvainamekāgro devadevaṃ jagatpatim |
etat triguṇitaṃ japtvā yuddheṣu vijayiṣyati || 26 ||
asmin kṣaṇe mahābāho rāvaṇaṃ tvaṃ jahiṣyasi |
evamuktvā tato'gastyo jagāma sa yathāgatam || 27 ||
etacchrutvā mahātejā naṣṭaśoko'bhavat tadā |
dhārayāmāsa suprīto rāghavaḥ prayatātmavān || 28 ||
ādityaṃ prekṣya japtvedaṃ paraṃ harṣamavāptavān |
trirācamya śucirbhūtvā dhanurādāya vīryavān || 29 ||
rāvaṇaṃ prekṣya hṛṣṭātmā jayārthaṃ samupāgamat |
sarvayatnena mahatā vṛtastasya vadhe'bhavat || 30 ||
atha raviravadannirīkṣya rāmaṃ muditamanāḥ paramaṃ prahṛṣyamāṇaḥ |
niśicarapatisaṅkṣayaṃ viditvā suragaṇamadhyagato vacastvareti || 31 ||`,
    category: 'stotra',
    categoryLabel: 'Ramayana Solar Hymn',
    categoryLabelHi: 'रामायण सौर स्तोत्र',
    rishi: 'अगस्त्य ऋषि (Sage Agastya)',
    devata: 'भगवान् सूर्य (Bhagavan Surya / The Supreme Sun)',
    chhandas: 'अनुष्टुप् (Anuṣṭubh)',
    source: 'Valmiki Ramayana',
    sourceCoordinates: 'Valmiki Ramayana, Yuddha Kanda, Sarga 105 (verses 1–31, complete)',
    sourceHref: '/scripture/ramayana/',
    wordMeanings: [
      { sanskrit: 'युद्धपरिश्रान्तम्', iast: 'yuddhaparāśrāntam', hindi: 'युद्ध से थके हुए', english: 'Exhausted by relentless combat' },
      { sanskrit: 'समरे चिन्तया स्थितम्', iast: 'samare cintayā sthitam', hindi: 'रणभूमि में चिन्ता में स्थित', english: 'Standing in contemplative thought on the battlefield' },
      { sanskrit: 'रावणं चाग्रतो दृष्ट्वा', iast: 'rāvaṇaṃ cāgrato dṛṣṭvā', hindi: 'रावण को सामने उपस्थित देखकर', english: 'Seeing Ravana advanced in front for battle' },
      { sanskrit: 'अगस्त्यो भगवान् ऋषिः', iast: 'agastyo bhagavān ṛṣiḥ', hindi: 'भगवान् महर्षि अगस्त्य', english: 'The venerable sage Agastya' },
      { sanskrit: 'शृणु गुह्यं सनातनम्', iast: 'śṛṇu guhyaṃ sanātanam', hindi: 'उस सनातन गोपनीय रहस्य को सुनो', english: 'Hear this eternal and sacred secret' },
      { sanskrit: 'येन समरे विजयिष्यसि', iast: 'yena samare vijayiṣyasi', hindi: 'जिससे तुम युद्ध में समस्त शत्रुओं पर विजय पाओगे', english: 'By which you shall conquer all adversaries in battle' },
      { sanskrit: 'आदित्यहृदयं पुण्यं', iast: 'ādityahṛdayaṃ puṇyam', hindi: 'परम पवित्र आदित्यहृदय स्तोत्र', english: 'The auspicious Aditya Hridaya hymn' },
      { sanskrit: 'सर्वशत्रुविनाशनम्', iast: 'sarvaśatruvināśanam', hindi: 'समस्त शत्रुओं का नाश करने वाला', english: 'Destroyer of all external and internal foes' },
      { sanskrit: 'जयावहं जपेन्नित्यम्', iast: 'jayāvahaṃ japennityam', hindi: 'सदा विजय दिलाने वाला, नित्य जप करने योग्य', english: 'Conferring victory, to be chanted daily' },
      { sanskrit: 'अक्षय्यं परमं शिवम्', iast: 'akṣayyaṃ paramaṃ śivam', hindi: 'अक्षय और परम कल्याणकारी', english: 'Imperishable and supremely auspicious' },
    ],
    hindiMeaning: `1. युद्ध से थककर रणभूमि में चिन्ता में डूबे खड़े श्री राम ने देखा कि रावण युद्ध के लिए सामने आ खड़ा है।
2. तब देवताओं के साथ युद्ध देखने आए भगवान अगस्त्य ऋषि श्री राम के पास आकर बोले।
3. हे महाबाहु राम, यह सनातन रहस्य सुनो, जिससे हे वत्स, तुम युद्ध में सब शत्रुओं पर विजय पाओगे।
4. यह पवित्र आदित्यहृदय सब शत्रुओं का नाश करने वाला, विजय दिलाने वाला, अक्षय और परम कल्याणकारी है; इसका नित्य जप करना चाहिए।
5. यह सब मंगलों में मंगल है, सब पापों का नाश करता है, चिन्ता और शोक को शान्त करता है और आयु बढ़ाने वाला उत्तम स्तोत्र है।
6. किरणों से युक्त, उदय होते हुए, देवताओं और असुरों द्वारा नमस्कृत, प्रकाश फैलाने वाले, लोकों के स्वामी विवस्वान् सूर्य की पूजा करो।
7. ये सब देवताओं के स्वरूप हैं, तेजस्वी हैं और किरणों से सबको जीवन देते हैं; ये अपनी किरणों से देवों, असुरों और सब लोकों की रक्षा करते हैं।
8. यही ब्रह्मा, विष्णु, शिव, स्कन्द और प्रजापति हैं; यही इन्द्र, कुबेर, काल, यम, चन्द्रमा और जल के स्वामी वरुण हैं।
9. यही पितर, वसु, साध्य, दोनों अश्विनीकुमार, मरुद्गण, मनु, वायु और अग्नि हैं; यही प्रजा के प्राण, ऋतुओं को बनाने वाले और प्रकाश के स्रोत हैं।
10. ये आदित्य, सविता, सूर्य, आकाश में चलने वाले, पूषा, किरणों वाले, सोने जैसे चमकने वाले भानु, हिरण्यरेता और दिन करने वाले दिवाकर हैं।
11. ये हरे घोड़ों वाले, हज़ार किरणों वाले, सात घोड़ों वाले, किरणमाली, अन्धकार का नाश करने वाले, कल्याणकारी, त्वष्टा, मार्तण्ड और अंशुमान् हैं।
12. ये हिरण्यगर्भ, शीतल, तपाने वाले, प्रकाश करने वाले रवि, अग्नि को भीतर धारण करने वाले, अदिति के पुत्र, शंख जैसे उज्ज्वल और ठण्ड का नाश करने वाले हैं।
13. ये आकाश के स्वामी, अन्धकार को चीरने वाले, ऋग्, यजुः और साम के पारंगत, घनी वर्षा कराने वाले, जल के मित्र और विन्ध्य के मार्ग पर तेज़ी से चलने वाले हैं।
14. ये ताप देने वाले, मण्डल वाले, मृत्यु रूप, पिंगल वर्ण वाले, सबको तपाने वाले, कवि, विश्वरूप, महातेजस्वी, लाल रंग वाले और सबकी उत्पत्ति के कारण हैं।
15. नक्षत्र, ग्रह और तारों के स्वामी, विश्व को उत्पन्न करने वाले, तेजस्वियों में भी तेजस्वी, बारह रूपों वाले आदित्य, आपको नमस्कार है।
16. पूर्व के उदयगिरि और पश्चिम के अस्ताचल रूप आपको नमस्कार; ज्योतिर्गणों के स्वामी और दिन के अधिपति को नमस्कार।
17. विजय देने वाले, विजय से कल्याण करने वाले, हरे घोड़ों वाले को बार-बार नमस्कार; हज़ार किरणों वाले आदित्य को बार-बार नमस्कार।
18. उग्र, वीर और तीव्र गति वाले को बार-बार नमस्कार; कमल को खिलाने वाले, प्रचण्ड तेज वाले आपको नमस्कार है।
19. ब्रह्मा, शिव और विष्णु के भी स्वामी, आदित्य के तेज वाले सूर्य, प्रकाशमान, सबको अपने में लीन करने वाले, रौद्र रूप वाले को नमस्कार।
20. अन्धकार, हिम और शत्रुओं का नाश करने वाले, अपरिमित स्वरूप वाले, कृतघ्नों को दण्ड देने वाले देव, ज्योतियों के स्वामी को नमस्कार।
21. तपे हुए सोने जैसी आभा वाले, हरि रूप, विश्व के रचयिता, अन्धकार को मिटाने वाले, कान्तिमान, लोक के साक्षी को नमस्कार।
22. यही प्रभु सब प्राणियों का नाश करते हैं और उन्हें फिर रचते हैं; यही अपनी किरणों से पालते, तपाते और बरसाते हैं।
23. यह सब प्राणियों में स्थित होकर उनके सोते समय भी जागते रहते हैं; यही अग्निहोत्र हैं और अग्निहोत्र करने वालों का फल भी।
24. देवता, यज्ञ और यज्ञों का फल, और सब लोकों में जितने भी कर्म हैं, उन सबके परम स्वामी यही हैं।
25. हे राघव, विपत्ति में, कठिनाई में, दुर्गम वन में और भय के समय इनका कीर्तन करने वाला कोई भी मनुष्य दुखी नहीं होता।
26. एकाग्र होकर देवों के देव, जगत के स्वामी इन सूर्य की पूजा करो; इसका तीन बार जप करके तुम युद्ध में विजयी होगे।
27. हे महाबाहु, इसी क्षण तुम रावण का वध करोगे। ऐसा कहकर अगस्त्य जैसे आए थे वैसे ही चले गए।
28. यह सुनकर महातेजस्वी राघव का शोक दूर हो गया; प्रसन्न और संयत मन से उन्होंने इसे धारण किया।
29. सूर्य की ओर देखकर और इसका जप करके उन्हें परम हर्ष हुआ। तीन बार आचमन करके, शुद्ध होकर, उन पराक्रमी ने धनुष उठाया।
30. रावण को देखकर प्रसन्न मन से वे विजय के लिए आगे बढ़े, और पूरे प्रयत्न से उसके वध में लग गए।
31. तब देवताओं के बीच स्थित सूर्य ने, राक्षसराज का अन्त निकट जानकर, प्रसन्न और अत्यन्त हर्षित मन से राम की ओर देखकर कहा, 'शीघ्रता करो'।`,
    englishMeaning: `1. Rama stood on the battlefield, worn out by the fighting and lost in thought, and saw Ravana before him, ready to fight.
2. Then the sage Agastya, who had come with the gods to watch the battle, approached Rama and spoke.
3. Rama, mighty-armed Rama, hear this eternal secret, by which, my son, you will conquer all your enemies in battle.
4. This holy Aditya Hridaya destroys every enemy, brings victory, never fails and is supremely auspicious. It should be recited every day.
5. It is the blessing of all blessings, destroys all sin, calms worry and grief, and lengthens life: a hymn of the highest kind.
6. Worship Vivasvan, the sun, crowned with rays, rising, honoured by gods and demons, the maker of light, lord of the worlds.
7. He holds all the gods within him; radiant, he sustains all with his rays. With his rays he protects the gods, the demons and all the worlds.
8. He is Brahma and Vishnu, Shiva, Skanda and Prajapati; he is great Indra, Kubera, Time, Yama, the moon and Varuna, lord of the waters.
9. He is the ancestors, the Vasus, the Sadhyas, the two Ashvins, the Maruts and Manu; the wind and fire; the breath of all creatures, maker of the seasons, source of light.
10. He is Aditya, Savitar, Surya, the sky-traveller, Pushan, the rayed one, golden-hued Bhanu, Hiranyareta, the maker of day.
11. Drawn by green horses, thousand-rayed, seven-horsed, full of light, destroyer of darkness, source of blessing, Tvashtar, Martanda, the radiant.
12. He is Hiranyagarbha, the cool and the burning, the light-maker Ravi, who holds fire within, Aditi's son, bright as a conch, destroyer of cold.
13. Lord of the sky, piercer of darkness, master of the Rig, Yajur and Sama Vedas, bringer of heavy rain, friend of the waters, swift on the path over the Vindhyas.
14. He gives heat, he is the orb, he is death, tawny, scorching all, the seer, the universe, of great brilliance, red, the origin of all that comes to be.
15. Lord of the stars, planets and constellations, creator of the universe, brightest of the bright: salutations to you of twelve forms.
16. Salutations to the eastern mountain and to the western mountain; salutations to the lord of the hosts of light, the lord of the day.
17. Salutations again and again to the giver of victory, to the blessing of victory, to the green-horsed one; salutations again and again to the thousand-rayed Aditya.
18. Salutations again and again to the fierce, the hero, the swift; salutations to you who open the lotus, the blazing one.
19. Salutations to the lord of Brahma, Shiva and Vishnu, to Surya of solar splendour, the shining one, who consumes all, whose form is fierce.
20. Salutations to the destroyer of darkness, of frost and of enemies, of boundless being, the god who punishes the ungrateful, lord of all lights.
21. Salutations to him who shines like molten gold, who is Hari, maker of the universe, destroyer of darkness, the radiant witness of the world.
22. This lord destroys all that exists and creates it again; with his rays he nourishes, he heats and he sends rain.
23. Dwelling in all beings, he stays awake while they sleep. He is the fire offering and the fruit of those who make it.
24. The gods, the sacrifices and their fruit, and every act performed in all the worlds: he is the supreme lord of them all.
25. Raghava, no one who praises him in misfortune, in hardship, in the wilderness or in danger comes to grief.
26. Worship him with a single mind, god of gods, lord of the world. Recite this three times and you will win the battle.
27. Mighty-armed one, at this very moment you will slay Ravana. Saying this, Agastya went back the way he had come.
28. Hearing this, the radiant Raghava was freed of his grief. Glad and composed, he took it to heart.
29. Gazing at the sun and reciting it, he felt the highest joy. Sipping water three times and purifying himself, the mighty one took up his bow.
30. Seeing Ravana, his heart glad, he advanced to win, bent with all his strength on Ravana's death.
31. Then the Sun, standing among the gods, knowing the end of the lord of the night-wanderers was near, looked at Rama with a glad and joyful heart and said: 'Make haste.'`,
    significance: 'The Aditya Hridaya hymn from Valmiki Ramayana embodies the triumph of luminous cosmic energy over darkness and despair. Sage Agastya teaches that when righteous duty faces formidable odds, invoking the supreme light within dispels fatigue and guarantees righteous victory.',
    significanceHi: 'आदित्यहृदय स्तोत्र अन्धकार, निराशा और थकान पर दिव्य प्रकाश, आत्मबल और विजय का प्रतीक है। महर्षि अगस्त्य ने श्रीराम को स्मरण कराया कि सूर्य केवल खगोलीय पिण्ड नहीं, बल्कि समस्त जीवन, तेज और चेतना का शाश्वत केन्द्र है।',
    faqs: [
      {
        question: 'In which context was the Aditya Hridaya Stotra taught to Lord Rama?',
        answer: 'Sage Agastya imparted the Aditya Hridaya Stotra to Lord Sri Rama in the Yuddha Kanda of Valmiki Ramayana (Sarga 105) just before His decisive confrontation with Ravana.',
      },
      {
        question: 'What are the spiritual benefits of reciting the Aditya Hridaya Stotra?',
        answer: 'Traditionally, regular recitation bestows boundless vitality, mental clarity, freedom from anxiety and inner enemies (anger, fear, hesitation), and victory in righteous endeavors.',
      },
    ],
  },
  {
    id: 'shri-suktam',
    slug: 'shri-suktam',
    title: 'Shri Suktam',
    titleHi: 'श्रीसूक्तम्',
    sanskrit: `ॐ हिरण्यवर्णां हरिणीं सुवर्णरजतस्रजाम् ।
चन्द्रां हिरण्मयीं लक्ष्मीं जातवेदो म आवह ॥ 1 ॥
तां म आवह जातवेदो लक्ष्मीमनपगामिनीम् ।
यस्यां हिरण्यं विन्देयं गामश्वं पुरुषानहम् ॥ 2 ॥
अश्वपूर्वां रथमध्यां हस्तिनादप्रबोधिनीम् ।
श्रियं देवीमुपह्वये श्रीर्मा देवी जुषताम् ॥ 3 ॥
कांसोस्मितां हिरण्यप्राकारामार्द्रां ज्वलन्तीं तृप्तां तर्पयन्तीम् ।
पद्मेस्थितां पद्मवर्णां तामिहोपह्वये श्रियम् ॥ 4 ॥
चन्द्रां प्रभासां यशसा ज्वलन्तीं श्रियं लोके देवजुष्टामुदाराम् ।
तां पद्मिनीमीं शरणमहं प्रपद्येऽलक्ष्मीर्मे नश्यतां त्वां वृणे ॥ 5 ॥
आदित्यवर्णे तपसोऽधि जातो वनस्पतिस्तव वृक्षोऽथ बिल्वः ।
तस्य फलानि तपसा नुदन्तु मायान्तरायाश्च बाह्या अलक्ष्मीः ॥ 6 ॥
उपैतु मां देवसखः कीर्तिश्च मणिना सह ।
प्रादुर्भूतोऽस्मि राष्ट्रेऽस्मिन् कीर्तिमृद्धिं ददातु मे ॥ 7 ॥
क्षुत्पिपासामलां ज्येष्ठामलक्ष्मीं नाशयाम्यहम् ।
अभूतिमसमृद्धिं च सर्वान् निर्णुद मे गृहात् ॥ 8 ॥
गन्धद्वारां दुराधर्षां नित्यपुष्टां करीषिणीम् ।
ईश्वरीं सर्वभूतानां तामिहोपह्वये श्रियम् ॥ 9 ॥
मनसः काममाकूतिं वाचः सत्यमशीमहि ।
पशूनां रूपमन्नस्य मयि श्रीः श्रयतां यशः ॥ 10 ॥
कर्दमेन प्रजाभूता मयि सम्भव कर्दम ।
श्रियं वासय मे कुले मातरं पद्ममालिनीम् ॥ 11 ॥
आपः सृजन्तु स्निग्धानि चिक्लीत वस मे गृहे ।
नि च देवीं मातरं श्रियं वासय मे कुले ॥ 12 ॥
आर्द्रां पुष्करिणीं पुष्टिं पिङ्गलां पद्ममालिनीम् ।
चन्द्रां हिरण्मयीं लक्ष्मीं जातवेदो म आवह ॥ 13 ॥
आर्द्रां यः करिणीं यष्टिं सुवर्णां हेममालिनीम् ।
सूर्यां हिरण्मयीं लक्ष्मीं जातवेदो म आवह ॥ 14 ॥
तां म आवह जातवेदो लक्ष्मीमनपगामिनीम् ।
यस्यां हिरण्यं प्रभूतं गावो दास्योऽश्वान्विन्देयं पुरुषानहम् ॥ 15 ॥
यः शुचिः प्रयतो भूत्वा जुहुयादाज्यमन्वहम् ।
सूक्तं पञ्चदशर्चं च श्रीकामः सततं जपेत् ॥ 16 ॥`,
    transliteration: `oṃ hiraṇyavarṇāṃ hariṇīṃ suvarṇarajatasrajām |
candrāṃ hiraṇmayīṃ lakṣmīṃ jātavedo ma āvaha || 1 ||
tāṃ ma āvaha jātavedo lakṣmīmanapagāminīm |
yasyāṃ hiraṇyaṃ vindeyaṃ gāmaśvaṃ puruṣānaham || 2 ||
aśvapūrvāṃ rathamadhyāṃ hastinādaprabodhinīm |
śriyaṃ devīmupahvaye śrīrmā devī juṣatām || 3 ||
kāṃsosmitāṃ hiraṇyaprākārāmārdrāṃ jvalantīṃ tṛptāṃ tarpayantīm |
padmesthitāṃ padmavarṇāṃ tāmihopahvaye śriyam || 4 ||
candrāṃ prabhāsāṃ yaśasā jvalantīṃ śriyaṃ loke devajuṣṭāmudārām |
tāṃ padminīmīṃ śaraṇamahaṃ prapadye'lakṣmīrme naśyatāṃ tvāṃ vṛṇe || 5 ||
ādityavarṇe tapaso'dhi jāto vanaspatistava vṛkṣo'tha bilvaḥ |
tasya phalāni tapasā nudantu māyāntarāyāśca bāhyā alakṣmīḥ || 6 ||
upaitu māṃ devasakhaḥ kīrtiśca maṇinā saha |
prādurbhūto'smi rāṣṭre'smin kīrtimṛddhiṃ dadātu me || 7 ||
kṣutpipāsāmalāṃ jyeṣṭhāmalakṣmīṃ nāśayāmyaham |
abhūtimasamṛddhiṃ ca sarvān nirṇuda me gṛhāt || 8 ||
gandhadvārāṃ durādharṣāṃ nityapuṣṭāṃ karīṣiṇīm |
īśvarīṃ sarvabhūtānāṃ tāmihopahvaye śriyam || 9 ||
manasaḥ kāmamākūtiṃ vācaḥ satyamaśīmahi |
paśūnāṃ rūpamannasya mayi śrīḥ śrayatāṃ yaśaḥ || 10 ||
kardamena prajābhūtā mayi sambhava kardama |
śriyaṃ vāsaya me kule mātaraṃ padmamālinīm || 11 ||
āpaḥ sṛjantu snigdhāni ciklīta vasa me gṛhe |
ni ca devīṃ mātaraṃ śriyaṃ vāsaya me kule || 12 ||
ārdrāṃ puṣkariṇīṃ puṣṭiṃ piṅgalāṃ padmamālinīm |
candrāṃ hiraṇmayīṃ lakṣmīṃ jātavedo ma āvaha || 13 ||
ārdrāṃ yaḥ kariṇīṃ yaṣṭiṃ suvarṇāṃ hemamālinīm |
sūryāṃ hiraṇmayīṃ lakṣmīṃ jātavedo ma āvaha || 14 ||
tāṃ ma āvaha jātavedo lakṣmīmanapagāminīm |
yasyāṃ hiraṇyaṃ prabhūtaṃ gāvo dāsyo'śvānvindeyaṃ puruṣānaham || 15 ||
yaḥ śuciḥ prayato bhūtvā juhuyādājyamanvaham |
sūktaṃ pañcadaśarcaṃ ca śrīkāmaḥ satataṃ japet || 16 ||`,
    category: 'vedic',
    categoryLabel: 'Rigvedic Khila Hymn',
    categoryLabelHi: 'ऋग्वैदिक खिल सूक्त',
    rishi: 'आनन्द, कर्दम, चिक्लीत (Ananda, Kardama, Chiklita)',
    devata: 'श्री महालक्ष्मी एवं जातवेदा अग्नि (Devi Mahalakshmi & Agni)',
    chhandas: 'अनुष्टुप् (Anuṣṭubh)',
    source: 'Rigveda Khilani',
    sourceCoordinates: 'Rigveda Khila Sukta, Verses 1–15 with phala-shruti (complete)',
    sourceHref: '/scripture/rigveda/',
    wordMeanings: [
      { sanskrit: 'हिरण्यवर्णां', iast: 'hiraṇyavarṇāṃ', hindi: 'सुवर्ण जैसे दैदीप्यमान कान्ति वाली', english: 'Of golden, luminous complexion' },
      { sanskrit: 'हरिणीं', iast: 'hariṇīṃ', hindi: 'मृग के समान मनोहर व कृपाशीला', english: 'Gentle, graceful, and illuminating' },
      { sanskrit: 'सुवर्णरजतस्रजाम्', iast: 'suvarṇarajatasrajām', hindi: 'स्वर्ण और रजत की मालाओं से अलंकृत', english: 'Adorned with garlands of gold and silver' },
      { sanskrit: 'चन्द्रां हिरण्मयीं', iast: 'candrāṃ hiraṇmayīm', hindi: 'चन्द्रमा के समान शीतल व ज्योतिर्मयी', english: 'Delightful like the moon and radiant like gold' },
      { sanskrit: 'जातवेदो म आवह', iast: 'jātavedo ma āvaha', hindi: 'हे सर्वज्ञ अग्निदेव! मेरे लिए आह्वान कर लाओ', english: 'O all-knowing Agni, invoke Her for me' },
      { sanskrit: 'अनपगामिनीम्', iast: 'anapagāminīm', hindi: 'सदा स्थिर रहने वाली, कभी न छूटने वाली', english: 'Never-departing, steadfastly abiding' },
      { sanskrit: 'हस्तिनादप्रबोधिनीम्', iast: 'hastinādaprabodhinīm', hindi: 'हाथियों की गर्जना से प्रबोधिता', english: 'Awakened by the trumpeting of royal elephants' },
      { sanskrit: 'श्रियं देवीमुपह्वये', iast: 'śriyaṃ devīmupahvaye', hindi: 'उन परम ऐश्वर्यमयी श्री देवी का मैं आह्वान करता हूँ', english: 'I humbly invoke that Supreme Goddess Sri' },
    ],
    hindiMeaning: `1. हे जातवेदा अग्नि, सोने जैसे वर्ण वाली, हरिणी के समान चंचल-सुन्दर, सोने और चाँदी की मालाओं वाली, चन्द्रमा जैसी आह्लाद देने वाली, स्वर्णमयी लक्ष्मी को मेरे लिए बुलाओ।
2. हे जातवेदा, उस कभी न छोड़ने वाली लक्ष्मी को मेरे लिए बुलाओ, जिनके आने पर मैं सोना, गायें, घोड़े और अपने लोग पाऊँ।
3. जिनके आगे घोड़े हैं, बीच में रथ है और जो हाथियों की चिंघाड़ से जगाती हैं, उन श्री देवी को मैं बुलाता हूँ; वे श्री देवी मुझ पर प्रसन्न हों।
4. जो आनन्द-स्वरूपा हैं, मधुर मुस्कान वाली हैं, सोने के घेरे में रहती हैं, करुणा से भीगी, तेज से दमकती, स्वयं तृप्त और दूसरों को तृप्त करने वाली हैं, कमल पर बैठी, कमल के वर्ण वाली, उन श्री को मैं यहाँ बुलाता हूँ।
5. चन्द्रमा-सी आभा वाली, यश से दमकती, संसार में देवताओं द्वारा सेवित, उदार, कमलधारिणी उन श्री की मैं शरण लेता हूँ; मेरी दरिद्रता नष्ट हो, मैं आपको वरण करता हूँ।
6. हे सूर्य के समान वर्ण वाली, आपके तप से बेल का वृक्ष, वनस्पतियों का राजा, उत्पन्न हुआ; उसके फल आपके तप से माया (अज्ञान), भीतरी बाधाओं और बाहरी दरिद्रता को दूर करें।
7. देवताओं के सखा कुबेर और कीर्ति, मणि के साथ मेरे पास आएँ; मैं इस देश में जन्मा हूँ, वे मुझे कीर्ति और समृद्धि दें।
8. भूख और प्यास से मलिन, लक्ष्मी की बड़ी बहन अलक्ष्मी को मैं नष्ट करता हूँ; हे देवी, सब अभाव और असमृद्धि को मेरे घर से निकाल दो।
9. सुगन्ध जिनका द्वार है, जिन्हें कोई हरा नहीं सकता, जो सदा पुष्ट रखती हैं, धन-धान्य से भरी हैं, सब प्राणियों की ईश्वरी हैं, उन श्री को मैं यहाँ बुलाता हूँ।
10. मन की कामना और संकल्प, और वाणी का सत्य हमें प्राप्त हो; पशुओं का रूप और अन्न का वैभव, श्री और यश मुझमें निवास करें।
11. हे कर्दम ऋषि, आपसे ही लक्ष्मी सन्तान वाली हुईं; आप मुझमें प्रकट हों और कमल की माला पहनने वाली माता श्री को मेरे कुल में बसाएँ।
12. जल स्निग्ध और मंगलमय वस्तुएँ उत्पन्न करे; हे चिक्लीत, मेरे घर में बसो, और देवी माता श्री को भी मेरे कुल में बसाओ।
13. हे जातवेदा, करुणा से भीगी, कमल-सरोवर-सी, पुष्टि देने वाली, पीत वर्ण वाली, कमल की माला पहने, चन्द्रमा-सी, स्वर्णमयी लक्ष्मी को मेरे लिए बुलाओ।
14. हे जातवेदा, करुणा से भीगी, कर्म करवाने वाली, आश्रय-दण्ड जैसी, सुन्दर वर्ण वाली, सोने की माला पहने, सूर्य-सी तेजस्वी, स्वर्णमयी लक्ष्मी को मेरे लिए बुलाओ।
15. हे जातवेदा, उस कभी न छोड़ने वाली लक्ष्मी को मेरे लिए बुलाओ, जिनके आने पर मैं प्रचुर सोना, गायें, सेवक, घोड़े और अपने लोग पाऊँ।
16. जो श्री की कामना करता है, वह पवित्र और संयमी होकर प्रतिदिन घी की आहुति दे और इन पन्द्रह ऋचाओं वाले सूक्त का निरन्तर जप करे।`,
    englishMeaning: `1. Jatavedas, Agni, bring to me Lakshmi, golden in colour, lovely as a doe, wearing garlands of gold and silver, delightful as the moon, made of gold.
2. Jatavedas, bring to me that Lakshmi who never departs, through whom I may gain gold, cattle, horses and people of my own.
3. I call on the goddess Shri, with horses before her and a chariot in the middle, who wakes the world with the trumpeting of elephants: may the goddess Shri delight in me.
4. I call here on Shri, who is bliss itself, gently smiling, within walls of gold, moist with kindness, blazing, content and giving contentment, seated on a lotus, the colour of a lotus.
5. I take refuge in Shri, radiant as the moon, blazing with glory, served by the gods in the world, generous, holding the lotus. May my misfortune perish; I choose you.
6. You who have the colour of the sun: from your austerity was born the bilva, king of trees. May its fruits, by that austerity, drive away illusion, the obstacles within, and misfortune without.
7. May the friend of the gods (Kubera) come to me, and Fame with the jewel. I am born in this land: may he grant me fame and abundance.
8. I destroy Alakshmi, the elder sister, foul with hunger and thirst. Drive out from my house all want and poverty.
9. I call here on Shri, whose doorway is fragrance, who cannot be overcome, ever nourishing, rich in harvest, sovereign of all beings.
10. May we attain the wish and resolve of the mind and the truth of speech. May the beauty of cattle and the wealth of food, may fortune and fame dwell in me.
11. Kardama, through you Lakshmi became a mother: be born in me, and settle in my family Shri, the mother who wears a garland of lotuses.
12. May the waters bring forth all that is gentle and good. Chiklita, dwell in my house, and settle in my family the goddess Shri, the mother.
13. Jatavedas, bring to me Lakshmi, moist with kindness, like a lotus pool, nourishing, golden-tawny, garlanded with lotuses, moonlike, made of gold.
14. Jatavedas, bring to me Lakshmi, moist with kindness, who moves us to act, a staff to lean on, fair in colour, garlanded with gold, sunlike, made of gold.
15. Jatavedas, bring to me that Lakshmi who never departs, through whom I may gain abundant gold, cattle, helpers, horses and people of my own.
16. Whoever longs for Shri should, pure and self-restrained, offer ghee into the fire every day and recite this hymn of fifteen verses constantly.`,
    significance: 'The Sri Suktam is the oldest Vedic hymn dedicated to the Divine Mother as Sri (auspiciousness, dignity, spiritual light, and abundance). In classical tradition, Sri represents not mere hoardable wealth, but the divine harmony and cosmic grace that sustain all noble existence.',
    significanceHi: 'श्रीसूक्तम् केवल भौतिक धन का आह्वान नहीं है, बल्कि यह ‘श्री’ अर्थात् तेज, शुचिता, सत्य, आत्म-संतोष और ईश्वरीय अनुग्रह की वैदिक प्रार्थना है। यह दरिद्रता (अलक्ष्मी) के निवारण और मन की निर्मलता का प्रतीक है।',
    faqs: [
      {
        question: 'What is the distinction between Lakshmi and Alakshmi in the Sri Suktam?',
        answer: 'The Sri Suktam explicitly prays for the banishment of Alakshmi (spiritual poverty, envy, filth, stagnation, and lethargy) and the permanent dwelling of Lakshmi (cleanliness, noble conduct, generosity, and peace).',
      },
      {
        question: 'Why is Agni addressed in the Sri Suktam?',
        answer: 'In Vedic metaphysics, Agni (Jatavedas) is the universal mediator and carrier of human prayer to the divine realms, invoking the grace of Devi Sri.',
      },
    ],
  },
  {
    id: 'kanakadhara-stotram',
    slug: 'kanakadhara-stotram',
    title: 'Kanakadhara Stotram',
    titleHi: 'कनकधारास्तोत्रम्',
    sanskrit: `अङ्गं हरेः पुलकभूषणमाश्रयन्ती भृङ्गाङ्गनेव मुकुलाभरणं तमालम् ।
अङ्गीकृताखिलविभूतिरपाङ्गलीला माङ्गल्यदास्तु मम मङ्गलदेवतायाः ॥ 1 ॥
मुग्धा मुहुर्विदधती वदने मुरारेः प्रेमत्रपाप्रणिहितानि गतागतानि ।
माला दृशोर्मधुकरीव महोत्पले या सा मे श्रियं दिशतु सागरसम्भवायाः ॥ 2 ॥
आमीलिताक्षमधिगम्य मुदा मुकुन्दमानन्दकन्दमनिमेषमनङ्गतन्त्रम् ।
आकेकरस्थितकनीनिकपक्ष्मनेत्रं भूत्यै भवेन्मम भुजङ्गशयाङ्गनायाः ॥ 3 ॥
बाह्वन्तरे मधुजितः श्रितकौस्तुभे या हारावलीव हरिनीलमयी विभाति ।
कामप्रदा भगवतोऽपि कटाक्षमाला कल्याणमावहतु मे कमलालयायाः ॥ 4 ॥
कालाम्बुदालिललितोरसि कैटभारेर्धाराधरे स्फुरति या तडिदङ्गनेव ।
मातुः समस्तजगतां महनीयमूर्तिर्भद्राणि मे दिशतु भार्गवनन्दनायाः ॥ 5 ॥
प्राप्तं पदं प्रथमतः खलु यत्प्रभावान्माङ्गल्यभाजि मधुमाथिनि मन्मथेन ।
मय्यापतेत्तदिह मन्थरमीक्षणार्धं मन्दालसं च मकरालयकन्यकायाः ॥ 6 ॥
विश्वामरेन्द्रपदविभ्रमदानदक्षमानन्दहेतुरधिकं मुरविद्विषोऽपि ।
ईषन्निषीदतु मयि क्षणमीक्षणार्धमिन्दीवरोदरसहोदरमिन्दिरायाः ॥ 7 ॥
इष्टाविशिष्टमतयोऽपि यया दयार्द्रदृष्ट्या त्रिविष्टपपदं सुलभं लभन्ते ।
दृष्टिः प्रहृष्टकमलोदरदीप्तिरिष्टां पुष्टिं कृषीष्ट मम पुष्करविष्टरायाः ॥ 8 ॥
दद्याद्दयानुपवनो द्रविणाम्बुधारामस्मिन्नकिञ्चनविहङ्गशिशौ विषण्णे ।
दुष्कर्मधर्ममपनीय चिराय दूरं नारायणप्रणयिनीनयनाम्बुवाहः ॥ 9 ॥
गीर्देवतेति गरुडध्वजसुन्दरीति शाकम्भरीति शशिशेखरवल्लभेति ।
सृष्टिस्थितिप्रलयकेलिषु संस्थितायै तस्यै नमस्त्रिभुवनैकगुरोस्तरुण्यै ॥ 10 ॥
श्रुत्यै नमोऽस्तु शुभकर्मफलप्रसूत्यै रत्यै नमोऽस्तु रमणीयगुणार्णवायै ।
शक्त्यै नमोऽस्तु शतपत्रनिकेतनायै पुष्ट्यै नमोऽस्तु पुरुषोत्तमवल्लभायै ॥ 11 ॥
नमोऽस्तु नालीकनिभाननायै नमोऽस्तु दुग्धोदधिजन्मभूम्यै ।
नमोऽस्तु सोमामृतसोदरायै नमोऽस्तु नारायणवल्लभायै ॥ 12 ॥
नमोऽस्तु हेमाम्बुजपीठिकायै नमोऽस्तु भूमण्डलनायिकायै ।
नमोऽस्तु देवादिदयापरायै नमोऽस्तु शार्ङ्गायुधवल्लभायै ॥ 13 ॥
नमोऽस्तु देव्यै भृगुनन्दनायै नमोऽस्तु विष्णोरुरसि स्थितायै ।
नमोऽस्तु लक्ष्म्यै कमलालयायै नमोऽस्तु दामोदरवल्लभायै ॥ 14 ॥
नमोऽस्तु कान्त्यै कमलेक्षणायै नमोऽस्तु भूत्यै भुवनप्रसूत्यै ।
नमोऽस्तु देवादिभिरर्चितायै नमोऽस्तु नन्दात्मजवल्लभायै ॥ 15 ॥
सम्पत्कराणि सकलेन्द्रियनन्दनानि साम्राज्यदानविभवानि सरोरुहाक्षि ।
त्वद्वन्दनानि दुरितोद्धरणोद्यतानि मामेव मातरनिशं कलयन्तु मान्ये ॥ 16 ॥
यत्कटाक्षसमुपासनाविधिः सेवकस्य सकलार्थसम्पदः ।
सन्तनोति वचनाङ्गमानसैस्त्वां मुरारिहृदयेश्वरीं भजे ॥ 17 ॥
सरसिजनिलये सरोजहस्ते धवलतमांशुकगन्धमाल्यशोभे ।
भगवति हरिवल्लभे मनोज्ञे त्रिभुवनभूतिकरि प्रसीद मह्यम् ॥ 18 ॥
दिग्घस्तिभिः कनककुम्भमुखावसृष्टस्वर्वाहिनीविमलचारुजलप्लुताङ्गीम् ।
प्रातर्नमामि जगतां जननीमशेषलोकाधिनाथगृहिणीममृताब्धिपुत्रीम् ॥ 19 ॥
कमले कमलाक्षवल्लभे त्वं करुणापूरतरङ्गितैरपाङ्गैः ।
अवलोकय मामकिञ्चनानां प्रथमं पात्रमकृत्रिमं दयायाः ॥ 20 ॥
देवि प्रसीद जगदीश्वरि लोकमातः कल्याणगात्रि कमलेक्षणजीवनाथे ।
दारिद्र्यभीतिहृदयं शरणागतं मामालोकय प्रतिदिनं सदयैरपाङ्गैः ॥ 21 ॥
स्तुवन्ति ये स्तुतिभिरमूभिरन्वहं त्रयीमयीं त्रिभुवनमातरं रमाम् ।
गुणाधिका गुरुतरभाग्यभागिनो भवन्ति ते भुवि बुधभाविताशयाः ॥ 22 ॥`,
    transliteration: `aṅgaṃ hareḥ pulakabhūṣaṇamāśrayantī bhṛṅgāṅganeva mukulābharaṇaṃ tamālam |
aṅgīkṛtākhilavibhūtirapāṅgalīlā māṅgalyadāstu mama maṅgaladevatāyāḥ || 1 ||
mugdhā muhurvidadhatī vadane murāreḥ prematrapāpraṇihitāni gatāgatāni |
mālā dṛśormadhukarīva mahotpale yā sā me śriyaṃ diśatu sāgarasambhavāyāḥ || 2 ||
āmīlitākṣamadhigamya mudā mukundamānandakandamanimeṣamanaṅgatantram |
ākekarasthitakanīnikapakṣmanetraṃ bhūtyai bhavenmama bhujaṅgaśayāṅganāyāḥ || 3 ||
bāhvantare madhujitaḥ śritakaustubhe yā hārāvalīva harinīlamayī vibhāti |
kāmapradā bhagavato'pi kaṭākṣamālā kalyāṇamāvahatu me kamalālayāyāḥ || 4 ||
kālāmbudālilalitorasi kaiṭabhārerdhārādhare sphurati yā taḍidaṅganeva |
mātuḥ samastajagatāṃ mahanīyamūrtirbhadrāṇi me diśatu bhārgavanandanāyāḥ || 5 ||
prāptaṃ padaṃ prathamataḥ khalu yatprabhāvānmāṅgalyabhāji madhumāthini manmathena |
mayyāpatettadiha mantharamīkṣaṇārdhaṃ mandālasaṃ ca makarālayakanyakāyāḥ || 6 ||
viśvāmarendrapadavibhramadānadakṣamānandaheturadhikaṃ muravidviṣo'pi |
īṣanniṣīdatu mayi kṣaṇamīkṣaṇārdhamindīvarodarasahodaramindirāyāḥ || 7 ||
iṣṭāviśiṣṭamatayo'pi yayā dayārdradṛṣṭyā triviṣṭapapadaṃ sulabhaṃ labhante |
dṛṣṭiḥ prahṛṣṭakamalodaradīptiriṣṭāṃ puṣṭiṃ kṛṣīṣṭa mama puṣkaraviṣṭarāyāḥ || 8 ||
dadyāddayānupavano draviṇāmbudhārāmasminnakiñcanavihaṅgaśiśau viṣaṇṇe |
duṣkarmadharmamapanīya cirāya dūraṃ nārāyaṇapraṇayinīnayanāmbuvāhaḥ || 9 ||
gīrdevateti garuḍadhvajasundarīti śākambharīti śaśiśekharavallabheti |
sṛṣṭisthitipralayakeliṣu saṃsthitāyai tasyai namastribhuvanaikagurostaruṇyai || 10 ||
śrutyai namo'stu śubhakarmaphalaprasūtyai ratyai namo'stu ramaṇīyaguṇārṇavāyai |
śaktyai namo'stu śatapatraniketanāyai puṣṭyai namo'stu puruṣottamavallabhāyai || 11 ||
namo'stu nālīkanibhānanāyai namo'stu dugdhodadhijanmabhūmyai |
namo'stu somāmṛtasodarāyai namo'stu nārāyaṇavallabhāyai || 12 ||
namo'stu hemāmbujapīṭhikāyai namo'stu bhūmaṇḍalanāyikāyai |
namo'stu devādidayāparāyai namo'stu śārṅgāyudhavallabhāyai || 13 ||
namo'stu devyai bhṛgunandanāyai namo'stu viṣṇorurasi sthitāyai |
namo'stu lakṣmyai kamalālayāyai namo'stu dāmodaravallabhāyai || 14 ||
namo'stu kāntyai kamalekṣaṇāyai namo'stu bhūtyai bhuvanaprasūtyai |
namo'stu devādibhirarcitāyai namo'stu nandātmajavallabhāyai || 15 ||
sampatkarāṇi sakalendriyanandanāni sāmrājyadānavibhavāni saroruhākṣi |
tvadvandanāni duritoddharaṇodyatāni māmeva mātaraniśaṃ kalayantu mānye || 16 ||
yatkaṭākṣasamupāsanāvidhiḥ sevakasya sakalārthasampadaḥ |
santanoti vacanāṅgamānasaistvāṃ murārihṛdayeśvarīṃ bhaje || 17 ||
sarasijanilaye sarojahaste dhavalatamāṃśukagandhamālyaśobhe |
bhagavati harivallabhe manojñe tribhuvanabhūtikari prasīda mahyam || 18 ||
digghastibhiḥ kanakakumbhamukhāvasṛṣṭasvarvāhinīvimalacārujalaplutāṅgīm |
prātarnamāmi jagatāṃ jananīmaśeṣalokādhināthagṛhiṇīmamṛtābdhiputrīm || 19 ||
kamale kamalākṣavallabhe tvaṃ karuṇāpūrataraṅgitairapāṅgaiḥ |
avalokaya māmakiñcanānāṃ prathamaṃ pātramakṛtrimaṃ dayāyāḥ || 20 ||
devi prasīda jagadīśvari lokamātaḥ kalyāṇagātri kamalekṣaṇajīvanāthe |
dāridryabhītihṛdayaṃ śaraṇāgataṃ māmālokaya pratidinaṃ sadayairapāṅgaiḥ || 21 ||
stuvanti ye stutibhiramūbhiranvahaṃ trayīmayīṃ tribhuvanamātaraṃ ramām |
guṇādhikā gurutarabhāgyabhāgino bhavanti te bhuvi budhabhāvitāśayāḥ || 22 ||`,
    category: 'stotra',
    categoryLabel: 'Vedantic Lakshmi Stotra',
    categoryLabelHi: 'वेदान्तिक महालक्ष्मी स्तोत्र',
    rishi: 'आदिशंकराचार्य (Adi Shankaracharya)',
    devata: 'देवी महालक्ष्मी (Devi Mahalakshmi)',
    chhandas: 'वसन्ततिलका (Vasantatilakā)',
    source: 'Stotra Sahitya of Adi Shankara',
    sourceCoordinates: 'Verses 1–21 with phala-shruti (complete)',
    sourceHref: '/scripture/vivekchudamani/',
    wordMeanings: [
      { sanskrit: 'अङ्गं हरेः', iast: 'aṅgaṃ hareḥ', hindi: 'श्रीहरि के श्रीअंग पर', english: 'Upon the sacred limbs of Sri Hari' },
      { sanskrit: 'भृङ्गाङ्गनेव', iast: 'bhṛṅgāṅganeva', hindi: 'जैसे भ्रमरी (भंवरी)', english: 'Like a female honeybee' },
      { sanskrit: 'मुकुलाभरणं तमालम्', iast: 'mukulābharaṇaṃ tamālam', hindi: 'कलियों से लदे तमाल वृक्ष पर', english: 'Upon a dark blossom-laden Tamala tree' },
      { sanskrit: 'अपाङ्गलीला', iast: 'apāṅgalīlā', hindi: 'कटाक्ष-लीला (कृपा-दृष्टि)', english: 'The playful side-glance of grace' },
      { sanskrit: 'माङ्गल्यदास्तु', iast: 'māṅgalyadāstu', hindi: 'परम मंगल प्रदान करे', english: 'May it bestow auspiciousness' },
      { sanskrit: 'मङ्गलदेवतायाः', iast: 'maṅgaladevatāyāḥ', hindi: 'समस्त मंगलों की अधिष्ठात्री देवी की', english: 'Of the Goddess of supreme auspiciousness' },
      { sanskrit: 'प्रेमत्रपा', iast: 'prematrapā', hindi: 'प्रेम और संकोच से परिपूर्ण', english: 'Filled with love and tender modesty' },
      { sanskrit: 'सागरसंभवायाः', iast: 'sāgarasaṃbhavāyāḥ', hindi: 'क्षीरसागर से प्रकट भगवती महालक्ष्मी की', english: 'Of Devi Lakshmi born from the ocean of milk' },
    ],
    hindiMeaning: `1. जैसे भ्रमरी कलियों से सजे तमाल वृक्ष का आश्रय लेती है, वैसे ही रोमांच से सुशोभित श्रीहरि के अंग पर टिकी, सारी विभूति को अपनाए हुए, मंगलदेवता लक्ष्मी की कटाक्ष-लीला मुझे मंगल दे।
2. जो भोली दृष्टि मुरारि के मुख पर प्रेम और लज्जा से बार-बार आती-जाती है, जैसे भ्रमरी विशाल नील कमल पर, सागर से उत्पन्न लक्ष्मी की वह नयन-माला मुझे सम्पत्ति दे।
3. आनन्द से आँखें मूँदे, आनन्द के मूल, प्रेम में डूबे मुकुन्द को पाकर जिनकी दृष्टि नेत्रों के कोने में पुतली और पलकें रोके निर्निमेष ठहर जाती है, शेषशायी विष्णु की पत्नी की वह दृष्टि मुझे ऐश्वर्य दे।
4. मधु दैत्य को जीतने वाले विष्णु के कौस्तुभ-मणि से युक्त वक्ष पर जो इन्द्रनील मणियों के हार-सी शोभती है, भगवान की भी कामनाएँ पूरी करने वाली, कमलवासिनी की वह कटाक्ष-माला मेरा कल्याण करे।
5. जैसे काले मेघों के बीच बिजली चमकती है, वैसे ही कैटभ के शत्रु विष्णु के श्याम, सुन्दर वक्ष पर जो चमकती हैं, समस्त जगत की माता, भृगु की पुत्री लक्ष्मी का वह पूजनीय रूप मुझे कल्याण दे।
6. जिसके प्रभाव से कामदेव ने मंगलमय मधुसूदन के हृदय में पहली बार स्थान पाया, समुद्र की पुत्री की वह मन्द, अलसाई अधखुली दृष्टि यहाँ मुझ पर पड़े।
7. जो सब देवताओं के राजपद का वैभव देने में समर्थ है, जो मुर के शत्रु विष्णु को भी अत्यधिक आनन्द देती है, नील कमल के भीतरी भाग जैसी इन्दिरा की वह अधखुली दृष्टि क्षण भर मुझ पर ठहरे।
8. जिनकी दया से भीगी दृष्टि से साधारण पुण्य वाले भी सहज ही स्वर्ग पा लेते हैं, खिले कमल के भीतर जैसी चमक वाली, कमलासना लक्ष्मी की वह दृष्टि मुझे मनचाही पुष्टि दे।
9. नारायण की प्रिया के नयन रूपी बादल, दया रूपी पवन के साथ, मेरे दुष्कर्मों के ताप को सदा के लिए दूर हटाकर, इस निर्धन, दुखी चातक-शिशु पर धन की वर्षा करें।
10. जो वाणी की देवी, गरुडध्वज विष्णु की सुन्दरी, शाकम्भरी और चन्द्रशेखर शिव की प्रिया कहलाती हैं, और सृष्टि, पालन और प्रलय की लीलाओं में स्थित हैं, तीनों लोकों के एकमात्र गुरु की उस तरुणी पत्नी को नमस्कार।
11. शुभ कर्मों का फल देने वाली श्रुति-रूपा को नमस्कार, सुन्दर गुणों की सागर रति-रूपा को नमस्कार, शतदल कमल में रहने वाली शक्ति-रूपा को नमस्कार, पुरुषोत्तम की प्रिया पुष्टि-रूपा को नमस्कार।
12. कमल-से मुख वाली को नमस्कार, क्षीरसागर जिनकी जन्मभूमि है उन्हें नमस्कार, चन्द्रमा और अमृत की बहन को नमस्कार, नारायण की प्रिया को नमस्कार।
13. स्वर्ण-कमल के आसन वाली को नमस्कार, भूमण्डल की स्वामिनी को नमस्कार, देवता आदि सब पर दया करने वाली को नमस्कार, शार्ङ्ग धनुषधारी विष्णु की प्रिया को नमस्कार।
14. भृगु की पुत्री देवी को नमस्कार, विष्णु के वक्ष पर रहने वाली को नमस्कार, कमल में वास करने वाली लक्ष्मी को नमस्कार, दामोदर की प्रिया को नमस्कार।
15. कमलनयनी कान्ति-रूपा को नमस्कार, लोकों को जन्म देने वाली विभूति-रूपा को नमस्कार, देवता आदि से पूजित को नमस्कार, नन्दनन्दन श्रीकृष्ण की प्रिया को नमस्कार।
16. हे कमलनयनी, माननीय माता! आपको किए गए प्रणाम सम्पत्ति देने वाले, सब इन्द्रियों को आनन्द देने वाले, साम्राज्य तक दे सकने वाले और पापों को दूर करने को तत्पर हैं; वे सदा मुझे ही अपनाएँ।
17. जिनके कटाक्ष की उपासना सेवक को सब प्रकार की सम्पत्ति देती है, मुरारि के हृदय की स्वामिनी उन आपको मैं वाणी, शरीर और मन से भजता हूँ।
18. हे कमल में रहने वाली, हाथ में कमल लिए, अत्यन्त उज्ज्वल वस्त्र, सुगन्ध और माला से शोभित, हरि की प्रिया, मनोहर भगवती, तीनों लोकों को ऐश्वर्य देने वाली, मुझ पर प्रसन्न हों।
19. दिग्गज सोने के कलशों से आकाशगंगा का निर्मल, सुन्दर जल जिन पर उँडेलते हैं, उन जगत की माता, सारे लोकों के स्वामी की गृहिणी, अमृत-सागर की पुत्री को मैं प्रातःकाल नमस्कार करता हूँ।
20. हे कमला, कमलनयन विष्णु की प्रिया! करुणा की बाढ़ से लहराती अपनी दृष्टि से मुझे देखो; निर्धनों में मैं ही आपकी दया का पहला और सच्चा पात्र हूँ।
21. हे देवी, जगत की ईश्वरी, लोकमाता, कल्याणमय देह वाली, कमलनयन विष्णु की जीवन-स्वामिनी, प्रसन्न हो; दरिद्रता के भय से भरे हृदय से शरण में आए मुझे प्रतिदिन दया भरी दृष्टि से देखो।
22. जो लोग इन स्तुतियों से प्रतिदिन वेदमयी, तीनों लोकों की माता रमा की स्तुति करते हैं, वे इस संसार में गुणों में श्रेष्ठ, बड़े भाग्यशाली और विद्वानों द्वारा सम्मानित होते हैं।`,
    englishMeaning: `1. As a female bee rests on the tamala tree adorned with buds, her playful side-glance rests on Hari's body, thrilled with joy. Holding all splendour within it, may the glance of the goddess of auspiciousness bring me good fortune.
2. Her innocent eyes go to Murari's face and turn away again and again, moved by love and shyness, like a bee hovering over a great lotus: may that garland of glances of the ocean-born goddess grant me wealth.
3. Finding Mukunda, root of bliss, his eyes half-closed in joy and lost in love, her gaze rests on him unblinking, the pupils still at the corners of her eyes: may that glance of the consort of the serpent-reclining Lord bring me prosperity.
4. On the chest of the conqueror of Madhu, where the Kaustubha gem rests, her string of glances shines like a necklace of sapphires. Fulfilling the wishes even of the Lord, may it bring me blessings, she who dwells in the lotus.
5. As lightning flashes against a bank of dark clouds, she gleams on the dark, lovely chest of Kaitabha's foe: may that adorable form of the mother of all worlds, the daughter of Bhrigu, grant me good things.
6. By its power the god of love first found a place in the auspicious slayer of Madhu: may that slow, languid half-glance of the ocean's daughter fall on me here.
7. Able to bestow the splendour of Indra's throne, the cause of great joy even to Mura's foe, like the heart of a blue lotus: may Indira's half-glance rest on me a moment.
8. By her glance, moist with compassion, even people of ordinary merit easily reach heaven: may that look, bright as the heart of a blooming lotus, of the goddess seated on the lotus, give me the nourishment I seek.
9. May the rain cloud of the eyes of Narayana's beloved, driven by the wind of compassion, sweep away for good the heat of my bad deeds and pour a stream of wealth on this poor, downcast young chataka bird.
10. She is called the goddess of speech, the beauty of the Lord whose banner bears Garuda, Shakambhari, and the beloved of the moon-crested Shiva; she abides in the play of creation, preservation and dissolution. Salutations to her, young consort of the one teacher of the three worlds.
11. Salutations to her as Shruti, who brings forth the fruit of good deeds; to her as Rati, an ocean of lovely qualities; to her as Shakti, who dwells in the hundred-petalled lotus; to her as Pushti, beloved of the Supreme Person.
12. Salutations to her whose face is like a lotus; to her whose birthplace is the ocean of milk; to the sister of the moon and of nectar; to the beloved of Narayana.
13. Salutations to her whose seat is a golden lotus; to the queen of the whole earth; to her who is compassionate to the gods and all beings; to the beloved of the Lord who bears the Sharnga bow.
14. Salutations to the Goddess, daughter of Bhrigu; to her who rests on Vishnu's chest; to Lakshmi who dwells in the lotus; to the beloved of Damodara.
15. Salutations to her who is radiance, lotus-eyed; to her who is prosperity, mother of the worlds; to her worshipped by the gods and all; to the beloved of Nanda's son.
16. Lotus-eyed, honoured Mother: bowing to you brings wealth, delights every sense, can bestow even sovereignty, and is ready to lift away sin. May these salutations always take hold of me.
17. Worship of your glance spreads every kind of wealth for your servant: you, queen of Murari's heart, I worship in word, body and mind.
18. You who dwell in the lotus, a lotus in your hand, lovely in the whitest garments, fragrance and garlands; Goddess, beloved of Hari, delight of the heart, giver of prosperity to the three worlds: be gracious to me.
19. Each morning I bow to the mother of the worlds, bathed in the pure, lovely water of the heavenly river poured from golden jars by the elephants of the directions, wife of the lord of all worlds, daughter of the ocean of nectar.
20. Kamala, beloved of the lotus-eyed Lord, look on me with eyes that ripple with a flood of compassion: among the destitute I am the first and truest object of your mercy.
21. Goddess, ruler of the world, mother of all, whose form is auspicious, life-companion of the lotus-eyed Lord, be gracious. I come to you for refuge, my heart full of the fear of poverty: look on me every day with kind eyes.
22. Those who praise Rama, embodiment of the three Vedas and mother of the three worlds, with these hymns every day become rich in virtue and in great good fortune on earth, and the wise hold them in esteem.`,
    significance: 'Composed by Adi Shankaracharya in his youth when a destitute woman selflessly gifted him her last dried amla fruit in charity. Moved by her noble spirit, Shankara invoked Mother Lakshmi, resulting in a rain of golden amlas — demonstrating that heartfelt selfless giving invokes divine grace.',
    significanceHi: 'कनकधारा स्तोत्र की रचना जगद्गुरु आदि शंकराचार्य ने एक निर्धन वृद्धा के त्याग से द्रवित होकर की थी, जिसने भिक्षा में अपना एकमात्र सूखा आंवला दान कर दिया था। यह स्तोत्र निःस्वार्थ त्याग और ईश्वरीय करुणा की अनन्त वर्षा का शाश्वत प्रमाण है।',
    faqs: [
      {
        question: 'What is the origin story of Adi Shankara composing the Kanakadhara Stotram?',
        answer: 'Tradition records that young Shankara went to a poor woman’s hut for alms. Finding nothing to offer, she wept and gave her solitary dried gooseberry. Overwhelmed by her unreserved charity, Shankara spontaneously sang 21 verses of Kanakadhara Stotram to invoke Mahalakshmi on her behalf.',
      },
      {
        question: 'Why is it named Kanakadhara?',
        answer: '‘Kanaka’ means gold and ‘dhara’ means a continuous stream or shower. The stotra was named after the stream of golden blessings showered by Devi Mahalakshmi.',
      },
    ],
  },
  {
    id: 'madhurashtakam',
    slug: 'madhurashtakam',
    title: 'Madhurashtakam',
    titleHi: 'मधुराष्टकम्',
    sanskrit: `अधरं मधुरं वदनं मधुरं नयनं मधुरं हसितं मधुरम् ।
हृदयं मधुरं गमनं मधुरं मधुराधिपतेरखिलं मधुरम् ॥ 1 ॥
वसनं मधुरं चरितं मधुरं वचनं मधुरं वलितं मधुरम् ।
चलितं मधुरं भ्रमितं मधुरं मधुराधिपतेरखिलं मधुरम् ॥ 2 ॥
वेणुर्मधुरो रेणुर्मधुरः पाणिर्मधुरः पादौ मधुरौ ।
नृत्यं मधुरं सख्यं मधुरं मधुराधिपतेरखिलं मधुरम् ॥ 3 ॥
गीतं मधुरं पीतं मधुरं भुक्तं मधुरं सुप्तं मधुरम् ।
रूपं मधुरं तिलकं मधुरं मधुराधिपतेरखिलं मधुरम् ॥ 4 ॥
करणं मधुरं तरणं मधुरं हरणं मधुरं रमणं मधुरम् ।
वमितं मधुरं शमितं मधुरं मधुराधिपतेरखिलं मधुरम् ॥ 5 ॥
गुञ्जा मधुरा माला मधुरा यमुना मधुरा वीची मधुरा ।
सलिलं मधुरं कमलं मधुरं मधुराधिपतेरखिलं मधुरम् ॥ 6 ॥
गोपी मधुरा लीला मधुरा राधा मधुरा मिलनं मधुरम् ।
दृष्टं मधुरं शिष्टं मधुरं मधुराधिपतेरखिलं मधुरम् ॥ 7 ॥
गोपा मधुरा गावो मधुरा यष्टिर्मधुरा सृष्टिर्मधुरा ।
दलितं मधुरं फलितं मधुरं मधुराधिपतेरखिलं मधुरम् ॥ 8 ॥`,
    transliteration: `adharaṃ madhuraṃ vadanaṃ madhuraṃ nayanaṃ madhuraṃ hasitaṃ madhuram |
hṛdayaṃ madhuraṃ gamanaṃ madhuraṃ madhurādhipaterakhilaṃ madhuram || 1 ||
vasanaṃ madhuraṃ caritaṃ madhuraṃ vacanaṃ madhuraṃ valitaṃ madhuram |
calitaṃ madhuraṃ bhramitaṃ madhuraṃ madhurādhipaterakhilaṃ madhuram || 2 ||
veṇurmadhuro reṇurmadhuraḥ pāṇirmadhuraḥ pādau madhurau |
nṛtyaṃ madhuraṃ sakhyaṃ madhuraṃ madhurādhipaterakhilaṃ madhuram || 3 ||
gītaṃ madhuraṃ pītaṃ madhuraṃ bhuktaṃ madhuraṃ suptaṃ madhuram |
rūpaṃ madhuraṃ tilakaṃ madhuraṃ madhurādhipaterakhilaṃ madhuram || 4 ||
karaṇaṃ madhuraṃ taraṇaṃ madhuraṃ haraṇaṃ madhuraṃ ramaṇaṃ madhuram |
vamitaṃ madhuraṃ śamitaṃ madhuraṃ madhurādhipaterakhilaṃ madhuram || 5 ||
guñjā madhurā mālā madhurā yamunā madhurā vīcī madhurā |
salilaṃ madhuraṃ kamalaṃ madhuraṃ madhurādhipaterakhilaṃ madhuram || 6 ||
gopī madhurā līlā madhurā rādhā madhurā milanaṃ madhuram |
dṛṣṭaṃ madhuraṃ śiṣṭaṃ madhuraṃ madhurādhipaterakhilaṃ madhuram || 7 ||
gopā madhurā gāvo madhurā yaṣṭirmadhurā sṛṣṭirmadhurā |
dalitaṃ madhuraṃ phalitaṃ madhuraṃ madhurādhipaterakhilaṃ madhuram || 8 ||`,
    category: 'stotra',
    categoryLabel: 'Bhakti Ashtakam',
    categoryLabelHi: 'भक्ति अष्टकम्',
    rishi: 'श्री वल्लभाचार्य (Mahaprabhu Vallabhacharya)',
    devata: 'श्री कृष्ण (Madhuradhipati Sri Krishna)',
    chhandas: 'तोटक (Toṭaka)',
    source: 'Pushtimarg Sahitya',
    sourceCoordinates: 'Verses 1–8 (complete)',
    sourceHref: '/scripture/bhagavatapurana/',
    wordMeanings: [
      { sanskrit: 'अधरं मधुरं', iast: 'adharaṃ madhuram', hindi: 'ओंठ मधुर हैं', english: 'His lips are sweet' },
      { sanskrit: 'वदनं मधुरं', iast: 'vadanaṃ madhuram', hindi: 'मुख मधुर है', english: 'His face is sweet' },
      { sanskrit: 'नयनं मधुरं', iast: 'nayanaṃ madhuram', hindi: 'नेत्र मधुर हैं', english: 'His eyes are sweet' },
      { sanskrit: 'हसितं मधुरम्', iast: 'hasitaṃ madhuram', hindi: 'मन्द हास्य मधुर है', english: 'His gentle smile is sweet' },
      { sanskrit: 'हृदयं मधुरं', iast: 'hṛdayaṃ madhuram', hindi: 'हृदय मधुर है', english: 'His heart is sweet' },
      { sanskrit: 'गमनं मधुरं', iast: 'gamanaṃ madhuram', hindi: 'चाल व गति मधुर है', english: 'His walking is sweet' },
      { sanskrit: 'मधुराधिपतेः', iast: 'madhurādhipateḥ', hindi: 'माधुर्य के अधिपति श्री कृष्ण का', english: 'Of the Lord of all sweetness' },
      { sanskrit: 'अखिलं मधुरम्', iast: 'akhilaṃ madhuram', hindi: 'सब कुछ ही मधुर और आनन्दमय है', english: 'Everything is utterly sweet' },
      { sanskrit: 'वचनं मधुरं', iast: 'vacanaṃ madhuram', hindi: 'वाणी मधुर है', english: 'His speech is sweet' },
      { sanskrit: 'चरितं मधुरं', iast: 'caritaṃ madhuram', hindi: 'चरित्र व लीलाएँ मधुर हैं', english: 'His divine character is sweet' },
    ],
    hindiMeaning: `1. उनके अधर मधुर हैं, मुख मधुर है, नेत्र मधुर हैं, मुस्कान मधुर है, हृदय मधुर है और चाल भी मधुर है। माधुर्य के स्वामी श्रीकृष्ण का सब कुछ मधुर है।
2. उनके वस्त्र मधुर हैं, चरित्र मधुर है, वचन मधुर हैं, अंगों का मुड़ना मधुर है, चलना मधुर है और घूमना-फिरना भी मधुर है। माधुर्य के स्वामी का सब कुछ मधुर है।
3. उनकी बाँसुरी मधुर है, चरणों की धूल मधुर है, हाथ मधुर हैं, चरण मधुर हैं, नृत्य मधुर है और मित्रता भी मधुर है। माधुर्य के स्वामी का सब कुछ मधुर है।
4. उनका गीत मधुर है, पीना मधुर है, खाना मधुर है, सोना मधुर है, रूप मधुर है और तिलक भी मधुर है। माधुर्य के स्वामी का सब कुछ मधुर है।
5. उनके कर्म मधुर हैं, (भवसागर से) तारना मधुर है, (मन) हर लेना मधुर है, क्रीड़ा मधुर है, (प्रेम) उँडेलना मधुर है और शान्त करना भी मधुर है। माधुर्य के स्वामी का सब कुछ मधुर है।
6. उनकी गुंजा की माला मधुर है, पुष्पमाला मधुर है, यमुना मधुर है, उसकी लहरें मधुर हैं, उसका जल मधुर है और उसमें खिले कमल भी मधुर हैं। माधुर्य के स्वामी का सब कुछ मधुर है।
7. उनकी गोपियाँ मधुर हैं, लीला मधुर है, राधा मधुर हैं, उनका मिलन मधुर है, देखना मधुर है और शिष्टाचार भी मधुर है। माधुर्य के स्वामी का सब कुछ मधुर है।
8. उनके ग्वाल-बाल मधुर हैं, गायें मधुर हैं, छड़ी मधुर है, सृष्टि मधुर है, (दुष्टों का) दमन मधुर है और (कृपा का) फल देना भी मधुर है। माधुर्य के स्वामी का सब कुछ मधुर है।`,
    englishMeaning: `1. His lips are sweet, his face is sweet, his eyes are sweet, his smile is sweet, his heart is sweet, his gait is sweet. Everything about the Lord of sweetness is sweet.
2. His garments are sweet, his deeds are sweet, his words are sweet, the curve of his posture is sweet, his walking is sweet, his wandering is sweet. Everything about the Lord of sweetness is sweet.
3. His flute is sweet, the dust of his feet is sweet, his hands are sweet, his feet are sweet, his dance is sweet, his friendship is sweet. Everything about the Lord of sweetness is sweet.
4. His song is sweet, his drinking is sweet, his eating is sweet, his sleep is sweet, his form is sweet, the mark on his brow is sweet. Everything about the Lord of sweetness is sweet.
5. His doings are sweet, his carrying across is sweet, his stealing of hearts is sweet, his play is sweet, his giving forth is sweet, his calming is sweet. Everything about the Lord of sweetness is sweet.
6. His gunja-berry necklace is sweet, his garland is sweet, the Yamuna is sweet, its ripples are sweet, its water is sweet, its lotuses are sweet. Everything about the Lord of sweetness is sweet.
7. The gopis are sweet, his play is sweet, Radha is sweet, their meeting is sweet, his glance is sweet, his courtesy is sweet. Everything about the Lord of sweetness is sweet.
8. The cowherd boys are sweet, the cows are sweet, his staff is sweet, his creation is sweet, his crushing of wrong is sweet, his bearing of fruit is sweet. Everything about the Lord of sweetness is sweet.`,
    significance: 'Composed by Mahaprabhu Vallabhacharya, the Madhurashtakam is the quintessential hymn of Pure Non-Dual Devotion (Shuddhadvaita). It views God not as a distant, fearsome judge, but as Supreme Beauty, Delight, and Unconditional Sweetness accessible through love.',
    significanceHi: 'मधुराष्टकम् प्रेम-लक्षणा भक्ति का शिखर है। वल्लभाचार्य जी ने इसमें दिखाया है कि परमात्मा को भय या दूरस्थ शक्ति के रूप में नहीं, बल्कि परम प्रेम, माधुर्य और आनन्द के रूप में अनुभव करना ही भक्ति की पराकाष्ठा है।',
    faqs: [
      {
        question: 'What is the philosophy behind repeating the word "Madhuram" in Madhurashtakam?',
        answer: 'Vallabhacharya emphasizes that from the divine perspective of pure love, every single manifestation, action, and attribute of the Supreme Divine is filled with unadulterated spiritual bliss (Ananda).',
      },
      {
        question: 'Who is the author of Madhurashtakam?',
        answer: 'It was composed by Sri Vallabhacharya (1479–1531 CE), the philosopher-saint who founded the Pushtimarg tradition of Vaishnavism.',
      },
    ],
  },
  {
    id: 'lingashtakam',
    slug: 'lingashtakam',
    title: 'Lingashtakam',
    titleHi: 'लिङ्गाष्टकम्',
    sanskrit: `ब्रह्ममुरारिसुरार्चितलिङ्गं निर्मलभासितशोभितलिङ्गम् ।
जन्मजदुःखविनाशकलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम् ॥ 1 ॥
देवमुनिप्रवरार्चितलिङ्गं कामदहनकरुणाकरलिङ्गम् ।
रावणदर्पविनाशकलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम् ॥ 2 ॥
सर्वसुगन्धसुलेपितलिङ्गं बुद्धिविवर्धनकारणलिङ्गम् ।
सिद्धसुरासुरवन्दितलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम् ॥ 3 ॥
कनकमहामणिभूषितलिङ्गं फणिपतिवेष्टितशोभितलिङ्गम् ।
दक्षसुयज्ञविनाशनलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम् ॥ 4 ॥
कुङ्कुमचन्दनलेपितलिङ्गं पङ्कजहारसुशोभितलिङ्गम् ।
सञ्चितपापविनाशकलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम् ॥ 5 ॥
देवगणार्चितसेवितलिङ्गं भावैर्भक्तिभिरेव च लिङ्गम् ।
दिनकरकोटिप्रभाकरलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम् ॥ 6 ॥
अष्टदलोपरिवेष्टितलिङ्गं सर्वसमुद्भवकारणलिङ्गम् ।
अष्टदरिद्रविनाशनलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम् ॥ 7 ॥
सुरगुरुसुरवरपूजितलिङ्गं सुरवनपुष्पसदार्चितलिङ्गम् ।
परात्परपरमात्मकलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम् ॥ 8 ॥
लिङ्गाष्टकमिदं पुण्यं यः पठेच्छिवसन्निधौ ।
शिवलोकमवाप्नोति शिवेन सह मोदते ॥ 9 ॥`,
    transliteration: `brahmamurārisurārcitaliṅgaṃ nirmalabhāsitaśobhitaliṅgam |
janmajaduḥkhavināśakaliṅgaṃ tat praṇamāmi sadāśivaliṅgam || 1 ||
devamunipravarārcitaliṅgaṃ kāmadahanakaruṇākaraliṅgam |
rāvaṇadarpavināśakaliṅgaṃ tat praṇamāmi sadāśivaliṅgam || 2 ||
sarvasugandhasulepitaliṅgaṃ buddhivivardhanakāraṇaliṅgam |
siddhasurāsuravanditaliṅgaṃ tat praṇamāmi sadāśivaliṅgam || 3 ||
kanakamahāmaṇibhūṣitaliṅgaṃ phaṇipativeṣṭitaśobhitaliṅgam |
dakṣasuyajñavināśanaliṅgaṃ tat praṇamāmi sadāśivaliṅgam || 4 ||
kuṅkumacandanalepitaliṅgaṃ paṅkajahārasuśobhitaliṅgam |
sañcitapāpavināśakaliṅgaṃ tat praṇamāmi sadāśivaliṅgam || 5 ||
devagaṇārcitasevitaliṅgaṃ bhāvairbhaktibhireva ca liṅgam |
dinakarakoṭiprabhākaraliṅgaṃ tat praṇamāmi sadāśivaliṅgam || 6 ||
aṣṭadalopariveṣṭitaliṅgaṃ sarvasamudbhavakāraṇaliṅgam |
aṣṭadaridravināśanaliṅgaṃ tat praṇamāmi sadāśivaliṅgam || 7 ||
suragurusuravarapūjitaliṅgaṃ suravanapuṣpasadārcitaliṅgam |
parātparaparamātmakaliṅgaṃ tat praṇamāmi sadāśivaliṅgam || 8 ||
liṅgāṣṭakamidaṃ puṇyaṃ yaḥ paṭhecchivasannidhau |
śivalokamavāpnoti śivena saha modate || 9 ||`,
    category: 'stotra',
    categoryLabel: 'Shaiva Stotra',
    categoryLabelHi: 'शैव स्तोत्र',
    rishi: 'परंपरा / महर्षि व्यास (Classical Shaiva Tradition)',
    devata: 'सदाशिव / शिवलिङ्ग (Sadashiva / Paramashiva)',
    chhandas: 'तोटक (Toṭaka)',
    source: 'Shaiva Agamas & Puranas',
    sourceCoordinates: 'Verses 1–8 with phala-shruti (complete)',
    sourceHref: '/scripture/lingapuran/',
    wordMeanings: [
      { sanskrit: 'ब्रह्ममुरारिसुरार्चित', iast: 'brahmamurārisurārcita', hindi: 'ब्रह्मा, विष्णु तथा देवताओं द्वारा पूजित', english: 'Worshipped by Brahma, Vishnu, and all celestials' },
      { sanskrit: 'निर्मलभासितशोभित', iast: 'nirmalabhāsitaśobhita', hindi: 'निर्मल और दिव्य कान्ति से सुशोभित', english: 'Adorned with pure, immaculate radiance' },
      { sanskrit: 'जन्मजदुःखविनाशक', iast: 'janmajaduḥkhavināśaka', hindi: 'जन्म-मरण के सांसारिक दुःखों का नाशक', english: 'Destroyer of the sorrows born of worldly rebirth' },
      { sanskrit: 'तत् प्रणमामि सदाशिवलिङ्गम्', iast: 'tat praṇamāmi sadāśivaliṅgam', hindi: 'उस पावन सदाशिव लिङ्ग को मैं प्रणाम करता हूँ', english: 'I bow to that sacred Linga of Sadashiva' },
      { sanskrit: 'कामदहं', iast: 'kāmadahaṃ', hindi: 'कामदेव (वासना) को भस्म करने वाला', english: 'The burner of lust and desire' },
      { sanskrit: 'करुणाकर', iast: 'karuṇākara', hindi: 'करुणा की अगाध खान', english: 'The ocean of compassion' },
      { sanskrit: 'रावणदर्पविनाशन', iast: 'rāvaṇadarpavināśana', hindi: 'रावण के अहंकार का मर्दन करने वाला', english: 'The subduer of Ravana’s arrogant pride' },
    ],
    hindiMeaning: `1. जिस लिंग की पूजा ब्रह्मा, विष्णु और देवता करते हैं, जो निर्मल प्रकाश से सुशोभित है और जो जन्म से उपजे दुःखों का नाश करता है, उस सदाशिव-लिंग को मैं प्रणाम करता हूँ।
2. जो देवताओं और श्रेष्ठ मुनियों द्वारा पूजित है, जिसने कामदेव को भस्म किया, जो करुणा का भण्डार है और जिसने रावण के अभिमान को नष्ट किया, उस सदाशिव-लिंग को मैं प्रणाम करता हूँ।
3. जो सब सुगन्धित द्रव्यों से भली-भाँति लेपित है, जो बुद्धि के विकास का कारण है और जिसकी वन्दना सिद्ध, देवता और असुर करते हैं, उस सदाशिव-लिंग को मैं प्रणाम करता हूँ।
4. जो सोने और बड़ी-बड़ी मणियों से अलंकृत है, जो नागराज से लिपटकर शोभा पाता है और जिसने दक्ष के यज्ञ का विनाश किया, उस सदाशिव-लिंग को मैं प्रणाम करता हूँ।
5. जो कुमकुम और चन्दन से लेपित है, कमल की माला से सुशोभित है और संचित पापों का नाश करता है, उस सदाशिव-लिंग को मैं प्रणाम करता हूँ।
6. जिसकी देवगण पूजा और सेवा करते हैं, जो भाव और भक्ति से ही प्राप्त होता है और जो करोड़ों सूर्यों के समान प्रकाशमान है, उस सदाशिव-लिंग को मैं प्रणाम करता हूँ।
7. जो आठ दलों वाले कमल पर विराजमान है, जो सबकी उत्पत्ति का कारण है और जो आठ प्रकार की दरिद्रता का नाश करता है, उस सदाशिव-लिंग को मैं प्रणाम करता हूँ।
8. जो देवगुरु बृहस्पति और श्रेष्ठ देवताओं द्वारा पूजित है, जिसकी अर्चना सदा देव-उद्यान के पुष्पों से होती है और जो परे से भी परे, परमात्म-स्वरूप है, उस सदाशिव-लिंग को मैं प्रणाम करता हूँ।
9. जो इस पुण्यदायी लिंगाष्टक का पाठ शिव के सान्निध्य में करता है, वह शिवलोक को प्राप्त होता है और शिव के साथ आनन्द पाता है।`,
    englishMeaning: `1. The Linga worshipped by Brahma, Vishnu and the gods, shining with spotless radiance, which ends the sorrows born of birth: to that eternal Shiva-linga I bow.
2. Worshipped by gods and the foremost sages, burner of desire, a mine of compassion, destroyer of Ravana's pride: to that eternal Shiva-linga I bow.
3. Anointed with every fragrance, the cause of growth in wisdom, revered by siddhas, gods and asuras alike: to that eternal Shiva-linga I bow.
4. Adorned with gold and great gems, beautiful with the king of serpents coiled around it, destroyer of Daksha's sacrifice: to that eternal Shiva-linga I bow.
5. Smeared with saffron and sandal paste, graced with a garland of lotuses, destroyer of sins gathered over time: to that eternal Shiva-linga I bow.
6. Worshipped and served by hosts of gods, reached through feeling and devotion alone, radiant as ten million suns: to that eternal Shiva-linga I bow.
7. Enthroned upon the eight-petalled lotus, the cause from which all things arise, destroyer of the eight kinds of poverty: to that eternal Shiva-linga I bow.
8. Worshipped by the teacher of the gods and the best of gods, ever honoured with flowers from the celestial gardens, beyond the highest, the supreme Self: to that eternal Shiva-linga I bow.
9. Whoever recites this sacred Lingashtakam in the presence of Shiva attains the world of Shiva and rejoices with him.`,
    significance: 'The Shiva Linga symbolizes the formless, infinite, and unmanifest ground of pure consciousness. The Lingashtakam reminds spiritual seekers that devotion to Shiva dissolves the illusion of ego, cleanses desire, and leads to liberation from samsara.',
    significanceHi: 'शिवलिङ्ग परमात्मा के निराकार, असीम और शाश्वत स्वरूप का प्रतीक है। लिङ्गाष्टकम् हमें सिखाता है कि शिव पूजा केवल बाह्य अनुष्ठान नहीं, बल्कि वासना, अहंकार और अज्ञान को भस्म करके अंतरात्मा की शुद्धि प्राप्त करने की साधना है।',
    faqs: [
      {
        question: 'What does the Shiva Linga represent in classical Vedanta and Shaivism?',
        answer: 'The word ‘Linga’ means mark, sign, or symbol. It represents the formless, beginningless, and endless source into which the entire cosmos dissolves and from which it emerges (Skanda Purana).',
      },
      {
        question: 'What is the benefit of reciting the Lingashtakam?',
        answer: 'Regular chanting cultivates inner tranquility, frees the mind from compulsive desires and pride, and instills deep devotion to Lord Shiva.',
      },
    ],
  },
  {
    id: 'shiva-panchakshara-stotram',
    slug: 'shiva-panchakshara-stotram',
    title: 'Shiva Panchakshara Stotram',
    titleHi: 'शिवपञ्चाक्षरस्तोत्रम्',
    sanskrit: `नागेन्द्रहाराय त्रिलोचनाय भस्माङ्गरागाय महेश्वराय ।
नित्याय शुद्धाय दिगम्बराय तस्मै नकाराय नमः शिवाय ॥ 1 ॥
मन्दाकिनीसलिलचन्दनचर्चिताय नन्दीश्वरप्रमथनाथमहेश्वराय ।
मन्दारमुख्यबहुपुष्पसुपूजिताय तस्मै मकाराय नमः शिवाय ॥ 2 ॥
शिवाय गौरीवदनाब्जवृन्दसूर्याय दक्षाध्वरनाशकाय ।
श्रीनीलकण्ठाय वृषध्वजाय तस्मै शिकाराय नमः शिवाय ॥ 3 ॥
वसिष्ठकुम्भोद्भवगौतमार्यमुनीन्द्रदेवार्चितशेखराय ।
चन्द्रार्कवैश्वानरलोचनाय तस्मै वकाराय नमः शिवाय ॥ 4 ॥
यक्षस्वरूपाय जटाधराय पिनाकहस्ताय सनातनाय ।
दिव्याय देवाय दिगम्बराय तस्मै यकाराय नमः शिवाय ॥ 5 ॥
पञ्चाक्षरमिदं पुण्यं यः पठेच्छिवसन्निधौ ।
शिवलोकमवाप्नोति शिवेन सह मोदते ॥ 6 ॥`,
    transliteration: `nāgendrahārāya trilocanāya bhasmāṅgarāgāya maheśvarāya |
nityāya śuddhāya digambarāya tasmai nakārāya namaḥ śivāya || 1 ||
mandākinīsalilacandanacarcitāya nandīśvarapramathanāthamaheśvarāya |
mandāramukhyabahupuṣpasupūjitāya tasmai makārāya namaḥ śivāya || 2 ||
śivāya gaurīvadanābjavṛndasūryāya dakṣādhvaranāśakāya |
śrīnīlakaṇṭhāya vṛṣadhvajāya tasmai śikārāya namaḥ śivāya || 3 ||
vasiṣṭhakumbhodbhavagautamāryamunīndradevārcitaśekharāya |
candrārkavaiśvānaralocanāya tasmai vakārāya namaḥ śivāya || 4 ||
yakṣasvarūpāya jaṭādharāya pinākahastāya sanātanāya |
divyāya devāya digambarāya tasmai yakārāya namaḥ śivāya || 5 ||
pañcākṣaramidaṃ puṇyaṃ yaḥ paṭhecchivasannidhau |
śivalokamavāpnoti śivena saha modate || 6 ||`,
    category: 'stotra',
    categoryLabel: 'Panchakshara Stotra',
    categoryLabelHi: 'पञ्चाक्षर स्तोत्र',
    rishi: 'आदिशंकराचार्य (Adi Shankaracharya)',
    devata: 'भगवान् शिव (Bhagavan Shiva / The Supreme Consciousness)',
    chhandas: 'उपजाति (Upajāti)',
    source: 'Stotra Sahitya of Adi Shankara',
    sourceCoordinates: 'Verses 1–5 with phala-shruti (complete)',
    sourceHref: '/scripture/shivpurana/',
    wordMeanings: [
      { sanskrit: 'नागेन्द्रहाराय', iast: 'nāgendrahārāya', hindi: 'सर्पों के राजा का हार धारण करने वाले', english: 'Who wears the king of serpents as a garland' },
      { sanskrit: 'त्रिलोचनाय', iast: 'trilocanāya', hindi: 'तीन नेत्रों वाले (ज्ञाननेत्रधारी)', english: 'The three-eyed one (possessor of wisdom)' },
      { sanskrit: 'भस्माङ्गरागाय', iast: 'bhasmāṅgarāgāya', hindi: 'पवित्र भस्म का अंगराग लगाने वाले', english: 'Whose body is anointed with holy ashes' },
      { sanskrit: 'महेश्वराय', iast: 'maheśvarāya', hindi: 'देवाधिदेव महेश्वर', english: 'The Supreme Lord of all' },
      { sanskrit: 'नित्याय शुद्धाय दिगम्बराय', iast: 'nityāya śuddhāya digambarāya', hindi: 'शाश्वत, परम पवित्र और दिगम्बर (अनन्त)', english: 'Eternal, immaculate, and infinite like space' },
      { sanskrit: 'तस्मै नकाराय नमः शिवाय', iast: 'tasmai nakārāya namaḥ śivāya', hindi: 'उस ‘न’ अक्षर स्वरूप शिव को नमस्कार है', english: 'To that Shiva embodied as syllable "Na", salutations!' },
      { sanskrit: 'मन्दाकिनीसलिल', iast: 'mandākinīsalila', hindi: 'आकाशगंगा के पवित्र जल से', english: 'With the celestial Ganga waters' },
      { sanskrit: 'तस्मै मकाराय नमः शिवाय', iast: 'tasmai makārāya namaḥ śivāya', hindi: 'उस ‘म’ अक्षर स्वरूप शिव को नमस्कार है', english: 'To that Shiva embodied as syllable "Ma", salutations!' },
    ],
    hindiMeaning: `1. जिनका हार नागराज है, जिनके तीन नेत्र हैं, जिनके अंगों पर भस्म का लेप है, जो महेश्वर हैं, नित्य हैं, शुद्ध हैं और दिशाएँ ही जिनके वस्त्र हैं, उन 'न' कार-स्वरूप शिव को नमस्कार है।
2. जो गंगाजल और चन्दन से चर्चित हैं, नन्दीश्वर और प्रमथगणों के स्वामी महेश्वर हैं, और मन्दार तथा अनेक पुष्पों से भली-भाँति पूजित हैं, उन 'म' कार-स्वरूप शिव को नमस्कार है।
3. जो कल्याण-स्वरूप हैं, गौरी के मुख-कमल को खिलाने वाले सूर्य हैं, दक्ष के यज्ञ का नाश करने वाले हैं, नीलकण्ठ हैं और जिनकी ध्वजा पर वृषभ है, उन 'शि' कार-स्वरूप शिव को नमस्कार है।
4. जिनके मस्तक की पूजा वसिष्ठ, अगस्त्य, गौतम आदि श्रेष्ठ मुनि और देवता करते हैं, और चन्द्रमा, सूर्य तथा अग्नि जिनके नेत्र हैं, उन 'व' कार-स्वरूप शिव को नमस्कार है।
5. जो यक्ष-रूप धारण करते हैं, जटाधारी हैं, हाथ में पिनाक धनुष रखते हैं, सनातन हैं, दिव्य हैं, देव हैं और दिगम्बर हैं, उन 'य' कार-स्वरूप शिव को नमस्कार है।
6. जो इस पुण्यदायी पञ्चाक्षर स्तोत्र का पाठ शिव के सान्निध्य में करता है, वह शिवलोक को प्राप्त होता है और शिव के साथ आनन्द पाता है।`,
    englishMeaning: `1. To him whose necklace is the king of serpents, the three-eyed one, whose body is smeared with ash, the great Lord, eternal, pure, clothed in the directions: to that Shiva, the syllable 'na', salutations.
2. To him anointed with the waters of the Ganga and sandal paste, the great Lord, master of Nandi and the pramatha hosts, richly worshipped with mandara and many other flowers: to that Shiva, the syllable 'ma', salutations.
3. To the auspicious one, the sun that opens the lotus of Gauri's face, destroyer of Daksha's sacrifice, the blue-throated one whose banner bears the bull: to that Shiva, the syllable 'shi', salutations.
4. To him whose crown is worshipped by Vasishtha, Agastya, Gautama and other great sages and by the gods, whose eyes are the moon, the sun and fire: to that Shiva, the syllable 'va', salutations.
5. To him who took the form of a yaksha, who wears matted locks and holds the Pinaka bow, the eternal one, divine, the god clothed in the directions: to that Shiva, the syllable 'ya', salutations.
6. Whoever recites this sacred hymn of the five syllables in the presence of Shiva attains the world of Shiva and rejoices with him.`,
    significance: 'Composed by Adi Shankaracharya, this stotra meditates on the esoteric significance of each syllable in the great five-syllable mantra "Na-Ma-Shi-Va-Ya". It represents the mastery of the five elements and complete surrender of individual ego to the transcendent Divine.',
    significanceHi: 'आदिशंकराचार्य विरचित शिवपञ्चाक्षर स्तोत्र ‘ॐ नमः शिवाय’ मन्त्र के पाँचों अक्षरों (न, म, शि, वा, य) में निहित तत्त्व-दर्शन का ध्यान कराता है। यह पाँचों तत्त्वों (पृथ्वी, जल, अग्नि, वायु, आकाश) के स्वामी परमात्मा के प्रति पूर्ण समर्पण का मार्ग है।',
    faqs: [
      {
        question: 'What is the significance of the 5 syllables in the Shiva Panchakshara Stotram?',
        answer: 'The five syllables (Na, Ma, Shi, Va, Ya) represent the Pancha Bhutas (five primordial elements: Earth, Water, Fire, Air, Space) as well as the five cosmic functions of the Supreme Divine: creation, preservation, dissolution, concealment, and grace.',
      },
      {
        question: 'Who composed the Shiva Panchakshara Stotram?',
        answer: 'It was composed by the great Advaita Vedanta philosopher, Jagadguru Adi Shankaracharya (8th century CE).',
      },
    ],
  },
  {
    id: 'achyutashtakam',
    slug: 'achyutashtakam',
    title: 'Achyutashtakam',
    titleHi: 'अच्युताष्टकम्',
    sanskrit: `अच्युतं केशवं रामनारायणं कृष्णदामोदरं वासुदेवं हरिम् ।
श्रीधरं माधवं गोपिकावल्लभं जानकीनायकं रामचन्द्रं भजे ॥ 1 ॥
अच्युतं केशवं सत्यभामाधवं माधवं श्रीधरं राधिकाराधितम् ।
इन्दिरामन्दिरं चेतसा सुन्दरं देवकीनन्दनं नन्दजं सन्दधे ॥ 2 ॥
विष्णवे जिष्णवे शङ्खिने चक्रिणे रुक्मिणीरागिणे जानकीजानये ।
वल्लवीवल्लभायार्चितायात्मने कंसविध्वंसिने वंशिने ते नमः ॥ 3 ॥
कृष्ण गोविन्द हे राम नारायण श्रीपते वासुदेवाजित श्रीनिधे ।
अच्युतानन्त हे माधवाधोक्षज द्वारकानायक द्रौपदीरक्षक ॥ 4 ॥
राक्षसक्षोभितः सीतया शोभितो दण्डकारण्यभूपुण्यताकारणः ।
लक्ष्मणेनान्वितो वानरैः सेवितोऽगस्त्यसम्पूजितो राघवः पातु माम् ॥ 5 ॥
धेनुकारिष्टहानिष्टकृद्द्वेषिणां केशिहा कंसहृद्वंशिकावादकः ।
पूतनाकोपकः सूरजाखेलनो बालगोपालकः पातु मां सर्वदा ॥ 6 ॥
विद्युदुद्योतवत्प्रस्फुरद्वाससं प्रावृडम्भोदवत्प्रोल्लसद्विग्रहम् ।
वन्यया मालया शोभितोरःस्थलं लोहिताङ्घ्रिद्वयं वारिजाक्षं भजे ॥ 7 ॥
कुञ्चितैः कुन्तलैर्भ्राजमानाननं रत्नमौलिं लसत्कुण्डलं गण्डयोः ।
हारकेयूरकं कङ्कणप्रोज्ज्वलं किङ्किणीमञ्जुलं श्यामलं तं भजे ॥ 8 ॥
अच्युतस्याष्टकं यः पठेदिष्टदं प्रेमतः प्रत्यहं पूरुषः सस्पृहम् ।
वृत्ततः सुन्दरं वेद्यविश्वम्भरं तस्य वश्यो हरिर्जायते सत्वरम् ॥ 9 ॥`,
    transliteration: `acyutaṃ keśavaṃ rāmanārāyaṇaṃ kṛṣṇadāmodaraṃ vāsudevaṃ harim |
śrīdharaṃ mādhavaṃ gopikāvallabhaṃ jānakīnāyakaṃ rāmacandraṃ bhaje || 1 ||
acyutaṃ keśavaṃ satyabhāmādhavaṃ mādhavaṃ śrīdharaṃ rādhikārādhitam |
indirāmandiraṃ cetasā sundaraṃ devakīnandanaṃ nandajaṃ sandadhe || 2 ||
viṣṇave jiṣṇave śaṅkhine cakriṇe rukmiṇīrāgiṇe jānakījānaye |
vallavīvallabhāyārcitāyātmane kaṃsavidhvaṃsine vaṃśine te namaḥ || 3 ||
kṛṣṇa govinda he rāma nārāyaṇa śrīpate vāsudevājita śrīnidhe |
acyutānanta he mādhavādhokṣaja dvārakānāyaka draupadīrakṣaka || 4 ||
rākṣasakṣobhitaḥ sītayā śobhito daṇḍakāraṇyabhūpuṇyatākāraṇaḥ |
lakṣmaṇenānvito vānaraiḥ sevito'gastyasampūjito rāghavaḥ pātu mām || 5 ||
dhenukāriṣṭahāniṣṭakṛddveṣiṇāṃ keśihā kaṃsahṛdvaṃśikāvādakaḥ |
pūtanākopakaḥ sūrajākhelano bālagopālakaḥ pātu māṃ sarvadā || 6 ||
vidyududyotavatprasphuradvāsasaṃ prāvṛḍambhodavatprollasadvigraham |
vanyayā mālayā śobhitoraḥsthalaṃ lohitāṅghridvayaṃ vārijākṣaṃ bhaje || 7 ||
kuñcitaiḥ kuntalairbhrājamānānanaṃ ratnamauliṃ lasatkuṇḍalaṃ gaṇḍayoḥ |
hārakeyūrakaṃ kaṅkaṇaprojjvalaṃ kiṅkiṇīmañjulaṃ śyāmalaṃ taṃ bhaje || 8 ||
acyutasyāṣṭakaṃ yaḥ paṭhediṣṭadaṃ premataḥ pratyahaṃ pūruṣaḥ saspṛham |
vṛttataḥ sundaraṃ vedyaviśvambharaṃ tasya vaśyo harirjāyate satvaram || 9 ||`,
    category: 'stotra',
    categoryLabel: 'Bhakti Ashtakam',
    categoryLabelHi: 'भक्ति अष्टकम्',
    rishi: 'आदिशंकराचार्य (Adi Shankaracharya)',
    devata: 'श्री हरि विष्णु / राम व कृष्ण (Sri Hari Vishnu, Rama & Krishna)',
    chhandas: 'भुजङ्गप्रयात (Bhujaṅgaprayāta)',
    source: 'Stotra Sahitya of Adi Shankara',
    sourceCoordinates: 'Verses 1–8 with phala-shruti (complete)',
    sourceHref: '/scripture/bhagavatapurana/',
    wordMeanings: [
      { sanskrit: 'अच्युतं', iast: 'acyutam', hindi: 'जो अपने स्वरूप से कभी विचलित नहीं होते', english: 'The Infallible One who never falls from His divine state' },
      { sanskrit: 'केशवं', iast: 'keśavam', hindi: 'सृष्टि के स्वामी अथवा सुन्दर केशों वाले', english: 'Lord of creation or He of glorious hair' },
      { sanskrit: 'रामनारायणं', iast: 'rāmanārāyaṇam', hindi: 'श्रीराम तथा सर्वव्यापी नारायण', english: 'Sri Rama and omnipresent Narayana' },
      { sanskrit: 'कृष्णदामोदरं', iast: 'kṛṣṇadāmodaram', hindi: 'श्रीकृष्ण तथा वात्सल्य-बन्धन में बंधे दामोदर', english: 'Sri Krishna and Damodara bound by love' },
      { sanskrit: 'वासुदेवं हरिम्', iast: 'vāsudevaṃ harim', hindi: 'सर्वव्यापक वासुदेव तथा दुःखहारी हरि', english: 'All-pervading Vasudeva and sorrow-dispelling Hari' },
      { sanskrit: 'जानकीनायकं रामचंद्रं भजे', iast: 'jānakīnāyakaṃ rāmacandraṃ bhaje', hindi: 'माता सीता के प्रियतम श्री रामचन्द्र का मैं भजन करता हूँ', english: 'I revere Sri Ramachandra, beloved Lord of Janaki' },
      { sanskrit: 'राधिका-आराधितम्', iast: 'rādhikā-ārādhitam', hindi: 'श्री राधा जी द्वारा सुपूजित', english: 'Lovingly worshipped by Sri Radhika' },
      { sanskrit: 'इन्दिरामन्दिरं', iast: 'indirāmandiram', hindi: 'भगवती लक्ष्मी का नित्य निवास-स्थल', english: 'The eternal abode of Goddess Lakshmi' },
    ],
    hindiMeaning: `1. मैं अच्युत, केशव, राम, नारायण, कृष्ण, दामोदर, वासुदेव, हरि, श्रीधर, माधव, गोपियों के प्रिय और जानकी के स्वामी रामचन्द्र का भजन करता हूँ।
2. अच्युत, केशव, सत्यभामा के पति, माधव, श्रीधर, राधा द्वारा आराधित, लक्ष्मी के निवास-स्थान, मन को सुन्दर लगने वाले, देवकी के पुत्र और नन्द के लाड़ले को मैं अपने हृदय में धारण करता हूँ।
3. सर्वव्यापक, विजयी, शंख और चक्र धारण करने वाले, रुक्मिणी के प्रेमी, जानकी के पति, गोपियों के प्रिय, सबसे पूजित, सबके आत्मा, कंस का विनाश करने वाले और बाँसुरी बजाने वाले, आपको नमस्कार है।
4. हे कृष्ण! हे गोविन्द! हे राम! हे नारायण! हे लक्ष्मीपति! हे वासुदेव! हे अजित! हे श्रीनिधि! हे अच्युत! हे अनन्त! हे माधव! हे अधोक्षज! हे द्वारका के स्वामी! हे द्रौपदी के रक्षक!
5. जिन्होंने राक्षसों को विचलित किया, जो सीता के साथ शोभित हैं, जो दण्डकवन की भूमि को पवित्र करने वाले हैं, लक्ष्मण जिनके साथ हैं, वानर जिनकी सेवा करते हैं और अगस्त्य मुनि जिनकी पूजा करते हैं, वे रघुवंशी राम मेरी रक्षा करें।
6. जिन्होंने धेनुक, अरिष्ट आदि अनिष्ट करने वाले द्वेषियों को मारा, केशी और कंस का वध किया, जो बाँसुरी बजाते हैं, पूतना पर कुपित हुए और यमुना में क्रीड़ा करते हैं, वे बालगोपाल सदा मेरी रक्षा करें।
7. जिनका वस्त्र बिजली की चमक के समान दमकता है, जिनका शरीर वर्षा के मेघ के समान शोभित है, जिनका वक्षःस्थल वनमाला से सुशोभित है और जिनके दोनों चरण लाल हैं, उन कमलनयन का मैं भजन करता हूँ।
8. जिनका मुख घुँघराले केशों से दमकता है, जिनके सिर पर रत्नजटित मुकुट है, गालों पर कुण्डल झिलमिलाते हैं, जो हार और बाजूबन्द पहनते हैं, कंगनों से जगमगाते हैं और करधनी की घण्टियों से मनोहर लगते हैं, उन श्यामसुन्दर का मैं भजन करता हूँ।
9. जो मनुष्य मनोकामना पूरी करने वाले, छन्द से सुन्दर इस अच्युताष्टक का प्रतिदिन प्रेम और लगन से पाठ करता है, विश्व का पालन करने वाले हरि शीघ्र ही उसके वश में हो जाते हैं।`,
    englishMeaning: `1. I worship Achyuta, Keshava, Rama, Narayana, Krishna, Damodara, Vasudeva, Hari, Shridhara, Madhava, the beloved of the gopis, and Ramachandra, the lord of Janaki.
2. Achyuta, Keshava, husband of Satyabhama, Madhava, Shridhara, worshipped by Radha, the dwelling of Lakshmi, beautiful to the heart, son of Devaki and darling of Nanda: him I hold in my heart.
3. To you, the all-pervading, the victorious, bearer of conch and discus, beloved of Rukmini, husband of Janaki, darling of the cowherd women, the worshipped one, the Self of all, destroyer of Kamsa, player of the flute: salutations.
4. O Krishna, O Govinda, O Rama, O Narayana, lord of Shri, O Vasudeva, the unconquered, treasure of Shri; O Achyuta, the endless, O Madhava, Adhokshaja, lord of Dvaraka, protector of Draupadi!
5. He who shook the rakshasas, radiant beside Sita, who made the land of the Dandaka forest holy, accompanied by Lakshmana, served by the vanaras and honoured by Agastya: may that Raghava protect me.
6. Slayer of Dhenuka, Arishta and other hostile evildoers, slayer of Keshi and Kamsa, player of the flute, who was wrathful towards Putana and played in the Yamuna: may that young cowherd protect me always.
7. I worship the lotus-eyed one, whose garment flashes like lightning, whose body glows like a rain cloud, whose chest is adorned with a garland of forest flowers, and whose two feet are rosy red.
8. I worship that dark-hued one, whose face shines framed by curling locks, who wears a jewelled crown and earrings gleaming against his cheeks, a necklace and armlets, who sparkles with bracelets and is charming with tinkling waist-bells.
9. Whoever recites daily, with love and longing, this Achyutashtakam, which grants what is wished for and is beautiful in its metre, wins over Hari, the sustainer of the universe, swiftly.`,
    significance: 'Composed by Adi Shankaracharya, the Achyutashtakam weaves together the sacred names of Vishnu, Rama, and Krishna. It highlights the Vedantic insight that the various divine incarnations are manifestations of the one infallible, changeless Reality (Achyuta).',
    significanceHi: 'अच्युताष्टकम् भगवन्नाम-संकीर्तन का अनुपम स्तोत्र है। आदिशंकराचार्य ने इसमें दर्शाया है कि राम, कृष्ण और नारायण एक ही अविभाज्य परब्रह्म के विविध रूप हैं। निष्काम भाव से इन पवित्र नामों का स्मरण अंतःकरण को शांत और भयमुक्त बनाता है।',
    faqs: [
      {
        question: 'What does the divine name "Achyuta" mean?',
        answer: '‘Achyuta’ (अच्युत) means that which never falls, slips, or changes. It refers to the Supreme Being whose eternal perfection, truth, and compassion never diminish regardless of cosmic cycles.',
      },
      {
        question: 'Who composed the Achyutashtakam?',
        answer: 'The Achyutashtakam was composed by Jagadguru Adi Shankaracharya in the 8th century CE.',
      },
    ],
  },
  {
    id: 'ganapati-atharvashirsha',
    slug: 'ganapati-atharvashirsha',
    title: 'Ganapati Atharvashirsha',
    titleHi: 'श्री गणपति अथर्वशीर्ष',
    sanskrit: `ॐ नमस्ते गणपतये । त्वमेव प्रत्यक्षं तत्त्वमसि ।
त्वमेव केवलं कर्ताऽसि । त्वमेव केवलं धर्ताऽसि ।
त्वमेव केवलं हर्ताऽसि । त्वमेव सर्वं खल्विदं ब्रह्मासि ।
त्वं साक्षादात्माऽसि नित्यम् ॥ 1 ॥
ऋतं वच्मि । सत्यं वच्मि ।
अव त्वं माम् । अव वक्तारम् । अव श्रोतारम् ।
अव दातारम् । अव धातारम् । अवानूचानमव शिष्यम् ।
अव पश्चात्तात् । अव पुरस्तात् । अवोत्तरात्तात् ।
अव दक्षिणात्तात् । अव चोर्ध्वात्तात् । अवाधरात्तात् ।
सर्वतो मां पाहि पाहि समन्तात् ॥ 2 ॥
त्वं वाङ्मयस्त्वं चिन्मयः । त्वमानन्दमयस्त्वं ब्रह्ममयः ।
त्वं सच्चिदानन्दाद्वितीयोऽसि । त्वं प्रत्यक्षं ब्रह्मासि ।
त्वं ज्ञानमयो विज्ञानमयोऽसि ॥ 3 ॥
सर्वं जगदिदं त्वत्तो जायते । सर्वं जगदिदं त्वत्तस्तिष्ठति ।
सर्वं जगदिदं त्वयि लयमेष्यति । सर्वं जगदिदं त्वयि प्रत्येति ।
त्वं भूमिरापोऽनलोऽनिलो नभः । त्वं चत्वारि वाक्पदानि ॥ 4 ॥
त्वं गुणत्रयातीतः । त्वमवस्थात्रयातीतः । त्वं देहत्रयातीतः । त्वं कालत्रयातीतः ।
त्वं मूलाधारस्थितोऽसि नित्यम् । त्वं शक्तित्रयात्मकः ।
त्वां योगिनो ध्यायन्ति नित्यम् ।
त्वं ब्रह्मा त्वं विष्णुस्त्वं रुद्रस्त्वमिन्द्रस्त्वमग्निस्त्वं वायुस्त्वं सूर्यस्त्वं चन्द्रमास्त्वं ब्रह्म भूर्भुवः स्वरोम् ॥ 5 ॥
गणादिं पूर्वमुच्चार्य वर्णादिं तदनन्तरम् । अनुस्वारः परतरः । अर्धेन्दुलसितम् । तारेण ऋद्धम् ।
एतत्तव मनुस्वरूपम् । गकारः पूर्वरूपम् । अकारो मध्यमरूपम् । अनुस्वारश्चान्त्यरूपम् । बिन्दुरुत्तररूपम् ।
नादः सन्धानम् । संहिता सन्धिः । सैषा गणेशविद्या ।
गणक ऋषिः । निचृद्गायत्री छन्दः । गणपतिर्देवता । ॐ गं गणपतये नमः ॥ 6 ॥
एकदन्ताय विद्महे वक्रतुण्डाय धीमहि ।
तन्नो दन्ती प्रचोदयात् ॥ 7 ॥
एकदन्तं चतुर्हस्तं पाशमङ्कुशधारिणम् । रदं च वरदं हस्तैर्बिभ्राणं मूषकध्वजम् ।
रक्तं लम्बोदरं शूर्पकर्णकं रक्तवाससम् । रक्तगन्धानुलिप्ताङ्गं रक्तपुष्पैः सुपूजितम् ।
भक्तानुकम्पिनं देवं जगत्कारणमच्युतम् । आविर्भूतं च सृष्ट्यादौ प्रकृतेः पुरुषात्परम् ।
एवं ध्यायति यो नित्यं स योगी योगिनां वरः ॥ 8 ॥
नमो व्रातपतये । नमो गणपतये । नमः प्रमथपतये ।
नमस्तेऽस्तु लम्बोदरायैकदन्ताय विघ्ननाशिने शिवसुताय श्रीवरदमूर्तये नमो नमः ॥ 9 ॥
एतदथर्वशीर्षं योऽधीते । स ब्रह्मभूयाय कल्पते । स सर्वतः सुखमेधते । स सर्वविघ्नैर्न बाध्यते । स पञ्चमहापापात्प्रमुच्यते ।
सायमधीयानो दिवसकृतं पापं नाशयति । प्रातरधीयानो रात्रिकृतं पापं नाशयति ।
सायं प्रातः प्रयुञ्जानोऽपापो भवति । सर्वत्राधीयानोऽपविघ्नो भवति । धर्मार्थकाममोक्षं च विन्दति ॥ 10 ॥
इदमथर्वशीर्षमशिष्याय न देयम् । यो यदि मोहाद्दास्यति स पापीयान् भवति ।
सहस्रावर्तनाद्यं यं काममधीते तं तमनेन साधयेत् ॥ 11 ॥
अनेन गणपतिमभिषिञ्चति स वाग्मी भवति । चतुर्थ्यामनश्नन् जपति स विद्यावान् भवति ।
इत्यथर्वणवाक्यम् । ब्रह्माद्यावरणं विद्यात् । न बिभेति कदाचनेति ॥ 12 ॥
यो दूर्वाङ्कुरैर्यजति स वैश्रवणोपमो भवति । यो लाजैर्यजति स यशोवान् भवति । स मेधावान् भवति ।
यो मोदकसहस्रेण यजति स वाञ्छितफलमवाप्नोति । यः साज्यसमिद्भिर्यजति स सर्वं लभते स सर्वं लभते ॥ 13 ॥
अष्टौ ब्राह्मणान् सम्यग्ग्राहयित्वा सूर्यवर्चस्वी भवति ।
सूर्यग्रहे महानद्यां प्रतिमासन्निधौ वा जप्त्वा सिद्धमन्त्रो भवति ।
महाविघ्नात्प्रमुच्यते । महादोषात्प्रमुच्यते । महापापात्प्रमुच्यते ।
स सर्वविद्भवति स सर्वविद्भवति । य एवं वेद । इत्युपनिषत् ॥ 14 ॥`,
    transliteration: `oṃ namaste gaṇapataye | tvameva pratyakṣaṃ tattvamasi |
tvameva kevalaṃ kartā'si | tvameva kevalaṃ dhartā'si |
tvameva kevalaṃ hartā'si | tvameva sarvaṃ khalvidaṃ brahmāsi |
tvaṃ sākṣādātmā'si nityam || 1 ||
ṛtaṃ vacmi | satyaṃ vacmi |
ava tvaṃ mām | ava vaktāram | ava śrotāram |
ava dātāram | ava dhātāram | avānūcānamava śiṣyam |
ava paścāttāt | ava purastāt | avottarāttāt |
ava dakṣiṇāttāt | ava cordhvāttāt | avādharāttāt |
sarvato māṃ pāhi pāhi samantāt || 2 ||
tvaṃ vāṅmayastvaṃ cinmayaḥ | tvamānandamayastvaṃ brahmamayaḥ |
tvaṃ saccidānandādvitīyo'si | tvaṃ pratyakṣaṃ brahmāsi |
tvaṃ jñānamayo vijñānamayo'si || 3 ||
sarvaṃ jagadidaṃ tvatto jāyate | sarvaṃ jagadidaṃ tvattastiṣṭhati |
sarvaṃ jagadidaṃ tvayi layameṣyati | sarvaṃ jagadidaṃ tvayi pratyeti |
tvaṃ bhūmirāpo'nalo'nilo nabhaḥ | tvaṃ catvāri vākpadāni || 4 ||
tvaṃ guṇatrayātītaḥ | tvamavasthātrayātītaḥ | tvaṃ dehatrayātītaḥ | tvaṃ kālatrayātītaḥ |
tvaṃ mūlādhārasthito'si nityam | tvaṃ śaktitrayātmakaḥ |
tvāṃ yogino dhyāyanti nityam |
tvaṃ brahmā tvaṃ viṣṇustvaṃ rudrastvamindrastvamagnistvaṃ vāyustvaṃ sūryastvaṃ candramāstvaṃ brahma bhūrbhuvaḥ svarom || 5 ||
gaṇādiṃ pūrvamuccārya varṇādiṃ tadanantaram | anusvāraḥ parataraḥ | ardhendulasitam | tāreṇa ṛddham |
etattava manusvarūpam | gakāraḥ pūrvarūpam | akāro madhyamarūpam | anusvāraścāntyarūpam | binduruttararūpam |
nādaḥ sandhānam | saṃhitā sandhiḥ | saiṣā gaṇeśavidyā |
gaṇaka ṛṣiḥ | nicṛdgāyatrī chandaḥ | gaṇapatirdevatā | oṃ gaṃ gaṇapataye namaḥ || 6 ||
ekadantāya vidmahe vakratuṇḍāya dhīmahi |
tanno dantī pracodayāt || 7 ||
ekadantaṃ caturhastaṃ pāśamaṅkuśadhāriṇam | radaṃ ca varadaṃ hastairbibhrāṇaṃ mūṣakadhvajam |
raktaṃ lambodaraṃ śūrpakarṇakaṃ raktavāsasam | raktagandhānuliptāṅgaṃ raktapuṣpaiḥ supūjitam |
bhaktānukampinaṃ devaṃ jagatkāraṇamacyutam | āvirbhūtaṃ ca sṛṣṭyādau prakṛteḥ puruṣātparam |
evaṃ dhyāyati yo nityaṃ sa yogī yogināṃ varaḥ || 8 ||
namo vrātapataye | namo gaṇapataye | namaḥ pramathapataye |
namaste'stu lambodarāyaikadantāya vighnanāśine śivasutāya śrīvaradamūrtaye namo namaḥ || 9 ||
etadatharvaśīrṣaṃ yo'dhīte | sa brahmabhūyāya kalpate | sa sarvataḥ sukhamedhate | sa sarvavighnairna bādhyate | sa pañcamahāpāpātpramucyate |
sāyamadhīyāno divasakṛtaṃ pāpaṃ nāśayati | prātaradhīyāno rātrikṛtaṃ pāpaṃ nāśayati |
sāyaṃ prātaḥ prayuñjāno'pāpo bhavati | sarvatrādhīyāno'pavighno bhavati | dharmārthakāmamokṣaṃ ca vindati || 10 ||
idamatharvaśīrṣamaśiṣyāya na deyam | yo yadi mohāddāsyati sa pāpīyān bhavati |
sahasrāvartanādyaṃ yaṃ kāmamadhīte taṃ tamanena sādhayet || 11 ||
anena gaṇapatimabhiṣiñcati sa vāgmī bhavati | caturthyāmanaśnan japati sa vidyāvān bhavati |
ityatharvaṇavākyam | brahmādyāvaraṇaṃ vidyāt | na bibheti kadācaneti || 12 ||
yo dūrvāṅkurairyajati sa vaiśravaṇopamo bhavati | yo lājairyajati sa yaśovān bhavati | sa medhāvān bhavati |
yo modakasahasreṇa yajati sa vāñchitaphalamavāpnoti | yaḥ sājyasamidbhiryajati sa sarvaṃ labhate sa sarvaṃ labhate || 13 ||
aṣṭau brāhmaṇān samyaggrāhayitvā sūryavarcasvī bhavati |
sūryagrahe mahānadyāṃ pratimāsannidhau vā japtvā siddhamantro bhavati |
mahāvighnātpramucyate | mahādoṣātpramucyate | mahāpāpātpramucyate |
sa sarvavidbhavati sa sarvavidbhavati | ya evaṃ veda | ityupaniṣat || 14 ||`,
    category: 'vedic',
    categoryLabel: 'Upanishadic Sukta',
    categoryLabelHi: 'उपनिषद् सूक्त',
    rishi: 'अथर्वा ऋषि (Rishi Atharva)',
    devata: 'श्री गणेश / ओंकारस्वरूप परब्रह्म (Sri Ganesha / Pranava Parabrahma)',
    chhandas: 'वैदिक अनुष्टुप् व गायत्री',
    source: 'Atharvaveda',
    sourceCoordinates: 'Atharvaveda, Ganapati Upanishad 1–14 (complete)',
    sourceHref: '/scripture/atharvaveda/',
    wordMeanings: [
      { sanskrit: 'नमस्ते गणपतये', iast: 'namaste gaṇapataye', hindi: 'हे गणपति! आपको सादर नमस्कार है', english: 'Salutations unto You, O Ganapati' },
      { sanskrit: 'प्रत्यक्षं तत्त्वमसि', iast: 'pratyakṣaṃ tattvamasi', hindi: 'आप ही प्रत्यक्ष परम तत्त्व हैं', english: 'You alone are the manifest supreme Truth' },
      { sanskrit: 'केवलं कर्ताऽसि', iast: 'kevalaṃ kartā\'si', hindi: 'आप ही एकमात्र कर्ता (सृष्टि-कर्ता) हैं', english: 'You alone are the sole creator of all existence' },
      { sanskrit: 'केवलं धर्ताऽसि', iast: 'kevalaṃ dhartā\'si', hindi: 'आप ही एकमात्र धारक व पोषक हैं', english: 'You alone are the sole sustainer of the universe' },
      { sanskrit: 'केवलं हर्ताऽसि', iast: 'kevalaṃ hartā\'si', hindi: 'आप ही एकमात्र संहारक व दुःखहर्ता हैं', english: 'You alone are the dissolver and dispeller of sorrows' },
      { sanskrit: 'सर्वं खल्विदं ब्रह्मासि', iast: 'sarvaṃ khalvidaṃ brahmāsi', hindi: 'यह समस्त दृश्य-जगत निश्चय ही आप स्वरूप ब्रह्म है', english: 'Truly, this entire cosmos is Brahman, which is You' },
      { sanskrit: 'साक्षादात्माऽसि नित्यम्', iast: 'sākṣādātmā\'si nityam', hindi: 'आप ही नित्य प्रत्यक्ष आत्म-तत्त्व हैं', english: 'You are indeed the eternal manifest Self' },
      { sanskrit: 'ऋतं वच्मि सत्यं वच्मि', iast: 'ṛtaṃ vacmi satyaṃ vacmi', hindi: 'मैं ऋत (शाश्वत नियम) कहता हूँ, मैं सत्य कहता हूँ', english: 'I speak cosmic order (Rta), I speak absolute Truth (Satya)' },
      { sanskrit: 'सर्वतो मां पाहि पाहि समन्तात्', iast: 'sarvato māṃ pāhi pāhi samantāt', hindi: 'सब ओर से मेरी रक्षा करें, रक्षा करें', english: 'From all directions protect me, protect me completely' },
    ],
    hindiMeaning: `1. हे गणपति, आपको नमस्कार। आप ही प्रत्यक्ष तत्त्व हैं। आप ही अकेले कर्ता, धारण करने वाले और संहार करने वाले हैं। यह सब कुछ आप ही ब्रह्म हैं। आप ही साक्षात् नित्य आत्मा हैं।
2. मैं ऋत कहता हूँ, सत्य कहता हूँ। आप मेरी रक्षा करें; बोलने वाले, सुनने वाले, देने वाले, धारण करने वाले, विद्या पढ़ाने वाले गुरु और शिष्य की रक्षा करें। पीछे से, आगे से, उत्तर से, दक्षिण से, ऊपर से और नीचे से रक्षा करें; सब ओर से मेरी रक्षा करें।
3. आप वाणी-स्वरूप और चैतन्य-स्वरूप हैं; आनन्दमय और ब्रह्ममय हैं। आप अद्वितीय सच्चिदानन्द हैं, प्रत्यक्ष ब्रह्म हैं, ज्ञानमय और विज्ञानमय हैं।
4. यह सारा जगत आपसे उत्पन्न होता है, आपमें स्थित है, आपमें लीन होगा और आपमें ही लौटता है। आप पृथ्वी, जल, अग्नि, वायु और आकाश हैं; वाणी के चारों स्तर भी आप हैं।
5. आप तीनों गुणों, तीनों अवस्थाओं, तीनों शरीरों और तीनों कालों से परे हैं। आप नित्य मूलाधार में स्थित हैं; तीनों शक्तियाँ आपका स्वरूप हैं; योगी नित्य आपका ध्यान करते हैं। आप ब्रह्मा, विष्णु, रुद्र, इन्द्र, अग्नि, वायु, सूर्य, चन्द्रमा, ब्रह्म और भूः भुवः स्वः ओम् हैं।
6. गण का पहला अक्षर 'ग्' पहले बोलकर, फिर वर्णों का पहला 'अ', उसके बाद अनुस्वार, जो अर्धचन्द्र से सुशोभित और ओंकार से युक्त हो, यही आपके मन्त्र का स्वरूप है: 'ग' पहला रूप, 'अ' बीच का, अनुस्वार अन्तिम, बिन्दु उत्तर रूप, नाद उन्हें जोड़ने वाला और संहिता सन्धि है। यही गणेश-विद्या है। इसके ऋषि गणक, छन्द निचृद्गायत्री और देवता गणपति हैं। ॐ गं गणपतये नमः।
7. हम एकदन्त को जानते हैं, वक्रतुण्ड का ध्यान करते हैं; वे दन्ती हमारी बुद्धि को प्रेरित करें।
8. एक दाँत वाले, चार भुजाओं वाले, पाश और अंकुश धारण करने वाले, हाथों में टूटा दाँत और वरमुद्रा लिए, मूषक-ध्वज वाले, लाल वर्ण, लम्बे उदर और सूप जैसे कानों वाले, लाल वस्त्र पहने, लाल चन्दन से लिपे, लाल फूलों से पूजित, भक्तों पर दया करने वाले, जगत के कारण, अच्युत, सृष्टि के आरम्भ में प्रकट हुए, प्रकृति और पुरुष से परे देव का जो नित्य ऐसा ध्यान करता है, वह योगियों में श्रेष्ठ योगी है।
9. व्रातों (समूहों) के स्वामी को नमस्कार, गणों के स्वामी को नमस्कार, प्रमथों के स्वामी को नमस्कार। लम्बोदर, एकदन्त, विघ्नों का नाश करने वाले, शिव के पुत्र, श्री वरद मूर्ति आपको बार-बार नमस्कार।
10. जो इस अथर्वशीर्ष का अध्ययन करता है, वह ब्रह्म-भाव के योग्य होता है, सब ओर से सुख पाता है, विघ्नों से बाधित नहीं होता और पाँच महापापों से छूटता है। सन्ध्या को पढ़ने से दिन के और प्रातः पढ़ने से रात के पाप नष्ट होते हैं; दोनों समय पढ़ने वाला निष्पाप और सर्वत्र पढ़ने वाला विघ्न-रहित होता है, और धर्म, अर्थ, काम और मोक्ष पाता है।
11. यह अथर्वशीर्ष अयोग्य शिष्य को नहीं देना चाहिए; जो मोहवश देता है, वह पाप का भागी होता है। हज़ार आवृत्ति करके जिस कामना से इसे पढ़ा जाए, वह इससे सिद्ध होती है।
12. जो इससे गणपति का अभिषेक करता है, वह वाग्मी होता है; जो चतुर्थी को उपवास रखकर इसका जप करता है, वह विद्यावान होता है। यह अथर्वण ऋषि का वचन है। ब्रह्मा आदि के आवरण को जानने वाला कभी भय नहीं पाता।
13. जो दूर्वा के अंकुरों से पूजा करता है, वह कुबेर के समान होता है; जो खील से पूजा करता है, वह यशस्वी और मेधावी होता है; जो हज़ार मोदकों से पूजा करता है, वह मनचाहा फल पाता है; जो घी सहित समिधाओं से हवन करता है, वह सब कुछ पाता है।
14. आठ ब्राह्मणों को इसे भली-भाँति ग्रहण कराने वाला सूर्य के समान तेजस्वी होता है। सूर्यग्रहण में, महानदी के तट पर या प्रतिमा के सामने इसका जप करने से मन्त्र सिद्ध होता है; वह बड़े विघ्नों, बड़े दोषों और बड़े पापों से छूटता है और सर्वज्ञ होता है, जो ऐसा जानता है। यही उपनिषद् है।`,
    englishMeaning: `1. Salutations to you, Ganapati. You alone are the visible truth. You alone are the creator, the sustainer and the destroyer. You alone are all this, Brahman. You are the eternal Self itself.
2. I speak what is right; I speak what is true. Protect me; protect the speaker and the listener, the giver and the holder, the teacher and the student. Protect from behind and from before, from the north and the south, from above and below. Protect me on every side.
3. You are speech and you are consciousness; you are bliss and you are Brahman. You are being, consciousness and bliss, without a second. You are Brahman made visible. You are knowledge and understanding.
4. This whole world is born from you, stands in you, will dissolve into you and returns to you. You are earth, water, fire, air and space. You are the four levels of speech.
5. You are beyond the three gunas, the three states, the three bodies and the three times. You dwell always in the root centre; you are the three powers; yogis meditate on you always. You are Brahma, Vishnu, Rudra, Indra, Agni, Vayu, Surya, the moon, Brahman, and bhuh, bhuvah, svah, Om.
6. First utter the first letter of 'gana', then the first of the letters (a), then the nasal, graced with the half moon and joined to Om: this is the form of your mantra. 'G' is its first form, 'a' its middle, the nasal its last, the bindu its higher form; the resonance joins them and the joining is their union. This is the knowledge of Ganesha. Its seer is Ganaka, its metre nichrid gayatri, its deity Ganapati. Om gam ganapataye namah.
7. We know the one-tusked; we meditate on the one with the curved trunk. May that tusked one inspire our minds.
8. One-tusked, four-armed, holding the noose and the goad, bearing in his hands the tusk and the gesture of blessing, with the mouse on his banner; red, big-bellied, with ears like winnowing fans, in red garments, his body anointed with red sandal, worshipped with red flowers; compassionate to devotees, the cause of the world, imperishable, who appeared at the beginning of creation, beyond nature and spirit: whoever meditates on him so every day is the best of yogis.
9. Salutations to the lord of the hosts, to the lord of the ganas, to the lord of the pramathas. Salutations to you, big-bellied, one-tusked, destroyer of obstacles, son of Shiva, the glorious form that grants boons, again and again.
10. Whoever studies this Atharvashirsha becomes fit for Brahman, prospers in every way, is not hindered by obstacles, and is freed of the five great sins. Studied in the evening it destroys the sins of the day; studied in the morning, the sins of the night. Studying morning and evening one becomes free of sin; studying everywhere, free of obstacles, and gains dharma, wealth, desire fulfilled and liberation.
11. This Atharvashirsha should not be given to one who is not a true student; whoever gives it out of delusion incurs sin. Whatever wish one recites it for a thousand times, that wish one accomplishes by it.
12. Whoever bathes Ganapati with it becomes eloquent. Whoever recites it fasting on Chaturthi becomes learned. This is the word of Atharvan. Knowing the coverings beginning with Brahma, one never fears.
13. Whoever worships with shoots of durva grass becomes like Kubera; with puffed rice, renowned and wise; with a thousand modakas, gains the fruit desired; with fuel sticks and ghee, gains everything.
14. Teaching it properly to eight brahmins, one shines like the sun. Reciting it during a solar eclipse, on the bank of a great river or before an image, one masters the mantra, is freed of great obstacles, great faults and great sins, and becomes all-knowing: who knows this. Thus the Upanishad.`,
    significance: 'The Ganapati Atharvashirsha is an Upanishadic hymn from the Atharvaveda revered as the crest-jewel of Ganesha literature. It establishes Lord Ganesha not merely as the remover of obstacles, but as the supreme transcendent Brahman (Para Brahman), the embodiment of the sacred syllable Om (Pranava), and the foundation of all physical and metaphysical realities.',
    significanceHi: 'गणपति अथर्वशीर्ष अथर्ववेद का अत्यंत पवित्र उपनिषद् है। इसमें भगवान् श्रीगणेश को मात्र विघ्नहर्ता ही नहीं, अपितु सम्पूर्ण ब्रह्माण्ड के मूल कारण, ओंकारस्वरूप परब्रह्म और सबके अंतर्यामी आत्मा के रूप में प्रतिष्ठापित किया गया है। इसका नित्य पाठ बुद्धि, विवेक, एकाग्रता और समस्त विघ्नों के निवारण हेतु अमोघ माना गया है।',
    faqs: [
      {
        question: 'Which Veda does the Ganapati Atharvashirsha belong to?',
        answer: 'It belongs to the Atharvaveda and is also celebrated as the Ganapati Upanishad in the classical canon of 108 Upanishads.',
      },
      {
        question: 'What spiritual benefits are associated with reciting Ganapati Atharvashirsha?',
        answer: 'Classical commentaries state that meditating upon this Upanishadic hymn removes inner and outer obstacles, aligns the intellect with divine discernment (buddhi), and brings realization of the inner Self.',
      },
    ],
  },
  {
    id: 'sankat-mochan-hanuman-ashtak',
    slug: 'sankat-mochan-hanuman-ashtak',
    title: 'Sankat Mochan Hanuman Ashtak',
    titleHi: 'संकटमोचन हनुमानाष्टक',
    sanskrit: `बाल समय रबि भक्षि लियो तब, तीनहुं लोक भयो अँधियारो ।
ताहि सो त्रास भयो जग को, यह संकट काहु सों जात न टारो ॥
देवन आनि करी बिनती तब, छाँड़ि दियो रबि कष्ट निवारो ।
को नहिं जानत है जग में कपि, संकटमोचन नाम तिहारो ॥ 1 ॥
बालि की त्रास कपीस बसै गिरि, जात महाप्रभु पंथ निहारो ।
चौंकि चले नभ देखि कपि, तब रूप धरे मुनि विप्र पधारो ॥
कपि संग लाए मिलाए कृपाकर, बालि बधो रघुवीर पुकारो ।
को नहिं जानत है जग में कपि, संकटमोचन नाम तिहारो ॥ 2 ॥
लाय सजीवन लखन जियाये, श्री रघुबीर हरषि उर लाये ।
रघुवर दीन्ही बहुत बड़ाई, तुम मम प्रिय भरतहि सम भाई ॥
संकट तैं हनुमान छुड़ावै, मन क्रम बचन ध्यान जो लावै ।
को नहिं जानत है जग में कपि, संकटमोचन नाम तिहारो ॥ 3 ॥`,
    transliteration: `bāla samaya rabi bhakṣi liyo taba, tīnahuṃ loka bhayo a~dhiyāro |
tāhi so trāsa bhayo jaga ko, yaha saṃkaṭa kāhu soṃ jāta na ṭāro ||
devana āni karī binatī taba, chā~ṛi diyo rabi kaṣṭa nivāro |
ko nahiṃ jānata hai jaga meṃ kapi, saṃkaṭamocana nāma tihāro || 1 ||
bāli kī trāsa kapīsa basai giri, jāta mahāprabhu paṃtha nihāro |
cauṃki cale nabha dekhi kapi, taba rūpa dhare muni vipra padhāro ||
kapi saṃga lāe milāe kṛpākara, bāli badho raghavīra pukāro |
ko nahiṃ jānata hai jaga meṃ kapi, saṃkaṭamocana nāma tihāro || 2 ||
lāya sajīvana lakhana jiyāye, śrī raghabīra haraṣi ura lāye |
raghuvara dīnhī bahuta baṛāī, tuma mama priya bharatahi sama bhāī |
saṃkaṭa taiṃ hanumāna chuṛāvai, mana krama bacana dhyāna jo lāvai |
ko nahiṃ jānata hai jaga meṃ kapi, saṃkaṭamocana nāma tihāro || 3 ||`,
    category: 'stotra',
    categoryLabel: 'Bhakti Ashtakam',
    categoryLabelHi: 'संकटनाशक अष्टक',
    rishi: 'गोस्वामी तुलसीदास (Goswami Tulsidas)',
    devata: 'श्री हनुमान (Lord Hanuman / Sankat Mochan)',
    chhandas: 'मत्तगयन्द सवैया (Mattagayanda Savaiya)',
    source: 'Stotra Sahitya of Goswami Tulsidas',
    sourceCoordinates: 'Hanuman Ashtak, Verses 1-8',
    sourceHref: '/scripture/ramcharitmanas/',
    wordMeanings: [
      { sanskrit: 'बाल समय', iast: 'bāla samaya', hindi: 'बाल्यावस्था में', english: 'In early childhood' },
      { sanskrit: 'रबि भक्षि लियो तब', iast: 'rabi bhakṣi liyo taba', hindi: 'सूर्यदेव को फल समझकर मुख में रख लिया', english: 'Swallowed the sun mistaking it for a fruit' },
      { sanskrit: 'तीनहुं लोक भयो अँधियारो', iast: 'tīnahuṃ loka bhayo a~dhiyāro', hindi: 'तीनों लोकों में अंधकार छा गया', english: 'Darkness engulfed all three realms' },
      { sanskrit: 'देवन आनि करी बिनती', iast: 'devana āni karī binatī', hindi: 'देवताओं ने आकर विनय-प्रार्थना की', english: 'The gods assembled and offered supplications' },
      { sanskrit: 'छाँड़ि दियो रबि कष्ट निवारो', iast: 'chā~ṛi diyo rabi kaṣṭa nivāro', hindi: 'सूर्य को छोड़ दिया और सबका संकट दूर किया', english: 'Released the sun and dispelled their grave affliction' },
      { sanskrit: 'को नहिं जानत है जग में कपि', iast: 'ko nahiṃ jānata hai jaga meṃ kapi', hindi: 'हे कपीश्वर! संसार में कौन नहीं जानता', english: 'Who in this world does not know, O Lord of primates' },
      { sanskrit: 'संकटमोचन नाम तिहारो', iast: 'saṃkaṭamocana nāma tihāro', hindi: 'आपका प्रसिद्ध नाम संकटमोचन है', english: 'That Your holy name is the Deliverer from Distress' },
    ],
    hindiMeaning: 'हे कपीश्वर हनुमान जी! बाल्यावस्था में आपने सूर्यदेव को निगल लिया था, जिससे तीनों लोकों में अंधकार व्याप्त हो गया था। उस संकट को कोई टाल नहीं पा रहा था। तब समस्त देवताओं ने आकर आपसे प्रार्थना की, तब आपने सूर्य को मुक्त कर जगत का महासंकट दूर किया। इस संसार में ऐसा कौन है जो आपके मंगलकारी नाम \'संकटमोचन\' को नहीं जानता!',
    englishMeaning: 'O beloved Hanuman, King of primates! In Your childhood, You leapt up and swallowed the sun, causing darkness to fall across all three realms. No being in creation could avert that crisis. When all the gods assembled and made humble supplications, You compassionately released the sun and dispelled their immense dread. Who in this vast world is unaware that Your glorious name is Sankat Mochan—the Dispeller of all distress!',
    significance: 'Composed in the rhythmic Mattagayanda Savaiya meter by Goswami Tulsidas, Sankat Mochan Hanuman Ashtak recounts eight pivotal moments where Lord Hanuman rescued gods, sages, Sugriva, Lakshmana, and Sri Rama from seemingly insurmountable perils. Millions recite it whenever confronting overwhelming life trials, sickness, and anxiety.',
    significanceHi: 'गोस्वामी तुलसीदास कृत संकटमोचन हनुमानाष्टक आठ सवैयों में भगवान् हनुमान जी द्वारा देवताओं, सुग्रीव, लक्ष्मण और विभीषण के प्राणों व संकटों की रक्षा की अमर गाथा है। जब जीवन में घोर विपत्ति या मन में भय और असमंजस उत्पन्न होता है, तब इसके पाठ से तुरंत आत्मबल, धैर्य और निर्भयता की अनुभूति होती है।',
    faqs: [
      {
        question: 'Who composed the Sankat Mochan Hanuman Ashtak?',
        answer: 'It was composed by Goswami Tulsidas, the venerated saint-poet of the Ramcharitmanas and Hanuman Chalisa.',
      },
      {
        question: 'What does the title "Sankat Mochan" mean?',
        answer: '‘Sankat’ means crisis, peril, or sorrow, and ‘Mochan’ means one who liberates or dispels. Thus Sankat Mochan means ‘The Deliverer from all Distress’.',
      },
    ],
  },
  {
    id: 'bajrang-baan',
    slug: 'bajrang-baan',
    title: 'Bajrang Baan',
    titleHi: 'बजरंग बाण',
    sanskrit: `दोहा:
निश्चय प्रेम प्रतीति ते, बिनय करैं सनमान ।
तेहि के कारज सकल शुभ, सिद्ध करैं हनुमान ॥
चौपाई:
जय हनुमन्त सन्त हितकारी । सुन लीजै प्रभु अरज हमारी ॥ 1 ॥
जन के काज बिलम्ब न कीजै । आतुर दौरि महा सुख दीजै ॥ 2 ॥
जैसे कूदि सिन्धु महिपारा । सुरसा बदन पैठि बिस्तारा ॥ 3 ॥
आगे जाय लंकिनी रोका । मारेहु लात गई सुरलोका ॥ 4 ॥
जाय बिभीषन को सुख दीन्हा । सीता निरखि परमपद लीन्हा ॥ 5 ॥
बाग उजारि सिन्धु महँ बोरा । अति आतुर जमकातर तोरा ॥ 6 ॥
अक्षय कुमार मारि संहारा । लूम लपेटि लंक को जारा ॥ 7 ॥
लाह समान लंक जरि गई । जय जय धुनि सुरपुर नभ भई ॥ 8 ॥
अब बिलम्ब केहि कारन स्वामी । कृपा करहु उर अन्तरयामी ॥ 9 ॥
जय जय लखन प्रान के दाता । आतुर ह्वै दुख करहु निपाता ॥ 10 ॥
जै हनुमान जयति बल-सागर । सुर-समूह-समरथ भट-नागर ॥ 11 ॥
ॐ हनु हनु हनु हनुमन्त हठीले । बैरिहि मारु बज्र की कीले ॥ 12 ॥
ॐ ह्नीं ह्नीं ह्नीं हनुमन्त कपीसा । ॐ हुं हुं हुं हनु अरि उर सीसा ॥ 13 ॥
जय अंजनि कुमार बलवन्ता । शंकरसुवन बीर हनुमन्ता ॥ 14 ॥
बदन कराल काल-कुल-घालक । राम सहाय सदा प्रतिपालक ॥ 15 ॥
भूत, प्रेत, पिसाच निसाचर । अगिन बेताल काल मारी मर ॥ 16 ॥
इन्हें मारु, तोहि सपथ राम की । राखु नाथ मरजाद नाम की ॥ 17 ॥
सत्य होहु हरि सपथ पाइ कै । राम दूत धरु मारु धाइ कै ॥ 18 ॥
जय जय जय हनुमन्त अगाधा । दुख पावत जन केहि अपराधा ॥ 19 ॥
पूजा जप तप नेम अचारा । नहिं जानत कछु दास तुम्हारा ॥ 20 ॥
बन उपबन मग गिरि गृह माहीं । तुम्हरे बल हौं डरपत नाहीं ॥ 21 ॥
जनकसुता हरि दास कहावौ । ताकी सपथ बिलम्ब न लावौ ॥ 22 ॥
जै जै जै धुनि होत अकासा । सुमिरत होय दुसह दुख नासा ॥ 23 ॥
चरन पकरि, कर जोरि मनावौं । यहि औसर अब केहि गोहरावौं ॥ 24 ॥
उठु, उठु, चलु, तोहि राम दुहाई । पायँ परौं, कर जोरि मनाई ॥ 25 ॥
ॐ चं चं चं चं चपल चलन्ता । ॐ हनु हनु हनु हनु हनुमन्ता ॥ 26 ॥
ॐ हं हं हाँक देत कपि चंचल । ॐ सं सं सहमि पराने खल-दल ॥ 27 ॥
अपने जन को तुरत उबारौ । सुमिरत होय आनंद हमारौ ॥ 28 ॥
यह बजरंग-बाण जेहि मारै । ताहि कहौ फिरि कवन उबारै ॥ 29 ॥
पाठ करै बजरंग-बाण की । हनुमत रक्षा करै प्रान की ॥ 30 ॥
यह बजरंग बाण जो जापैं । तासों भूत-प्रेत सब कापैं ॥ 31 ॥
धूप देय जो जपै हमेसा । ताके तन नहिं रहै कलेसा ॥ 32 ॥
दोहा:
उर प्रतीति दृढ़, सरन ह्वै, पाठ करै धरि ध्यान ।
बाधा सब हर, करैं सब काम सफल हनुमान ॥`,
    transliteration: `dohā:
niścaya prema pratīti te, binaya karaiṃ sanamāna |
tehi ke kāraja sakala śubha, siddha karaiṃ hanumāna ||
caupāī:
jaya hanumanta santa hitakārī | suna lījai prabhu araja hamārī || 1 ||
jana ke kāja bilamba na kījai | ātura dauri mahā sukha dījai || 2 ||
jaise kūdi sindhu mahipārā | surasā badana paiṭhi bistārā || 3 ||
āge jāya laṃkinī rokā | mārehu lāta gaī suralokā || 4 ||
jāya bibhīṣana ko sukha dīnhā | sītā nirakhi paramapada līnhā || 5 ||
bāga ujāri sindhu maham̐ borā | ati ātura jamakātara torā || 6 ||
akṣaya kumāra māri saṃhārā | lūma lapeṭi laṃka ko jārā || 7 ||
lāha samāna laṃka jari gaī | jaya jaya dhuni surapura nabha bhaī || 8 ||
aba bilamba kehi kārana svāmī | kṛpā karahu ura antarayāmī || 9 ||
jaya jaya lakhana prāna ke dātā | ātura hvai dukha karahu nipātā || 10 ||
jai hanumāna jayati bala-sāgara | sura-samūha-samaratha bhaṭa-nāgara || 11 ||
oṃ hanu hanu hanu hanumanta haṭhīle | bairihi māru bajra kī kīle || 12 ||
oṃ hnīṃ hnīṃ hnīṃ hanumanta kapīsā | oṃ huṃ huṃ huṃ hanu ari ura sīsā || 13 ||
jaya aṃjani kumāra balavantā | śaṃkarasuvana bīra hanumantā || 14 ||
badana karāla kāla-kula-ghālaka | rāma sahāya sadā pratipālaka || 15 ||
bhūta, preta, pisāca nisācara | agina betāla kāla mārī mara || 16 ||
inheṃ māru, tohi sapatha rāma kī | rākhu nātha marajāda nāma kī || 17 ||
satya hohu hari sapatha pāi kai | rāma dūta dharu māru dhāi kai || 18 ||
jaya jaya jaya hanumanta agādhā | dukha pāvata jana kehi aparādhā || 19 ||
pūjā japa tapa nema acārā | nahiṃ jānata kachu dāsa tumhārā || 20 ||
bana upabana maga giri gṛha māhīṃ | tumhare bala hauṃ ḍarapata nāhīṃ || 21 ||
janakasutā hari dāsa kahāvau | tākī sapatha bilamba na lāvau || 22 ||
jai jai jai dhuni hota akāsā | sumirata hoya dusaha dukha nāsā || 23 ||
carana pakari, kara jori manāvauṃ | yahi ausara aba kehi goharāvauṃ || 24 ||
uṭhu, uṭhu, calu, tohi rāma duhāī | pāyam̐ parauṃ, kara jori manāī || 25 ||
oṃ caṃ caṃ caṃ caṃ capala calantā | oṃ hanu hanu hanu hanu hanumantā || 26 ||
oṃ haṃ haṃ hām̐ka deta kapi caṃcala | oṃ saṃ saṃ sahami parāne khala-dala || 27 ||
apane jana ko turata ubārau | sumirata hoya ānaṃda hamārau || 28 ||
yaha bajaraṃga-bāṇa jehi mārai | tāhi kahau phiri kavana ubārai || 29 ||
pāṭha karai bajaraṃga-bāṇa kī | hanumata rakṣā karai prāna kī || 30 ||
yaha bajaraṃga bāṇa jo jāpaiṃ | tāsoṃ bhūta-preta saba kāpaiṃ || 31 ||
dhūpa deya jo japai hamesā | tāke tana nahiṃ rahai kalesā || 32 ||
dohā:
ura pratīti dṛḍha, sarana hvai, pāṭha karai dhari dhyāna |
bādhā saba hara, karaiṃ saba kāma saphala hanumāna ||`,
    category: 'stotra',
    categoryLabel: 'Kavacha & Raksha Stotra',
    categoryLabelHi: 'कवच व रक्षा स्तोत्र',
    rishi: 'गोस्वामी तुलसीदास (Goswami Tulsidas)',
    devata: 'श्री हनुमान (Lord Hanuman / Bajrang Bali)',
    chhandas: 'चौपाई एवं दोहा (Chaupai & Doha)',
    source: 'Bhakti Sahitya of Goswami Tulsidas',
    sourceCoordinates: 'Opening doha, 32 chaupais and closing doha (complete)',
    sourceHref: '/scripture/ramcharitmanas/',
    wordMeanings: [
      { sanskrit: 'निश्चय प्रेम प्रतीति ते', iast: 'niścaya prema pratīti te', hindi: 'दृढ़ निष्ठा, अनन्य प्रेम और विश्वास के साथ', english: 'With unwavering love, firm faith, and devotion' },
      { sanskrit: 'बिनय करैं सनमान', iast: 'binaya karaiṃ sanamāna', hindi: 'जो आदरपूर्वक प्रार्थना करता है', english: 'Whoever offers humble and reverent prayers' },
      { sanskrit: 'तेहि के कारज सकल शुभ', iast: 'tehi ke kāraja sakala śubha', hindi: 'उसके सभी शुभ कार्य', english: 'All virtuous endeavors of that devotee' },
      { sanskrit: 'सिद्ध करैं हनुमान', iast: 'siddha karaiṃ hanumāna', hindi: 'श्री हनुमान जी सिद्ध कर देते हैं', english: 'Are brought to fruition by Lord Hanuman' },
      { sanskrit: 'संत हितकारी', iast: 'saṃta hitakārī', hindi: 'संतों और सज्जनों का कल्याण करने वाले', english: 'Benefactor of saints and spiritual seekers' },
      { sanskrit: 'अरज हमारी', iast: 'araja hamārī', hindi: 'हमारी विनम्र प्रार्थना', english: 'Our heartfelt petition' },
      { sanskrit: 'महा सुख दीजै', iast: 'mahā sukha dījai', hindi: 'परम शांति व सुख प्रदान करें', english: 'Bestow supreme peace and bliss' },
      { sanskrit: 'एहि बजरंग बाण', iast: 'ehi bajaraṃga bāṇa', hindi: 'यह अमोघ बजरंग बाण', english: 'This unerring arrow of Bajrang Bali' },
    ],
    hindiMeaning: `दोहा. जो लोग पक्के निश्चय, प्रेम और विश्वास के साथ आदरपूर्वक विनती करते हैं, उनके सब शुभ काम हनुमान जी सिद्ध कर देते हैं।
1. हे सन्तों का हित करने वाले हनुमान जी, आपकी जय हो। हे प्रभु, हमारी विनती सुन लीजिए।
2. अपने भक्त के काम में देर न कीजिए; जल्दी दौड़कर आइए और बड़ा सुख दीजिए।
3. जैसे आप समुद्र लाँघकर उस पार गए और सुरसा के फैले हुए मुँह में घुसकर निकल आए,
4. आगे जाने पर लंकिनी ने आपको रोका; आपने उसे एक लात मारी और वह देवलोक चली गई।
5. आपने जाकर विभीषण को सुख दिया और सीता जी के दर्शन करके परम आनन्द पाया।
6. आपने अशोक वाटिका उजाड़कर (राक्षसों को) समुद्र में डुबो दिया और बड़ी तेज़ी से यम के समान भयानक योद्धाओं को तोड़ डाला।
7. आपने अक्षयकुमार को मार गिराया और पूँछ में (जलता कपड़ा) लपेटकर लंका को जला दिया।
8. लंका लाख की तरह जल गई और देवलोक तथा आकाश में जय-जयकार की ध्वनि गूँज उठी।
9. हे स्वामी, अब किस कारण देर कर रहे हैं? हे हृदय की बात जानने वाले, कृपा कीजिए।
10. हे लक्ष्मण जी को प्राण देने वाले, आपकी जय हो; शीघ्र आकर मेरे दुख का नाश कीजिए।
11. हे बल के सागर हनुमान जी, आपकी जय हो; आप देवताओं के समूह में भी समर्थ और श्रेष्ठ योद्धा हैं।
12. हे हठीले हनुमान जी, (शत्रु को) मारिए, मारिए; वज्र की कील से बैरी को मारिए।
13. (बीज मन्त्रों सहित) हे वानरराज हनुमान जी, शत्रु के हृदय और सिर पर प्रहार कीजिए।
14. हे बलवान अंजनीपुत्र, हे शंकर के अंश वीर हनुमान जी, आपकी जय हो।
15. आपका रूप विकराल है, आप काल के कुल का भी नाश करने वाले हैं; आप राम जी के सहायक और सदा रक्षा करने वाले हैं।
16. भूत, प्रेत, पिशाच, निशाचर, अग्नि-बेताल और काल रूपी महामारी, ये सब (आपके नाम से) मर जाते हैं।
17. आपको राम जी की शपथ है, इन्हें मारिए; हे नाथ, अपने नाम की मर्यादा रखिए।
18. हरि की शपथ पाकर उसे सत्य कीजिए; हे रामदूत, दौड़कर (शत्रु को) पकड़िए और मारिए।
19. हे अथाह शक्ति वाले हनुमान जी, आपकी जय हो। आपका भक्त किस अपराध से दुख पा रहा है?
20. आपका यह दास पूजा, जप, तप, नियम और आचार कुछ भी नहीं जानता।
21. वन, उपवन, रास्ते, पर्वत या घर में कहीं भी, आपके बल के भरोसे मैं नहीं डरता।
22. आप जनकनन्दिनी सीता जी और श्रीहरि के दास कहलाते हैं; उनकी शपथ है, देर न कीजिए।
23. आकाश में जय-जयकार की ध्वनि हो रही है; आपका स्मरण करते ही असह्य दुख का नाश हो जाता है।
24. मैं आपके चरण पकड़कर, हाथ जोड़कर मनाता हूँ; इस घड़ी मैं और किसे पुकारूँ?
25. उठिए, उठिए, चलिए, आपको राम जी की दुहाई है; मैं पाँव पड़ता हूँ और हाथ जोड़कर मनाता हूँ।
26. (बीज मन्त्रों सहित) हे तेज़ी से चलने वाले चंचल हनुमान जी, (शत्रु को) मारिए, मारिए।
27. चंचल कपि के हुंकार भरते ही दुष्टों का दल सहमकर भाग जाता है।
28. अपने भक्त को तुरन्त उबारिए; आपका स्मरण करते ही हमें आनन्द मिलता है।
29. यह बजरंग बाण जिसे मारे, उसे फिर कौन बचा सकता है?
30. जो बजरंग बाण का पाठ करता है, हनुमान जी उसके प्राणों की रक्षा करते हैं।
31. जो इस बजरंग बाण का जप करते हैं, उनसे सब भूत-प्रेत काँपते हैं।
32. जो धूप देकर सदा इसका जप करता है, उसके शरीर में कोई कष्ट नहीं रहता।
अन्तिम दोहा. जो हृदय में दृढ़ विश्वास रखकर, शरण में आकर, ध्यान लगाकर पाठ करता है, हनुमान जी उसकी सब बाधाएँ हरकर सब काम सफल करते हैं।`,
    englishMeaning: `Doha. Those who pray with firm resolve, love, faith and reverence: Hanuman brings all their good undertakings to success.
1. Victory to Hanuman, friend of the saints. Lord, hear our plea.
2. Do not delay your devotee's work; come running and give great comfort.
3. Just as you leapt across the ocean, and entered Surasa's widening mouth and came out again,
4. Further on, Lankini barred your way; you struck her and she departed to the heavens.
5. You went and comforted Vibhishana, and on seeing Sita you attained the highest joy.
6. You laid waste the grove, drowned the demons in the sea, and swiftly broke warriors as fearsome as Death.
7. You slew Akshaya Kumara, and with your tail wrapped in flame you set Lanka ablaze.
8. Lanka burned like lac, and cries of victory rang through heaven and sky.
9. Why the delay now, Master? Knower of hearts, show your grace.
10. Victory to you who gave Lakshmana back his life; come quickly and destroy my sorrow.
11. Victory to Hanuman, ocean of strength, mightiest warrior even among the hosts of the gods.
12. Om, strike, strike, strike, resolute Hanuman; strike the foe with a thunderbolt spike.
13. (With seed syllables) O Hanuman, lord of the monkeys, strike the enemy's heart and head.
14. Victory to Anjani's mighty son, the hero Hanuman, born of Shankara.
15. Fearsome of face, destroyer even of Death's clan, helper of Rama and ever the protector.
16. Ghosts, spirits, ghouls, night-roamers, fire-demons and deadly plague all perish (before you).
17. Strike them down, by your oath to Rama; Lord, keep the honour of your name.
18. Bound by your oath to Hari, make it true; messenger of Rama, run, seize and strike.
19. Victory, victory to fathomless Hanuman. For what fault does your devotee suffer?
20. Your servant knows nothing of worship, chanting, austerity, vows or rites.
21. In forest, grove, road, mountain or home, I fear nothing, trusting your strength.
22. You are called the servant of Janaka's daughter and of Hari; by them, do not delay.
23. Cries of victory fill the sky; remembering you, even unbearable sorrow is destroyed.
24. Clasping your feet, with folded hands I entreat you: whom else can I call on at this hour?
25. Rise, rise, come, in Rama's name! I fall at your feet and plead with folded hands.
26. (With seed syllables) O swift-moving Hanuman, strike, strike.
27. When the restless monkey roars his challenge, the hosts of the wicked flee in terror.
28. Rescue your devotee at once; remembering you, we are filled with joy.
29. Whom this arrow of Bajrang strikes, who then can save?
30. Whoever recites the Bajrang Baan, Hanuman guards their life.
31. Those who chant this Bajrang Baan: all ghosts and spirits tremble before them.
32. Whoever offers incense and always chants it, no affliction remains in their body.
Closing doha. Whoever, with firm faith in the heart, taking refuge, recites this with attention: Hanuman removes every obstacle and makes all their work succeed.`,
    significance: 'The Bajrang Baan is an intensely protective prayer invoking Lord Hanuman under the sacred pledge of Sri Rama. The word \'Baan\' signifies an arrow—an unerring spiritual force that penetrates darkness, removes negative psychological blockages, dispels existential fear, and shields the sincere aspirant.',
    significanceHi: 'बजरंग बाण का शाब्दिक अर्थ है \'हनुमान जी का अमोघ बाण\'। यह स्तोत्र भय, नकारात्मक विचार, मानसिक अशांति और आकस्मिक संकटों से रक्षा करने वाला आध्यात्मिक कवच माना जाता है। इसमें श्रीराम की पावन शपथ दिलाकर संकटमोचन हनुमान जी का तीव्र आह्वान किया जाता है, जिससे साधक के मन में अदम्य साहस और निर्भयता का संचार होता है।',
    faqs: [
      {
        question: 'What does the name "Bajrang Baan" signify?',
        answer: '‘Bajrang’ refers to Vajranga (having limbs as strong as an indomitable thunderbolt), and ‘Baan’ means an arrow. It symbolizes an unerring, focused shield of divine protection against negative influences.',
      },
      {
        question: 'How does Bajrang Baan differ from Hanuman Chalisa?',
        answer: 'While the Hanuman Chalisa is a contemplative, comprehensive hymn celebrating Hanuman\'s divine attributes and virtues, the Bajrang Baan is a targeted, resolute protective invocation for dispelling urgent distress and fear.',
      },
    ],
  },
  {
    id: 'mahishasura-mardini-stotram',
    slug: 'mahishasura-mardini-stotram',
    title: 'Mahishasura Mardini Stotram',
    titleHi: 'महिषासुरमर्दिनी स्तोत्रम्',
    sanskrit: `अयि गिरिनन्दिनि नन्दितमेदिनि विश्वविनोदिनि नन्दनुते
गिरिवरविन्ध्यशिरोऽधिनिवासिनि विष्णुविलासिनि जिष्णुनुते ।
भगवति हे शितिकण्ठकुटुम्बिनि भूरिकुटुम्बिनि भूरिकृते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 1 ॥
सुरवरवर्षिणि दुर्धरधर्षिणि दुर्मुखमर्षिणि हर्षरते
त्रिभुवनपोषिणि शङ्करतोषिणि किल्बिषमोषिणि घोषरते ।
दनुजनिरोषिणि दितिसुतरोषिणि दुर्मदशोषिणि सिन्धुसुते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 2 ॥
अयि जगदम्ब मदम्ब कदम्बवनप्रियवासिनि हासरते
शिखरिशिरोमणितुङ्गहिमालयशृङ्गनिजालयमध्यगते ।
मधुमधुरे मधुकैटभगञ्जिनि कैटभभञ्जिनि रासरते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 3 ॥
अयि शतखण्डविखण्डितरुण्डवितुण्डितशुण्डगजाधिपते
रिपुगजगण्डविदारणचण्डपराक्रमशुण्डमृगाधिपते ।
निजभुजदण्डनिपातितखण्डविपातितमुण्डभटाधिपते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 4 ॥
अयि रणदुर्मदशत्रुवधोद्यतदुर्धरनिर्जरशक्तिभृते
चतुरविचारधुरीणमहाशिवदूतकृतप्रमथाधिपते ।
दुरितदुरीहदुराशयदुर्मतिदानवदूतकृतान्तमते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 5 ॥
अयि शरणागतवैरिवधूवरवीरवराभयदानकरे
त्रिभुवनमस्तकशूलविरोधिशिरोऽधिकृतामलशूलकरे ।
दुमिदुमितामरदुन्दुभिनादमहोमुखरीकृततिग्मकरे
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 6 ॥
अयि निजहुङ्कृतिमात्रनिराकृतधूम्रविलोचनधूम्रशते
समरविशोषितशोणितबीजसमुद्भवशोणितबीजलते ।
शिवशिवशुम्भनिशुम्भमहाहवतर्पितभूतपिशाचरते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 7 ॥
धनुरनुसङ्गरणक्षणसङ्गपरिस्फुरदङ्गनटत्कटके
कनकपिशङ्गपृषत्कनिषङ्गरसद्भटशृङ्गहताबटुके ।
कृतचतुरङ्गबलक्षितिरङ्गघटद्बहुरङ्गरटद्बटुके
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 8 ॥
सुरललनाततथेयितथेयिकृताभिनयोदरनृत्यरते
कृतकुकुथःकुकुथोगडदादिकतालकुतूहलगानरते ।
धुधुकुटधुक्कुटधिंधिमितध्वनिधीरमृदङ्गनिनादरते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 9 ॥
जय जय जप्य जये जयशब्दपरस्तुतितत्परविश्वनुते
झणझणझिञ्झिमिझिङ्कृतनूपुरशिञ्जितमोहितभूतपते ।
नटितनटार्धनटीनटनायकनाटितनाट्यसुगानरते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 10 ॥
अयि सुमनःसुमनःसुमनःसुमनःसुमनोहरकान्तियुते
श्रितरजनीरजनीरजनीरजनीरजनीकरवक्त्रवृते ।
सुनयनविभ्रमरभ्रमरभ्रमरभ्रमरभ्रमराधिपते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 11 ॥
सहितमहाहवमल्लमतल्लिकमल्लितरल्लकमल्लरते
विरचितवल्लिकपल्लिकमल्लिकझिल्लिकभिल्लिकवर्गवृते ।
शितकृतफुल्लसमुल्लसितारुणतल्लजपल्लवसल्ललिते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 12 ॥
अविरलगण्डगलन्मदमेदुरमत्तमतङ्गजराजपते
त्रिभुवनभूषणभूतकलानिधिरूपपयोनिधिराजसुते ।
अयि सुदतीजनलालसमानसमोहनमन्मथराजसुते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 13 ॥
कमलदलामलकोमलकान्तिकलाकलितामलभाललते
सकलविलासकलानिलयक्रमकेलिचलत्कलहंसकुले ।
अलिकुलसङ्कुलकुवलयमण्डलमौलिमिलद्बकुलालिकुले
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 14 ॥
करमुरलीरववीजितकूजितलज्जितकोकिलमञ्जुमते
मिलितपुलिन्दमनोहरगुञ्जितरञ्जितशैलनिकुञ्जगते ।
निजगुणभूतमहाशबरीगणसद्गुणसम्भृतकेलितले
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 15 ॥
कटितटपीतदुकूलविचित्रमयूखतिरस्कृतचन्द्ररुचे
प्रणतसुरासुरमौलिमणिस्फुरदंशुलसन्नखचन्द्ररुचे ।
जितकनकाचलमौलिपदोर्जितनिर्भरकुञ्जरकुम्भकुचे
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 16 ॥
विजितसहस्रकरैकसहस्रकरैकसहस्रकरैकनुते
कृतसुरतारकसङ्गरतारकसङ्गरतारकसूनुसुते ।
सुरथसमाधिसमानसमाधिसमाधिसमाधिसुजातरते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 17 ॥
पदकमलं करुणानिलये वरिवस्यति योऽनुदिनं स शिवे
अयि कमले कमलानिलये कमलानिलयः स कथं न भवेत् ।
तव पदमेव परम्पदमित्यनुशीलयतो मम किं न शिवे
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 18 ॥
कनकलसत्कलसिन्धुजलैरनुषिञ्चति तेगुणरङ्गभुवम्
भजति स किं न शचीकुचकुम्भतटीपरिरम्भसुखानुभवम् ।
तव चरणं शरणं करवाणि नतामरवाणि निवासि शिवम्
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 19 ॥
तव विमलेन्दुकुलं वदनेन्दुमलं सकलं ननु कूलयते
किमु पुरुहूतपुरीन्दुमुखी सुमुखीभिरसौ विमुखीक्रियते ।
मम तु मतं शिवनामधने भवती कृपया किमुत क्रियते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 20 ॥
अयि मयि दीनदयालुतया कृपयैव त्वया भवितव्यमुमे
अयि जगतो जननी कृपयासि यथासि तथानुमितासिरते ।
यदुचितमत्र भवत्युररीकुरुतादुरुतापमपाकुरुते
जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥ 21 ॥
स्तुतिमिमां स्तिमितः सुसमाधिना नियमतो यमतोऽनुदिनं पठेत् ।
परमया रमया स निषेव्यते परिजनोऽरिजनोऽपि च तं भजेत् ॥ 22 ॥`,
    transliteration: `ayi girinandini nanditamedini viśvavinodini nandanute
girivaravindhyaśiro'dhinivāsini viṣṇuvilāsini jiṣṇunute |
bhagavati he śitikaṇṭhakuṭumbini bhūrikuṭumbini bhūrikṛte
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 1 ||
suravaravarṣiṇi durdharadharṣiṇi durmukhamarṣiṇi harṣarate
tribhuvanapoṣiṇi śaṅkaratoṣiṇi kilbiṣamoṣiṇi ghoṣarate |
danujaniroṣiṇi ditisutaroṣiṇi durmadaśoṣiṇi sindhusute
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 2 ||
ayi jagadamba madamba kadambavanapriyavāsini hāsarate
śikhariśiromaṇituṅgahimālayaśṛṅganijālayamadhyagate |
madhumadhure madhukaiṭabhagañjini kaiṭabhabhañjini rāsarate
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 3 ||
ayi śatakhaṇḍavikhaṇḍitaruṇḍavituṇḍitaśuṇḍagajādhipate
ripugajagaṇḍavidāraṇacaṇḍaparākramaśuṇḍamṛgādhipate |
nijabhujadaṇḍanipātitakhaṇḍavipātitamuṇḍabhaṭādhipate
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 4 ||
ayi raṇadurmadaśatruvadhodyatadurdharanirjaraśaktibhṛte
caturavicāradhurīṇamahāśivadūtakṛtapramathādhipate |
duritadurīhadurāśayadurmatidānavadūtakṛtāntamate
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 5 ||
ayi śaraṇāgatavairivadhūvaravīravarābhayadānakare
tribhuvanamastakaśūlavirodhiśiro'dhikṛtāmalaśūlakare |
dumidumitāmaradundubhinādamahomukharīkṛtatigmakare
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 6 ||
ayi nijahuṅkṛtimātranirākṛtadhūmravilocanadhūmraśate
samaraviśoṣitaśoṇitabījasamudbhavaśoṇitabījalate |
śivaśivaśumbhaniśumbhamahāhavatarpitabhūtapiśācarate
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 7 ||
dhanuranusaṅgaraṇakṣaṇasaṅgaparisphuradaṅganaṭatkaṭake
kanakapiśaṅgapṛṣatkaniṣaṅgarasadbhaṭaśṛṅgahatābaṭuke |
kṛtacaturaṅgabalakṣitiraṅgaghaṭadbahuraṅgaraṭadbaṭuke
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 8 ||
suralalanātatatheyitatheyikṛtābhinayodaranṛtyarate
kṛtakukuthaḥkukuthogaḍadādikatālakutūhalagānarate |
dhudhukuṭadhukkuṭadhiṃdhimitadhvanidhīramṛdaṅganinādarate
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 9 ||
jaya jaya japya jaye jayaśabdaparastutitatparaviśvanute
jhaṇajhaṇajhiñjhimijhiṅkṛtanūpuraśiñjitamohitabhūtapate |
naṭitanaṭārdhanaṭīnaṭanāyakanāṭitanāṭyasugānarate
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 10 ||
ayi sumanaḥsumanaḥsumanaḥsumanaḥsumanoharakāntiyute
śritarajanīrajanīrajanīrajanīrajanīkaravaktravṛte |
sunayanavibhramarabhramarabhramarabhramarabhramarādhipate
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 11 ||
sahitamahāhavamallamatallikamallitarallakamallarate
viracitavallikapallikamallikajhillikabhillikavargavṛte |
śitakṛtaphullasamullasitāruṇatallajapallavasallalite
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 12 ||
aviralagaṇḍagalanmadameduramattamataṅgajarājapate
tribhuvanabhūṣaṇabhūtakalānidhirūpapayonidhirājasute |
ayi sudatījanalālasamānasamohanamanmatharājasute
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 13 ||
kamaladalāmalakomalakāntikalākalitāmalabhālalate
sakalavilāsakalānilayakramakelicalatkalahaṃsakule |
alikulasaṅkulakuvalayamaṇḍalamaulimiladbakulālikule
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 14 ||
karamuralīravavījitakūjitalajjitakokilamañjumate
militapulindamanoharaguñjitarañjitaśailanikuñjagate |
nijaguṇabhūtamahāśabarīgaṇasadguṇasambhṛtakelitale
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 15 ||
kaṭitaṭapītadukūlavicitramayūkhatiraskṛtacandraruce
praṇatasurāsuramaulimaṇisphuradaṃśulasannakhacandraruce |
jitakanakācalamaulipadorjitanirbharakuñjarakumbhakuce
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 16 ||
vijitasahasrakaraikasahasrakaraikasahasrakaraikanute
kṛtasuratārakasaṅgaratārakasaṅgaratārakasūnusute |
surathasamādhisamānasamādhisamādhisamādhisujātarate
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 17 ||
padakamalaṃ karuṇānilaye varivasyati yo'nudinaṃ sa śive
ayi kamale kamalānilaye kamalānilayaḥ sa kathaṃ na bhavet |
tava padameva parampadamityanuśīlayato mama kiṃ na śive
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 18 ||
kanakalasatkalasindhujalairanuṣiñcati teguṇaraṅgabhuvam
bhajati sa kiṃ na śacīkucakumbhataṭīparirambhasukhānubhavam |
tava caraṇaṃ śaraṇaṃ karavāṇi natāmaravāṇi nivāsi śivam
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 19 ||
tava vimalendukulaṃ vadanendumalaṃ sakalaṃ nanu kūlayate
kimu puruhūtapurīndumukhī sumukhībhirasau vimukhīkriyate |
mama tu mataṃ śivanāmadhane bhavatī kṛpayā kimuta kriyate
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 20 ||
ayi mayi dīnadayālutayā kṛpayaiva tvayā bhavitavyamume
ayi jagato jananī kṛpayāsi yathāsi tathānumitāsirate |
yaducitamatra bhavatyurarīkurutādurutāpamapākurute
jaya jaya he mahiṣāsuramardini ramyakapardini śailasute || 21 ||
stutimimāṃ stimitaḥ susamādhinā niyamato yamato'nudinaṃ paṭhet |
paramayā ramayā sa niṣevyate parijano'rijano'pi ca taṃ bhajet || 22 ||`,
    category: 'stotra',
    categoryLabel: 'Devi Stotra',
    categoryLabelHi: 'भगवती स्तोत्र',
    rishi: 'आदिशंकराचार्य (Adi Shankaracharya)',
    devata: 'भगवती दुर्गा / महिषासुरमर्दिनी (Goddess Durga / Mahishasura Mardini)',
    chhandas: 'अतिधृति छन्द / पदमञ्जरी लय (Padamanjari Laya)',
    source: 'Devi Mahatmya / Markandeya Purana Tradition',
    sourceCoordinates: 'Verses 1–21 with phala-shruti (complete)',
    sourceHref: '/scripture/durgasaptashati/',
    wordMeanings: [
      { sanskrit: 'अयि गिरिनन्दिनि', iast: 'ayi girinandini', hindi: 'हे पर्वतराज हिमालय की कन्या (पार्वती)', english: 'O daughter of the sacred mountain Himalaya' },
      { sanskrit: 'नन्दितमेदिनि', iast: 'nanditamedini', hindi: 'सम्पूर्ण पृथ्वी को आनंदित करने वाली', english: 'Who gladdens the entire earth' },
      { sanskrit: 'विश्वविनोदिनि', iast: 'viśvavinodini', hindi: 'अखिल विश्व में क्रीड़ा करने वाली', english: 'Who delights in cosmic play' },
      { sanskrit: 'विष्णुविलासिनि', iast: 'viṣṇuvilāsini', hindi: 'भगवान् विष्णु की भगिनी / योगमाया', english: 'The cosmic sister of Vishnu / Yogamaya' },
      { sanskrit: 'शितिकण्ठकुटुम्बिनि', iast: 'śitikaṇṭhakuṭumbini', hindi: 'नीलकण्ठ महादेव शिव की सहधर्मिणी', english: 'Consort of the blue-throated Lord Shiva' },
      { sanskrit: 'महिषासुरमर्दिनि', iast: 'mahiṣāsuramardini', hindi: 'अहंकाररूपी महिषासुर का मर्दन करने वाली', english: 'Slayer of the demon Mahishasura (ego)' },
      { sanskrit: 'रम्यकपर्दिनि', iast: 'ramyakapardini', hindi: 'सुन्दर जटाजूट धारण करने वाली', english: 'Whose braided hair is exceedingly beautiful' },
      { sanskrit: 'शैलसुते', iast: 'śailasute', hindi: 'हे गिरिराज पुत्री!', english: 'O divine daughter of the mountain' },
    ],
    hindiMeaning: `1. हे पर्वतराज की पुत्री, पृथ्वी को आनन्द देने वाली, सारे विश्व को आनन्दित करने वाली, नन्द द्वारा वन्दित; श्रेष्ठ विन्ध्य पर्वत के शिखर पर रहने वाली, विष्णु की लीला-शक्ति, इन्द्र द्वारा पूजित; हे भगवती, नीलकण्ठ शिव की गृहिणी, विशाल परिवार वाली, बहुत कुछ करने वाली। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
2. देवताओं पर वरदान बरसाने वाली, दुर्धर (असुर) को परास्त करने वाली, दुर्मुख को सहने और दबाने वाली, आनन्द में रमी रहने वाली; तीनों लोकों का पोषण करने वाली, शंकर को प्रसन्न करने वाली, पाप हरने वाली, जयघोष में प्रसन्न; दानवों पर क्रोध करने वाली, दिति के पुत्रों पर कुपित, अहंकार को सुखा देने वाली, समुद्र की पुत्री (लक्ष्मी रूप)। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
3. हे जगदम्बा, मेरी माँ, कदम्ब वन में रहना जिन्हें प्रिय है, हँसी में रमने वाली; पर्वतों के शिरोमणि ऊँचे हिमालय की चोटी पर अपने घर में रहने वाली; मधु के समान मधुर, मधु और कैटभ का मद चूर करने वाली, कैटभ को नष्ट करने वाली, रास में रमने वाली। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
4. जिन्होंने गजराज (गजासुर) की सूँड और धड़ के सौ-सौ टुकड़े कर दिए; जिनका सिंह शत्रु-हाथियों के गण्डस्थल फाड़ने में प्रचण्ड पराक्रमी है; जिन्होंने अपनी भुजाओं के प्रहार से मुण्ड आदि सेनापतियों को टुकड़े-टुकड़े करके गिरा दिया। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
5. युद्ध में मदमत्त शत्रुओं के वध के लिए सदा उद्यत अजेय दिव्य शक्ति को धारण करने वाली; जिन्होंने चतुर विचार में अग्रणी, प्रमथों के स्वामी महाशिव को दूत बनाया; पाप, बुरी इच्छा, बुरे आशय और दुर्बुद्धि वाले दानवों के दूत के लिए यमराज के समान। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
6. जिनका हाथ शरण में आई शत्रुओं की पत्नियों और वीरों को भी अभय देता है; जिनके हाथ का निर्मल त्रिशूल तीनों लोकों को पीड़ा देने वाले शत्रुओं के सिरों पर उठा है; जिनके लिए बजते देव-दुन्दुभियों का 'दुमि-दुमि' नाद सूर्य तक को गुंजा देता है। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
7. जिन्होंने केवल अपनी हुंकार से धूम्रलोचन और सैकड़ों धूम्र (असुरों) को भस्म कर दिया; जिन्होंने युद्ध में रक्तबीज और उसके रक्त से पैदा हुए रक्तबीजों की बेल को सुखा दिया; शुम्भ-निशुम्भ के महायुद्ध से भूत-पिशाचों को तृप्त करने वाली, शिव में रमी रहने वाली। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
8. युद्ध के क्षण धनुष चलाते समय जिनके अंग फड़कते हैं और कंगन नाचते हैं; जिनके सुनहरे-पीले बाणों और तरकश से गरजते योद्धाओं के सिर कट जाते हैं; जो चतुरंगिणी सेना को रणभूमि में अनेक रंगों में गिराकर, गर्जते बटुकों (भैरव-गणों) के साथ रहती हैं। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
9. जो देवांगनाओं के 'तत-थेयि, तत-थेयि' की ताल पर भाव-भरे नृत्य में रमती हैं; जो 'कुकुथ, कुकुथ, गडद' आदि तालों वाले कौतूहल-भरे गान में रमती हैं; जो 'धुधुकुट, धुक्कुट, धिंधिमि' ध्वनि वाले मृदंग के गम्भीर नाद में रमती हैं। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
10. हे जपने योग्य, विजयिनी, आपकी जय हो; 'जय' शब्द के साथ स्तुति में लगा सारा विश्व आपको नमन करता है; आपके नूपुरों की 'झन-झन' झंकार से भूतपति शिव मोहित हो जाते हैं; अर्धनारीश्वर नट-नायक के नृत्य और सुन्दर गान में आप रमी रहती हैं। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
11. हे सुन्दर मन वाले देवताओं के मन को हरने वाली कान्ति से युक्त; रात्रि के समान, रात को खिलने वाले कमल के समान, चन्द्रमा जैसे मुख वाली; सुन्दर नेत्रों की चंचलता से भौंरों को भी मात देने वाली, भौंरों की स्वामिनी। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
12. जो महायुद्ध में श्रेष्ठ योद्धाओं के साथ मल्ल-युद्ध में रमती हैं; जो लताओं, पल्लवों और मल्लिका से सजी भील-स्त्रियों के समूह से घिरी हैं; जो खिले हुए, चमकते लाल नए पत्तों के समान सुन्दर और कोमल हैं। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
13. जिनके गण्डस्थल से निरन्तर मद बहता है, ऐसे मतवाले गजराज की स्वामिनी; तीनों लोकों के आभूषण चन्द्रमा जैसी रूपवती, सागरराज की पुत्री; सुन्दर दाँतों वाली स्त्रियों के मन को मोहने वाले कामदेव के समान आकर्षक। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
14. जिनका निर्मल ललाट कमल की पंखुड़ी जैसी निर्मल और कोमल कान्ति से सुशोभित है; जिनकी चाल सारी लीलाओं और कलाओं का घर है, जैसे राजहंसों का झुण्ड चलता हो; जिनके केशों में भौंरों से घिरे नीलकमल और बकुल के फूल गुँथे हैं। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
15. जिनके हाथ की मुरली की ध्वनि से कोयल की मधुर कूक भी लज्जित हो जाती है; जो पुलिन्दों (वनवासियों) के मधुर गीतों से गूँजते पर्वत-कुंजों में विचरती हैं; जो अपने ही गुणों से सम्पन्न शबरी-स्त्रियों के बड़े समूह के साथ क्रीड़ा-स्थलों में रमती हैं। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
16. जिनकी कमर पर पीले रेशमी वस्त्र की अद्भुत चमक चन्द्रमा की कान्ति को भी फीका कर देती है; झुके हुए देवताओं और असुरों के मुकुट-मणियों की किरणों से जिनके चन्द्रमा जैसे नख चमकते हैं; जिनका वक्षःस्थल सुमेरु के शिखर और गजराज के कुम्भ जैसा उन्नत है। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
17. हजार किरणों वाले सूर्य को भी जीतने वाली (कान्ति वाली), हजारों हाथों से पूजित; देवताओं को तारकासुर से युद्ध में तारने वाले कुमार (कार्तिकेय) की माता; राजा सुरथ और समाधि वैश्य की एकाग्र समाधि से प्रसन्न होने वाली। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
18. हे करुणा की निधि, हे शिवे, जो प्रतिदिन आपके चरण-कमलों की सेवा करता है, हे कमला, कमल में रहने वाली, वह लक्ष्मी का निवास क्यों न बने? आपके चरण ही परम पद हैं, ऐसा मनन करने वाले मुझे, हे शिवे, क्या नहीं मिलेगा? हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
19. जो सुनहरे कलश में भरे सागर के जल से आपके आँगन (पूजा-स्थल) को सींचता है, क्या वह स्वर्ग के सुखों का अनुभव नहीं करता? हे देवताओं और सरस्वती द्वारा वन्दित, मैं आपके कल्याणमय चरणों की शरण लेता हूँ। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
20. आपका निर्मल चन्द्रमा जैसा मुख सब मलों को दूर कर देता है; (जिसने उसे देख लिया) क्या उसे इन्द्रपुरी की चन्द्रमुखी अप्सराएँ लुभा सकती हैं? हे शिव-नाम की धनी, मेरा तो यही मत है कि आपकी कृपा से क्या नहीं हो सकता। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
21. हे उमा, दीनों पर दया के कारण आपको मुझ पर कृपा ही करनी चाहिए। हे जगत की जननी, आप जैसी कृपामयी हैं, वैसी ही जानी जाती हैं। यहाँ जो उचित हो वह स्वीकार करें और मेरे भारी ताप को दूर करें। हे महिषासुर का मर्दन करने वाली, सुन्दर जटाओं वाली पर्वतपुत्री, आपकी जय हो, जय हो।
22. जो स्थिर मन और अच्छी एकाग्रता से, यम-नियम का पालन करते हुए प्रतिदिन इस स्तुति का पाठ करता है, परम लक्ष्मी उसकी सेवा करती हैं और उसके परिजन ही नहीं, शत्रु भी उसका आदर करते हैं।`,
    englishMeaning: `1. Daughter of the mountain, who delights the earth and gladdens the universe, praised by Nanda; dweller on the peak of the great Vindhya, Vishnu's own play, honoured by Indra; Blessed One, consort of the blue-throated Shiva, mother of a vast family, doer of many deeds. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
2. You who shower boons on the gods, overpower Durdhara and subdue Durmukha, and rejoice in delight; nourisher of the three worlds, who pleases Shankara, steals away sin and loves the sound of praise; wrathful toward the demons and the sons of Diti, who dries up arrogance, daughter of the ocean. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
3. Mother of the world, my own mother, who loves to dwell in the kadamba grove and delights in laughter; who lives in her home on the lofty peak of Himalaya, crest-jewel of mountains; sweet as honey, who humbled Madhu and Kaitabha and shattered Kaitabha, who delights in the dance. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
4. You who cut the elephant-king's trunk and body into a hundred pieces; whose lion is fierce in valour, tearing open the temples of enemy elephants; who with the blows of your own arms struck down Munda and the demon generals in pieces. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
5. Bearer of the irresistible divine power ever ready to slay foes drunk with battle; who made great Shiva, lord of the Pramathas and foremost in wise counsel, your messenger; who are Death itself to the envoys of demons full of sin, ill will, evil intent and folly. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
6. Whose hand grants fearlessness even to the wives of enemies and to warriors who seek refuge; whose hand holds the spotless trident raised over the heads of the foes who torment the three worlds; for whom the 'dumi-dumi' of the gods' kettledrums makes even the sun resound. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
7. You who with a mere 'hum' reduced Dhumralochana and hundreds of smoke-demons to nothing; who in battle dried up Raktabija and the creeping vine of Raktabijas born from his blood; who in the great war with Shumbha and Nishumbha sated the spirits and ghouls, ever devoted to Shiva. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
8. Whose limbs quiver and whose bracelets dance as you draw the bow in the moment of battle; whose golden-tawny arrows from the quiver strike off the heads of roaring warriors; who scatter the fourfold army across the field of battle, surrounded by roaring young attendants. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
9. You who delight in the dance where celestial women act out every feeling to the beat of 'tatha-theyi, tatha-theyi'; who delight in song full of playful rhythms, 'kukutha, kukutha, gadada'; who delight in the deep roll of the mridanga, 'dhudhukuta, dhukkuta, dhim-dhimi'. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
10. Victory, victory, you who are worthy of chanting, the victorious one, praised by the whole world intent on hymns with the cry of victory; whose anklets jingle 'jhana-jhana' and enchant Shiva, lord of beings; who delight in the dance and song of the dancer-king who is half woman. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
11. You whose radiance captivates the good-hearted gods; whose face is like the moon, maker of night, like the lotus that blooms at night; whose beautiful restless eyes outdo the darting bees, queen of the bees. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
12. You who delight in wrestling with the finest warriors in the great battle; who are surrounded by bands of forest women adorned with vines, sprouts and jasmine; who are lovely as fresh, gleaming red young leaves in full bloom. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
13. Mistress of the mighty, maddened king of elephants whose temples stream with must; daughter of the ocean-king, beautiful as the moon, jewel of the three worlds; enchanting as Kama himself, who stirs the hearts of fair-toothed women. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
14. Whose pure forehead shines with the soft, spotless glow of a lotus petal; whose gait, home of every grace and art, moves like a flock of royal swans; in whose hair blue lilies and bakula flowers crowded with bees are woven. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
15. At the sound of whose flute even the sweet song of the cuckoo is put to shame; who roam the mountain bowers ringing with the charming songs of the forest tribes; who play in your groves with the great band of Shabara women, rich in virtues that are your own. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
16. The wondrous sheen of the yellow silk at whose waist outshines the moon; whose moon-like toenails glitter with rays from the crown-jewels of gods and demons bowing low; whose bosom is lofty as the golden peak of Meru and the temples of a mighty elephant. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
17. You who outshine the thousand-rayed sun and are praised by thousands of hands; mother of the son who rescued the gods in the war with Taraka; who are pleased by the single-minded meditation of King Suratha and the merchant Samadhi. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
18. Abode of compassion, O Shivaa: whoever serves your lotus feet every day, O Kamala who dwells in the lotus, how could they not become a home of fortune? Your feet alone are the highest state: for me who dwells on this, O Shivaa, what will not be mine? Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
19. Whoever sprinkles your courtyard of worship with ocean water from a gleaming golden pot, does such a one not taste the joys of heaven? I take refuge in your auspicious feet, before which the gods and Vani bow. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
20. Your face, pure as the spotless moon, sweeps away every stain; can the moon-faced beauties of Indra's city then turn such a one aside? It is my conviction, you whose wealth is Shiva's name, that by your grace anything can be done. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
21. O Uma, out of compassion for the lowly, you must surely be gracious to me. Mother of the world, as gracious as you are, so are you known. Accept whatever is fitting here, and take away my great suffering. Victory, victory to you, slayer of Mahishasura, daughter of the mountain with beautiful matted locks.
22. Whoever, with a steady mind and deep focus, keeping discipline, recites this hymn every day, is served by the supreme Lakshmi, and not only kin but even enemies honour them.`,
    significance: 'The Mahishasura Mardini Stotram, attributed to Adi Shankaracharya, is one of the most energetically sublime hymns in Sanskrit literature. Composed in twenty stanzas with dazzling alliteration and rhythmic cadences, it portrays the triumph of Divine Consciousness (Durga) over primal demonic ego, delusion, and inertia (Mahishasura).',
    significanceHi: 'महिषासुरमर्दिनी स्तोत्रम् संस्कृत साहित्य का अत्यंत ओजस्वी, काव्यात्मक एवं शक्तिशाली स्तोत्र है। आदिशंकराचार्य ने इसके बीस पदों में भगवती दुर्गा द्वारा तमोगुण और अहंकाररूपी महिषासुर के विनाश का भव्य वर्णन किया है। इसका सस्वर गान साधक के भीतर सुप्त चेतना, ओज, तेज और निर्भयता को जाग्रत करता है।',
    faqs: [
      {
        question: 'Who composed the Mahishasura Mardini Stotram?',
        answer: 'It is traditionally attributed to Jagadguru Adi Shankaracharya, drawing inspiration from the Devi Mahatmya (Durga Saptashati) of the Markandeya Purana.',
      },
      {
        question: 'What does Mahishasura symbolize spiritually?',
        answer: 'In Indian philosophy, Mahishasura (the buffalo demon) symbolizes heavy inertia (tamas), untamed animalistic impulses, pride, and ego. Goddess Durga destroying Mahishasura represents the victory of pure spiritual wisdom over ego.',
      },
    ],
  },
  {
    id: 'shiv-chalisa',
    slug: 'shiv-chalisa',
    title: 'Shiv Chalisa',
    titleHi: 'श्री शिव चालीसा',
    sanskrit: `दोहा:
जय गणेश गिरिजा सुवन, मंगल मूल सुजान ।
कहत अयोध्यादास तुम, देहु अभय वरदान ॥
चौपाई:
जय गिरिजा पति दीन दयाला । सदा करत संतन प्रतिपाला ॥ 1 ॥
भाल चंद्रमा सोहत नीके । कानन कुंडल नागफनी के ॥ 2 ॥
अंग गौर शिर गंग बहाये । मुंडमाल तन क्षार लगाये ॥ 3 ॥
वस्त्र खाल बाघंबर सोहे । छवि को देखि नाग मुनि मोहे ॥ 4 ॥
मैना मातु की ह्वै दुलारी । बाम अंग सोहत छवि न्यारी ॥ 5 ॥
कर त्रिशूल सोहत छवि भारी । करत सदा शत्रुन क्षयकारी ॥ 6 ॥
नंदि गणेश सोहैं तहँ कैसे । सागर मध्य कमल हैं जैसे ॥ 7 ॥
कार्तिक श्याम और गणराऊ । या छवि को कहि जात न काऊ ॥ 8 ॥
देवन जबहीं जाय पुकारा । तबहीं दुख प्रभु आप निवारा ॥ 9 ॥
किया उपद्रव तारक भारी । देवन सब मिलि तुमहिं जुहारी ॥ 10 ॥
तुरत षडानन आप पठायउ । लवनिमेष महँ मारि गिरायउ ॥ 11 ॥
आप जलंधर असुर संहारा । सुयश तुम्हार विदित संसारा ॥ 12 ॥
त्रिपुरासुर सन युद्ध मचाई । सबहिं कृपा कर लीन बचाई ॥ 13 ॥
किया तपहिं भागीरथ भारी । पुरब प्रतिज्ञा तासु पुरारी ॥ 14 ॥
दानिन महँ तुम सम कोउ नाहीं । सेवक स्तुति करत सदाहीं ॥ 15 ॥
वेद नाम महिमा तव गाई । अकथ अनादि भेद नहिं पाई ॥ 16 ॥
प्रकटी उदधि मंथन में ज्वाला । जरत सुरासुर भए विहाला ॥ 17 ॥
कीन्ह दया तहँ करी सहाई । नीलकंठ तब नाम कहाई ॥ 18 ॥
पूजन रामचंद्र जब कीन्हा । जीत के लंक विभीषण दीन्हा ॥ 19 ॥
सहस कमल में हो रहे धारी । कीन्ह परीक्षा तबहिं पुरारी ॥ 20 ॥
एक कमल प्रभु राखेउ जोई । कमल नयन पूजन चहँ सोई ॥ 21 ॥
कठिन भक्ति देखी प्रभु शंकर । भए प्रसन्न दिए इच्छित वर ॥ 22 ॥
जय जय जय अनंत अविनाशी । करत कृपा सब के घटवासी ॥ 23 ॥
दुष्ट सकल नित मोहि सतावैं । भ्रमत रहौं मोहि चैन न आवै ॥ 24 ॥
त्राहि त्राहि मैं नाथ पुकारो । यहि अवसर मोहि आन उबारो ॥ 25 ॥
लै त्रिशूल शत्रुन को मारो । संकट ते मोहि आन उबारो ॥ 26 ॥
मात पिता भ्राता सब कोई । संकट में पूछत नहिं कोई ॥ 27 ॥
स्वामी एक है आस तुम्हारी । आय हरहु मम संकट भारी ॥ 28 ॥
धन निर्धन को देत सदा हीं । जो कोई जाँचे सो फल पाहीं ॥ 29 ॥
अस्तुति केहि विधि करौं तुम्हारी । क्षमहु नाथ अब चूक हमारी ॥ 30 ॥
शंकर हो संकट के नाशन । मंगल कारण विघ्न विनाशन ॥ 31 ॥
योगी यति मुनि ध्यान लगावैं । शारद नारद शीश नवावैं ॥ 32 ॥
नमो नमो जय नमः शिवाय । सुर ब्रह्मादिक पार न पाय ॥ 33 ॥
जो यह पाठ करे मन लाई । ता पर होत है शंभु सहाई ॥ 34 ॥
ऋनियाँ जो कोई हो अधिकारी । पाठ करे सो पावन हारी ॥ 35 ॥
पुत्र हीन कर इच्छा कोई । निश्चय शिव प्रसाद तेहि होई ॥ 36 ॥
पंडित त्रयोदशी को लावे । ध्यान पूर्वक होम करावे ॥ 37 ॥
त्रयोदशी व्रत करे हमेशा । तन नहिं ताके रहे कलेशा ॥ 38 ॥
धूप दीप नैवेद्य चढ़ावे । शंकर सम्मुख पाठ सुनावे ॥ 39 ॥
जन्म जन्म के पाप नसावे । अंत वास शिवपुर में पावे ॥ 40 ॥
कहैं अयोध्यादास आस तुम्हारी । जानि सकल दुख हरहु हमारी ॥
दोहा:
नित्त नेम कर प्रातः ही, पाठ करौं चालीसा ।
तुम मेरी मनोकामना, पूर्ण करो जगदीश ॥
मगसर छठि हेमंत ऋतु, संवत चौसठ जान ।
अस्तुति चालीसा शिवहि, पूर्ण कीन कल्याण ॥`,
    transliteration: `dohā:
jaya gaṇeśa girijā suvana, maṃgala mūla sujāna |
kahata ayodhyādāsa tuma, dehu abhaya varadāna ||
caupāī:
jaya girijā pati dīna dayālā | sadā karata saṃtana pratipālā || 1 ||
bhāla caṃdramā sohata nīke | kānana kuṃḍala nāgaphanī ke || 2 ||
aṃga gaura śira gaṃga bahāye | muṃḍamāla tana kṣāra lagāye || 3 ||
vastra khāla bāghaṃbara sohe | chavi ko dekhi nāga muni mohe || 4 ||
mainā mātu kī hvai dulārī | bāma aṃga sohata chavi nyārī || 5 ||
kara triśūla sohata chavi bhārī | karata sadā śatruna kṣayakārī || 6 ||
naṃdi gaṇeśa sohaiṃ taham̐ kaise | sāgara madhya kamala haiṃ jaise || 7 ||
kārtika śyāma aura gaṇarāū | yā chavi ko kahi jāta na kāū || 8 ||
devana jabahīṃ jāya pukārā | tabahīṃ dukha prabhu āpa nivārā || 9 ||
kiyā upadrava tāraka bhārī | devana saba mili tumahiṃ juhārī || 10 ||
turata ṣaḍānana āpa paṭhāyau | lavanimeṣa maham̐ māri girāyau || 11 ||
āpa jalaṃdhara asura saṃhārā | suyaśa tumhāra vidita saṃsārā || 12 ||
tripurāsura sana yuddha macāī | sabahiṃ kṛpā kara līna bacāī || 13 ||
kiyā tapahiṃ bhāgīratha bhārī | puraba pratijñā tāsu purārī || 14 ||
dānina maham̐ tuma sama kou nāhīṃ | sevaka stuti karata sadāhīṃ || 15 ||
veda nāma mahimā tava gāī | akatha anādi bheda nahiṃ pāī || 16 ||
prakaṭī udadhi maṃthana meṃ jvālā | jarata surāsura bhae vihālā || 17 ||
kīnha dayā taham̐ karī sahāī | nīlakaṃṭha taba nāma kahāī || 18 ||
pūjana rāmacaṃdra jaba kīnhā | jīta ke laṃka vibhīṣaṇa dīnhā || 19 ||
sahasa kamala meṃ ho rahe dhārī | kīnha parīkṣā tabahiṃ purārī || 20 ||
eka kamala prabhu rākheu joī | kamala nayana pūjana caham̐ soī || 21 ||
kaṭhina bhakti dekhī prabhu śaṃkara | bhae prasanna die icchita vara || 22 ||
jaya jaya jaya anaṃta avināśī | karata kṛpā saba ke ghaṭavāsī || 23 ||
duṣṭa sakala nita mohi satāvaiṃ | bhramata rahauṃ mohi caina na āvai || 24 ||
trāhi trāhi maiṃ nātha pukāro | yahi avasara mohi āna ubāro || 25 ||
lai triśūla śatruna ko māro | saṃkaṭa te mohi āna ubāro || 26 ||
māta pitā bhrātā saba koī | saṃkaṭa meṃ pūchata nahiṃ koī || 27 ||
svāmī eka hai āsa tumhārī | āya harahu mama saṃkaṭa bhārī || 28 ||
dhana nirdhana ko deta sadā hīṃ | jo koī jām̐ce so phala pāhīṃ || 29 ||
astuti kehi vidhi karauṃ tumhārī | kṣamahu nātha aba cūka hamārī || 30 ||
śaṃkara ho saṃkaṭa ke nāśana | maṃgala kāraṇa vighna vināśana || 31 ||
yogī yati muni dhyāna lagāvaiṃ | śārada nārada śīśa navāvaiṃ || 32 ||
namo namo jaya namaḥ śivāya | sura brahmādika pāra na pāya || 33 ||
jo yaha pāṭha kare mana lāī | tā para hota hai śaṃbhu sahāī || 34 ||
ṛniyām̐ jo koī ho adhikārī | pāṭha kare so pāvana hārī || 35 ||
putra hīna kara icchā koī | niścaya śiva prasāda tehi hoī || 36 ||
paṃḍita trayodaśī ko lāve | dhyāna pūrvaka homa karāve || 37 ||
trayodaśī vrata kare hameśā | tana nahiṃ tāke rahe kaleśā || 38 ||
dhūpa dīpa naivedya caḍhāve | śaṃkara sammukha pāṭha sunāve || 39 ||
janma janma ke pāpa nasāve | aṃta vāsa śivapura meṃ pāve || 40 ||
kahaiṃ ayodhyādāsa āsa tumhārī | jāni sakala dukha harahu hamārī ||
dohā:
nitta nema kara prātaḥ hī, pāṭha karauṃ cālīsā |
tuma merī manokāmanā, pūrṇa karo jagadīśa ||
magasara chaṭhi hemaṃta ṛtu, saṃvata causaṭha jāna |
astuti cālīsā śivahi, pūrṇa kīna kalyāṇa ||`,
    category: 'stotra',
    categoryLabel: 'Stuti & Chalisa',
    categoryLabelHi: 'स्तुति व चालीसा',
    rishi: 'सनातन परम्परा (Traditional Stotra Literature)',
    devata: 'भगवान् सदाशिव (Lord Sadashiva)',
    chhandas: 'दोहा एवं चौपाई (Doha & Chaupai — 40 verses)',
    source: 'Shiva Purana Bhakti Tradition',
    sourceCoordinates: 'Opening doha, 40 chaupais and closing dohas (complete)',
    sourceHref: '/scripture/shivpurana/',
    wordMeanings: [
      { sanskrit: 'गिरिजा पति', iast: 'girijā pati', hindi: 'माता पार्वती (गिरिजा) के स्वामी भगवान् शिव', english: 'Lord of Parvati, Lord Shiva' },
      { sanskrit: 'दीन दयाला', iast: 'dīna dayālā', hindi: 'दीन-दुखियों पर दया करने वाले', english: 'Compassionate to the humble and distressed' },
      { sanskrit: 'भाल चंद्रमा सोहत नीके', iast: 'bhāla caṃdramā sohata nīke', hindi: 'मस्तक पर बाल-चन्द्रमा परम सुशोभित है', english: 'On whose forehead the crescent moon shines gracefully' },
      { sanskrit: 'कानन कुंडल नागफनी के', iast: 'kānana kuṃḍala nāgaphanī ke', hindi: 'कानों में सर्प-रूप कुण्डल धारण किए हुए', english: 'Wearing coiled serpents as ear ornaments' },
      { sanskrit: 'शिर गंग बहाये', iast: 'śira gaṃga bahāye', hindi: 'जटाओं से पापनाशिनी गंगा प्रवाहित होती है', english: 'From whose matted locks the holy Ganga flows' },
      { sanskrit: 'तन क्षार लगाये', iast: 'tana kṣāra lagāye', hindi: 'सम्पूर्ण शरीर पर पावन भस्म रमाए हुए', english: 'Whose body is smeared with sacred ashes (bhasma)' },
      { sanskrit: 'देहु अभय वरदान', iast: 'dehu abhaya varadāna', hindi: 'मुझे निर्भयता का वरदान प्रदान करें', english: 'Grant me the boon of fearlessness' },
    ],
    hindiMeaning: `दोहा. हे गिरिजा-पुत्र, मंगल के मूल, सब जानने वाले गणेश जी, आपकी जय हो। अयोध्यादास कहते हैं कि आप अभय का वरदान दीजिए।
1. हे गिरिजापति, दीनों पर दया करने वाले शिव, आपकी जय हो; आप सदा सन्तों का पालन करते हैं।
2. आपके ललाट पर चन्द्रमा सुन्दर लगता है और कानों में नाग के फन के कुण्डल हैं।
3. आपके अंग गोरे हैं, सिर पर गंगा बहती है, गले में मुण्डमाला है और शरीर पर भस्म लगी है।
4. आप बाघम्बर का वस्त्र पहने शोभित हैं; आपकी छवि देखकर नाग और मुनि मोहित हो जाते हैं।
5. मैना माता की दुलारी पार्वती आपके बाएँ अंग में विराजती हैं, जिनकी छवि निराली है।
6. आपके हाथ में त्रिशूल बड़ी शोभा देता है, जो सदा शत्रुओं का नाश करता है।
7. वहाँ नन्दी और गणेश ऐसे शोभा पाते हैं जैसे सागर के बीच कमल।
8. कार्तिकेय और गणेश के साथ इस छवि का वर्णन कोई नहीं कर सकता।
9. देवताओं ने जब भी जाकर पुकारा, प्रभु, आपने तुरन्त उनका दुख दूर किया।
10. जब तारकासुर ने भारी उपद्रव किया, तब सब देवताओं ने मिलकर आपसे विनती की।
11. आपने तुरन्त षडानन कार्तिकेय को भेजा, जिन्होंने पलक झपकते ही उसे मार गिराया।
12. आपने जलन्धर असुर का संहार किया; आपका सुयश सारा संसार जानता है।
13. त्रिपुरासुर से युद्ध करके आपने कृपा कर सबको बचा लिया।
14. भगीरथ ने भारी तप किया, तब त्रिपुरारि, आपने उनकी प्रतिज्ञा पूरी की।
15. दानियों में आपके समान कोई नहीं; सेवक सदा आपकी स्तुति करते हैं।
16. वेदों ने आपके नाम की महिमा गाई, पर आप अकथनीय और अनादि हैं; आपका भेद कोई नहीं पा सका।
17. समुद्र-मन्थन में विष की ज्वाला प्रकट हुई, जिससे देवता और असुर जलकर व्याकुल हो गए।
18. तब आपने दया करके सहायता की और विष पीकर नीलकण्ठ कहलाए।
19. श्री रामचन्द्र ने जब आपकी पूजा की, तो उन्होंने लंका जीतकर विभीषण को दे दी।
20. वे सहस्र कमलों से पूजा कर रहे थे, तब त्रिपुरारि ने उनकी परीक्षा ली।
21. प्रभु ने एक कमल छिपा लिया, तो कमलनयन श्री राम अपना नेत्र ही अर्पित करना चाहने लगे।
22. यह कठिन भक्ति देखकर प्रभु शंकर प्रसन्न हुए और मनचाहा वर दिया।
23. हे अनन्त, अविनाशी, सबके हृदय में बसने वाले, आपकी जय हो, जय हो, जय हो; आप सब पर कृपा करते हैं।
24. सब दुष्ट मुझे नित्य सताते हैं; मैं भटकता रहता हूँ और मुझे चैन नहीं मिलता।
25. हे नाथ, मैं 'रक्षा करो, रक्षा करो' पुकारता हूँ; इस समय आकर मुझे उबारिए।
26. त्रिशूल लेकर शत्रुओं को मारिए और संकट से मुझे आकर बचाइए।
27. माता, पिता, भाई सब होते हैं, पर संकट में कोई नहीं पूछता।
28. हे स्वामी, एक आपकी ही आशा है; आकर मेरा भारी संकट हर लीजिए।
29. आप निर्धन को सदा धन देते हैं; जो कोई माँगता है, वह फल पाता है।
30. मैं किस विधि से आपकी स्तुति करूँ; हे नाथ, अब मेरी भूल क्षमा कीजिए।
31. हे शंकर, आप संकट का नाश करने वाले, मंगल के कारण और विघ्नों का विनाश करने वाले हैं।
32. योगी, यति और मुनि आपका ध्यान लगाते हैं; सरस्वती और नारद आपको सिर नवाते हैं।
33. 'नमो नमो, जय नमः शिवाय'; ब्रह्मा आदि देवता भी आपका पार नहीं पाते।
34. जो यह पाठ मन लगाकर करता है, शम्भु उसकी सहायता करते हैं।
35. जो कर्ज़ से दबा हो, वह इसका पाठ करे तो ऋण से मुक्त होता है।
36. जिसे सन्तान की इच्छा हो, उसे शिव के प्रसाद से निश्चय ही सन्तान मिलती है।
37. त्रयोदशी के दिन पण्डित को बुलाकर ध्यानपूर्वक हवन कराना चाहिए।
38. जो सदा त्रयोदशी का व्रत करता है, उसके शरीर में कोई क्लेश नहीं रहता।
39. धूप, दीप और नैवेद्य चढ़ाकर शंकर के सामने पाठ सुनाना चाहिए।
40. इससे जन्म-जन्म के पाप नष्ट होते हैं और अन्त में शिवपुर में निवास मिलता है।
समापन. अयोध्यादास कहते हैं कि आपकी ही आशा है; यह जानकर हमारे सब दुख हर लीजिए।
अन्तिम दोहे. मैं नित्य नियम से प्रातःकाल यह चालीसा पढ़ता हूँ; हे जगदीश, मेरी मनोकामना पूरी कीजिए। मार्गशीर्ष की षष्ठी, हेमन्त ऋतु और संवत चौंसठ में शिव की स्तुति का यह कल्याणकारी चालीसा पूरा हुआ।`,
    englishMeaning: `Doha. Victory to Ganesha, son of Girija, root of all blessing, all-knowing. Ayodhyadas says: grant the boon of fearlessness.
1. Victory to the Lord of Girija, kind to the humble, who always protects the saints.
2. The moon shines on your forehead, and your earrings are serpent hoods.
3. Your body is fair, the Ganga flows from your head, a garland of skulls hangs on you and your body is smeared with ash.
4. You are clad in tiger skin; seeing your form, serpents and sages are enchanted.
5. The beloved daughter of Mother Maina sits at your left side, her beauty beyond compare.
6. The trident in your hand looks magnificent and always destroys enemies.
7. Nandi and Ganesha shine beside you like lotuses in the middle of the ocean.
8. With Kartikeya and Ganesha, this sight is beyond anyone's power to describe.
9. Whenever the gods came and called to you, Lord, you took away their suffering.
10. When the demon Taraka caused great havoc, all the gods together came to you in prayer.
11. At once you sent six-faced Kartikeya, who struck him down in the blink of an eye.
12. You yourself destroyed the demon Jalandhara; your fame is known throughout the world.
13. Battling the Tripura demons, in your grace you saved everyone.
14. Bhagiratha performed great austerities, and you, destroyer of the three cities, fulfilled his vow.
15. Among givers there is none like you; your servants praise you always.
16. The Vedas sang the glory of your name, yet you are beyond words and without beginning; none has found your secret.
17. When the ocean was churned, the fire of poison arose, and gods and demons burned in distress.
18. Then in your compassion you came to their aid, and so you are called the Blue-throated.
19. When Ramachandra worshipped you, he conquered Lanka and gave it to Vibhishana.
20. He was offering a thousand lotuses when you, destroyer of the three cities, put him to the test.
21. You hid one lotus, and lotus-eyed Rama wished to offer his own eye in its place.
22. Seeing such hard devotion, Lord Shankara was pleased and granted the boon he wished.
23. Victory, victory, victory to the endless, the imperishable, who dwells in every heart and shows grace to all.
24. Evil ones torment me every day; I wander about and find no peace.
25. Lord, I cry out, 'Save me, save me': come now and rescue me.
26. Take up your trident, strike down my enemies, and come and save me from trouble.
27. Mother, father, brothers, all are there, yet in trouble no one asks after me.
28. Master, you are my only hope: come and take away my heavy trouble.
29. You always give wealth to the poor; whoever asks receives the fruit.
30. How can I praise you? Lord, forgive my faults now.
31. Shankara, you destroy trouble, you are the cause of blessing and the destroyer of obstacles.
32. Yogis, ascetics and sages meditate on you; Sarasvati and Narada bow their heads to you.
33. 'Namo namo, jaya namah Shivaya': even Brahma and the gods cannot reach your end.
34. Whoever recites this with a whole heart, Shambhu becomes their helper.
35. One weighed down by debt who recites this is set free of it.
36. Whoever longs for a child will surely receive one by Shiva's grace.
37. On Trayodashi one should invite a priest and have a fire offering performed with care.
38. Whoever keeps the Trayodashi fast always has no affliction of the body.
39. Offering incense, lamp and food, one should recite this before Shankara.
40. The sins of many lives are destroyed, and at the end one dwells in Shiva's city.
Closing line. Ayodhyadas says: you are my only hope; knowing this, take away all our sorrows.
Closing dohas. Rising each morning, I recite this Chalisa as my daily rule: Lord of the world, fulfil my heart's wish. In the month of Margashirsha, on the sixth day, in the season of Hemanta, in the year sixty-four of the era, this praise of Shiva in forty verses was completed for the good of all.`,
    significance: 'The Shiv Chalisa is a 40-verse hymn of profound devotion recited daily by millions of devotees across the globe, especially on Mondays, Pradosha Vrata, and Maha Shivaratri. It describes Lord Shiva\'s ascetic glory, the churning of the cosmic ocean (Samudra Manthan) where He consumed the Halahala poison to save all beings, and His limitless boons to the pure-hearted.',
    significanceHi: 'श्री शिव चालीसा भगवान् आशुतोष महादेव की स्तुति का सरल, मधुर और अत्यंत लोकप्रिय पाठ है। इसमें भगवान् शिव के स्वरूप, गंगावतरण, हलाहल विष-पान और भक्तों पर उनकी सहज करुणा का पावन वर्णन है। सोमवार, प्रदोष व्रत और महाशिवरात्रि पर इसका पाठ समस्त पापों का शमन कर जीवन में शांति, आरोग्य और मोक्ष का मार्ग प्रशस्त करता है।',
    faqs: [
      {
        question: 'When is the Shiv Chalisa traditionally recited?',
        answer: 'Devotees recite it daily in morning or evening prayers, particularly on Mondays, during the sacred month of Shravana, on Pradosha Vrata, and on Maha Shivaratri.',
      },
      {
        question: 'What does the crescent moon on Shiva\'s forehead signify?',
        answer: 'The crescent moon (Chandrashekhara) represents Lord Shiva\'s complete mastery over the mind and time (Kala), shining as calm, illuminating wisdom amid cosmic stillness.',
      },
    ],
  },
  {
    id: 'argala-stotram',
    slug: 'argala-stotram',
    title: 'Argala Stotram',
    titleHi: 'अर्गलास्तोत्रम्',
    sanskrit: `जयन्ती मङ्गला काली भद्रकाली कपालिनी ।
दुर्गा क्षमा शिवा धात्री स्वाहा स्वधा नमोऽस्तु ते ॥ 1 ॥
जय त्वं देवि चामुण्डे जय भूतार्तिहारिणि ।
जय सर्वगते देवि कालरात्रि नमोऽस्तु ते ॥ 2 ॥
मधुकैटभविद्राविविधातृवरदे नमः ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 3 ॥
महिषासुरनिर्णाशि भक्तानां सुखदे नमः ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 4 ॥
रक्तबीजवधे देवि चण्डमुण्डविनाशिनि ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 5 ॥
शुम्भस्यैव निशुम्भस्य धूम्राक्षस्य च मर्दिनि ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 6 ॥
वन्दिताङ्घ्रियुगे देवि सर्वसौभाग्यदायिनि ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 7 ॥
अचिन्त्यरूपचरिते सर्वशत्रुविनाशिनि ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 8 ॥
नतेभ्यः सर्वदा भक्त्या चण्डिके दुरितापहे ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 9 ॥
स्तुवद्भ्यो भक्तिपूर्वं त्वां चण्डिके व्याधिनाशिनि ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 10 ॥
चण्डिके सततं ये त्वामर्चयन्तीह भक्तितः ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 11 ॥
देहि सौभाग्यमारोग्यं देहि मे परमं सुखम् ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 12 ॥
विधेहि द्विषतां नाशं विधेहि बलमुच्चकैः ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 13 ॥
विधेहि देवि कल्याणं विधेहि परमां श्रियम् ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 14 ॥
सुरासुरशिरोरत्ननिघृष्टचरणेऽम्बिके ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 15 ॥
विद्यावन्तं यशस्वन्तं लक्ष्मीवन्तं जनं कुरु ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 16 ॥
प्रचण्डदैत्यदर्पघ्ने चण्डिके प्रणताय मे ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 17 ॥
चतुर्भुजे चतुर्वक्त्रसंस्तुते परमेश्वरि ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 18 ॥
कृष्णेन संस्तुते देवि शश्वद्भक्त्या सदाम्बिके ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 19 ॥
हिमाचलसुतानाथसंस्तुते परमेश्वरि ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 20 ॥
इन्द्राणीपतिसद्भावपूजिते परमेश्वरि ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 21 ॥
देवि प्रचण्डदोर्दण्डदैत्यदर्पविनाशिनि ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 22 ॥
देवि भक्तजनोद्दामदत्तानन्दोदयेऽम्बिके ।
रूपं देहि जयं देहि यशो देहि द्विषो जहि ॥ 23 ॥
पत्नीं मनोरमां देहि मनोवृत्तानुसारिणीम् ।
तारिणीं दुर्गसंसारसागरस्य कुलोद्भवाम् ॥ 24 ॥
इदं स्तोत्रं पठित्वा तु महास्तोत्रं पठेन्नरः ।
स तु सप्तशतीसंख्यावरमाप्नोति सम्पदाम् ॥ 25 ॥`,
    transliteration: `jayantī maṅgalā kālī bhadrakālī kapālinī |
durgā kṣamā śivā dhātrī svāhā svadhā namo'stu te || 1 ||
jaya tvaṃ devi cāmuṇḍe jaya bhūtārtihāriṇi |
jaya sarvagate devi kālarātri namo'stu te || 2 ||
madhukaiṭabhavidrāvividhātṛvarade namaḥ |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 3 ||
mahiṣāsuranirṇāśi bhaktānāṃ sukhade namaḥ |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 4 ||
raktabījavadhe devi caṇḍamuṇḍavināśini |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 5 ||
śumbhasyaiva niśumbhasya dhūmrākṣasya ca mardini |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 6 ||
vanditāṅghriyuge devi sarvasaubhāgyadāyini |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 7 ||
acintyarūpacarite sarvaśatruvināśini |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 8 ||
natebhyaḥ sarvadā bhaktyā caṇḍike duritāpahe |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 9 ||
stuvadbhyo bhaktipūrvaṃ tvāṃ caṇḍike vyādhināśini |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 10 ||
caṇḍike satataṃ ye tvāmarcayantīha bhaktitaḥ |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 11 ||
dehi saubhāgyamārogyaṃ dehi me paramaṃ sukham |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 12 ||
vidhehi dviṣatāṃ nāśaṃ vidhehi balamuccakaiḥ |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 13 ||
vidhehi devi kalyāṇaṃ vidhehi paramāṃ śriyam |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 14 ||
surāsuraśiroratnanighṛṣṭacaraṇe'mbike |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 15 ||
vidyāvantaṃ yaśasvantaṃ lakṣmīvantaṃ janaṃ kuru |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 16 ||
pracaṇḍadaityadarpaghne caṇḍike praṇatāya me |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 17 ||
caturbhuje caturvaktrasaṃstute parameśvari |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 18 ||
kṛṣṇena saṃstute devi śaśvadbhaktyā sadāmbike |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 19 ||
himācalasutānāthasaṃstute parameśvari |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 20 ||
indrāṇīpatisadbhāvapūjite parameśvari |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 21 ||
devi pracaṇḍadordaṇḍadaityadarpavināśini |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 22 ||
devi bhaktajanoddāmadattānandodaye'mbike |
rūpaṃ dehi jayaṃ dehi yaśo dehi dviṣo jahi || 23 ||
patnīṃ manoramāṃ dehi manovṛttānusāriṇīm |
tāriṇīṃ durgasaṃsārasāgarasya kulodbhavām || 24 ||
idaṃ stotraṃ paṭhitvā tu mahāstotraṃ paṭhennaraḥ |
sa tu saptaśatīsaṃkhyāvaramāpnoti sampadām || 25 ||`,
    category: 'stotra',
    categoryLabel: 'Devi Mahatmya Anga',
    categoryLabelHi: 'सप्तशती अङ्ग स्तोत्र',
    rishi: 'मार्कण्डेय ऋषि (Rishi Markandeya)',
    devata: 'भगवती महालक्ष्मी / चण्डिका (Mahalakshmi / Chandika)',
    chhandas: 'अनुष्टुप् (Anushtup)',
    source: 'Markandeya Purana / Durga Saptashati',
    sourceCoordinates: 'Durga Saptashati Anga, Argala Stotram 1–25 (complete)',
    sourceHref: '/scripture/durgasaptashati/',
    wordMeanings: [
      { sanskrit: 'जयन्ती', iast: 'jayantī', hindi: 'सर्वोत्कृष्ट विजयशालिनी', english: 'The Supremely Victorious' },
      { sanskrit: 'मङ्गला', iast: 'maṅgalā', hindi: 'मोक्ष और परम कल्याण प्रदान करने वाली', english: 'Giver of Auspicious Liberation' },
      { sanskrit: 'काली', iast: 'kālī', hindi: 'सम्पूर्ण प्रपंच को विलीन करने वाली', english: 'Who dissolves all cosmic illusion' },
      { sanskrit: 'भद्रकाली', iast: 'bhadrakālī', hindi: 'भक्तों को भद्र (कल्याण) देने वाली', english: 'Gracious protector of devotees' },
      { sanskrit: 'कपालिनी', iast: 'kapālinī', hindi: 'हाथ में मुण्डमाला व खप्पर धारण करने वाली', english: 'Bearer of the sacred skull' },
      { sanskrit: 'दुर्गा क्षमा शिवा धात्री', iast: 'durgā kṣamā śivā dhātrī', hindi: 'दुर्गम संकटों को हरने वाली, क्षमाशीला, परम मंगलमयी और विश्व का पोषण करने वाली', english: 'Dispeller of distress, Forgiving, Auspicious, and Sustainer' },
      { sanskrit: 'स्वाहा स्वधा', iast: 'svāhā svadhā', hindi: 'देवयज्ञ (स्वाहा) व पितृयज्ञ (स्वधा) स्वरूपा', english: 'Embodiment of divine (Svaha) and ancestral (Svadha) oblations' },
      { sanskrit: 'रूपं देहि जयं देहि', iast: 'rūpaṃ dehi jayaṃ dehi', hindi: 'मुझे आत्मस्वरूप का ज्ञान दीजिए, काम-क्रोधादि पर विजय दीजिए', english: 'Grant me spiritual radiance, grant me victory over inner enemies' },
      { sanskrit: 'यशो देहि द्विषो जहि', iast: 'yaśo dehi dviṣo jahi', hindi: 'मुझे दिव्य सुयश दीजिए और काम-क्रोध रूपी आंतरिक शत्रुओं का नाश कीजिए', english: 'Grant me righteous glory, and conquer my negative afflictions' },
    ],
    hindiMeaning: `1. जयन्ती, मंगला, काली, भद्रकाली, कपालिनी, दुर्गा, क्षमा, शिवा, धात्री, स्वाहा और स्वधा, इन नामों वाली देवी, आपको नमस्कार है।
2. हे देवी चामुण्डा, आपकी जय हो; प्राणियों की पीड़ा हरने वाली, आपकी जय हो; हे सर्वव्यापिनी देवी, आपकी जय हो; हे कालरात्रि, आपको नमस्कार है।
3. मधु और कैटभ को भगाने वाली, ब्रह्मा को वर देने वाली, आपको नमस्कार है। मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
4. महिषासुर का नाश करने वाली, भक्तों को सुख देने वाली, आपको नमस्कार है। मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
5. हे रक्तबीज का वध करने वाली, चण्ड और मुण्ड का विनाश करने वाली देवी, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
6. हे शुम्भ, निशुम्भ और धूम्रलोचन का मर्दन करने वाली, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
7. हे देवी, जिनके दोनों चरणों की सब वन्दना करते हैं, सब सौभाग्य देने वाली, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
8. हे अचिन्त्य रूप और चरित्र वाली, सब शत्रुओं का नाश करने वाली, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
9. हे चण्डिका, भक्ति से सदा झुकने वालों के पाप हरने वाली, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
10. हे चण्डिका, भक्ति से आपकी स्तुति करने वालों के रोग नष्ट करने वाली, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
11. हे चण्डिका, जो यहाँ भक्ति से निरन्तर आपकी पूजा करते हैं, उन्हें, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
12. मुझे सौभाग्य और आरोग्य दो, मुझे परम सुख दो; मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
13. द्वेष करने वालों का नाश करो और मुझे प्रबल शक्ति दो; मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
14. हे देवी, कल्याण करो और परम सम्पत्ति दो; मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
15. हे अम्बिका, जिनके चरण देवताओं और असुरों के मुकुट-रत्नों से घिसे जाते हैं, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
16. अपने भक्त को विद्यावान, यशस्वी और लक्ष्मीवान बनाओ; मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
17. हे प्रचण्ड दैत्यों का घमण्ड तोड़ने वाली चण्डिका, मुझ शरणागत को, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
18. हे चार भुजाओं वाली, चार मुख वाले ब्रह्मा द्वारा स्तुत परमेश्वरी, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
19. हे देवी अम्बिका, जिनकी श्रीकृष्ण ने निरन्तर भक्ति से स्तुति की है, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
20. हे परमेश्वरी, जिनकी हिमालय-पुत्री के स्वामी शिव ने स्तुति की है, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
21. हे परमेश्वरी, जिनकी इन्द्राणी के पति इन्द्र ने सच्चे भाव से पूजा की है, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
22. हे देवी, प्रचण्ड भुजदण्डों वाले दैत्यों का घमण्ड नष्ट करने वाली, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
23. हे देवी अम्बिका, भक्तों को असीम आनन्द का उदय देने वाली, मुझे रूप दो, विजय दो, यश दो और मेरे शत्रुओं (भीतर के काम-क्रोध आदि भी) का नाश करो।
24. मुझे मन के अनुकूल चलने वाली, मनोरम, अच्छे कुल में जन्मी और कठिन संसार-सागर से पार कराने वाली जीवनसंगिनी दो।
25. जो मनुष्य इस स्तोत्र को पढ़कर फिर महास्तोत्र (सप्तशती) का पाठ करता है, वह सप्तशती के पाठ का उत्तम फल और सम्पत्ति पाता है।`,
    englishMeaning: `1. Jayanti, Mangala, Kali, Bhadrakali, Kapalini, Durga, Kshama, Shiva, Dhatri, Svaha, Svadha: Goddess of these names, salutations to you.
2. Victory to you, Goddess Chamunda; victory to you who take away the suffering of beings; victory to you, Goddess present everywhere; Kalaratri, salutations to you.
3. Salutations to you who routed Madhu and Kaitabha and granted Brahma his boon. Grant me beauty, grant me victory, grant me glory, and destroy my foes.
4. Salutations to you who destroyed Mahishasura and give happiness to your devotees. Grant me beauty, grant me victory, grant me glory, and destroy my foes.
5. Goddess who slew Raktabija and destroyed Chanda and Munda, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
6. You who crushed Shumbha, Nishumbha and Dhumraksha, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
7. Goddess whose two feet all revere, giver of every good fortune, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
8. You whose form and deeds are beyond thought, destroyer of every enemy, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
9. Chandika, you who always take away the sins of those who bow with devotion, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
10. Chandika, destroyer of illness for those who praise you with devotion, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
11. Chandika, to those who worship you here constantly with devotion, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
12. Grant me good fortune and health, grant me the highest happiness; Grant me beauty, grant me victory, grant me glory, and destroy my foes.
13. Bring about the end of those who hate me, and give me great strength; Grant me beauty, grant me victory, grant me glory, and destroy my foes.
14. Goddess, bring about my welfare and grant me the highest prosperity; Grant me beauty, grant me victory, grant me glory, and destroy my foes.
15. Ambika, whose feet are rubbed by the crown jewels of gods and demons bowing to you, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
16. Make your devotee learned, renowned and prosperous; Grant me beauty, grant me victory, grant me glory, and destroy my foes.
17. Chandika, breaker of the pride of fierce demons, to me who bow to you, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
18. Four-armed one, praised by the four-faced Brahma, supreme Goddess, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
19. Goddess Ambika, ever praised by Krishna with unceasing devotion, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
20. Supreme Goddess, praised by Shiva, lord of the Himalaya's daughter, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
21. Supreme Goddess, worshipped in sincerity by Indra, husband of Indrani, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
22. Goddess, destroyer of the pride of demons with mighty arms, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
23. Goddess Ambika, who raise up boundless joy in your devotees, Grant me beauty, grant me victory, grant me glory, and destroy my foes.
24. Grant me a pleasing life-partner, in harmony with my mind, born of a good family, who will help carry me across the hard ocean of worldly life.
25. Whoever reads this hymn and then recites the great hymn (the Saptashati) gains the full reward of the Saptashati and its blessings.`,
    significance: 'The Argala Stotram is an indispensable preliminary hymn to the Durga Saptashati. \'Argala\' literally means a \'bolt\' or \'latch\' that bars a doorway. Chanting the Argala unlocks the protective spiritual bolts of the heart and mind, dissolving subconscious resistance so that the sublime teachings of the Devi Mahatmya can take root. The refrain \'Rupam dehi, Jayam dehi\' is a prayer not for mere outward vanity, but for the true spiritual form (Svarupa) and triumph over the senses.',
    significanceHi: 'अर्गला का शाब्दिक अर्थ है \'कुंडी\' या \'अवरोधक छड़\'। जिस प्रकार द्वार पर लगी अर्गला को हटाए बिना भवन में प्रवेश संभव नहीं होता, उसी प्रकार अर्गला स्तोत्र के पाठ से साधक के अंतःकरण के संशय, भय और अज्ञान के ताले खुलते हैं। \'रूपं देहि जयं देहि\' प्रार्थना में रूप का अर्थ भौतिक सौंदर्य नहीं, अपितु आत्मस्वरूप का साक्षात्कार तथा जय का अर्थ अंतःशत्रुओं पर विजय है।',
    faqs: [
      {
        question: 'What does "Argala" mean in the context of the Durga Saptashati?',
        answer: '‘Argala’ means a wooden or iron bolt that locks a gate. The Argala Stotram removes the spiritual bolts and inner blockages hindering the fruit of scripture recitation.',
      },
      {
        question: 'What does the refrain "Rupam Dehi, Jayam Dehi, Yasho Dehi, Dvisho Jahi" mean?',
        answer: 'It is a prayer to Mother Durga for four spiritual boons: divine spiritual beauty and self-knowledge (Rupa), victory over ego and passions (Jaya), unblemished spiritual glory (Yasha), and the destruction of negative mental vices (Dvisha).',
      },
    ],
  },
  {
    id: 'devi-kavacham',
    slug: 'devi-kavacham',
    title: 'Devi Kavacham (Chandi Kavach)',
    titleHi: 'देवीकवचम् (चण्डी कवच)',
    sanskrit: `मार्कण्डेय उवाच ।
ॐ यद्गुह्यं परमं लोके सर्वरक्षाकरं नृणाम् ।
यन्न कस्यचिदाख्यातं तन्मे ब्रूहि पितामह ॥ 1 ॥
ब्रह्मोवाच ।
अस्ति गुह्यतमं विप्र सर्वभूतोपकारकम् ।
देव्यास्तु कवचं पुण्यं तच्छृणुष्व महामुने ॥ 2 ॥
प्रथमं शैलपुत्री च द्वितीयं ब्रह्मचारिणी ।
तृतीयं चन्द्रघण्टेति कूष्माण्डेति चतुर्थकम् ॥ 3 ॥
पञ्चमं स्कन्दमातेति षष्ठं कात्यायनीति च ।
सप्तमं कालरात्रीति महागौरीति चाष्टमम् ॥ 4 ॥
नवमं सिद्धिदात्री च नवदुर्गाः प्रकीर्तिताः ।
उक्तान्येतानि नामानि ब्रह्मणैव महात्मना ॥ 5 ॥
अग्निना दह्यमानस्तु शत्रुमध्ये गतो रणे ।
विषमे दुर्गमे चैव भयार्ताः शरणं गताः ॥ 6 ॥
न तेषां जायते किञ्चिदशुभं रणसङ्कटे ।
नापदं तस्य पश्यामि शोकदुःखभयं न हि ॥ 7 ॥
यैस्तु भक्त्या स्मृता नूनं तेषां वृद्धिः प्रजायते ।
ये त्वां स्मरन्ति देवेशि रक्षसे तान्न संशयः ॥ 8 ॥
प्रेतसंस्था तु चामुण्डा वाराही महिषासना ।
ऐन्द्री गजसमारूढा वैष्णवी गरुडासना ॥ 9 ॥
माहेश्वरी वृषारूढा कौमारी शिखिवाहना ।
लक्ष्मीः पद्मासना देवी पद्महस्ता हरिप्रिया ॥ 10 ॥
श्वेतरूपधरा देवी ईश्वरी वृषवाहना ।
ब्राह्मी हंससमारूढा सर्वाभरणभूषिता ॥ 11 ॥
इत्येता मातरः सर्वाः सर्वयोगसमन्विताः ।
नानाभरणशोभाढ्या नानारत्नोपशोभिताः ॥ 12 ॥
दृश्यन्ते रथमारूढा देव्यः क्रोधसमाकुलाः ।
शङ्खं चक्रं गदां शक्तिं हलं च मुसलायुधम् ॥ 13 ॥
खेटकं तोमरं चैव परशुं पाशमेव च ।
कुन्तायुधं त्रिशूलं च शार्ङ्गमायुधमुत्तमम् ॥ 14 ॥
दैत्यानां देहनाशाय भक्तानामभयाय च ।
धारयन्त्यायुधानीत्थं देवानां च हिताय वै ॥ 15 ॥
नमस्तेऽस्तु महारौद्रे महाघोरपराक्रमे ।
महाबले महोत्साहे महाभयविनाशिनि ॥ 16 ॥
त्राहि मां देवि दुष्प्रेक्ष्ये शत्रूणां भयवर्धिनि ।
प्राच्यां रक्षतु मामैन्द्री आग्नेय्यामग्निदेवता ॥ 17 ॥
दक्षिणेऽवतु वाराही नैर्ऋत्यां खड्गधारिणी ।
प्रतीच्यां वारुणी रक्षेद् वायव्यां मृगवाहिनी ॥ 18 ॥
उदीच्यां पातु कौमारी ऐशान्यां शूलधारिणी ।
ऊर्ध्वं ब्रह्माणी मे रक्षेदधस्ताद् वैष्णवी तथा ॥ 19 ॥
एवं दश दिशो रक्षेच्चामुण्डा शववाहना ।
जया मे चाग्रतः पातु विजया पातु पृष्ठतः ॥ 20 ॥
अजिता वामपार्श्वे तु दक्षिणे चापराजिता ।
शिखामुद्योतिनी रक्षेदुमा मूर्ध्नि व्यवस्थिता ॥ 21 ॥
मालाधरी ललाटे च भ्रुवौ रक्षेद् यशस्विनी ।
त्रिनेत्रा च भ्रुवोर्मध्ये यमघण्टा च नासिके ॥ 22 ॥
शङ्खिनी चक्षुषोर्मध्ये श्रोत्रयोर्द्वारवासिनी ।
कपोलौ कालिका रक्षेत्कर्णमूले तु शाङ्करी ॥ 23 ॥
नासिकायां सुगन्धा च उत्तरोष्ठे च चर्चिका ।
अधरे चामृतकला जिह्वायां च सरस्वती ॥ 24 ॥
दन्तान् रक्षतु कौमारी कण्ठदेशे तु चण्डिका ।
घण्टिकां चित्रघण्टा च महामाया च तालुके ॥ 25 ॥
कामाक्षी चिबुकं रक्षेद् वाचं मे सर्वमङ्गला ।
ग्रीवायां भद्रकाली च पृष्ठवंशे धनुर्धरी ॥ 26 ॥
नीलग्रीवा बहिःकण्ठे नलिकां नलकूबरी ।
स्कन्धयोः खड्गिनी रक्षेद् बाहू मे वज्रधारिणी ॥ 27 ॥
हस्तयोर्दण्डिनी रक्षेदम्बिका चाङ्गुलीषु च ।
नखाञ्छूलेश्वरी रक्षेत्कुक्षौ रक्षेत्कुलेश्वरी ॥ 28 ॥
स्तनौ रक्षेन्महादेवी मनःशोकविनाशिनी ।
हृदये ललिता देवी उदरे शूलधारिणी ॥ 29 ॥
नाभौ च कामिनी रक्षेद् गुह्यं गुह्येश्वरी तथा ।
पूतना कामिका मेढ्रं गुदे महिषवाहिनी ॥ 30 ॥
कट्यां भगवती रक्षेज्जानुनी विन्ध्यवासिनी ।
जङ्घे महाबला रक्षेत्सर्वकामप्रदायिनी ॥ 31 ॥
गुल्फयोर्नारसिंही च पादपृष्ठे तु तैजसी ।
पादाङ्गुलीषु श्री रक्षेत्पादाधस्तलवासिनी ॥ 32 ॥
नखान् दंष्ट्राकराली च केशांश्चैवोर्ध्वकेशिनी ।
रोमकूपेषु कौबेरी त्वचं वागीश्वरी तथा ॥ 33 ॥
रक्तमज्जावसामांसान्यस्थिमेदांसि पार्वती ।
अन्त्राणि कालरात्रिश्च पित्तं च मुकुटेश्वरी ॥ 34 ॥
पद्मावती पद्मकोशे कफे चूडामणिस्तथा ।
ज्वालामुखी नखज्वालामभेद्या सर्वसन्धिषु ॥ 35 ॥
शुक्रं ब्रह्माणी मे रक्षेच्छायां छत्रेश्वरी तथा ।
अहङ्कारं मनो बुद्धिं रक्षेन्मे धर्मधारिणी ॥ 36 ॥
प्राणापानौ तथा व्यानमुदानं च समानकम् ।
वज्रहस्ता च मे रक्षेत्प्राणं कल्याणशोभना ॥ 37 ॥
रसे रूपे च गन्धे च शब्दे स्पर्शे च योगिनी ।
सत्त्वं रजस्तमश्चैव रक्षेन्नारायणी सदा ॥ 38 ॥
आयू रक्षतु वाराही धर्मं रक्षतु वैष्णवी ।
यशः कीर्तिं च लक्ष्मीं च धनं विद्यां च चक्रिणी ॥ 39 ॥
गोत्रमिन्द्राणी मे रक्षेत्पशून्मे रक्ष चण्डिके ।
पुत्रान् रक्षेन्महालक्ष्मीर्भार्यां रक्षतु भैरवी ॥ 40 ॥
पन्थानं सुपथा रक्षेन्मार्गं क्षेमकरी तथा ।
राजद्वारे महालक्ष्मीर्विजया सर्वतः स्थिता ॥ 41 ॥
रक्षाहीनं तु यत्स्थानं वर्जितं कवचेन तु ।
तत्सर्वं रक्ष मे देवि जयन्ती पापनाशिनी ॥ 42 ॥
पदमेकं न गच्छेत्तु यदीच्छेच्छुभमात्मनः ।
कवचेनावृतो नित्यं यत्र यत्रैव गच्छति ॥ 43 ॥
तत्र तत्रार्थलाभश्च विजयः सार्वकामिकः ।
यं यं चिन्तयते कामं तं तं प्राप्नोति निश्चितम् ।
परमैश्वर्यमतुलं प्राप्स्यते भूतले पुमान् ॥ 44 ॥
निर्भयो जायते मर्त्यः सङ्ग्रामेष्वपराजितः ।
त्रैलोक्ये तु भवेत्पूज्यः कवचेनावृतः पुमान् ॥ 45 ॥
इदं तु देव्याः कवचं देवानामपि दुर्लभम् ।
यः पठेत्प्रयतो नित्यं त्रिसन्ध्यं श्रद्धयान्वितः ॥ 46 ॥
दैवी कला भवेत्तस्य त्रैलोक्येष्वपराजितः ।
जीवेद् वर्षशतं साग्रमपमृत्युविवर्जितः ॥ 47 ॥
नश्यन्ति व्याधयः सर्वे लूताविस्फोटकादयः ।
स्थावरं जङ्गमं चैव कृत्रिमं चापि यद्विषम् ॥ 48 ॥
अभिचाराणि सर्वाणि मन्त्रयन्त्राणि भूतले ।
भूचराः खेचराश्चैव जलजाश्चोपदेशिकाः ॥ 49 ॥
सहजा कुलजा माला डाकिनी शाकिनी तथा ।
अन्तरिक्षचरा घोरा डाकिन्यश्च महाबलाः ॥ 50 ॥
ग्रहभूतपिशाचाश्च यक्षगन्धर्वराक्षसाः ।
ब्रह्मराक्षसवेतालाः कूष्माण्डा भैरवादयः ॥ 51 ॥
नश्यन्ति दर्शनात्तस्य कवचे हृदि संस्थिते ।
मानोन्नतिर्भवेद् राज्ञस्तेजोवृद्धिकरं परम् ॥ 52 ॥
यशसा वर्धते सोऽपि कीर्तिमण्डितभूतले ।
जपेत्सप्तशतीं चण्डीं कृत्वा तु कवचं पुरा ॥ 53 ॥
यावद्भूमण्डलं धत्ते सशैलवनकाननम् ।
तावत्तिष्ठति मेदिन्यां सन्ततिः पुत्रपौत्रिकी ॥ 54 ॥
देहान्ते परमं स्थानं यत्सुरैरपि दुर्लभम् ।
प्राप्नोति पुरुषो नित्यं महामायाप्रसादतः ॥ 55 ॥
लभते परमं रूपं शिवेन सह मोदते ॥ 56 ॥`,
    transliteration: `mārkaṇḍeya uvāca |
oṃ yadguhyaṃ paramaṃ loke sarvarakṣākaraṃ nṛṇām |
yanna kasyacidākhyātaṃ tanme brūhi pitāmaha || 1 ||
brahmovāca |
asti guhyatamaṃ vipra sarvabhūtopakārakam |
devyāstu kavacaṃ puṇyaṃ tacchṛṇuṣva mahāmune || 2 ||
prathamaṃ śailaputrī ca dvitīyaṃ brahmacāriṇī |
tṛtīyaṃ candraghaṇṭeti kūṣmāṇḍeti caturthakam || 3 ||
pañcamaṃ skandamāteti ṣaṣṭhaṃ kātyāyanīti ca |
saptamaṃ kālarātrīti mahāgaurīti cāṣṭamam || 4 ||
navamaṃ siddhidātrī ca navadurgāḥ prakīrtitāḥ |
uktānyetāni nāmāni brahmaṇaiva mahātmanā || 5 ||
agninā dahyamānastu śatrumadhye gato raṇe |
viṣame durgame caiva bhayārtāḥ śaraṇaṃ gatāḥ || 6 ||
na teṣāṃ jāyate kiñcidaśubhaṃ raṇasaṅkaṭe |
nāpadaṃ tasya paśyāmi śokaduḥkhabhayaṃ na hi || 7 ||
yaistu bhaktyā smṛtā nūnaṃ teṣāṃ vṛddhiḥ prajāyate |
ye tvāṃ smaranti deveśi rakṣase tānna saṃśayaḥ || 8 ||
pretasaṃsthā tu cāmuṇḍā vārāhī mahiṣāsanā |
aindrī gajasamārūḍhā vaiṣṇavī garuḍāsanā || 9 ||
māheśvarī vṛṣārūḍhā kaumārī śikhivāhanā |
lakṣmīḥ padmāsanā devī padmahastā haripriyā || 10 ||
śvetarūpadharā devī īśvarī vṛṣavāhanā |
brāhmī haṃsasamārūḍhā sarvābharaṇabhūṣitā || 11 ||
ityetā mātaraḥ sarvāḥ sarvayogasamanvitāḥ |
nānābharaṇaśobhāḍhyā nānāratnopaśobhitāḥ || 12 ||
dṛśyante rathamārūḍhā devyaḥ krodhasamākulāḥ |
śaṅkhaṃ cakraṃ gadāṃ śaktiṃ halaṃ ca musalāyudham || 13 ||
kheṭakaṃ tomaraṃ caiva paraśuṃ pāśameva ca |
kuntāyudhaṃ triśūlaṃ ca śārṅgamāyudhamuttamam || 14 ||
daityānāṃ dehanāśāya bhaktānāmabhayāya ca |
dhārayantyāyudhānītthaṃ devānāṃ ca hitāya vai || 15 ||
namaste'stu mahāraudre mahāghoraparākrame |
mahābale mahotsāhe mahābhayavināśini || 16 ||
trāhi māṃ devi duṣprekṣye śatrūṇāṃ bhayavardhini |
prācyāṃ rakṣatu māmaindrī āgneyyāmagnidevatā || 17 ||
dakṣiṇe'vatu vārāhī nairṛtyāṃ khaḍgadhāriṇī |
pratīcyāṃ vāruṇī rakṣed vāyavyāṃ mṛgavāhinī || 18 ||
udīcyāṃ pātu kaumārī aiśānyāṃ śūladhāriṇī |
ūrdhvaṃ brahmāṇī me rakṣedadhastād vaiṣṇavī tathā || 19 ||
evaṃ daśa diśo rakṣeccāmuṇḍā śavavāhanā |
jayā me cāgrataḥ pātu vijayā pātu pṛṣṭhataḥ || 20 ||
ajitā vāmapārśve tu dakṣiṇe cāparājitā |
śikhāmudyotinī rakṣedumā mūrdhni vyavasthitā || 21 ||
mālādharī lalāṭe ca bhruvau rakṣed yaśasvinī |
trinetrā ca bhruvormadhye yamaghaṇṭā ca nāsike || 22 ||
śaṅkhinī cakṣuṣormadhye śrotrayordvāravāsinī |
kapolau kālikā rakṣetkarṇamūle tu śāṅkarī || 23 ||
nāsikāyāṃ sugandhā ca uttaroṣṭhe ca carcikā |
adhare cāmṛtakalā jihvāyāṃ ca sarasvatī || 24 ||
dantān rakṣatu kaumārī kaṇṭhadeśe tu caṇḍikā |
ghaṇṭikāṃ citraghaṇṭā ca mahāmāyā ca tāluke || 25 ||
kāmākṣī cibukaṃ rakṣed vācaṃ me sarvamaṅgalā |
grīvāyāṃ bhadrakālī ca pṛṣṭhavaṃśe dhanurdharī || 26 ||
nīlagrīvā bahiḥkaṇṭhe nalikāṃ nalakūbarī |
skandhayoḥ khaḍginī rakṣed bāhū me vajradhāriṇī || 27 ||
hastayordaṇḍinī rakṣedambikā cāṅgulīṣu ca |
nakhāñchūleśvarī rakṣetkukṣau rakṣetkuleśvarī || 28 ||
stanau rakṣenmahādevī manaḥśokavināśinī |
hṛdaye lalitā devī udare śūladhāriṇī || 29 ||
nābhau ca kāminī rakṣed guhyaṃ guhyeśvarī tathā |
pūtanā kāmikā meḍhraṃ gude mahiṣavāhinī || 30 ||
kaṭyāṃ bhagavatī rakṣejjānunī vindhyavāsinī |
jaṅghe mahābalā rakṣetsarvakāmapradāyinī || 31 ||
gulphayornārasiṃhī ca pādapṛṣṭhe tu taijasī |
pādāṅgulīṣu śrī rakṣetpādādhastalavāsinī || 32 ||
nakhān daṃṣṭrākarālī ca keśāṃścaivordhvakeśinī |
romakūpeṣu kauberī tvacaṃ vāgīśvarī tathā || 33 ||
raktamajjāvasāmāṃsānyasthimedāṃsi pārvatī |
antrāṇi kālarātriśca pittaṃ ca mukuṭeśvarī || 34 ||
padmāvatī padmakośe kaphe cūḍāmaṇistathā |
jvālāmukhī nakhajvālāmabhedyā sarvasandhiṣu || 35 ||
śukraṃ brahmāṇī me rakṣecchāyāṃ chatreśvarī tathā |
ahaṅkāraṃ mano buddhiṃ rakṣenme dharmadhāriṇī || 36 ||
prāṇāpānau tathā vyānamudānaṃ ca samānakam |
vajrahastā ca me rakṣetprāṇaṃ kalyāṇaśobhanā || 37 ||
rase rūpe ca gandhe ca śabde sparśe ca yoginī |
sattvaṃ rajastamaścaiva rakṣennārāyaṇī sadā || 38 ||
āyū rakṣatu vārāhī dharmaṃ rakṣatu vaiṣṇavī |
yaśaḥ kīrtiṃ ca lakṣmīṃ ca dhanaṃ vidyāṃ ca cakriṇī || 39 ||
gotramindrāṇī me rakṣetpaśūnme rakṣa caṇḍike |
putrān rakṣenmahālakṣmīrbhāryāṃ rakṣatu bhairavī || 40 ||
panthānaṃ supathā rakṣenmārgaṃ kṣemakarī tathā |
rājadvāre mahālakṣmīrvijayā sarvataḥ sthitā || 41 ||
rakṣāhīnaṃ tu yatsthānaṃ varjitaṃ kavacena tu |
tatsarvaṃ rakṣa me devi jayantī pāpanāśinī || 42 ||
padamekaṃ na gacchettu yadīcchecchubhamātmanaḥ |
kavacenāvṛto nityaṃ yatra yatraiva gacchati || 43 ||
tatra tatrārthalābhaśca vijayaḥ sārvakāmikaḥ |
yaṃ yaṃ cintayate kāmaṃ taṃ taṃ prāpnoti niścitam |
paramaiśvaryamatulaṃ prāpsyate bhūtale pumān || 44 ||
nirbhayo jāyate martyaḥ saṅgrāmeṣvaparājitaḥ |
trailokye tu bhavetpūjyaḥ kavacenāvṛtaḥ pumān || 45 ||
idaṃ tu devyāḥ kavacaṃ devānāmapi durlabham |
yaḥ paṭhetprayato nityaṃ trisandhyaṃ śraddhayānvitaḥ || 46 ||
daivī kalā bhavettasya trailokyeṣvaparājitaḥ |
jīved varṣaśataṃ sāgramapamṛtyuvivarjitaḥ || 47 ||
naśyanti vyādhayaḥ sarve lūtāvisphoṭakādayaḥ |
sthāvaraṃ jaṅgamaṃ caiva kṛtrimaṃ cāpi yadviṣam || 48 ||
abhicārāṇi sarvāṇi mantrayantrāṇi bhūtale |
bhūcarāḥ khecarāścaiva jalajāścopadeśikāḥ || 49 ||
sahajā kulajā mālā ḍākinī śākinī tathā |
antarikṣacarā ghorā ḍākinyaśca mahābalāḥ || 50 ||
grahabhūtapiśācāśca yakṣagandharvarākṣasāḥ |
brahmarākṣasavetālāḥ kūṣmāṇḍā bhairavādayaḥ || 51 ||
naśyanti darśanāttasya kavace hṛdi saṃsthite |
mānonnatirbhaved rājñastejovṛddhikaraṃ param || 52 ||
yaśasā vardhate so'pi kīrtimaṇḍitabhūtale |
japetsaptaśatīṃ caṇḍīṃ kṛtvā tu kavacaṃ purā || 53 ||
yāvadbhūmaṇḍalaṃ dhatte saśailavanakānanam |
tāvattiṣṭhati medinyāṃ santatiḥ putrapautrikī || 54 ||
dehānte paramaṃ sthānaṃ yatsurairapi durlabham |
prāpnoti puruṣo nityaṃ mahāmāyāprasādataḥ || 55 ||
labhate paramaṃ rūpaṃ śivena saha modate || 56 ||`,
    category: 'stotra',
    categoryLabel: 'Devi Mahatmya Anga',
    categoryLabelHi: 'सप्तशती अङ्ग स्तोत्र',
    rishi: 'ब्रह्मा जी (Lord Brahma to Sage Markandeya)',
    devata: 'नवदुर्गा / चण्डिका (The Nine Durgas / Chandika)',
    chhandas: 'अनुष्टुप् (Anushtup)',
    source: 'Varaha Purana / Durga Saptashati Tradition',
    sourceCoordinates: 'Durga Saptashati Anga, Devi Kavacham 1–56 (complete)',
    sourceHref: '/scripture/durgasaptashati/',
    wordMeanings: [
      { sanskrit: 'यद्गुह्यं परमं लोके', iast: 'yadguhyaṃ paramaṃ loke', hindi: 'जो संसार में परम गोपनीय है', english: 'That which is supremely hidden in the world' },
      { sanskrit: 'सर्वरक्षाकरं नृणाम्', iast: 'sarvarakṣākaraṃ nṛṇām', hindi: 'और मनुष्यों की सब प्रकार से रक्षा करने वाला है', english: 'And protects human beings from every affliction' },
      { sanskrit: 'तच्छृणुष्व महामुने', iast: 'tacchṛṇuṣva mahāmune', hindi: 'हे महामुने! उस पावन कवच को आप श्रवण करें', english: 'O great sage, listen attentively to that holy armor' },
      { sanskrit: 'प्रथमं शैलपुत्री', iast: 'prathamaṃ śailaputrī', hindi: 'प्रथम रूप शैलपुत्री है', english: 'The first manifestation is Shailaputri' },
      { sanskrit: 'द्वितीयं ब्रह्मचारिणी', iast: 'dvitīyaṃ brahmacāriṇī', hindi: 'द्वितीय रूप ब्रह्मचारिणी है', english: 'The second is Brahmacharini' },
      { sanskrit: 'तृतीयं चन्द्रघण्टा', iast: 'tṛtīyaṃ candraghaṇṭā', hindi: 'तृतीय रूप चन्द्रघण्टा है', english: 'The third is Chandraghanta' },
      { sanskrit: 'कूष्माण्डेति चतुर्थकम्', iast: 'kūṣmāṇḍeti caturthakam', hindi: 'चतुर्थ रूप कूष्माण्डा है', english: 'The fourth is Kushmanda' },
      { sanskrit: 'पञ्चमं स्कन्दमाता', iast: 'pañcamaṃ skandamātā', hindi: 'पाँचवाँ रूप स्कन्दमाता है', english: 'The fifth is Skandamata' },
      { sanskrit: 'षष्ठं कात्यायनी', iast: 'ṣaṣṭhaṃ kātyāyanī', hindi: 'छठा रूप कात्यायनी है', english: 'The sixth is Katyayani' },
      { sanskrit: 'सप्तमं कालरात्रि', iast: 'saptamaṃ kālarātri', hindi: 'सातवाँ रूप कालरात्रि है', english: 'The seventh is Kalaratri' },
      { sanskrit: 'अष्टमं महागौरी', iast: 'aṣṭamaṃ mahāgaurī', hindi: 'आठवाँ रूप महागौरी है', english: 'The eighth is Mahagauri' },
      { sanskrit: 'नवमं सिद्धिदात्री', iast: 'navamaṃ siddhidātrī', hindi: 'नवां रूप सिद्धिदात्री है', english: 'The ninth is Siddhidatri' },
      { sanskrit: 'नवदुर्गाः प्रकीर्तिताः', iast: 'navadurgāḥ prakīrtitāḥ', hindi: 'ये नवदुर्गा के नाम से विख्यात हैं', english: 'These are celebrated as the Nine Forms of Durga' },
    ],
    hindiMeaning: `1. मार्कण्डेय जी ने कहा: हे पितामह, जो संसार में परम गुप्त है, मनुष्यों की सब प्रकार से रक्षा करने वाला है और जिसे आपने अब तक किसी को नहीं बताया, वह मुझे बताइए।
2. ब्रह्मा जी ने कहा: हे ब्राह्मण, सब प्राणियों का उपकार करने वाला एक अत्यन्त गुप्त साधन है, देवी का पवित्र कवच; हे महामुनि, उसे सुनो।
3. पहली शैलपुत्री, दूसरी ब्रह्मचारिणी, तीसरी चन्द्रघण्टा और चौथी कूष्माण्डा हैं।
4. पाँचवीं स्कन्दमाता, छठी कात्यायनी, सातवीं कालरात्रि और आठवीं महागौरी हैं।
5. नौवीं सिद्धिदात्री हैं; ये नौ दुर्गाएँ कही गई हैं। ये नाम स्वयं महात्मा ब्रह्मा (वेद) ने बताए हैं।
6. जो आग में जल रहा हो, युद्ध में शत्रुओं के बीच घिर गया हो, या कठिन और दुर्गम संकट में भय से पीड़ित हो, ऐसे लोग जो (देवी की) शरण में जाते हैं,
7. उनका युद्ध के संकट में भी कोई अमंगल नहीं होता; मैं उन पर कोई विपत्ति नहीं देखता, न शोक, न दुख, न भय।
8. जिन्होंने भक्ति से देवी का स्मरण किया, उनकी निश्चय ही उन्नति होती है। हे देवेश्वरी, जो आपका स्मरण करते हैं, आप निःसन्देह उनकी रक्षा करती हैं।
9. चामुण्डा प्रेत (शव) पर, वाराही भैंसे पर, ऐन्द्री हाथी पर और वैष्णवी गरुड़ पर विराजमान हैं।
10. माहेश्वरी बैल पर और कौमारी मोर पर सवार हैं; हरि की प्रिया लक्ष्मी देवी कमल पर बैठी हैं और हाथ में कमल लिए हैं।
11. श्वेत रूप वाली ईश्वरी देवी बैल पर सवार हैं; सब आभूषणों से सजी ब्राह्मी हंस पर विराजमान हैं।
12. ये सब माताएँ सब प्रकार की योग-शक्तियों से युक्त हैं, अनेक आभूषणों से शोभित और अनेक रत्नों से सुशोभित हैं।
13. ये देवियाँ क्रोध से भरी हुई रथों पर सवार दिखाई देती हैं, और शंख, चक्र, गदा, शक्ति, हल और मूसल,
14. ढाल, तोमर, फरसा, पाश, भाला, त्रिशूल और उत्तम शार्ङ्ग धनुष,
15. ये अस्त्र वे दैत्यों के शरीर का नाश करने, भक्तों को अभय देने और देवताओं के हित के लिए धारण करती हैं।
16. हे महारौद्र रूप वाली, अत्यन्त भयंकर पराक्रम वाली, महाबलशालिनी, महान उत्साह वाली और बड़े से बड़े भय का नाश करने वाली, आपको नमस्कार है।
17. हे देवी, जिनकी ओर देखना भी कठिन है, शत्रुओं का भय बढ़ाने वाली, मेरी रक्षा करो। पूर्व दिशा में ऐन्द्री और अग्निकोण में अग्निदेवता मेरी रक्षा करें।
18. दक्षिण में वाराही, नैऋत्य कोण में खड्ग धारण करने वाली, पश्चिम में वारुणी और वायव्य कोण में मृग पर सवार देवी रक्षा करें।
19. उत्तर में कौमारी, ईशान कोण में शूल धारण करने वाली, ऊपर ब्रह्माणी और नीचे वैष्णवी मेरी रक्षा करें।
20. इसी प्रकार शव पर सवार चामुण्डा दसों दिशाओं में रक्षा करें। जया आगे से और विजया पीछे से मेरी रक्षा करें।
21. बाईं ओर अजिता और दाईं ओर अपराजिता रक्षा करें। उद्योतिनी शिखा की रक्षा करें और उमा सिर पर स्थित होकर रक्षा करें।
22. ललाट में मालाधरी, भौंहों की यशस्विनी, भौंहों के बीच त्रिनेत्रा और नासिका की यमघण्टा रक्षा करें।
23. आँखों के बीच शंखिनी, कानों में द्वारवासिनी, गालों की कालिका और कानों की जड़ की शांकरी रक्षा करें।
24. नासिका में सुगन्धा, ऊपरी होंठ पर चर्चिका, निचले होंठ पर अमृतकला और जीभ पर सरस्वती रक्षा करें।
25. दाँतों की कौमारी, कण्ठ की चण्डिका, गले की घण्टी (उपजिह्वा) की चित्रघण्टा और तालु की महामाया रक्षा करें।
26. ठोड़ी की कामाक्षी, मेरी वाणी की सर्वमंगला, गर्दन की भद्रकाली और मेरुदण्ड की धनुर्धरी रक्षा करें।
27. कण्ठ के बाहरी भाग की नीलग्रीवा, कण्ठ की नली की नलकूबरी, कन्धों की खड्गिनी और भुजाओं की वज्रधारिणी रक्षा करें।
28. हाथों की दण्डिनी, अंगुलियों की अम्बिका, नखों की शूलेश्वरी और कोख की कुलेश्वरी रक्षा करें।
29. मन के शोक का नाश करने वाली महादेवी वक्ष की, ललिता देवी हृदय की और शूलधारिणी उदर की रक्षा करें।
30. नाभि की कामिनी, गुप्त अंग की गुह्येश्वरी, जननेन्द्रिय की पूतना और कामिका, और गुदा की महिषवाहिनी रक्षा करें।
31. कमर की भगवती, घुटनों की विन्ध्यवासिनी और सब कामनाएँ पूरी करने वाली महाबला पिंडलियों की रक्षा करें।
32. टखनों की नारसिंही, पैरों के ऊपरी भाग की तैजसी, पैरों की अंगुलियों की श्री और तलवों की तलवासिनी रक्षा करें।
33. नखों की दंष्ट्राकराली, केशों की ऊर्ध्वकेशिनी, रोमछिद्रों की कौबेरी और त्वचा की वागीश्वरी रक्षा करें।
34. रक्त, मज्जा, वसा, मांस, हड्डी और मेद की पार्वती, आँतों की कालरात्रि और पित्त की मुकुटेश्वरी रक्षा करें।
35. पद्मकोश (हृदय-कमल) की पद्मावती, कफ की चूडामणि, नखों के तेज की ज्वालामुखी और सब जोड़ों की अभेद्या रक्षा करें।
36. ब्रह्माणी मेरे वीर्य की, छत्रेश्वरी मेरी छाया की, और धर्मधारिणी मेरे अहंकार, मन और बुद्धि की रक्षा करें।
37. वज्रहस्ता मेरे प्राण, अपान, व्यान, उदान और समान वायु की रक्षा करें, और कल्याणशोभना मेरे जीवन की रक्षा करें।
38. रस, रूप, गन्ध, शब्द और स्पर्श (के अनुभव) में योगिनी, और सत्त्व, रज और तम गुणों की नारायणी सदा रक्षा करें।
39. वाराही आयु की, वैष्णवी धर्म की, और चक्रिणी यश, कीर्ति, लक्ष्मी, धन और विद्या की रक्षा करें।
40. इन्द्राणी मेरे कुल की रक्षा करें; हे चण्डिका, मेरे पशुओं की रक्षा करो। महालक्ष्मी पुत्रों की और भैरवी पत्नी की रक्षा करें।
41. सुपथा यात्रा की, क्षेमकरी मार्ग की, महालक्ष्मी राजद्वार (सरकारी काम) में, और सब ओर स्थित विजया रक्षा करें।
42. हे पाप का नाश करने वाली जयन्ती देवी, जो स्थान रक्षा से रहित है और इस कवच में नहीं आया, उस सबकी मेरे लिए रक्षा करो।
43. जो अपना कल्याण चाहे, वह (कवच के बिना) एक पग भी न चले। कवच से सदा ढका हुआ मनुष्य जहाँ-जहाँ जाता है,
44. वहाँ-वहाँ उसे धन का लाभ और सब कामनाओं को पूरा करने वाली विजय मिलती है। वह जिस-जिस कामना का चिन्तन करता है, उसे निश्चित रूप से पाता है, और पृथ्वी पर अतुलनीय परम ऐश्वर्य पाता है।
45. कवच से ढका मनुष्य निर्भय हो जाता है, युद्धों में अपराजित रहता है और तीनों लोकों में पूज्य होता है।
46. देवी का यह कवच देवताओं के लिए भी दुर्लभ है। जो इसे संयमित होकर, श्रद्धा के साथ प्रतिदिन तीनों सन्ध्याओं में पढ़ता है,
47. उसे दैवी शक्ति प्राप्त होती है, वह तीनों लोकों में अपराजित रहता है और अकाल मृत्यु से रहित होकर सौ वर्ष से भी अधिक जीता है।
48. उसके लूता (मकड़ी का विष) और फोड़े आदि सब रोग नष्ट हो जाते हैं; स्थावर, जंगम और बनाया हुआ, सब प्रकार का विष,
49. पृथ्वी पर के सब अभिचार (मारण आदि प्रयोग), मन्त्र-यन्त्र, पृथ्वी पर, आकाश में और जल में विचरने वाले, और उपदेश से (सिखाकर) भेजे गए उपद्रवी,
50. जन्म से साथ लगी, कुल में चली आई और माला रूप बाधाएँ, डाकिनी, शाकिनी, आकाश में घूमने वाली भयानक और महाबलशाली डाकिनियाँ,
51. ग्रह, भूत, पिशाच, यक्ष, गन्धर्व, राक्षस, ब्रह्मराक्षस, बेताल, कूष्माण्ड और भैरव आदि,
52. हृदय में कवच के स्थित होने पर, उस मनुष्य के दर्शन मात्र से नष्ट हो जाते हैं। (इससे) राजा से सम्मान बढ़ता है; यह तेज को बहुत बढ़ाने वाला है।
53. वह यश से बढ़ता है और पृथ्वी पर उसकी कीर्ति फैलती है। पहले कवच का पाठ करके फिर सप्तशती चण्डी का पाठ करना चाहिए।
54. जब तक पृथ्वी पर्वतों, वनों और जंगलों सहित टिकी है, तब तक पृथ्वी पर उसकी पुत्र-पौत्र आदि सन्तति बनी रहती है।
55. देह छूटने पर वह मनुष्य महामाया की कृपा से उस नित्य परम धाम को पाता है जो देवताओं के लिए भी दुर्लभ है।
56. वह परम रूप पाता है और शिव के साथ आनन्द करता है।`,
    englishMeaning: `1. Markandeya said: Grandsire, tell me that supreme secret in this world which protects people in every way, and which you have told no one.
2. Brahma said: There is, O sage, a most secret thing that benefits all beings, the holy armour of the Goddess; hear it, great seer.
3. First is Shailaputri, second Brahmacharini, third Chandraghanta, fourth Kushmanda.
4. Fifth is Skandamata, sixth Katyayani, seventh Kalaratri, eighth Mahagauri.
5. Ninth is Siddhidatri: these are called the nine Durgas. These names were spoken by the great-souled Brahma himself.
6. One burning in fire, one surrounded by enemies in battle, those stricken with fear in hard and impassable straits: those who take refuge (in the Goddess),
7. suffer no harm even in the perils of battle; I see no calamity for them, no grief, sorrow or fear.
8. Those who remember her with devotion surely prosper. Queen of the gods, you protect those who remember you; there is no doubt.
9. Chamunda rides a corpse, Varahi a buffalo, Aindri an elephant, Vaishnavi Garuda.
10. Maheshvari rides a bull, Kaumari a peacock; the goddess Lakshmi, beloved of Hari, sits on a lotus with a lotus in her hand.
11. The goddess Ishvari, white in form, rides a bull; Brahmi, adorned with every ornament, rides a swan.
12. All these Mothers are endowed with every yogic power, splendid with many ornaments and adorned with many jewels.
13. These goddesses are seen mounted on chariots, filled with wrath, holding conch, discus, mace, spear, plough and pestle,
14. shield, lance, axe and noose, spear, trident and the excellent Sharnga bow:
15. these weapons they bear to destroy the bodies of demons, to free devotees from fear, and for the good of the gods.
16. Salutations to you, most fierce, of terrible valour, of great strength and great zeal, destroyer of great fear.
17. Protect me, Goddess, hard to behold, who increase the fear of enemies. May Aindri guard me in the east and the deity of fire in the south-east.
18. May Varahi guard the south, the sword-bearer the south-west, Varuni the west, and she who rides the deer the north-west.
19. May Kaumari guard the north, the trident-bearer the north-east, Brahmani above and Vaishnavi below.
20. So may Chamunda, who rides a corpse, guard all ten directions. May Jaya guard my front and Vijaya my back.
21. Ajita on my left and Aparajita on my right. May Udyotini guard my topknot, and Uma, seated on my head, guard it.
22. Maladhari guard my forehead, Yashasvini my brows, Trinetra the space between the brows, and Yamaghanta my nose.
23. Shankhini guard the space between my eyes, Dvaravasini my ears, Kalika my cheeks, and Shankari the roots of my ears.
24. Sugandha guard my nostrils, Charchika my upper lip, Amritakala my lower lip, and Sarasvati my tongue.
25. Kaumari guard my teeth, Chandika my throat, Chitraghanta my uvula, and Mahamaya my palate.
26. Kamakshi guard my chin, Sarvamangala my speech, Bhadrakali my neck, and Dhanurdhari my spine.
27. Nilagriva guard the outside of my throat, Nalakubari my windpipe, Khadgini my shoulders, and Vajradharini my arms.
28. Dandini guard my hands, Ambika my fingers, Shuleshvari my nails, and Kuleshvari my belly.
29. May Mahadevi, destroyer of the mind's grief, guard my breast, the goddess Lalita my heart, and Shuladharini my abdomen.
30. Kamini guard my navel, Guhyeshvari my private parts, Putana and Kamika my organ of generation, and Mahishavahini my anus.
31. Bhagavati guard my waist, Vindhyavasini my knees, and Mahabala, giver of every desire, my shanks.
32. Narasimhi guard my ankles, Taijasi the tops of my feet, Shri my toes, and Talavasini the soles of my feet.
33. Damshtrakarali guard my nails, Urdhvakeshini my hair, Kauberi the pores of my skin, and Vagishvari my skin.
34. May Parvati guard my blood, marrow, fat, flesh, bones and tissues, Kalaratri my intestines, and Mukuteshvari my bile.
35. Padmavati guard the lotus of my heart, Chudamani my phlegm, Jvalamukhi the lustre of my nails, and Abhedya all my joints.
36. Brahmani guard my vital seed, Chhatreshvari my shadow, and Dharmadharini my ego, mind and intellect.
37. Vajrahasta guard my prana, apana, vyana, udana and samana breaths, and Kalyanashobhana my life.
38. Yogini guard me in taste, form, smell, sound and touch, and Narayani always guard sattva, rajas and tamas.
39. Varahi guard my life span, Vaishnavi my dharma, and Chakrini my renown, fame, fortune, wealth and learning.
40. Indrani guard my lineage; Chandika, protect my cattle. May Mahalakshmi guard my children and Bhairavi my spouse.
41. Supatha guard my journey and Kshemakari my road; Mahalakshmi at the royal court, and Vijaya everywhere around me.
42. Whatever place is left unguarded and not covered by this armour, protect all of it for me, Goddess Jayanti, destroyer of sin.
43. One who wishes their own good should not take a single step (without this armour). Whoever is always covered by it, wherever they go,
44. there they gain wealth and a victory that fulfils every wish. Whatever desire they think of, they surely obtain, and on earth they gain supreme, unequalled prosperity.
45. One covered by this armour becomes fearless, unconquered in battles, and honoured in the three worlds.
46. This armour of the Goddess is hard to obtain even for the gods. Whoever recites it daily at the three junctions of the day, disciplined and full of faith,
47. gains divine power, is unconquered in the three worlds, and lives a hundred years and more, free from untimely death.
48. All their diseases, such as spider-bite rashes and boils, perish; and poison of every kind, from plants, from creatures or made by man,
49. all black rites, spells and charms on earth, beings that move on land, in the sky and in water, and those sent by instruction,
50. afflictions inborn, inherited or strung together, dakinis and shakinis, and the terrible, mighty dakinis who roam the sky,
51. planetary afflictions, ghosts, ghouls, yakshas, gandharvas, rakshasas, brahmarakshasas, vetalas, kushmandas, bhairavas and the rest,
52. all perish at the mere sight of one in whose heart this armour dwells. Their honour rises before the king; it greatly increases one's radiance.
53. Such a one grows in renown, and their fame adorns the earth. One should first recite the armour and then recite the Saptashati Chandi.
54. As long as the earth stands with its mountains, woods and forests, so long do their children and grandchildren endure on earth.
55. At the end of the body, by the grace of Mahamaya, that person attains the eternal supreme abode, hard to reach even for the gods.
56. They gain the highest form and rejoice with Shiva.`,
    significance: 'The Devi Kavacham (also known as the Chandi Kavach) is an esoteric armor forming the premier preparatory limb of the Durga Saptashati. It systematically invokes different aspects of the Divine Mother to guard every organ, limb, cognitive faculty, and subtle energy channel against physical harm, psychic vulnerability, and fear. The recitation of the nine names of Nava Durga establishes harmonious mental stillness.',
    significanceHi: 'देवीकवचम् दुर्गासप्तशती का प्रथम एवं सर्वाधिक प्रभावशाली रक्षा-कवच है। इसमें साधक के सिर, नेत्र, जिह्वा, हृदय, नाभि से लेकर समस्त प्राणों और इंद्रियों की रक्षा हेतु जगदम्बा के विविध स्वरूपों का आह्वान किया जाता है। नवदुर्गा के नौ नामों का स्मरण जीवन में स्थिरता, तेज, और निर्भयता का संचार करता है।',
    faqs: [
      {
        question: 'What are the Nine Forms of Durga (Navadurga) enumerated in the Devi Kavacham?',
        answer: 'They are: 1. Shailaputri, 2. Brahmacharini, 3. Chandraghanta, 4. Kushmanda, 5. Skandamata, 6. Katyayani, 7. Kalaratri, 8. Mahagauri, and 9. Siddhidatri.',
      },
      {
        question: 'Why is the Kavacham recited before reading the Durga Saptashati?',
        answer: 'Just as a warrior puts on armor before entering battle, a spiritual seeker recites the Kavacham to establish an impenetrable mental shield of divine consciousness before undertaking powerful scriptural recitation.',
      },
    ],
  },
  {
    id: 'keelaka-stotram',
    slug: 'keelaka-stotram',
    title: 'Keelaka Stotram',
    titleHi: 'कीलकस्तोत्रम्',
    sanskrit: `मार्कण्डेय उवाच ।
ॐ विशुद्धज्ञानदेहाय त्रिवेदीदिव्यचक्षुषे ।
श्रेयःप्राप्तिनिमित्ताय नमः सोमार्धधारिणे ॥ 1 ॥
सर्वमेतद्विजानीयान्मन्त्राणामभिकीलकम् ।
सोऽपि क्षेममवाप्नोति सततं जाप्यतत्परः ॥ 2 ॥
सिद्ध्यन्त्युच्चाटनादीनि वस्तूनि सकलान्यपि ।
एतेन स्तुवतां देवी स्तोत्रमात्रेण सिद्ध्यति ॥ 3 ॥
न मन्त्रो नौषधं तत्र न किञ्चिदपि विद्यते ।
विना जाप्येन सिद्ध्येत सर्वमुच्चाटनादिकम् ॥ 4 ॥
समग्राण्यपि सिद्ध्यन्ति लोकशङ्कामिमां हरः ।
कृत्वा निमन्त्रयामास सर्वमेवमिदं शुभम् ॥ 5 ॥
स्तोत्रं वै चण्डिकायास्तु तच्च गुप्तं चकार सः ।
समाप्तिर्न च पुण्यस्य तां यथावन्नियन्त्रणाम् ॥ 6 ॥
सोऽपि क्षेममवाप्नोति सर्वमेवं न संशयः ।
कृष्णायां वा चतुर्दश्यामष्टम्यां वा समाहितः ॥ 7 ॥
ददाति प्रतिगृह्णाति नान्यथैषा प्रसीदति ।
इत्थंरूपेण कीलेन महादेवेन कीलितम् ॥ 8 ॥
यो निष्कीलां विधायैनां नित्यं जपति संस्फुटम् ।
स सिद्धः स गणः सोऽपि गन्धर्वो जायते नरः ॥ 9 ॥
न चैवाप्यटतस्तस्य भयं क्वापीह जायते ।
नापमृत्युवशं याति मृतो मोक्षमवाप्नुयात् ॥ 10 ॥
ज्ञात्वा प्रारभ्य कुर्वीत न कुर्वाणो विनश्यति ।
ततो ज्ञात्वैव सम्पन्नमिदं प्रारभ्यते बुधैः ॥ 11 ॥
सौभाग्यादि च यत्किञ्चिद् दृश्यते ललनाजने ।
तत्सर्वं तत्प्रसादेन तेन जाप्यमिदं शुभम् ॥ 12 ॥
शनैस्तु जप्यमानेऽस्मिन् स्तोत्रे सम्पत्तिरुच्चकैः ।
भवत्येव समग्रापि ततः प्रारभ्यमेव तत् ॥ 13 ॥
ऐश्वर्यं यत्प्रसादेन सौभाग्यारोग्यसम्पदः ।
शत्रुहानिः परो मोक्षः स्तूयते सा न किं जनैः ॥ 14 ॥`,
    transliteration: `mārkaṇḍeya uvāca |
oṃ viśuddhajñānadehāya trivedīdivyacakṣuṣe |
śreyaḥprāptinimittāya namaḥ somārdhadhāriṇe || 1 ||
sarvametadvijānīyānmantrāṇāmabhikīlakam |
so'pi kṣemamavāpnoti satataṃ jāpyatatparaḥ || 2 ||
siddhyantyuccāṭanādīni vastūni sakalānyapi |
etena stuvatāṃ devī stotramātreṇa siddhyati || 3 ||
na mantro nauṣadhaṃ tatra na kiñcidapi vidyate |
vinā jāpyena siddhyeta sarvamuccāṭanādikam || 4 ||
samagrāṇyapi siddhyanti lokaśaṅkāmimāṃ haraḥ |
kṛtvā nimantrayāmāsa sarvamevamidaṃ śubham || 5 ||
stotraṃ vai caṇḍikāyāstu tacca guptaṃ cakāra saḥ |
samāptirna ca puṇyasya tāṃ yathāvanniyantraṇām || 6 ||
so'pi kṣemamavāpnoti sarvamevaṃ na saṃśayaḥ |
kṛṣṇāyāṃ vā caturdaśyāmaṣṭamyāṃ vā samāhitaḥ || 7 ||
dadāti pratigṛhṇāti nānyathaiṣā prasīdati |
itthaṃrūpeṇa kīlena mahādevena kīlitam || 8 ||
yo niṣkīlāṃ vidhāyaināṃ nityaṃ japati saṃsphuṭam |
sa siddhaḥ sa gaṇaḥ so'pi gandharvo jāyate naraḥ || 9 ||
na caivāpyaṭatastasya bhayaṃ kvāpīha jāyate |
nāpamṛtyuvaśaṃ yāti mṛto mokṣamavāpnuyāt || 10 ||
jñātvā prārabhya kurvīta na kurvāṇo vinaśyati |
tato jñātvaiva sampannamidaṃ prārabhyate budhaiḥ || 11 ||
saubhāgyādi ca yatkiñcid dṛśyate lalanājane |
tatsarvaṃ tatprasādena tena jāpyamidaṃ śubham || 12 ||
śanaistu japyamāne'smin stotre sampattiruccakaiḥ |
bhavatyeva samagrāpi tataḥ prārabhyameva tat || 13 ||
aiśvaryaṃ yatprasādena saubhāgyārogyasampadaḥ |
śatruhāniḥ paro mokṣaḥ stūyate sā na kiṃ janaiḥ || 14 ||`,
    category: 'stotra',
    categoryLabel: 'Devi Mahatmya Anga',
    categoryLabelHi: 'सप्तशती अङ्ग स्तोत्र',
    rishi: 'ऋषि मार्कण्डेय (Rishi Markandeya)',
    devata: 'महासरस्वती / चण्डिका (Mahasaraswati / Chandika)',
    chhandas: 'अनुष्टुप् (Anushtup)',
    source: 'Markandeya Purana / Durga Saptashati Tradition',
    sourceCoordinates: 'Durga Saptashati Anga, Keelaka Stotram 1–14 (complete)',
    sourceHref: '/scripture/durgasaptashati/',
    wordMeanings: [
      { sanskrit: 'विशुद्धज्ञानदेहाय', iast: 'viśuddhajnānadehāya', hindi: 'विशुद्ध ज्ञान ही जिनका दिव्य शरीर है', english: 'Whose divine form is pure knowledge' },
      { sanskrit: 'त्रिवेदीदिव्यचक्षुषे', iast: 'trivedīdivyacakṣuṣe', hindi: 'तीनों वेद ही जिनके दिव्य नेत्र हैं', english: 'Whose divine eyes are the three Vedas' },
      { sanskrit: 'श्रेयःप्राप्तिनिमित्ताय', iast: 'śreyaḥprāptinimittāya', hindi: 'जो परम कल्याण (मोक्ष) की प्राप्ति के मूल हेतु हैं', english: 'The cause of attaining supreme spiritual beatitude' },
      { sanskrit: 'सोमार्धधारिणे नमः', iast: 'somārdhadhāriṇe namaḥ', hindi: 'मस्तक पर अर्धचन्द्र धारण करने वाले भगवान् शिव को नमस्कार है', english: 'Salutations to Lord Shiva who bears the crescent moon' },
      { sanskrit: 'मन्त्राणामभिकीलकम्', iast: 'mantrāṇāmabhikīlakam', hindi: 'सम्पूर्ण मन्त्रों के कीलक (गोपनीय बीज) को', english: 'The profound spiritual pin (Keelaka) of all mantras' },
      { sanskrit: 'स्तोत्रमात्रेण सिद्ध्यति', iast: 'stotramātreṇa siddhyati', hindi: 'केवल इस स्तोत्र के पाठ से ही सब सिद्ध हो जाता है', english: 'Everything is attained through the pure recitation of this hymn' },
    ],
    hindiMeaning: `1. विशुद्ध ज्ञान ही जिनका शरीर है, तीनों वेद जिनके दिव्य नेत्र हैं, जो कल्याण-प्राप्ति के कारण हैं और जो सिर पर अर्धचन्द्र धारण करते हैं, उन भगवान शिव को नमस्कार।
2. मन्त्रों के इस कीलक (बन्धन और उसे खोलने के रहस्य) को पूरी तरह जानना चाहिए। जो निरन्तर जप में लगा रहता है, वह भी कल्याण पाता है।
3. इसके द्वारा देवी की स्तुति करने वालों के सब कार्य सिद्ध होते हैं; केवल स्तोत्र से ही देवी प्रसन्न होकर सिद्धि देती हैं।
4. उनके लिए किसी मन्त्र, औषधि या और किसी साधन की आवश्यकता नहीं रहती; बिना अलग जप के ही सब कार्य सिद्ध हो जाते हैं।
5. सब कार्य पूर्ण रूप से सिद्ध हो जाते हैं, इस लोक-शंका को देखकर भगवान शंकर ने इस सम्पूर्ण शुभ स्तोत्र को नियन्त्रित (कीलित) कर दिया।
6. उन्होंने चण्डिका के इस स्तोत्र को गुप्त कर दिया, ताकि इसके पुण्य का कभी अन्त न हो; उस नियन्त्रण को ठीक-ठीक जानना चाहिए।
7. वह भी निःसन्देह सब प्रकार से कल्याण पाता है, जो कृष्ण पक्ष की चतुर्दशी या अष्टमी को एकाग्र होकर,
8. देवी को अपना सर्वस्व अर्पित करता है और उसे प्रसाद रूप में ग्रहण करता है; इसके बिना देवी प्रसन्न नहीं होतीं। इसी रूप में महादेव ने इसे कीलित किया है।
9. जो इसका कीलन हटाकर (विधि जानकर) नित्य स्पष्ट रूप से इसका जप करता है, वह मनुष्य सिद्ध, देवी का गण और गन्धर्व के समान हो जाता है।
10. संसार में कहीं भी विचरते हुए उसे कोई भय नहीं होता; वह अकाल मृत्यु के वश में नहीं होता और देह छोड़ने पर मोक्ष पाता है।
11. इसे जानकर ही पाठ आरम्भ करना चाहिए; बिना जाने करने वाला फल नहीं पाता। इसीलिए विद्वान जानकर ही इस पूर्ण स्तोत्र का पाठ आरम्भ करते हैं।
12. स्त्रियों में जो कुछ भी सौभाग्य आदि दिखाई देता है, वह सब देवी के प्रसाद से है; इसलिए इस शुभ स्तोत्र का जप करना चाहिए।
13. इस स्तोत्र का धीरे-धीरे जप करने से भी बड़ी सम्पत्ति मिलती है और सब कुछ पूर्ण होता है; इसलिए इसका पाठ अवश्य आरम्भ करना चाहिए।
14. जिनकी कृपा से ऐश्वर्य, सौभाग्य, आरोग्य, सम्पत्ति, शत्रुओं का नाश और परम मोक्ष मिलता है, उन देवी की स्तुति लोग क्यों न करें?`,
    englishMeaning: `1. Salutations to Shiva, whose body is pure knowledge, whose divine eyes are the three Vedas, who is the means of attaining the highest good, who wears the half moon.
2. One should fully understand this keelaka, the lock that binds the mantras and the way to open it. Whoever is constantly devoted to recitation also gains well-being.
3. For those who praise the Goddess with this, every aim is accomplished; by the hymn alone the Goddess grants success.
4. For them no mantra, no herb, nothing else at all is needed; every aim is accomplished even without separate recitation.
5. Seeing the world's doubt that everything would be fulfilled so easily, Hara placed this whole auspicious hymn under a seal.
6. He made Chandika's hymn secret, so that its merit would never come to an end. One should understand that seal correctly.
7. That person too gains every kind of well-being, without doubt, who with a collected mind, on the fourteenth or eighth day of the dark fortnight,
8. offers everything to the Goddess and receives it back as her grace; in no other way is she pleased. In this way Mahadeva sealed it.
9. One who, knowing how to release the seal, recites it clearly every day becomes perfected, one of the Goddess's attendants, like a gandharva.
10. Wherever such a person wanders in this world no fear arises; untimely death has no power over them, and at death they gain liberation.
11. Begin only after understanding this; one who recites without understanding gains nothing. So the wise begin this complete hymn only after understanding it.
12. Whatever good fortune is seen among women comes from her grace; therefore this auspicious hymn should be recited.
13. Even when this hymn is recited slowly, great prosperity comes and everything is fulfilled; so it should certainly be begun.
14. By her grace come sovereignty, good fortune, health and wealth, the end of enemies and the highest liberation: why should people not praise her?`,
    significance: 'The Keelaka Stotram is the third foundational Anga of the Durga Saptashati. \'Keelaka\' signifies a wedge, pin, or lock. In scriptural lore, Lord Shiva sealed the tremendous energy of the Chandi mantras so that they would not be misused for selfish harm. The Keelaka Stotram is the sacred code that \'unpins\' (nishkilana) this seal for the righteous, sincere practitioner, unlocking the boundless compassionate grace of the Divine Mother.',
    significanceHi: 'कीलक का अर्थ है \'कील\' या \'खूंटा\'। भगवान् शिव ने चण्डी मन्त्रों के अपार तेज को कीलित (गोपित) कर दिया था ताकि कोई स्वार्थी वृत्ति से इसका दुरुपयोग न कर सके। कीलक स्तोत्र का पाठ निष्काम साधक के लिए उस कील को हटाकर मन्त्र की आध्यात्मिक चेतना को जाग्रत करता है, जिससे पाठ का पूर्ण फल प्राप्त होता है।',
    faqs: [
      {
        question: 'What does "Keelaka" mean in the Durga Saptashati?',
        answer: '‘Keelaka’ means the spiritual pin or lock. It unlocks the sealed divine power of the Chandi recitation for righteous, devotional seekers.',
      },
      {
        question: 'To whom is the opening verse of the Keelaka Stotram addressed?',
        answer: 'It is addressed to Lord Shiva (Chandrashekhara), who embodies pure transcendent knowledge and whose eyes are the three Vedas.',
      },
    ],
  },
  {
    id: 'tantroktam-ratri-suktam',
    slug: 'tantroktam-ratri-suktam',
    title: 'Tantroktam Ratri Suktam',
    titleHi: 'तन्त्रोक्तं रात्रिसूक्तम्',
    sanskrit: `विबोधनार्थाय हरेर्हरिनेत्रकृतालयाम् ।
विश्वेश्वरीं जगद्धात्रीं स्थितिसंहारकारिणीम् ॥ 70 ॥
निद्रां भगवतीं विष्णोरतुलां तेजसः प्रभुः ॥ 71 ॥
ब्रह्मोवाच ।
त्वं स्वाहा त्वं स्वधा त्वं हि वषट्कारः स्वरात्मिका ॥ 73 ॥
सुधा त्वमक्षरे नित्ये त्रिधा मात्रात्मिका स्थिता ।
अर्धमात्रा स्थिता नित्या यानुच्चार्याविशेषतः ॥ 74 ॥
त्वमेव सन्ध्या सावित्री त्वं देवि जननी परा ।
त्वयैतद्धार्यते विश्वं त्वयैतत् सृज्यते जगत् ॥ 75 ॥
त्वयैतत् पाल्यते देवि त्वमत्स्यन्ते च सर्वदा ।
विसृष्टौ सृष्टिरूपा त्वं स्थितिरूपा च पालने ॥ 76 ॥
तथा संहृतिरूपान्ते जगतोऽस्य जगन्मये ।
महाविद्या महामाया महामेधा महास्मृतिः ॥ 77 ॥
महामोहा च भवती महादेवी महेश्वरी ।
प्रकृतिस्त्वं च सर्वस्य गुणत्रयविभाविनी ॥ 78 ॥
कालरात्रिर्महारात्रिर्मोहरात्रिश्च दारुणा ।
त्वं श्रीस्त्वमीश्वरी त्वं ह्रीस्त्वं बुद्धिर्बोधलक्षणा ॥ 79 ॥
लज्जा पुष्टिस्तथा तुष्टिस्त्वं शान्तिः क्षान्तिरेव च ।
खड्गिनी शूलिनी घोरा गदिनी चक्रिणी तथा ॥ 80 ॥
शङ्खिनी चापिनी बाणभुशुण्डीपरिघायुधा ।
सौम्या सौम्यतराशेषसौम्येभ्यस्त्वतिसुन्दरी ॥ 81 ॥
परापराणां परमा त्वमेव परमेश्वरी ।
यच्च किञ्चित्क्वचिद्वस्तु सदसद्वाखिलात्मिके ॥ 82 ॥
तस्य सर्वस्य या शक्तिः सा त्वं किं स्तूयसे मया ।
यया त्वया जगत्स्रष्टा जगत्पात्यत्ति यो जगत् ॥ 83 ॥
सोऽपि निद्रावशं नीतः कस्त्वां स्तोतुमिहेश्वरः ।
विष्णुः शरीरग्रहणमहमीशान एव च ॥ 84 ॥
कारितास्ते यतोऽतस्त्वां कः स्तोतुं शक्तिमान् भवेत् ।
सा त्वमित्थं प्रभावैः स्वैरुदारैर्देवि संस्तुता ॥ 85 ॥
मोहयैतौ दुराधर्षावसुरौ मधुकैटभौ ।
प्रबोधं च जगत्स्वामी नीयतामच्युतो लघु ॥ 86 ॥
बोधश्च क्रियतामस्य हन्तुमेतौ महासुरौ ॥ 87 ॥`,
    transliteration: `vibodhanārthāya harerharinetrakṛtālayām |
viśveśvarīṃ jagaddhātrīṃ sthitisaṃhārakāriṇīm || 70 ||
nidrāṃ bhagavatīṃ viṣṇoratulāṃ tejasaḥ prabhuḥ || 71 ||
brahmovāca |
tvaṃ svāhā tvaṃ svadhā tvaṃ hi vaṣaṭkāraḥ svarātmikā || 73 ||
sudhā tvamakṣare nitye tridhā mātrātmikā sthitā |
ardhamātrā sthitā nityā yānuccāryāviśeṣataḥ || 74 ||
tvameva sandhyā sāvitrī tvaṃ devi jananī parā |
tvayaitaddhāryate viśvaṃ tvayaitat sṛjyate jagat || 75 ||
tvayaitat pālyate devi tvamatsyante ca sarvadā |
visṛṣṭau sṛṣṭirūpā tvaṃ sthitirūpā ca pālane || 76 ||
tathā saṃhṛtirūpānte jagato'sya jaganmaye |
mahāvidyā mahāmāyā mahāmedhā mahāsmṛtiḥ || 77 ||
mahāmohā ca bhavatī mahādevī maheśvarī |
prakṛtistvaṃ ca sarvasya guṇatrayavibhāvinī || 78 ||
kālarātrirmahārātrirmoharātriśca dāruṇā |
tvaṃ śrīstvamīśvarī tvaṃ hrīstvaṃ buddhirbodhalakṣaṇā || 79 ||
lajjā puṣṭistathā tuṣṭistvaṃ śāntiḥ kṣāntireva ca |
khaḍginī śūlinī ghorā gadinī cakriṇī tathā || 80 ||
śaṅkhinī cāpinī bāṇabhuśuṇḍīparighāyudhā |
saumyā saumyatarāśeṣasaumyebhyastvatisundarī || 81 ||
parāparāṇāṃ paramā tvameva parameśvarī |
yacca kiñcitkvacidvastu sadasadvākhilātmike || 82 ||
tasya sarvasya yā śaktiḥ sā tvaṃ kiṃ stūyase mayā |
yayā tvayā jagatsraṣṭā jagatpātyatti yo jagat || 83 ||
so'pi nidrāvaśaṃ nītaḥ kastvāṃ stotumiheśvaraḥ |
viṣṇuḥ śarīragrahaṇamahamīśāna eva ca || 84 ||
kāritāste yato'tastvāṃ kaḥ stotuṃ śaktimān bhavet |
sā tvamitthaṃ prabhāvaiḥ svairudārairdevi saṃstutā || 85 ||
mohayaitau durādharṣāvasurau madhukaiṭabhau |
prabodhaṃ ca jagatsvāmī nīyatāmacyuto laghu || 86 ||
bodhaśca kriyatāmasya hantumetau mahāsurau || 87 ||`,
    category: 'vedic',
    categoryLabel: 'Devi Mahatmya Sukta',
    categoryLabelHi: 'रात्रिसूक्त पाठ',
    rishi: 'ब्रह्मा जी (Lord Brahma in Brahmanda)',
    devata: 'महामाया / योगनिद्रा (Yoganidra / Mahamaya)',
    chhandas: 'अनुष्टुप् (Anushtup)',
    source: 'Markandeya Purana / Devi Mahatmya Chapter 1',
    sourceCoordinates: 'Durga Saptashati 1.70–87 (complete)',
    sourceHref: '/scripture/durgasaptashati/chapter/1/',
    wordMeanings: [
      { sanskrit: 'विश्वेश्वरीं जगद्धात्रीं', iast: 'viśveśvarīṃ jagaddhātrīm', hindi: 'सम्पूर्ण विश्व की अधीश्वरी तथा जगत् को धारण करने वाली', english: 'Sovereign Queen and Sustainer of the Cosmos' },
      { sanskrit: 'स्थितिसंहारकारिणीम्', iast: 'sthitisaṃhārakāriṇīm', hindi: 'सृष्टि की स्थिति और प्रलय करने वाली', english: 'Cause of preservation and dissolution' },
      { sanskrit: 'निद्रां भगवतीं विष्णोः', iast: 'nidrāṃ bhagavatīṃ viṣṇoḥ', hindi: 'भगवान् विष्णु की योगनिद्रा स्वरूपा भगवती', english: 'Goddess Yoganidra of Lord Vishnu' },
      { sanskrit: 'त्वं स्वाहा त्वं स्वधा', iast: 'tvaṃ svāhā tvaṃ svadhā', hindi: 'आप ही स्वाहा हैं, आप ही स्वधा हैं', english: 'You alone are Svaha and Svadha' },
      { sanskrit: 'वषट्कारः स्वरात्मिका', iast: 'vaṣaṭkāraḥ svarātmikā', hindi: 'आप ही वषट्कार और स्वरों की आत्मा हैं', english: 'You are Vashatkara and the soul of all sound' },
      { sanskrit: 'त्रिधा मात्रात्मिका स्थिता', iast: 'tridhā mātrātmikā sthitā', hindi: 'आप ही प्रणव (ॐ) की तीन मात्राओं (अ, उ, म्) रूप में स्थित हैं', english: 'You abide as the three measures of Pranava (A, U, M)' },
      { sanskrit: 'अर्धमात्रा स्थिता नित्या', iast: 'ardhamātrā sthitā nityā', hindi: 'आप ही अनिर्वचनीय नित्य अर्धमात्रा (नाद-बिन्दु) हैं', english: 'You are the eternal transcendent half-measure (Ardhamatra)' },
      { sanskrit: 'महाविद्या महामाया', iast: 'mahāvidyā mahāmāyā', hindi: 'आप ही परम विद्या, महामाया और महान् स्मृति हैं', english: 'You are Supreme Wisdom, Mahamaya, and Cosmic Memory' },
    ],
    hindiMeaning: `70. श्रीहरि को जगाने के लिए, तेजस्वी प्रभु ब्रह्मा ने हरि के नेत्रों में निवास करने वाली, विश्व की ईश्वरी, जगत को धारण करने वाली, उसका पालन और संहार करने वाली,
71. भगवान विष्णु की अनुपम योगनिद्रा भगवती की स्तुति की।
73. ब्रह्मा बोले: हे देवी, तुम्हीं स्वाहा हो, तुम्हीं स्वधा हो, तुम्हीं वषट्कार हो; स्वर भी तुम्हारा ही रूप हैं।
74. हे नित्य अक्षर-स्वरूपा, तुम्हीं अमृत हो; तुम तीन मात्राओं (अ, उ, म) के रूप में स्थित हो, और वह नित्य अर्धमात्रा भी तुम्हीं हो जिसका अलग से उच्चारण नहीं हो सकता।
75. तुम्हीं सन्ध्या, सावित्री और परम जननी हो; तुम्हीं से यह विश्व धारण किया जाता है और तुम्हीं से यह जगत रचा जाता है।
76. हे देवी, तुम्हीं इसका पालन करती हो और अन्त में सदा तुम्हीं इसे अपने में लीन कर लेती हो। सृष्टि के समय तुम सृष्टि-रूपा हो, पालन के समय स्थिति-रूपा,
77. और हे जगन्मयी, अन्त में इस जगत की संहार-रूपा हो। तुम्हीं महाविद्या, महामाया, महामेधा और महास्मृति हो,
78. तुम्हीं महामोहा, महादेवी और महेश्वरी हो; तुम्हीं सबकी प्रकृति हो, जो तीनों गुणों को प्रकट करती है।
79. तुम्हीं कालरात्रि, महारात्रि और भयंकर मोहरात्रि हो; तुम्हीं श्री, ईश्वरी, लज्जा और बोध-रूपा बुद्धि हो।
80. तुम्हीं लज्जा, पुष्टि, तुष्टि, शान्ति और क्षमा हो; तुम खड्ग, शूल, गदा और चक्र धारण करने वाली घोर रूपा भी हो,
81. शंख, धनुष, बाण, भुशुण्डी और परिघ भी तुम्हारे आयुध हैं। तुम सौम्य हो, सौम्यतर हो; सब सौम्य वस्तुओं से बढ़कर अत्यन्त सुन्दर हो।
82. पर और अपर सबसे परे तुम्हीं परमेश्वरी हो। हे सर्वात्मिका, जहाँ कहीं जो कुछ भी सत् या असत् वस्तु है,
83. उस सबकी जो शक्ति है, वह तुम्हीं हो; फिर मैं तुम्हारी क्या स्तुति करूँ? जो जगत की रचना, पालन और संहार करते हैं,
84. उन्हें भी जब तुमने निद्रा के वश में कर दिया है, तो यहाँ तुम्हारी स्तुति करने में कौन समर्थ है? विष्णु, मैं और शंकर भी
85. तुम्हारे ही कारण शरीर धारण करते हैं, इसलिए तुम्हारी स्तुति करने की शक्ति किसमें है? हे देवी, अपने उदार प्रभावों के लिए इस प्रकार स्तुति की गई तुम
86. इन दोनों दुर्जय असुरों मधु और कैटभ को मोहित कर दो, और जगत के स्वामी अच्युत को शीघ्र जगा दो,
87. और इन दोनों महासुरों को मारने के लिए उन्हें सचेत कर दो।`,
    englishMeaning: `70. To wake Hari, the radiant lord Brahma praised her who dwells in Hari's eyes, ruler of the universe, upholder of the world, cause of its preservation and dissolution,
71. the incomparable Goddess who is Vishnu's sleep.
73. Brahma said: You are Svaha, you are Svadha, you are Vashat; the sounds of speech are your very self.
74. Eternal, imperishable one, you are the nectar; you abide as the three measures of sound (a, u, m), and as the eternal half-measure that cannot be uttered on its own.
75. You are Sandhya, you are Savitri, you are the supreme mother. By you this universe is upheld; by you this world is created.
76. By you, Goddess, it is protected, and at the end you always consume it. In creation you are its creative form, in preservation its sustaining form,
77. and at the end, you who are the world, the form of its dissolution. You are the great knowledge, the great illusion, the great intelligence, the great memory,
78. the great delusion, the great goddess, the great sovereign. You are the nature of all things, bringing forth the three gunas.
79. You are the night of time, the great night, the terrible night of delusion. You are Shri, you are the sovereign, you are modesty, you are intelligence whose mark is understanding.
80. You are modesty, nourishment and contentment, peace and forbearance. Terrible, you bear the sword, the trident, the mace and the discus,
81. the conch, the bow, arrows, the bhushundi and the iron club. You are gentle, more gentle still, more beautiful than all gentle things.
82. Beyond the higher and the lower, you alone are the supreme sovereign. Whatever thing exists anywhere, real or unreal, you who are the self of all,
83. the power of all of it is you: how then can I praise you? Even he who creates the world, protects it and consumes it
84. has been brought under sleep by you: who here is able to praise you? Vishnu, I and Ishana too
85. were made to take bodies by you; so who could have the power to praise you? Goddess, praised thus for your own noble powers,
86. bewilder these two unassailable demons, Madhu and Kaitabha, and let Achyuta, lord of the world, be quickly awakened,
87. and let him be roused to slay these two great demons.`,
    significance: 'The Tantroktam Ratri Suktam is the mystical invocation uttered by Lord Brahma when the universe was inundated in the causal ocean (Pralaya) and the demons Madhu and Kaitabha arose to slay Him. Brahma praised Mahamaya (Yoganidra) to release Her gentle slumber over Lord Vishnu so that the Preserver could awake and establish cosmic dharma. It illuminates how even the cosmic architects depend entirely upon Divine Consciousness.',
    significanceHi: 'तन्त्रोक्तं रात्रिसूक्तम् प्रलयकाल में ब्रह्मा जी द्वारा भगवान् विष्णु के नेत्रों में स्थित योगनिद्रा की स्तुति है। जब मधु और कैटभ नामक असुरों ने ब्रह्मा जी पर आक्रमण किया, तब ब्रह्मा जी ने इस स्तुति द्वारा महामाया को प्रसन्न कर भगवान् विष्णु को जाग्रत करने की प्रार्थना की थी। यह स्तोत्र चित्त के अज्ञान और तमस को दूर कर अंतरात्मा को जाग्रत करने वाला सिद्ध स्तोत्र है।',
    faqs: [
      {
        question: 'What is the scriptural origin of the Tantroktam Ratri Suktam?',
        answer: 'It originates from the First Chapter of the Devi Mahatmya (Durga Saptashati) in the Markandeya Purana, where Lord Brahma praises Goddess Yoganidra.',
      },
      {
        question: 'How does Tantroktam Ratri Suktam differ from the Rigvedic Ratri Suktam?',
        answer: 'The Rigvedic Ratri Suktam (Rigveda 10.127) is the ancient Vedic hymn to the cosmic Night (Ratri). The Tantroktam Ratri Suktam is Brahma\'s profound hymn to Yoganidra/Mahamaya from the Puranic tradition. Both are traditionally recited in the Chandi Path.',
      },
    ],
  },
  {
    id: 'navagraha-stotram',
    slug: 'navagraha-stotram',
    title: 'Navagraha Stotram',
    titleHi: 'नवग्रह स्तोत्रम्',
    sanskrit: `ॐ सूर्यादि-नवग्रह-स्तोत्रम्

॥ अथ सूर्य ध्यानम् ॥
जपाकुसुमसंकाशं काश्यपेयं महाद्युतिम् ।
तमोऽरिं सर्वपापघ्नं प्रणतोऽस्मि दिवाकरम् ॥ 1 ॥

॥ अथ चन्द्र ध्यानम् ॥
दधिशङ्खतुषाराभं क्षीरोदार्णवसम्भवम् ।
नमामि शशिनं सोमं शम्भोर्मुकुटभूषणम् ॥ 2 ॥

॥ अथ मङ्गल ध्यानम् ॥
धरणीगर्भसम्भूतं विद्युत्कान्तिसमप्रभम् ।
कुमारं शक्तिहस्तं च मङ्गलं प्रणमाम्यहम् ॥ 3 ॥

॥ अथ बुध ध्यानम् ॥
प्रियङ्गुकलिकाश्यामं रूपेणाप्रतिमं बुधम् ।
सौम्यं सौम्यगुणोपेतं तं बुधं प्रणमाम्यहम् ॥ 4 ॥

॥ अथ गुरु ध्यानम् ॥
देवानां च ऋषीणां च गुरुं काञ्चनसंनिभम् ।
बुद्धिभूतं त्रिलोकेशं तं नमामि बृहस्पतिम् ॥ 5 ॥

॥ अथ शुक्र ध्यानम् ॥
हिमकुन्दमृणालाभं दैत्यानां परमं गुरुम् ।
सर्वशास्त्रप्रवक्तारं भार्गवं प्रणमाम्यहम् ॥ 6 ॥

॥ अथ शनि ध्यानम् ॥
नीलाञ्जनसमाभासं रविपुत्रं यमाग्रजम् ।
छायामार्तण्डसम्भूतं तं नमामि शनैश्चरम् ॥ 7 ॥

॥ अथ राहु ध्यानम् ॥
अर्धकायं महावीर्यं चन्द्रादित्यविमर्दनम् ।
सिंहिकागर्भसम्भूतं तं राहुं प्रणमाम्यहम् ॥ 8 ॥

॥ अथ केतु ध्यानम् ॥
पलाशपुष्पसंकाशं तारकाग्रहमस्तकम् ।
रौद्रं रौद्रात्मकं घोरं तं केतुं प्रणमाम्यहम् ॥ 9 ॥

॥ अथ फलश्रुति ॥
इति व्यासमुखोद्गीतं यः पठेत् सुसमाहितः ।
दिवा वा यदि वा रात्रौ विघ्नशान्तिर्भविष्यति ॥ 10 ॥
नरनारीनृपाणां च भवेद् दुःस्वप्ननाशनम् ।
ऐश्वर्यमतुलं तेषामारोग्यं पुष्टिवर्धनम् ॥ 11 ॥`,
    transliteration: `oṃ sūryādi-navagraha-stotram

|| atha sūrya dhyānam ||
japākusumasaṃkāśaṃ kāśyapeyaṃ mahādyutim |
tamo'riṃ sarvapāpaghnaṃ praṇato'smi divākaram || 1 ||

|| atha candra dhyānam ||
dadhiśaṅkhatuṣārābhaṃ kṣīrodārṇavasambhavam |
namāmi śaśinaṃ somaṃ śambhormukuṭabhūṣaṇam || 2 ||

|| atha maṅgala dhyānam ||
dharaṇīgarbhasambhūtaṃ vidyutkāntisamaprabham |
kumāraṃ śaktihastaṃ ca maṅgalaṃ praṇamāmyaham || 3 ||

|| atha budha dhyānam ||
priyaṅgukalikāśyāmaṃ rūpeṇāpratimaṃ budham |
saumyaṃ saumyaguṇopetaṃ taṃ budhaṃ praṇamāmyaham || 4 ||

|| atha guru dhyānam ||
devānāṃ ca ṛṣīṇāṃ ca guruṃ kāñcanasaṃnibham |
buddhibhūtaṃ trilokeśaṃ taṃ namāmi bṛhaspatim || 5 ||

|| atha śukra dhyānam ||
himakundamṛṇālābhaṃ daityānāṃ paramaṃ gurum |
sarvaśāstrapravaktāraṃ bhārgavaṃ praṇamāmyaham || 6 ||

|| atha śani dhyānam ||
nīlāñjanasamābhāsaṃ raviputraṃ yamāgrajam |
chāyāmārtaṇḍasambhūtaṃ taṃ namāmi śanaiścaram || 7 ||

|| atha rāhu dhyānam ||
ardhakāyaṃ mahāvīryaṃ candrādityavimardanam |
siṃhikāgarbhasambhūtaṃ taṃ rāhuṃ praṇamāmyaham || 8 ||

|| atha ketu dhyānam ||
palāśapuṣpasaṃkāśaṃ tārakāgrahamastakam |
raudraṃ raudrātmakaṃ ghoraṃ taṃ ketuṃ praṇamāmyaham || 9 ||

|| atha phalaśruti ||
iti vyāsamukhodgītaṃ yaḥ paṭhet susamāhitaḥ |
divā vā yadi vā rātrau vighnaśāntirbhaviṣyati || 10 ||
naranārīnṛpāṇāṃ ca bhaved duḥsvapnanāśanam |
aiśvaryamatulaṃ teṣāmārogyaṃ puṣṭivardhanam || 11 ||`,
    category: 'stotra',
    categoryLabel: 'Navagraha Stotra',
    categoryLabelHi: 'नवग्रह स्तोत्र पाठ',
    rishi: 'महर्षि वेदव्यास (Maharshi Veda Vyasa)',
    devata: 'नवग्रह मण्डल (Nine Celestial Regents)',
    chhandas: 'अनुष्टुप् (Anushtup)',
    source: 'Brahmanda Purana / Navagraha Smriti',
    sourceCoordinates: 'Maharshi Veda Vyasa Virachitam Navagraha Stotram, Shlokas 1–11',
    sourceHref: '/panchang/varas/',
    wordMeanings: [
      {
        sanskrit: 'जपाकुसुमसंकाशं काश्यपेयम्',
        iast: 'japākusumasaṃkāśaṃ kāśyapeyam',
        hindi: 'जपा (गुड़हल) के पुष्प के समान लाल कान्ति वाले, महर्षि कश्यप के पुत्र सूर्यदेव',
        english: 'Resplendent like the red hibiscus flower, born of Sage Kashyapa',
      },
      {
        sanskrit: 'तमोऽरिं सर्वपापघ्नं दिवाकरम्',
        iast: 'tamo\'riṃ sarvapāpaghnaṃ divākaram',
        hindi: 'अन्धकार के शत्रु, समस्त पापों का नाश करने वाले तथा दिन को रचने वाले सूर्यदेव',
        english: 'The vanquisher of darkness, destroyer of all sins, the creator of daylight',
      },
      {
        sanskrit: 'दधिशङ्खतुषाराभं क्षीरोदार्णवसम्भवम्',
        iast: 'dadhiśaṅkhatuṣārābhaṃ kṣīrodārṇavasambhavam',
        hindi: 'दही, शंख और हिम के समान शीतल श्वेत आभा वाले तथा क्षीरसागर मंथन से प्रकट चन्द्रमा',
        english: 'Possessing the serene white hue of curd, conch, and snow, born from the Ocean of Milk',
      },
      {
        sanskrit: 'शशिनं सोमं शम्भोर्मुकुटभूषणम्',
        iast: 'śaśinaṃ somaṃ śambhormukuṭabhūṣaṇam',
        hindi: 'चन्द्रमा सोमदेव, जो भगवान् सदाशिव के मस्तक का पावन मुकुट-आभूषण हैं',
        english: 'Soma (the Moon), who shines as the crest jewel upon Lord Shiva\'s crown',
      },
      {
        sanskrit: 'धरणीगर्भसम्भूतं विद्युत्कान्तिसमप्रभम्',
        iast: 'dharaṇīgarbhasambhūtaṃ vidyutkāntisamaprabham',
        hindi: 'पृथ्वी माता के गर्भ से प्रकट, तड़ित् (बिजली) के समान चमकीले तेज वाले मङ्गल देव',
        english: 'Born from the womb of Mother Earth, radiating brilliance like lightning flashes',
      },
      {
        sanskrit: 'कुमारं शक्तिहस्तं च मङ्गलम्',
        iast: 'kumāraṃ śaktihastaṃ ca maṅgalam',
        hindi: 'सदा तेजस्वी युवा स्वरूप और हाथ में ‘शक्ति’ आयुध धारण करने वाले मङ्गल ग्रह',
        english: 'Youthful and valiant, bearing the divine lance (Shakti) in his hand',
      },
      {
        sanskrit: 'प्रियङ्गुकलिकाश्यामं सौम्यगुणोपेतम्',
        iast: 'priyaṅgukalikāśyāmaṃ saumyaguṇopetam',
        hindi: 'प्रियंगु की कली के समान श्यामल-हरित कान्ति वाले तथा शान्त व कल्याणकारी गुणों से युक्त बुधदेव',
        english: 'Having the dark emerald glow of priyangu buds, endowed with gentle and benign qualities',
      },
      {
        sanskrit: 'देवानां च ऋषीणां च गुरुं बुद्धिभूतम्',
        iast: 'devānāṃ ca ṛṣīṇāṃ ca guruṃ buddhibhūtam',
        hindi: 'समस्त देवताओं एवं महर्षियों के परम गुरु, साक्षात् बुद्धि एवं विवेक के स्वरूप बृहस्पति',
        english: 'The preceptor of deities and sages, the personification of supreme wisdom and intellect',
      },
      {
        sanskrit: 'हिमकुन्दमृणालाभं सर्वशास्त्रप्रवक्तारम्',
        iast: 'himakundamṛṇālābhaṃ sarvaśāstrapravaktāram',
        hindi: 'बर्फ, कुन्द पुष्प और कमल-नाल जैसे धवल कान्ति वाले, समस्त शास्त्रों के अद्वितीय वक्ता शुक्राचार्य',
        english: 'Radiant like snow, white kunda blossoms, and lotus fibres, the master expositor of all sacred lores',
      },
      {
        sanskrit: 'नीलाञ्जनसमाभासं छायामार्तण्डसम्भूतम्',
        iast: 'nīlāñjanasamābhāsaṃ chāyāmārtaṇḍasambhūtam',
        hindi: 'नीले काजल के समान कान्ति वाले, सूर्यदेव और माता छाया के पुत्र शनैश्चर',
        english: 'Luminous like dark blue collyrium, born of Surya and Mother Chhaya, Lord Saturn',
      },
      {
        sanskrit: 'अर्धकायं चन्द्रादित्यविमर्दनम्',
        iast: 'ardhakāyaṃ candrādityavimardanam',
        hindi: 'आधे शरीर वाले, अपनी छाया शक्ति से सूर्य और चन्द्रमा का ग्रहण करने वाले राहु',
        english: 'Possessing half a body of vast strength, the shadow force capable of subduing Sun and Moon',
      },
      {
        sanskrit: 'पलाशपुष्पसंकाशं तारकाग्रहमस्तकम्',
        iast: 'palāśapuṣpasaṃkāśaṃ tārakāgrahamastakam',
        hindi: 'पलाश के लाल पुष्प जैसी आभा वाले, नक्षत्रों और ग्रहों के ध्वज-शिरोमणि केतु',
        english: 'Resplendent like red palasha blossoms, the fiery crest-point of celestial bodies',
      },
      {
        sanskrit: 'व्यासमुखोद्गीतं विघ्नशान्तिर्भविष्यति',
        iast: 'vyāsamukhodgītaṃ vighnaśāntirbhaviṣyati',
        hindi: 'महर्षि वेदव्यास के मुख से उद्भूत इस स्तोत्र का पाठ करने से समस्त विघ्नों की शान्ति होती है',
        english: 'Sung by Maharshi Vyasa; reciting it pacifies all obstacles and brings boundless health and vitality',
      },
    ],
    hindiMeaning: 'महर्षि वेदव्यास द्वारा विरचित नवग्रह स्तोत्र में नौ आकाशीय ग्रहों की पावन स्तुति की गई है: 1. गुड़हल के पुष्प जैसे लाल, महर्षि कश्यप के पुत्र, अन्धकार के शत्रु और समस्त पापों का नाश करने वाले सूर्यदेव को मैं प्रणाम करता हूँ। 2. दही, शंख और हिम के समान धवल, क्षीरसागर मंथन से प्रकट और भगवान् शिव के मस्तक के आभूषण चन्द्रमा को मेरा नमन। 3. पृथ्वी माता के गर्भ से उत्पन्न, बिजली जैसी प्रभा वाले और शक्ति-अस्त्र धारी मङ्गल को मैं प्रणाम करता हूँ। 4. प्रियंगु की कली जैसे श्यामल-हरित, अनुपम सौन्दर्य वाले और सौम्य गुणों से युक्त बुधदेव को मेरा नमन। 5. देवताओं और ऋषियों के गुरु, स्वर्ण-कान्ति वाले और बुद्धि-स्वरूप बृहस्पति को मैं प्रणाम करता हूँ। 6. बर्फ और कुन्द पुष्प के समान श्वेत, समस्त शास्त्रों के ज्ञाता भृगु-पुत्र शुक्राचार्य को मेरा प्रणाम। 7. नीले काजल जैसी कान्ति वाले, सूर्य-पुत्र और यमराज के ज्येष्ठ भ्राता शनिदेव को मेरा नमन। 8. आधे शरीर वाले, महापराक्रमी और सिंहिका-पुत्र राहु को मेरा प्रणाम। 9. पलाश-पुष्प जैसे और नक्षत्रों में शिरोमणि केतु को मैं प्रणाम करता हूँ। जो मनुष्य एकाग्रचित्त होकर व्यास जी के इस स्तोत्र का पाठ करता है, उसके दिन-रात के सभी विघ्न शान्त हो जाते हैं, दुःस्वप्न दूर होते हैं और अतुल ऐश्वर्य, आरोग्य व पुष्टि प्राप्त होती है।',
    englishMeaning: 'Composed by Maharshi Veda Vyasa, the Navagraha Stotram is the sacred cosmic salutation to the nine planetary regents: 1. To Surya: Resplendent as the red hibiscus flower, born of Sage Kashyapa, vanquisher of darkness, and remover of all sins, I bow to the creator of daylight. 2. To Chandra: Luminous like curd, conch, and snow, born from the churning of the Ocean of Milk, and adorning Lord Shiva\'s crest, I bow to the Moon. 3. To Mangala: Born from the womb of Mother Earth, shining with the brilliance of lightning, youthful and holding the divine lance, I bow to Mars. 4. To Budha: Dark-hued like the priyangu blossom, of peerless form, gentle and endowed with serene virtues, I bow to Mercury. 5. To Brihaspati: Preceptor of gods and sages, golden in radiance, the embodiment of wisdom, ruler of the three worlds, I bow to Jupiter. 6. To Shukra: Pure white like snow, kunda blossoms, and lotus stalks, spiritual guide of the Daityas, master of all sacred sciences, I bow to Bhrigu\'s son. 7. To Shani: Radiant like dark blue collyrium, son of Surya and Chhaya, elder brother of Yama, I bow to the slow-moving Saturn. 8. To Rahu: Of half-body yet immense valor, capable of subduing the Sun and Moon, born of Simhika, I bow to Rahu. 9. To Ketu: Reddish like palasha flowers, crest of the starry host, fierce and potent, I bow to Ketu. Whoever recites this hymn composed by Vyasa with a focused mind, by day or by night, will find all obstacles pacified, nightmares dispelled, and will attain matchless abundance, health, and vitality.',
    significance: 'The Navagraha Stotram is the quintessential Vedic hymn for cosmic harmony and planetary peace (Graha Shanti). According to Vedic wisdom, the nine celestial bodies are not arbitrary physical masses but cosmic functionaries (Karmaphala-datri devatas) reflecting a seeker\'s own accumulated karma. By reciting these nine verses composed by Maharshi Vyasa, a practitioner transforms discordant planetary vibrations into spiritual grace—awakening Surya\'s vitality, Chandra\'s emotional equanimity, Mangala\'s righteous courage, Budha\'s discernment, Brihaspati\'s higher wisdom, Shukra\'s refinement, Shani\'s profound endurance, Rahu\'s unconventional insight, and Ketu\'s transcendent detachment.',
    significanceHi: 'नवग्रह स्तोत्र सनातन परम्परा का सर्वाधिक प्रमाणिक और प्रभावशाली ग्रह-शान्ति पाठ है। महर्षि वेदव्यास ने महाभारत और पुराणों की रचना के पश्चात् जीवात्मा के प्रारब्ध कर्मों और आकाशीय शक्तियों के सन्तुलन हेतु यह स्तोत्र प्रकट किया। वैदिक ज्योतिष में नौ ग्रह वास्तव में मनुष्य के संचित और क्रियमाण कर्मों के फलप्रदाता आकाशीय दूत हैं। जब कोई साधक इस स्तोत्र का पाठ करता है, तो ग्रहों के प्रतिकूल प्रभाव शान्त होते हैं तथा उनके सात्त्विक गुणों (जैसे सूर्य का आत्मबल, चन्द्र की मानसिक शान्ति, मङ्गल का धैर्य, बुध का विवेक, गुरु का ज्ञान, शुक्र का सौन्दर्य, शनि का अनुशासन, राहु की अन्वेषण शक्ति और केतु का वैराग्य) का जीवन में उदय होता है।',
    faqs: [
      {
        question: 'Who composed the Navagraha Stotram and what is its scriptural context?',
        answer: 'The Navagraha Stotram was composed by Maharshi Veda Vyasa, the compiler of the Vedas and author of the Mahabharata and Puranas, as a universal prayer for cosmic peace and planetary harmony.',
      },
      {
        question: 'What are the best times and methods for reciting the Navagraha Stotram?',
        answer: 'It is ideally chanted during Brahma Muhurta, at sunrise (Surya Udaya), or during evening twilight (Sandhya). It can be recited daily for general well-being, or on specific weekdays corresponding to individual planets for targeted Graha Shanti.',
      },
      {
        question: 'How does the Navagraha Stotram relate to the Panchanga and 7 Varas?',
        answer: 'The seven primary planetary regents govern the seven days of the Vedic week (Ravivara to Shanivara), while Rahu and Ketu govern the north and south lunar nodes that mark eclipses. Reciting this hymn harmonizes the five limbs of Panchanga with the seeker\'s daily spiritual journey.',
      },
      {
        question: 'Can this stotra be recited without an astrological horoscope (kundali)?',
        answer: 'Yes. Maharshi Vyasa composed this stotra with universal goodwill (Sarva-hita). Reciting it with reverence benefits every individual, providing peace of mind, dispelling nightmares, and shielding against negative atmospheric and psychological influences.',
      },
    ],
  },
  {
    id: 'dakshinamurthy-stotram',
    slug: 'dakshinamurthy-stotram',
    title: 'Dakshinamurthy Stotram',
    titleHi: 'दक्षिणामूर्ति स्तोत्रम्',
    sanskrit: `॥ ध्यानम् ॥
ॐ मौनव्याख्याप्रकटितपरब्रह्मतत्त्वं युवानं
वर्षिष्ठांतेवसद्दृषिगणैरावृतं ब्रह्मनिष्ठैः ।
आचार्येन्द्रं करकलितचिन्मुद्रमानन्दमूर्तिं
स्वात्मारामं मुदितवदनं दक्षिणामूर्तिमीडे ॥

॥ मूल स्तोत्रम् ॥
विश्वं दर्पणदृश्यमाननगरीतुल्यं निजान्तर्गतं
पश्यन्नात्मनि मायया बहिरिवोद्भूतं यथा निद्रया ।
यः साक्षात्कुरुते प्रबोधसमये स्वात्मानमेवाद्वयं
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥ 1 ॥

बीजस्यान्तरिवाङ्कुरो जगदिदं प्राङ्निर्विकल्पं पुनः
मायाकल्पितदेशकालकलनावैचित्र्यचित्रीकृतम् ।
मायावीव विजृम्भयत्यपि महायोगीव यः स्वेच्छया
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥ 2 ॥

यस्यैव स्फुरणं सदात्मकमसत्कल्पार्थकं भासते
साक्षात्तत्त्वमसीति वेदवचसा यो बोधयत्याश्रितान् ।
यत्साक्षात्करणाद्भवेन्न पुनरावृत्तिर्भवाम्भोनिधौ
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥ 3 ॥

नानाछिद्रघटोदरस्थितमहादीपप्रभाभास्वरं
ज्ञानं यस्य तु चक्षुरादिकरणद्वारा बहिः स्पन्दते ।
जानामीति यमेव भान्तमनुभात्येतत्समस्तं जगत्
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥ 4 ॥

देहं प्राणमपीन्द्रियाण्यपि चलां बुद्धिं च शून्यं विदुः
स्त्रीबालान्धजडोपमास्त्वहमिति भ्रान्ता भृशं वादिनः ।
मायाशक्तिविलासकल्पितमहाव्यामोहसंहारिणे
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥ 5 ॥

राहुग्रस्तदिवाकरेन्दुसदृशो मायासमाच्छादनात्
सन्मात्रः करणोपसंहरणतो योऽभूत्सुषुप्तः पुमान् ।
प्रागस्वाप्समिति प्रबोधसमये यः प्रत्यभिज्ञायते
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥ 6 ॥

बाल्यादिष्वपि जाग्रदादिषु तथा सर्वास्ववस्थास्वपि
व्यावृत्तास्वनुवर्तमानमहमित्यन्तः स्फुरन्तं सदा ।
स्वात्मानं प्रकटीकरोति भजतां यो मुद्रया भद्रया
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥ 7 ॥

विश्वं पश्यति कार्यकारणतया स्वस्वामिसम्बन्धतः
शिष्याचार्यतया तथैव पितृपुत्राद्यात्मना भेदतः ।
स्वप्ने जाग्रति वा य एष पुरुषो मायापरिभ्रामितः
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥ 8 ॥

भूरम्भांस्यनलोऽनिलोऽम्बरमहर्नाथो हिमांशुः पुमान्
इत्याभाति चराचरात्मकमिदं यस्यैव मूर्त्यष्टकम् ।
नान्यत्किञ्चन विद्यते विमृशतां यस्मात्परस्माद्विभोः
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥ 9 ॥

सर्वात्मत्वमिति स्फुटीकृतमिदं यस्मादमूष्मिन् स्तवे
तेनास्य श्रवणात्तदर्थमननाद्ध्यानाच्च सङ्कीर्तनात् ।
सर्वात्मत्वमहाविभूतिसहितं स्यादीश्वरत्वं स्वतः
सिद्ध्येत्तत्पुनरष्टधा परिणतं चैश्वर्यमव्याहतम् ॥ 10 ॥`,
    transliteration: `|| dhyānam ||
oṃ maunavyākhyāprakaṭitaparabrahmatattvaṃ yuvānaṃ
varṣiṣṭhāṃtevasaddṛṣigaṇairāvṛtaṃ brahmaniṣṭhaiḥ |
ācāryendraṃ karakalitacinmudramānandamūrtiṃ
svātmārāmaṃ muditavadanaṃ dakṣiṇāmūrtimīḍe ||

|| mūla stotram ||
viśvaṃ darpaṇadṛśyamānanagarītulyaṃ nijāntargataṃ
paśyannātmani māyayā bahirivodbhūtaṃ yathā nidrayā |
yaḥ sākṣātkurute prabodhasamaye svātmānamevādvayaṃ
tasmai śrīgurumūrtaye nama idaṃ śrīdakṣiṇāmūrtaye || 1 ||

bījasyāntarivāṅkuro jagadidaṃ prāṅnirvikalpaṃ punaḥ
māyākalpitadeśakālakalanāvaicitryacitrīkṛtam |
māyāvīva vijṛmbhayatyapi mahāyogīva yaḥ svecchayā
tasmai śrīgurumūrtaye nama idaṃ śrīdakṣiṇāmūrtaye || 2 ||

yasyaiva sphuraṇaṃ sadātmakamasatkalpārthakaṃ bhāsate
sākṣāttattvamasīti vedavacasā yo bodhayatyāśritān |
yatsākṣātkaraṇādbhavenna punarāvṛttirbhavāmbhonidhau
tasmai śrīgurumūrtaye nama idaṃ śrīdakṣiṇāmūrtaye || 3 ||

nānāchidraghaṭodarasthitamahādīpaprabhābhāsvaraṃ
jñānaṃ yasya tu cakṣurādikaraṇadvārā bahiḥ spandate |
jānāmīti yameva bhāntamanubhātyetatsamastaṃ jagat
tasmai śrīgurumūrtaye nama idaṃ śrīdakṣiṇāmūrtaye || 4 ||

dehaṃ prāṇamapīndriyāṇyapi calāṃ buddhiṃ ca śūnyaṃ viduḥ
strībālāndhajaḍopamāstvahamiti bhrāntā bhṛśaṃ vādinaḥ |
māyāśaktivilāsakalpitamahāvyāmohasaṃhāriṇe
tasmai śrīgurumūrtaye nama idaṃ śrīdakṣiṇāmūrtaye || 5 ||

rāhugrastadivākarendusadṛśo māyāsamācchādanāt
sanmātraḥ karaṇopasaṃharaṇato yo'bhūtsuṣuptaḥ pumān |
prāgasvāpsamiti prabodhasamaye yaḥ pratyabhijñāyate
tasmai śrīgurumūrtaye nama idaṃ śrīdakṣiṇāmūrtaye || 6 ||

bālyādiṣvapi jāgradādiṣu tathā sarvāsvavasthāsvapi
vyāvṛttāsvanuvartamānamahamityantaḥ sphurantaṃ sadā |
svātmānaṃ prakaṭīkaroti bhajatāṃ yo mudrayā bhadrayā
tasmai śrīgurumūrtaye nama idaṃ śrīdakṣiṇāmūrtaye || 7 ||

viśvaṃ paśyati kāryakāraṇatayā svasvāmisambandhataḥ
śiṣyācāryatayā tathaiva pitṛputrādyātmanā bhedataḥ |
svapne jāgrati vā ya eṣa puruṣo māyāparibhrāmitaḥ
tasmai śrīgurumūrtaye nama idaṃ śrīdakṣiṇāmūrtaye || 8 ||

bhūrambhāṃsyanalo'nilo'mbaramaharnātho himāṃśuḥ pumān
ityābhāti carācarātmakamidaṃ yasyaiva mūrtyaṣṭakam |
nānyatkiñcana vidyate vimṛśatāṃ yasmātparasmādvibhoḥ
tasmai śrīgurumūrtaye nama idaṃ śrīdakṣiṇāmūrtaye || 9 ||

sarvātmatvamiti sphuṭīkṛtamidaṃ yasmādamūṣmin stave
tenāsya śravaṇāttadarthamananāddhyānācca saṅkīrtanāt |
sarvātmatvamahāvibhūtisahitaṃ syādīśvaratvaṃ svataḥ
siddhyettatpunaraṣṭadhā pariṇataṃ caiśvaryamavyāhatam || 10 ||`,
    category: 'stotra',
    categoryLabel: 'Advaita Vedanta Hymn',
    categoryLabelHi: 'अद्वैत वेदान्त स्तोत्र',
    rishi: 'जगद्गुरु आदि शङ्कराचार्य (Adi Shankaracharya)',
    devata: 'भगवान् दक्षिणामूर्ति (Lord Dakshinamurti / Shiva)',
    chhandas: 'शार्दूलविक्रीडित (Shardulavikridita)',
    source: 'Adi Shankara Stotravali / Advaita Vedanta Tradition',
    sourceCoordinates: 'Dakshinamurti Stotram, Shlokas 1–10 with Dhyana Shloka',
    sourceHref: '/panchang/varas/guruvara/',
    wordMeanings: [
      {
        sanskrit: 'विश्वं दर्पणदृश्यमाननगरीतुल्यं निजान्तर्गतम्',
        iast: 'viśvaṃ darpaṇadṛśyamānanagarītulyaṃ nijāntargatam',
        hindi: 'यह सम्पूर्ण जगत् दर्पण में दिखने वाले प्रतिबिम्बित नगर के समान अपने ही भीतर स्थित है',
        english: 'This entire universe is within oneself, like a city seen reflected within a mirror',
      },
      {
        sanskrit: 'पश्यन्नात्मनि मायया बहिरिवोद्भूतं यथा निद्रया',
        iast: 'paśyannātmani māyayā bahirivodbhūtaṃ yathā nidrayā',
        hindi: 'जो स्वप्न के समान माया के प्रभाव से अपने ही भीतर स्थित जगत् को बाहर प्रकट देखता है',
        english: 'Perceiving through Maya as if existing externally, just as dream objects appear outside',
      },
      {
        sanskrit: 'यः साक्षात्कुरुते प्रबोधसमये स्वात्मानमेवाद्वयम्',
        iast: 'yaḥ sākṣātkurute prabodhasamaye svātmānamevādvayam',
        hindi: 'जो आत्म-जागृति के क्षण में स्वयं को ही अद्वितीय, एकरस आत्मा के रूप में साक्षात् करता है',
        english: 'Who upon awakening directly realizes the Self alone as the non-dual reality',
      },
      {
        sanskrit: 'तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये',
        iast: 'tasmai śrīgurumūrtaye nama idaṃ śrīdakṣiṇāmūrtaye',
        hindi: 'उन गुरु-स्वरूप भगवान् दक्षिणामूर्ति को मेरा यह पावन नमन है',
        english: 'Salutations unto Him, Lord Dakshinamurti, who embodies the supreme Guru',
      },
      {
        sanskrit: 'बीजस्यान्तरिवाङ्कुरो जगदिदं प्राङ्निर्विकल्पं पुनः',
        iast: 'bījasyāntarivāṅkuro jagadidaṃ prāṅnirvikalpaṃ punaḥ',
        hindi: 'सृष्टि से पूर्व बीज में छिपे अंकुर की तरह यह जगत् अव्यक्त था, जो पुनः विविध रूप में प्रकट हुआ',
        english: 'Like a sprout hidden within a seed, this world was unmanifest before creation',
      },
      {
        sanskrit: 'साक्षात्तत्त्वमसीति वेदवचसा यो बोधयत्याश्रितान्',
        iast: 'sākṣāttattvamasīti vedavacasā yo bodhayatyāśritān',
        hindi: 'जो शरणागत शिष्यों को ‘तत्त्वमसि’ (तुम वही ब्रह्म हो) इस महावाक्य द्वारा जाग्रत करते हैं',
        english: 'Who awakens sincere disciples through the Vedic Mahavakya: "Tat Tvam Asi" (That Thou Art)',
      },
      {
        sanskrit: 'नानाछिद्रघटोदरस्थितमहादीपप्रभाभास्वरम्',
        iast: 'nānāchidraghaṭodarasthitamahādīpaprabhābhāsvaram',
        hindi: 'छिद्रों वाले घड़े में रखे विशाल दीपक के प्रकाश की तरह जिसकी चेतना इन्द्रियों से बाहर निकलती है',
        english: 'Like the radiance of a blazing lamp inside a pot with many holes, shining outward through senses',
      },
      {
        sanskrit: 'जानामीति यमेव भान्तमनुभात्येतत्समस्तं जगत्',
        iast: 'jānāmīti yameva bhāntamanubhātyetatsamastaṃ jagat',
        hindi: 'जिस स्वयंप्रकाश चैतन्य के प्रकाशित होने पर ही यह सम्पूर्ण जगत् प्रकाशित होता है',
        english: 'By whose luminous presence alone this entire universe is illuminated with knowledge',
      },
      {
        sanskrit: 'स्वात्मानं प्रकटीकरोति भजतां यो मुद्रया भद्रया',
        iast: 'svātmānaṃ prakaṭīkaroti bhajatāṃ yo mudrayā bhadrayā',
        hindi: 'जो चिन्मुद्रा (ज्ञानमुद्रा) द्वारा शरणागत भक्तों को आत्म-साक्षात्कार कराते हैं',
        english: 'Who reveals the inner Self to sincere seekers through the auspicious gesture of Cinmudra',
      },
    ],
    hindiMeaning: 'जगद्गुरु आदि शङ्कराचार्य विरचित दक्षिणामूर्ति स्तोत्र अद्वैत वेदान्त का सर्वोच्च स्तोत्र है: 1. जैसे दर्पण में दिखाई देने वाला नगर दर्पण के भीतर ही होता है, वैसे ही यह सम्पूर्ण जगत् आत्मा के भीतर ही स्थित है; किन्तु अज्ञानरूपी माया के कारण यह बाहर प्रतीत होता है। आत्म-ज्ञान होने पर जो अपने अद्वितीय आत्म-स्वरूप का ही साक्षात्कार करते हैं, उन गुरु-स्वरूप भगवान् दक्षिणामूर्ति को मेरा प्रणाम। 2. जैसे बीज के भीतर अंकुर छिपा रहता है, वैसे ही सृष्टि से पूर्व यह जगत् निर्विकल्प रूप में था; जिसे मायावी या महायोगी की भाँति जो अपनी इच्छा से देश-काल के वैचित्र्य में प्रकट करते हैं, उन दक्षिणामूर्ति को नमन। 3. जिनका सत्य स्वरूप ही असत्य जगत् को प्रकाशित करता है और जो ‘तत्त्वमसि’ महावाक्य द्वारा शिष्यों को आत्म-बोध कराते हैं, उन गुरु दक्षिणामूर्ति को प्रणाम। 4. छिद्रों वाले घट में स्थित दीपक के समान जिनका ज्ञान नेत्र आदि इन्द्रियों द्वारा बाहर फैलता है और जिनके प्रकाश से ही सारा संसार प्रकाशित होता है, उन्हें नमन। 5. जो देह, प्राण, इन्द्रिय और बुद्धि को ही आत्मा मानने वाले भ्रान्त वादियों के भ्रम का नाश करते हैं, उन्हें नमन। 6. सुषुप्ति में सब इन्द्रियों के लीन होने पर भी जो शुद्ध सत्ता रूप से विद्यमान रहते हैं और जागने पर ‘मैं सुख से सोया’ इस रूप में पहचाने जाते हैं, उन्हें नमन। 7. बाल्यावस्था, युवावस्था, जाग्रत्, स्वप्न और सुषुप्ति में जो निरन्तर ‘मैं’ रूप से साक्षी बनकर चमकते हैं और चिन्मुद्रा द्वारा आत्मज्ञान कराते हैं, उन्हें नमन। 8. जो संसार को कार्य-कारण, गुरु-शिष्य, पिता-पुत्र के भेद में देखते हैं, वे माया से मोहित हैं; उस अद्वैत स्वरूप दक्षिणामूर्ति को नमन। 9. पृथ्वी, जल, अग्नि, वायु, आकाश, सूर्य, चन्द्रमा और जीवात्मा—ये आठों मूर्तियाँ जिनका ही स्वरूप हैं, उन सर्वव्यापी दक्षिणामूर्ति को प्रणाम। 10. इस स्तोत्र के श्रवण, मनन और ध्यान से साधक को सर्वात्म-भाव और साक्षात् ईश्वरत्व की प्राप्ति होती है।',
    englishMeaning: 'Composed by Jagadguru Adi Shankaracharya, the Dakshinamurti Stotram is the pinnacle hymn of Advaita Vedanta philosophy: 1. Just as a city seen inside a mirror seems to be outside, so this entire universe exists within the Atman, yet appears external through the power of Maya, like a dream. Unto Him who upon awakening directly realizes the non-dual Self alone, to that sacred Teacher Lord Dakshinamurti, I offer my salutations. 2. Like a sprout latent within a seed before sprouting, this universe was unmanifest prior to creation, and then projected into diverse space, time, and causation by the Lord like a master magician or yogi; unto Him, salutations. 3. Unto Him whose radiant existence alone lends reality to the unreal world, and who instructs seekers through the Vedic Mahavakya "Tat Tvam Asi" (That Thou Art), freeing them from the ocean of rebirth. 4. Unto Him whose awareness shines through the senses like a bright lamp within a perforated pot, and by whose light alone the entire universe shines. 5. Unto Him who dispels the delusion of those who mistakenly identify the Self with the physical body, prana, senses, or fleeting intellect. 6. Unto Him who remains as pure presence even in deep dreamless sleep when all senses are withdrawn, and is recognized upon waking as "I slept peacefully." 7. Unto Him who shines unceasingly as the witness "I" through childhood, youth, waking, dreaming, and deep sleep, revealing the Self through the auspicious gesture of Cinmudra. 8. Unto Him who dissolves the illusion of duality (cause and effect, master and servant, teacher and pupil). 9. Unto Him whose eightfold cosmic embodiment encompasses earth, water, fire, air, space, sun, moon, and the conscious individual. 10. By hearing, contemplating, and meditating on this hymn that unveils universal oneness (Sarvatmatva), the seeker attains the supreme divine nature and unhindered spiritual sovereignty.',
    significance: 'The Dakshinamurti Stotram is revered as the ultimate philosophical compendium of Advaita Vedanta in just ten verses. Lord Shiva as Dakshinamurti faces the South (the direction of death and mortality), bestowing immortality through profound silence (Mauna-vyakhya) and the sacred Cinmudra (the index finger touching the thumb, symbolizing the individual soul recognizing its non-dual identity with Brahman). It addresses the four classic Vedantic analogies: the mirror reflection (Darpana), the latent seed (Bija), the light through a perforated pot (Ghata-dipa), and the eclipse (Rahu-grasta).',
    significanceHi: 'दक्षिणामूर्ति स्तोत्र सम्पूर्ण अद्वैत वेदान्त का दस श्लोकों में संकलित महा-ग्रन्थ माना जाता है। भगवान् शिव जब दक्षिणामूर्ति रूप में विराजमान होते हैं, तो वे दक्षिण दिशा (मृत्यु व यम की दिशा) की ओर मुख करके बैठते हैं और मृत्युंजय आत्मज्ञान प्रदान करते हैं। वे मौन व्याख्यान द्वारा शिष्यों के सभी संशयों को समूल नष्ट कर देते हैं। उनके हाथ की चिन्मुद्रा तर्जनी (जीवात्मा) और अङ्गुष्ठ (परमात्मा) के मिलन का प्रतीक है, जो यह प्रकट करती है कि जीव और ब्रह्म में तात्विक रूप से कोई भेद नहीं है।',
    faqs: [
      {
        question: 'What is the theological significance of the name "Dakshinamurti"?',
        answer: 'Dakshinamurti literally means "the Form facing South". In Vedic tradition, South is the direction of Yama (death). By facing south, Lord Shiva reveals the immortal knowledge that transcends physical mortality. It also means the deity of supreme gracious benevolence (Dakshina = capable, gracious, and south-facing).',
      },
      {
        question: 'What is the meaning of the Chinmudra (चिन्मुद्रा) shown by Lord Dakshinamurti?',
        answer: 'Cinmudra is formed by joining the tip of the index finger (symbolizing the individual ego/Jivatman) to the tip of the thumb (symbolizing Supreme Consciousness/Paramatman), while the remaining three fingers stay extended (symbolizing the three gunas or bodies: physical, subtle, and causal). It signifies the transcendent union of the soul with Brahman.',
      },
      {
        question: 'How does Dakshinamurti Stotram relate to Guruvara (Thursday) and Brihaspati?',
        answer: 'Lord Dakshinamurti is revered as the Primordial Jagadguru (Adi Guru) of all sages, including Sanaka, Sanandana, Sanatana, and Sanatsujata. Reciting this stotra on Guruvara (Thursday) invokes preceptor grace and clears mental fog.',
      },
    ],
  },
  {
    id: 'shiva-mahimna-stotram',
    slug: 'shiva-mahimna-stotram',
    title: 'Shiva Mahimna Stotram',
    titleHi: 'शिवमहिम्नः स्तोत्रम्',
    sanskrit: `महिम्नः पारं ते परमविदुषो यद्यसदृशी
स्तुतिर्ब्रह्मादीनामपि तदवसन्नास्त्वयि गिरः ।
अथावाच्यः सर्वः स्वमतिपरिणामावधि गृणन्
ममाप्येष स्तोत्रे हर निरपवादः परिकरः ॥ 1 ॥
अतीतः पन्थानं तव च महिमा वाङ्मनसयोः
अतद्व्यावृत्त्या यं चकितमभिधत्ते श्रुतिरपि ।
स कस्य स्तोतव्यः कतिविधगुणः कस्य विषयः
पदे त्वर्वाचीने पतति न मनः कस्य न वचः ॥ 2 ॥
मधुस्फीता वाचः परमममृतं निर्मितवतः
तव ब्रह्मन् किं वागपि सुरगुरोर्विस्मयपदम् ।
मम त्वेतां वाणीं गुणकथनपुण्येन भवतः
पुनामीत्यर्थेऽस्मिन् पुरमथन बुद्धिर्व्यवसिता ॥ 3 ॥
तवैश्वर्यं यत्तज्जगदुदयरक्षाप्रलयकृत्
त्रयीवस्तु व्यस्तं तिसृषु गुणभिन्नासु तनुषु ।
अभव्यानामस्मिन् वरद रमणीयामरमणीम्
विहन्तुं व्याक्रोशीं विदधत इहैके जडधियः ॥ 4 ॥
किमीहः किंकायः स खलु किमुपायस्त्रिभुवनम्
किमाधारो धाता सृजति किमुपादान इति च ।
अतर्क्यैश्वर्ये त्वय्यनवसरदुःस्थो हतधियः
कुतर्कोऽयं कांश्चिन्मुखरयति मोहाय जगतः ॥ 5 ॥
अजन्मानो लोकाः किमवयववन्तोऽपि जगताम्
अधिष्ठातारं किं भवविधिरनादृत्य भवति ।
अनीशो वा कुर्याद्भुवनजनने कः परिकरः
यतो मन्दास्त्वां प्रत्यमरवर संशेरत इमे ॥ 6 ॥
त्रयी साङ्ख्यं योगः पशुपतिमतं वैष्णवमिति
प्रभिन्ने प्रस्थाने परमिदमदः पथ्यमिति च ।
रुचीनां वैचित्र्यादृजुकुटिलनानापथजुषाम्
नृणामेको गम्यस्त्वमसि पयसामर्णव इव ॥ 7 ॥
महोक्षः खट्वाङ्गं परशुरजिनं भस्म फणिनः
कपालं चेतीयत्तव वरद तन्त्रोपकरणम् ।
सुरास्तां तामृद्धिं दधति तु भवद्भ्रूप्रणिहिताम्
न हि स्वात्मारामं विषयमृगतृष्णा भ्रमयति ॥ 8 ॥
ध्रुवं कश्चित्सर्वं सकलमपरस्त्वध्रुवमिदम्
परो ध्रौव्याध्रौव्ये जगति गदति व्यस्तविषये ।
समस्तेऽप्येतस्मिन्पुरमथन तैर्विस्मित इव
स्तुवञ्जिह्रेमि त्वां न खलु ननु धृष्टा मुखरता ॥ 9 ॥
तवैश्वर्यं यत्नाद्यदुपरि विरिञ्चिर्हरिरधः
परिच्छेत्तुं यातावनलमनलस्कन्धवपुषः ।
ततो भक्तिश्रद्धाभरगुरुगृणद्भ्यां गिरिश यत्
स्वयं तस्थे ताभ्यां तव किमनुवृत्तिर्न फलति ॥ 10 ॥
अयत्नादापाद्य त्रिभुवनमवैरव्यतिकरम्
दशास्यो यद्बाहूनभृत रणकण्डूपरवशान् ।
शिरःपद्मश्रेणीरचितचरणाम्भोरुहबलेः
स्थिरायास्त्वद्भक्तेस्त्रिपुरहर विस्फूर्जितमिदम् ॥ 11 ॥
अमुष्य त्वत्सेवासमधिगतसारं भुजवनम्
बलात्कैलासेऽपि त्वदधिवसतौ विक्रमयतः ।
अलभ्या पातालेऽप्यलसचलिताङ्गुष्ठशिरसि
प्रतिष्ठा त्वय्यासीद्ध्रुवमुपचितो मुह्यति खलः ॥ 12 ॥
यदृद्धिं सुत्राम्णो वरद परमोच्चैरपि सतीम्
अधश्चक्रे बाणः परिजनविधेयत्रिभुवनः ।
न तच्चित्रं तस्मिन्वरिवसितरि त्वच्चरणयोः
न कस्याप्युन्नत्यै भवति शिरसस्त्वय्यवनतिः ॥ 13 ॥
अकाण्डब्रह्माण्डक्षयचकितदेवासुरकृपा
विधेयस्यासीद्यस्त्रिनयन विषं संहृतवतः ।
स कल्माषः कण्ठे तव न कुरुते न श्रियमहो
विकारोऽपि श्लाघ्यो भुवनभयभङ्गव्यसनिनः ॥ 14 ॥
असिद्धार्था नैव क्वचिदपि सदेवासुरनरे
निवर्तन्ते नित्यं जगति जयिनो यस्य विशिखाः ।
स पश्यन्नीश त्वामितरसुरसाधारणमभूत्
स्मरः स्मर्तव्यात्मा न हि वशिषु पथ्यः परिभवः ॥ 15 ॥
मही पादाघाताद्व्रजति सहसा संशयपदम्
पदं विष्णोर्भ्राम्यद्भुजपरिघरुग्णग्रहगणम् ।
मुहुर्द्यौर्दौस्थ्यं यात्यनिभृतजटाताडिततटा
जगद्रक्षायै त्वं नटसि ननु वामैव विभुता ॥ 16 ॥
वियद्व्यापी तारागणगुणितफेनोद्गमरुचिः
प्रवाहो वारां यः पृषतलघुदृष्टः शिरसि ते ।
जगद्द्वीपाकारं जलधिवलयं तेन कृतमिति
अनेनैवोन्नेयं धृतमहिम दिव्यं तव वपुः ॥ 17 ॥
रथः क्षोणी यन्ता शतधृतिरगेन्द्रो धनुरथो
रथाङ्गे चन्द्रार्कौ रथचरणपाणिः शर इति ।
दिधक्षोस्ते कोऽयं त्रिपुरतृणमाडम्बरविधिः
विधेयैः क्रीडन्त्यो न खलु परतन्त्राः प्रभुधियः ॥ 18 ॥
हरिस्ते साहस्रं कमलबलिमाधाय पदयोः
यदेकोने तस्मिन्निजमुदहरन्नेत्रकमलम् ।
गतो भक्त्युद्रेकः परिणतिमसौ चक्रवपुषा
त्रयाणां रक्षायै त्रिपुरहर जागर्ति जगताम् ॥ 19 ॥
क्रतौ सुप्ते जाग्रत्त्वमसि फलयोगे क्रतुमताम्
क्व कर्म प्रध्वस्तं फलति पुरुषाराधनमृते ।
अतस्त्वां सम्प्रेक्ष्य क्रतुषु फलदानप्रतिभुवम्
श्रुतौ श्रद्धां बद्ध्वा दृढपरिकरः कर्मसु जनः ॥ 20 ॥
क्रियादक्षो दक्षः क्रतुपतिरधीशस्तनुभृताम्
ऋषीणामार्त्विज्यं शरणद सदस्याः सुरगणाः ।
क्रतुभ्रंशस्त्वत्तः क्रतुफलविधानव्यसनिनः
ध्रुवं कर्तुः श्रद्धाविधुरमभिचाराय हि मखाः ॥ 21 ॥
प्रजानाथं नाथ प्रसभमभिकं स्वां दुहितरम्
गतं रोहिद्भूतां रिरमयिषुमृष्यस्य वपुषा ।
धनुष्पाणेर्यातं दिवमपि सपत्राकृतममुम्
त्रसन्तं तेऽद्यापि त्यजति न मृगव्याधरभसः ॥ 22 ॥
स्वलावण्याशंसाधृतधनुषमह्नाय तृणवत्
पुरः प्लुष्टं दृष्ट्वा पुरमथन पुष्पायुधमपि ।
यदि स्त्रैणं देवी यमनिरत देहार्धघटनात्
अवैति त्वामद्धा बत वरद मुग्धा युवतयः ॥ 23 ॥
श्मशानेष्वाक्रीडा स्मरहर पिशाचाः सहचराः
चिताभस्मालेपः स्रगपि नृकरोटीपरिकरः ।
अमङ्गल्यं शीलं तव भवतु नामैवमखिलम्
तथापि स्मर्तॄणां वरद परमं मङ्गलमसि ॥ 24 ॥
मनः प्रत्यक्चित्ते सविधमवधायात्तमरुतः
प्रहृष्यद्रोमाणः प्रमदसलिलोत्सङ्गितदृशः ।
यदालोक्याह्लादं ह्रद इव निमज्यामृतमये
दधत्यन्तस्तत्त्वं किमपि यमिनस्तत्किल भवान् ॥ 25 ॥
त्वमर्कस्त्वं सोमस्त्वमसि पवनस्त्वं हुतवहः
त्वमापस्त्वं व्योम त्वमु धरणिरात्मा त्वमिति च ।
परिच्छिन्नामेवं त्वयि परिणता बिभ्रतु गिरम्
न विद्मस्तत्तत्त्वं वयमिह तु यत्त्वं न भवसि ॥ 26 ॥
त्रयीं तिस्रो वृत्तीस्त्रिभुवनमथो त्रीनपि सुरान्
अकाराद्यैर्वर्णैस्त्रिभिरभिदधत्तीर्णविकृति ।
तुरीयं ते धाम ध्वनिभिरवरुन्धानमणुभिः
समस्तं व्यस्तं त्वां शरणद गृणात्योमिति पदम् ॥ 27 ॥
भवः शर्वो रुद्रः पशुपतिरथोग्रः सहमहान्
तथा भीमेशानाविति यदभिधानाष्टकमिदम् ।
अमुष्मिन्प्रत्येकं प्रविचरति देव श्रुतिरपि
प्रियायास्मै धाम्ने प्रणिहितनमस्योऽस्मि भवते ॥ 28 ॥
नमो नेदिष्ठाय प्रियदव दविष्ठाय च नमो
नमः क्षोदिष्ठाय स्मरहर महिष्ठाय च नमः ।
नमो वर्षिष्ठाय त्रिनयन यविष्ठाय च नमो
नमः सर्वस्मै ते तदिदमिति शर्वाय च नमः ॥ 29 ॥
बहलरजसे विश्वोत्पत्तौ भवाय नमो नमः
प्रबलतमसे तत्संहारे हराय नमो नमः ।
जनसुखकृते सत्त्वोद्रिक्तौ मृडाय नमो नमः
प्रमहसि पदे निस्त्रैगुण्ये शिवाय नमो नमः ॥ 30 ॥
कृशपरिणति चेतः क्लेशवश्यं क्व चेदम्
क्व च तव गुणसीमोल्लङ्घिनी शश्वदृद्धिः ।
इति चकितममन्दीकृत्य मां भक्तिराधात्
वरद चरणयोस्ते वाक्यपुष्पोपहारम् ॥ 31 ॥
असितगिरिसमं स्यात्कज्जलं सिन्धुपात्रे
सुरतरुवरशाखा लेखनी पत्रमुर्वी ।
लिखति यदि गृहीत्वा शारदा सर्वकालम्
तदपि तव गुणानामीश पारं न याति ॥ 32 ॥
असुरसुरमुनीन्द्रैरर्चितस्येन्दुमौलेः
ग्रथितगुणमहिम्नो निर्गुणस्येश्वरस्य ।
सकलगणवरिष्ठः पुष्पदन्ताभिधानः
रुचिरमलघुवृत्तैः स्तोत्रमेतच्चकार ॥ 33 ॥
अहरहरनवद्यं धूर्जटेः स्तोत्रमेतत्
पठति परमभक्त्या शुद्धचित्तः पुमान्यः ।
स भवति शिवलोके रुद्रतुल्यस्तथाऽत्र
प्रचुरतरधनायुः पुत्रवान्कीर्तिमांश्च ॥ 34 ॥
महेशान्नापरो देवो महिम्नो नापरा स्तुतिः ।
अघोरान्नापरो मन्त्रो नास्ति तत्त्वं गुरोः परम् ॥ 35 ॥
दीक्षा दानं तपस्तीर्थं ज्ञानं यागादिकाः क्रियाः ।
महिम्नस्तवपाठस्य कलां नार्हन्ति षोडशीम् ॥ 36 ॥
कुसुमदशननामा सर्वगन्धर्वराजः
शिशुशशिधरमौलेर्देवदेवस्य दासः ।
स खलु निजमहिम्नो भ्रष्ट एवास्य रोषात्
स्तवनमिदमकार्षीद्दिव्यदिव्यं महिम्नः ॥ 37 ॥
सुरवरमुनिपूज्यं स्वर्गमोक्षैकहेतुम्
पठति यदि मनुष्यः प्राञ्जलिर्नान्यचेताः ।
व्रजति शिवसमीपं किन्नरैः स्तूयमानः
स्तवनमिदममोघं पुष्पदन्तप्रणीतम् ॥ 38 ॥
आसमाप्तमिदं स्तोत्रं पुण्यं गन्धर्वभाषितम् ।
अनौपम्यं मनोहारि शिवमीश्वरवर्णनम् ॥ 39 ॥
इत्येषा वाङ्मयी पूजा श्रीमच्छङ्करपादयोः ।
अर्पिता तेन देवेशः प्रीयतां मे सदाशिवः ॥ 40 ॥
तव तत्त्वं न जानामि कीदृशोऽसि महेश्वर ।
यादृशोऽसि महादेव तादृशाय नमो नमः ॥ 41 ॥
एककालं द्विकालं वा त्रिकालं यः पठेन्नरः ।
सर्वपापविनिर्मुक्तः शिवलोके महीयते ॥ 42 ॥
श्रीपुष्पदन्तमुखपङ्कजनिर्गतेन
स्तोत्रेण किल्बिषहरेण हरप्रियेण ।
कण्ठस्थितेन पठितेन समाहितेन
सुप्रीणितो भवति भूतपतिर्महेशः ॥ 43 ॥`,
    transliteration: `mahimnaḥ pāraṃ te paramaviduṣo yadyasadṛśī
stutirbrahmādīnāmapi tadavasannāstvayi giraḥ |
athāvācyaḥ sarvaḥ svamatipariṇāmāvadhi gṛṇan
mamāpyeṣa stotre hara nirapavādaḥ parikaraḥ || 1 ||
atītaḥ panthānaṃ tava ca mahimā vāṅmanasayoḥ
atadvyāvṛttyā yaṃ cakitamabhidhatte śrutirapi |
sa kasya stotavyaḥ katividhaguṇaḥ kasya viṣayaḥ
pade tvarvācīne patati na manaḥ kasya na vacaḥ || 2 ||
madhusphītā vācaḥ paramamamṛtaṃ nirmitavataḥ
tava brahman kiṃ vāgapi suragurorvismayapadam |
mama tvetāṃ vāṇīṃ guṇakathanapuṇyena bhavataḥ
punāmītyarthe'smin puramathana buddhirvyavasitā || 3 ||
tavaiśvaryaṃ yattajjagadudayarakṣāpralayakṛt
trayīvastu vyastaṃ tisṛṣu guṇabhinnāsu tanuṣu |
abhavyānāmasmin varada ramaṇīyāmaramaṇīm
vihantuṃ vyākrośīṃ vidadhata ihaike jaḍadhiyaḥ || 4 ||
kimīhaḥ kiṃkāyaḥ sa khalu kimupāyastribhuvanam
kimādhāro dhātā sṛjati kimupādāna iti ca |
atarkyaiśvarye tvayyanavasaraduḥstho hatadhiyaḥ
kutarko'yaṃ kāṃścinmukharayati mohāya jagataḥ || 5 ||
ajanmāno lokāḥ kimavayavavanto'pi jagatām
adhiṣṭhātāraṃ kiṃ bhavavidhiranādṛtya bhavati |
anīśo vā kuryādbhuvanajanane kaḥ parikaraḥ
yato mandāstvāṃ pratyamaravara saṃśerata ime || 6 ||
trayī sāṅkhyaṃ yogaḥ paśupatimataṃ vaiṣṇavamiti
prabhinne prasthāne paramidamadaḥ pathyamiti ca |
rucīnāṃ vaicitryādṛjukuṭilanānāpathajuṣām
nṛṇāmeko gamyastvamasi payasāmarṇava iva || 7 ||
mahokṣaḥ khaṭvāṅgaṃ paraśurajinaṃ bhasma phaṇinaḥ
kapālaṃ cetīyattava varada tantropakaraṇam |
surāstāṃ tāmṛddhiṃ dadhati tu bhavadbhrūpraṇihitām
na hi svātmārāmaṃ viṣayamṛgatṛṣṇā bhramayati || 8 ||
dhruvaṃ kaścitsarvaṃ sakalamaparastvadhruvamidam
paro dhrauvyādhrauvye jagati gadati vyastaviṣaye |
samaste'pyetasminpuramathana tairvismita iva
stuvañjihremi tvāṃ na khalu nanu dhṛṣṭā mukharatā || 9 ||
tavaiśvaryaṃ yatnādyadupari viriñcirhariradhaḥ
paricchettuṃ yātāvanalamanalaskandhavapuṣaḥ |
tato bhaktiśraddhābharagurugṛṇadbhyāṃ giriśa yat
svayaṃ tasthe tābhyāṃ tava kimanuvṛttirna phalati || 10 ||
ayatnādāpādya tribhuvanamavairavyatikaram
daśāsyo yadbāhūnabhṛta raṇakaṇḍūparavaśān |
śiraḥpadmaśreṇīracitacaraṇāmbhoruhabaleḥ
sthirāyāstvadbhaktestripurahara visphūrjitamidam || 11 ||
amuṣya tvatsevāsamadhigatasāraṃ bhujavanam
balātkailāse'pi tvadadhivasatau vikramayataḥ |
alabhyā pātāle'pyalasacalitāṅguṣṭhaśirasi
pratiṣṭhā tvayyāsīddhruvamupacito muhyati khalaḥ || 12 ||
yadṛddhiṃ sutrāmṇo varada paramoccairapi satīm
adhaścakre bāṇaḥ parijanavidheyatribhuvanaḥ |
na taccitraṃ tasminvarivasitari tvaccaraṇayoḥ
na kasyāpyunnatyai bhavati śirasastvayyavanatiḥ || 13 ||
akāṇḍabrahmāṇḍakṣayacakitadevāsurakṛpā
vidheyasyāsīdyastrinayana viṣaṃ saṃhṛtavataḥ |
sa kalmāṣaḥ kaṇṭhe tava na kurute na śriyamaho
vikāro'pi ślāghyo bhuvanabhayabhaṅgavyasaninaḥ || 14 ||
asiddhārthā naiva kvacidapi sadevāsuranare
nivartante nityaṃ jagati jayino yasya viśikhāḥ |
sa paśyannīśa tvāmitarasurasādhāraṇamabhūt
smaraḥ smartavyātmā na hi vaśiṣu pathyaḥ paribhavaḥ || 15 ||
mahī pādāghātādvrajati sahasā saṃśayapadam
padaṃ viṣṇorbhrāmyadbhujaparigharugṇagrahagaṇam |
muhurdyaurdausthyaṃ yātyanibhṛtajaṭātāḍitataṭā
jagadrakṣāyai tvaṃ naṭasi nanu vāmaiva vibhutā || 16 ||
viyadvyāpī tārāgaṇaguṇitaphenodgamaruciḥ
pravāho vārāṃ yaḥ pṛṣatalaghudṛṣṭaḥ śirasi te |
jagaddvīpākāraṃ jaladhivalayaṃ tena kṛtamiti
anenaivonneyaṃ dhṛtamahima divyaṃ tava vapuḥ || 17 ||
rathaḥ kṣoṇī yantā śatadhṛtiragendro dhanuratho
rathāṅge candrārkau rathacaraṇapāṇiḥ śara iti |
didhakṣoste ko'yaṃ tripuratṛṇamāḍambaravidhiḥ
vidheyaiḥ krīḍantyo na khalu paratantrāḥ prabhudhiyaḥ || 18 ||
hariste sāhasraṃ kamalabalimādhāya padayoḥ
yadekone tasminnijamudaharannetrakamalam |
gato bhaktyudrekaḥ pariṇatimasau cakravapuṣā
trayāṇāṃ rakṣāyai tripurahara jāgarti jagatām || 19 ||
kratau supte jāgrattvamasi phalayoge kratumatām
kva karma pradhvastaṃ phalati puruṣārādhanamṛte |
atastvāṃ samprekṣya kratuṣu phaladānapratibhuvam
śrutau śraddhāṃ baddhvā dṛḍhaparikaraḥ karmasu janaḥ || 20 ||
kriyādakṣo dakṣaḥ kratupatiradhīśastanubhṛtām
ṛṣīṇāmārtvijyaṃ śaraṇada sadasyāḥ suragaṇāḥ |
kratubhraṃśastvattaḥ kratuphalavidhānavyasaninaḥ
dhruvaṃ kartuḥ śraddhāvidhuramabhicārāya hi makhāḥ || 21 ||
prajānāthaṃ nātha prasabhamabhikaṃ svāṃ duhitaram
gataṃ rohidbhūtāṃ riramayiṣumṛṣyasya vapuṣā |
dhanuṣpāṇeryātaṃ divamapi sapatrākṛtamamum
trasantaṃ te'dyāpi tyajati na mṛgavyādharabhasaḥ || 22 ||
svalāvaṇyāśaṃsādhṛtadhanuṣamahnāya tṛṇavat
puraḥ pluṣṭaṃ dṛṣṭvā puramathana puṣpāyudhamapi |
yadi straiṇaṃ devī yamanirata dehārdhaghaṭanāt
avaiti tvāmaddhā bata varada mugdhā yuvatayaḥ || 23 ||
śmaśāneṣvākrīḍā smarahara piśācāḥ sahacarāḥ
citābhasmālepaḥ sragapi nṛkaroṭīparikaraḥ |
amaṅgalyaṃ śīlaṃ tava bhavatu nāmaivamakhilam
tathāpi smartṝṇāṃ varada paramaṃ maṅgalamasi || 24 ||
manaḥ pratyakcitte savidhamavadhāyāttamarutaḥ
prahṛṣyadromāṇaḥ pramadasalilotsaṅgitadṛśaḥ |
yadālokyāhlādaṃ hrada iva nimajyāmṛtamaye
dadhatyantastattvaṃ kimapi yaminastatkila bhavān || 25 ||
tvamarkastvaṃ somastvamasi pavanastvaṃ hutavahaḥ
tvamāpastvaṃ vyoma tvamu dharaṇirātmā tvamiti ca |
paricchinnāmevaṃ tvayi pariṇatā bibhratu giram
na vidmastattattvaṃ vayamiha tu yattvaṃ na bhavasi || 26 ||
trayīṃ tisro vṛttīstribhuvanamatho trīnapi surān
akārādyairvarṇaistribhirabhidadhattīrṇavikṛti |
turīyaṃ te dhāma dhvanibhiravarundhānamaṇubhiḥ
samastaṃ vyastaṃ tvāṃ śaraṇada gṛṇātyomiti padam || 27 ||
bhavaḥ śarvo rudraḥ paśupatirathograḥ sahamahān
tathā bhīmeśānāviti yadabhidhānāṣṭakamidam |
amuṣminpratyekaṃ pravicarati deva śrutirapi
priyāyāsmai dhāmne praṇihitanamasyo'smi bhavate || 28 ||
namo nediṣṭhāya priyadava daviṣṭhāya ca namo
namaḥ kṣodiṣṭhāya smarahara mahiṣṭhāya ca namaḥ |
namo varṣiṣṭhāya trinayana yaviṣṭhāya ca namo
namaḥ sarvasmai te tadidamiti śarvāya ca namaḥ || 29 ||
bahalarajase viśvotpattau bhavāya namo namaḥ
prabalatamase tatsaṃhāre harāya namo namaḥ |
janasukhakṛte sattvodriktau mṛḍāya namo namaḥ
pramahasi pade nistraiguṇye śivāya namo namaḥ || 30 ||
kṛśapariṇati cetaḥ kleśavaśyaṃ kva cedam
kva ca tava guṇasīmollaṅghinī śaśvadṛddhiḥ |
iti cakitamamandīkṛtya māṃ bhaktirādhāt
varada caraṇayoste vākyapuṣpopahāram || 31 ||
asitagirisamaṃ syātkajjalaṃ sindhupātre
surataruvaraśākhā lekhanī patramurvī |
likhati yadi gṛhītvā śāradā sarvakālam
tadapi tava guṇānāmīśa pāraṃ na yāti || 32 ||
asurasuramunīndrairarcitasyendumauleḥ
grathitaguṇamahimno nirguṇasyeśvarasya |
sakalagaṇavariṣṭhaḥ puṣpadantābhidhānaḥ
ruciramalaghuvṛttaiḥ stotrametaccakāra || 33 ||
aharaharanavadyaṃ dhūrjaṭeḥ stotrametat
paṭhati paramabhaktyā śuddhacittaḥ pumānyaḥ |
sa bhavati śivaloke rudratulyastathā'tra
pracurataradhanāyuḥ putravānkīrtimāṃśca || 34 ||
maheśānnāparo devo mahimno nāparā stutiḥ |
aghorānnāparo mantro nāsti tattvaṃ guroḥ param || 35 ||
dīkṣā dānaṃ tapastīrthaṃ jñānaṃ yāgādikāḥ kriyāḥ |
mahimnastavapāṭhasya kalāṃ nārhanti ṣoḍaśīm || 36 ||
kusumadaśananāmā sarvagandharvarājaḥ
śiśuśaśidharamaulerdevadevasya dāsaḥ |
sa khalu nijamahimno bhraṣṭa evāsya roṣāt
stavanamidamakārṣīddivyadivyaṃ mahimnaḥ || 37 ||
suravaramunipūjyaṃ svargamokṣaikahetum
paṭhati yadi manuṣyaḥ prāñjalirnānyacetāḥ |
vrajati śivasamīpaṃ kinnaraiḥ stūyamānaḥ
stavanamidamamoghaṃ puṣpadantapraṇītam || 38 ||
āsamāptamidaṃ stotraṃ puṇyaṃ gandharvabhāṣitam |
anaupamyaṃ manohāri śivamīśvaravarṇanam || 39 ||
ityeṣā vāṅmayī pūjā śrīmacchaṅkarapādayoḥ |
arpitā tena deveśaḥ prīyatāṃ me sadāśivaḥ || 40 ||
tava tattvaṃ na jānāmi kīdṛśo'si maheśvara |
yādṛśo'si mahādeva tādṛśāya namo namaḥ || 41 ||
ekakālaṃ dvikālaṃ vā trikālaṃ yaḥ paṭhennaraḥ |
sarvapāpavinirmuktaḥ śivaloke mahīyate || 42 ||
śrīpuṣpadantamukhapaṅkajanirgatena
stotreṇa kilbiṣahareṇa harapriyeṇa |
kaṇṭhasthitena paṭhitena samāhitena
suprīṇito bhavati bhūtapatirmaheśaḥ || 43 ||`,
    category: 'stotra',
    categoryLabel: 'Shaiva Devotional Hymn',
    categoryLabelHi: 'शिवमहिम्नः स्तोत्र पाठ',
    rishi: 'गन्धर्वराज पुष्पदन्त (Gandharvaraja Pushpadanta)',
    devata: 'भगवान् सदाशिव (Lord Shiva)',
    chhandas: 'शिखरिणी (Shikharini)',
    source: 'Shaiva Smriti Tradition',
    sourceCoordinates: 'Pushpadanta, Verses 1–43 with phala-shruti (complete)',
    sourceHref: '/panchang/varas/somavara/',
    wordMeanings: [
      {
        sanskrit: 'महिम्नः पारं ते परमविदुषः',
        iast: 'mahimnaḥ pāraṃ te paramaviduṣaḥ',
        hindi: 'आपकी महिमा के पार को न जानने वाले अज्ञानी के लिए',
        english: 'For one who does not know the outer shore or limit of Your infinite glory',
      },
      {
        sanskrit: 'स्तुतिर्ब्रह्मादीनामपि तदवसन्नास्त्वयि गिरः',
        iast: 'stutirbrahmādīnāmapi tadavasannāstvayi giraḥ',
        hindi: 'ब्रह्मा आदि देवताओं की वाणी भी आपकी स्तुति करने में असमर्थ होकर थक जाती है',
        english: 'Even the sublime utterances of Brahma and the gods fall exhausted in praising You',
      },
      {
        sanskrit: 'नृणामेको गम्यस्त्वमसि पयसामर्णव इव',
        iast: 'nṛṇāmeko gamyastvamasi payasāmarnava iva',
        hindi: 'जैसे सभी नदियाँ अंततः समुद्र में ही मिलती हैं, वैसे ही सभी मार्गों के मनुष्यों के एकमात्र प्राप्य आप ही हैं',
        english: 'As all rivers ultimately merge into the one vast ocean, You alone are the final destination of all humans',
      },
      {
        sanskrit: 'त्रयी साङ्ख्यं योगः पशुपतिमतं वैष्णवमिति',
        iast: 'trayī sāṅkhyaṃ yogaḥ paśupatimataṃ vaiṣṇavamiti',
        hindi: 'वेद, सांख्य, योग, पाशुपत और वैष्णव—ये भिन्न-भिन्न प्रस्थान और मत हैं',
        english: 'The three Vedas, Sankhya, Yoga, Pashupata, and Vaishnava doctrines represent diverse pathways',
      },
      {
        sanskrit: 'न हि स्वात्मारामं विषयमृगतृष्णा भ्रमयति',
        iast: 'na hi svātmārāmaṃ viṣayamṛgatṛṣṇā bhramayati',
        hindi: 'जो अपने आत्म-स्वरूप में ही सन्तुष्ट (स्वात्माराम) हैं, उन्हें सांसारिक विषयों की मृगतृष्णा कभी विचलित नहीं कर सकती',
        english: 'For one who delights solely in the inner Self, the mirage of worldly pleasures can never tempt or delude',
      },
      {
        sanskrit: 'असितगिरिसमं स्यात् कज्जलं सिन्धुपात्रे',
        iast: 'asitagirisamaṃ syāt kajjalaṃ sindhupātre',
        hindi: 'यदि काले पर्वत के समान काजल को समुद्र रूपी दवात में घोल लिया जाए',
        english: 'If ink as vast as a black mountain were dissolved in the ocean-sized inkpot',
      },
      {
        sanskrit: 'लिखति यदि गृहीत्वा शारदा सर्वकालम्',
        iast: 'likhati yadi gṛhītvā śāradā sarvakālam',
        hindi: 'और कल्पवृक्ष की शाखा की लेखनी बनाकर स्वयं सरस्वती देवी अनन्तकाल तक लिखें',
        english: 'And Mother Saraswati Herself were to write continuously using the celestial branch as pen',
      },
      {
        sanskrit: 'तदपि तव गुणानामीश पारं न याति',
        iast: 'tadapi tava guṇānāmīśa pāraṃ na yāti',
        hindi: 'तथापि हे ईश्वर! आपके दिव्य गुणों का पार कभी नहीं पाया जा सकता',
        english: 'Even then, O Supreme Lord, the infinite shore of Your divine attributes could never be exhausted',
      },
    ],
    hindiMeaning: `1. हे हर, यदि आपकी महिमा की सीमा न जानने वाले की स्तुति अनुचित है, तो ब्रह्मा आदि की वाणी भी आपके विषय में थक जाती है। इसलिए अपनी बुद्धि की सीमा तक स्तुति करने वाला कोई दोषी नहीं; तब स्तुति का मेरा यह प्रयास भी निर्दोष है।
2. आपकी महिमा वाणी और मन की पहुँच से परे है; वेद भी चकित होकर 'यह नहीं, यह नहीं' कहकर ही उसका वर्णन करते हैं। तब वह किसकी स्तुति का विषय हो, उसके कितने गुण हैं, वह किसका विषय है? फिर भी आपके साकार रूप पर किसका मन और वाणी नहीं जाते?
3. हे ब्रह्मस्वरूप, आपने ही मधु से भरी परम अमृत वेदवाणी रची है; तब देवगुरु बृहस्पति की वाणी भी क्या आपको चकित कर सकती है? हे त्रिपुरारि, मैं तो आपके गुणों के वर्णन के पुण्य से अपनी वाणी को पवित्र करने के लिए ही यह स्तुति कर रहा हूँ।
4. हे वरदाता, आपका जो ऐश्वर्य जगत की उत्पत्ति, रक्षा और प्रलय करता है, जो तीनों वेदों में वर्णित है और तीन गुणों से भिन्न तीन देहों (ब्रह्मा, विष्णु, महेश) में बँटा है, उसका खण्डन करने के लिए कुछ जड़बुद्धि लोग ऐसा विवाद रचते हैं जो अभागों को अच्छा लगता है पर वास्तव में अशोभन है।
5. 'वह सृष्टिकर्ता किस इच्छा से, किस शरीर से, किस उपाय से, किस आधार पर और किस सामग्री से तीनों लोकों को रचता है?' आपके अचिन्त्य ऐश्वर्य पर ऐसा कुतर्क टिक ही नहीं सकता, फिर भी यह कुछ भ्रष्टबुद्धि लोगों को संसार को भ्रमित करने के लिए वाचाल बना देता है।
6. हे देवश्रेष्ठ, क्या अंगों वाले ये लोक बिना जन्म के हैं? क्या जगत की रचना किसी अधिष्ठाता के बिना हो सकती है? यदि ईश्वर नहीं, तो संसार की रचना कौन करे और उसका साधन क्या हो? ये मन्दबुद्धि लोग इसीलिए आपके विषय में संशय करते हैं।
7. वेद, सांख्य, योग, पाशुपत मत और वैष्णव मत, ये अलग-अलग मार्ग हैं, और लोग कहते हैं 'यह श्रेष्ठ है, वह हितकर है'। रुचियों की भिन्नता से सीधे या टेढ़े अनेक मार्गों पर चलने वाले सब मनुष्यों के एकमात्र गन्तव्य आप ही हैं, जैसे सब जलधाराओं का गन्तव्य समुद्र है।
8. हे वरदाता, एक बूढ़ा बैल, खट्वांग, फरसा, मृगचर्म, भस्म, साँप और खप्पर, बस इतनी ही आपकी गृहस्थी की सामग्री है; फिर भी देवता वह सारी समृद्धि भोगते हैं जो आपकी भौंह के संकेत से उन्हें मिली है। अपनी आत्मा में रमने वाले को विषयों की मृगतृष्णा भ्रमित नहीं करती।
9. कोई कहता है यह सारा जगत नित्य है, कोई कहता है अनित्य है, और कोई कहता है इसके कुछ भाग नित्य हैं और कुछ अनित्य। हे त्रिपुरारि, इन सब मतों से मानो चकित होकर भी मैं आपकी स्तुति करने में लज्जित नहीं होता; यह वाचालता ही मेरी धृष्टता है।
10. जब आपने अग्नि-स्तम्भ का रूप लिया, तब ब्रह्मा ऊपर और विष्णु नीचे आपकी सीमा नापने गए, पर नाप न सके। फिर जब वे भक्ति और श्रद्धा से भरकर आपकी स्तुति करने लगे, हे गिरीश, आप स्वयं उनके सामने प्रकट हो गए। क्या आपकी सेवा कभी निष्फल होती है?
11. हे त्रिपुरहर, रावण ने बिना प्रयास तीनों लोकों को शत्रुहीन बना लिया और उसकी भुजाएँ युद्ध की खुजली से बेचैन रहती थीं; यह उसकी उस दृढ़ भक्ति का ही फल था जिसमें उसने अपने सिर रूपी कमलों की माला आपके चरण-कमलों पर चढ़ाई थी।
12. आपकी सेवा से जिसकी भुजाओं के वन ने बल पाया था, उसी रावण ने जब आपके निवास कैलास पर ही बल दिखाया, तब आपके पैर के अँगूठे के हल्के से हिलाने पर उसे पाताल में भी ठिकाना न मिला। सचमुच, दुष्ट समृद्ध होकर मोह में पड़ जाता है।
13. हे वरदाता, बाणासुर ने, जिसके सेवकों के अधीन तीनों लोक थे, इन्द्र की परम ऊँची समृद्धि को भी नीचा कर दिया। आपके चरणों की सेवा करने वाले के लिए यह कोई आश्चर्य नहीं; आपके सामने सिर झुकाना किसकी उन्नति नहीं करता?
14. हे त्रिनेत्र, असमय ब्रह्माण्ड के नाश से डरे देवताओं और असुरों पर दया करके आपने जो विष पी लिया, उससे आपके कण्ठ पर पड़ा नीला दाग क्या आपकी शोभा नहीं बढ़ाता? संसार का भय मिटाने में लगे रहने वाले का विकार भी प्रशंसनीय होता है।
15. जिसके बाण देवताओं, असुरों और मनुष्यों से भरे जगत में कहीं भी असफल नहीं लौटते, वह कामदेव आपको भी साधारण देवता समझकर (आप पर बाण चलाने से) केवल स्मृति रह गया। हे ईश, संयमी पुरुषों का अपमान हितकर नहीं होता।
16. जब आप जगत की रक्षा के लिए नृत्य करते हैं, तब आपके पैरों के आघात से पृथ्वी अचानक संकट में पड़ जाती है, घूमती गदा जैसी भुजाओं से आकाश के ग्रह-नक्षत्र टूटने लगते हैं, और खुली जटाओं की चोट से स्वर्ग बार-बार डगमगाता है। सचमुच, प्रभुता उलटी ही होती है।
17. आकाश में फैली, तारों से बढ़ी फेन की चमक वाली जो गंगा की धारा आपके सिर पर एक बूँद जितनी छोटी दिखती है, उसी ने जगत को द्वीपों के आकार का और समुद्र से घिरा बना दिया। इसी से आपके दिव्य, महिमामय शरीर का अनुमान लगाया जा सकता है।
18. त्रिपुर रूपी तिनके को जलाने के लिए आपने पृथ्वी को रथ, ब्रह्मा को सारथी, पर्वतराज मेरु को धनुष, सूर्य-चन्द्र को रथ के पहिए और चक्रधारी विष्णु को बाण बनाया। यह कैसा आडम्बर था? प्रभु की बुद्धि अपने अधीनों के साथ खेलती है, वह किसी पर निर्भर नहीं होती।
19. हे त्रिपुरहर, विष्णु ने आपके चरणों में हजार कमल चढ़ाते समय एक कम पड़ने पर अपना नेत्र-कमल निकालकर चढ़ा दिया। उनकी वही भक्ति की अधिकता सुदर्शन चक्र के रूप में बदल गई, जो तीनों लोकों की रक्षा के लिए सदा जागती है।
20. यज्ञ समाप्त हो जाने पर भी आप यज्ञ करने वालों को फल देने के लिए जागते रहते हैं; नष्ट हो चुका कर्म परम पुरुष की आराधना के बिना कहाँ फल दे सकता है? इसलिए आपको यज्ञों के फल का जमानतदार जानकर लोग वेदों में श्रद्धा रखकर दृढ़ता से कर्म करते हैं।
21. हे शरण देने वाले, कर्म में कुशल प्रजापति दक्ष यज्ञ के स्वामी थे, ऋषि पुरोहित थे और देवगण सभासद थे; फिर भी यज्ञ के फल देने वाले आपसे ही वह यज्ञ नष्ट हुआ। निश्चय ही श्रद्धा से रहित यज्ञ करने वाले के लिए हानिकारक हो जाते हैं।
22. हे नाथ, प्रजापति ब्रह्मा जब मृगी बनी अपनी पुत्री के पीछे काम से विवश होकर मृग बनकर दौड़े, तब धनुषधारी आपके बाण से बिंधकर वे आकाश में भाग गए; पर व्याध रूप आपका वेग आज भी उस डरे हुए (मृगशिरा नक्षत्र) का पीछा नहीं छोड़ता।
23. हे त्रिपुरारि, अपने सौन्दर्य के भरोसे धनुष उठाने वाले कामदेव को अपने सामने क्षण भर में तिनके की तरह जलता देखकर भी, हे संयम में रत वरदाता, यदि देवी पार्वती आपके आधे शरीर में स्थान पाने से आपको स्त्री के वश में मानती हैं, तो सचमुच युवतियाँ भोली होती हैं।
24. हे कामदेव को भस्म करने वाले, श्मशान आपकी क्रीड़ाभूमि है, पिशाच आपके साथी हैं, चिता की राख आपका लेप है और मनुष्यों की खोपड़ियाँ आपकी माला हैं। आपका यह सारा आचरण अमंगल लगे, फिर भी हे वरदाता, स्मरण करने वालों के लिए आप परम मंगल हैं।
25. प्राणों को वश में करके, मन को विधिपूर्वक भीतर हृदय में स्थिर करके, रोमांचित शरीर और आनन्द के आँसुओं से भरी आँखों वाले योगी जिस तत्त्व को देखकर अमृत के सरोवर में डूबे हुए जैसा आनन्द पाते हैं, वह अनिर्वचनीय तत्त्व आप ही हैं।
26. आप सूर्य हैं, आप चन्द्रमा हैं, आप वायु हैं, आप अग्नि हैं, आप जल हैं, आप आकाश हैं, आप पृथ्वी और आत्मा हैं; ज्ञानी लोग इस तरह आपके बारे में सीमित वाणी भले कहें, पर हम तो ऐसा कोई तत्त्व नहीं जानते जो आप न हों।
27. हे शरण देने वाले, 'ॐ' पद अपने अ, उ, म तीन अक्षरों से तीन वेदों, तीन अवस्थाओं, तीन लोकों और तीन देवताओं को कहता है, और अपनी सूक्ष्म ध्वनि से विकारों से परे आपके तुरीय धाम को सूचित करता है; इस प्रकार वह समग्र और अलग-अलग रूप में आपका ही वर्णन करता है।
28. भव, शर्व, रुद्र, पशुपति, उग्र, महादेव, भीम और ईशान, आपके ये जो आठ नाम हैं, हे देव, वेद भी इनमें से प्रत्येक का विस्तार से वर्णन करते हैं। इन नामों के प्रिय धाम आपको मैं बार-बार नमस्कार करता हूँ।
29. हे एकान्त वन-प्रिय, सबसे निकट और सबसे दूर आपको नमस्कार; हे कामारि, सबसे सूक्ष्म और सबसे महान आपको नमस्कार; हे त्रिनेत्र, सबसे वृद्ध और सबसे युवा आपको नमस्कार; 'यह भी और वह भी' जो सब कुछ है, उस शर्व को नमस्कार।
30. विश्व की उत्पत्ति के लिए रजोगुण से भरे भव को नमस्कार; उसके संहार के लिए प्रबल तमोगुण वाले हर को नमस्कार; लोगों के सुख के लिए सत्त्वगुण से भरे मृड को नमस्कार; तीनों गुणों से परे परम प्रकाशमय पद में स्थित शिव को नमस्कार।
31. कहाँ मेरा यह दुर्बल और क्लेशों के वश वाला मन, और कहाँ गुणों की सीमा लाँघने वाला आपका शाश्वत ऐश्वर्य! इस विचार से मैं डरा हुआ था, पर भक्ति ने मेरा साहस बढ़ाकर, हे वरदाता, आपके चरणों में यह वाणी के फूलों का उपहार चढ़वा दिया।
32. यदि नीले पर्वत जितनी स्याही हो, समुद्र दवात हो, कल्पवृक्ष की श्रेष्ठ शाखा कलम हो, पृथ्वी कागज़ हो, और स्वयं सरस्वती इन्हें लेकर सदा लिखती रहें, तब भी, हे ईश, आपके गुणों का अन्त नहीं पा सकतीं।
33. असुरों, देवताओं और श्रेष्ठ मुनियों द्वारा पूजित, सिर पर चन्द्रमा धारण करने वाले, निर्गुण होकर भी गुणों से गुँथी महिमा वाले ईश्वर की यह स्तुति सब गणों में श्रेष्ठ पुष्पदन्त ने सुन्दर और बड़े छन्दों में रची।
34. जो मनुष्य शुद्ध मन से परम भक्ति के साथ प्रतिदिन जटाधारी शिव के इस निर्दोष स्तोत्र का पाठ करता है, वह शिवलोक में रुद्र के समान होता है, और यहाँ भी बहुत धन, लम्बी आयु, सन्तान और यश पाता है।
35. महेश से बढ़कर कोई देवता नहीं, महिम्न से बढ़कर कोई स्तुति नहीं, अघोर से बढ़कर कोई मन्त्र नहीं, और गुरु से बढ़कर कोई तत्त्व नहीं।
36. दीक्षा, दान, तप, तीर्थ, ज्ञान और यज्ञ आदि कर्म, ये सब महिम्न स्तोत्र के पाठ के सोलहवें अंश के बराबर भी नहीं हैं।
37. कुसुमदशन (पुष्पदन्त) नाम के सब गन्धर्वों के राजा, बाल-चन्द्रमा को सिर पर धारण करने वाले देवाधिदेव के दास थे। उनके क्रोध से अपनी महिमा से गिर जाने पर उन्होंने यह अत्यन्त दिव्य महिम्न स्तोत्र रचा।
38. श्रेष्ठ देवताओं और मुनियों द्वारा पूजित, स्वर्ग और मोक्ष के एकमात्र कारण, पुष्पदन्त के रचे इस अमोघ स्तोत्र का पाठ यदि कोई मनुष्य हाथ जोड़कर, एकाग्र मन से करता है, तो वह किन्नरों से स्तुति पाता हुआ शिव के समीप जाता है।
39. गन्धर्व (पुष्पदन्त) का कहा हुआ यह पुण्य स्तोत्र आदि से अन्त तक अनुपम, मनोहर और ईश्वर का कल्याणकारी वर्णन है।
40. इस प्रकार यह वाणी की पूजा श्री शंकर के चरणों में अर्पित है; इससे देवेश सदाशिव मुझ पर प्रसन्न हों।
41. हे महेश्वर, मैं आपका तत्त्व नहीं जानता कि आप कैसे हैं; हे महादेव, आप जैसे भी हैं, वैसे ही आपको बार-बार नमस्कार है।
42. जो मनुष्य दिन में एक बार, दो बार या तीन बार इसका पाठ करता है, वह सब पापों से मुक्त होकर शिवलोक में सम्मान पाता है।
43. श्री पुष्पदन्त के मुख-कमल से निकले, पाप हरने वाले, शिव को प्रिय इस स्तोत्र को कण्ठस्थ करके एकाग्र मन से पढ़ने पर भूतों के स्वामी महेश अत्यन्त प्रसन्न होते हैं।`,
    englishMeaning: `1. O Hara, if praise from one who does not know the far end of your greatness is unfit, then even the words of Brahma and the gods fall short of you. So no one who praises you to the limit of their understanding is to blame, and my attempt at this hymn is blameless too.
2. Your greatness lies beyond the reach of speech and mind; even the Veda speaks of it in awe only by saying 'not this'. Who could praise it, how many qualities has it, whose object could it be? And yet, on your manifest form, whose mind and words do not alight?
3. O Brahman, you composed the honey-rich, supreme nectar of the Veda; how could even the speech of the gods' teacher amaze you? Destroyer of the cities, my mind is set on this alone: to purify my own words by the merit of telling your qualities.
4. Giver of boons, your sovereignty creates, sustains and dissolves the world; the three Vedas speak of it, divided among three forms distinct by the three qualities. To deny it, some dull minds raise a clamour that pleases the unfortunate but is truly unlovely.
5. 'With what desire, what body, what means, on what support and from what material does the creator make the three worlds?' Such sophistry has no footing before your unthinkable power, yet it makes some deluded people loud, to lead the world astray.
6. Best of the gods, are these worlds, made of parts, unborn? Can the world come about without a ruler over it? If not the Lord, who could make the world, and with what means? It is for want of seeing this that the dull doubt you.
7. The Vedas, Sankhya, Yoga, the Pashupata and Vaishnava teachings: the paths differ, and people say 'this one is highest, that one is best'. For all who walk paths straight or winding, as their tastes differ, you alone are the goal, as the ocean is for all waters.
8. Giver of boons, a great bull, a skull-staff, an axe, a deerskin, ashes, serpents and a skull-bowl: that is all your household gear. Yet the gods enjoy every splendour that a mere glance of your brow bestowed. The mirage of sense-objects does not lead astray one who rests in the Self.
9. One says the whole world is eternal, another that it is passing, another that it is partly lasting and partly not. Destroyer of the cities, as if bewildered by them all, I am still not ashamed to praise you: my talkativeness is boldness indeed.
10. When you took the form of a pillar of fire, Brahma went up and Hari went down to measure your greatness, and could not. Then, when they praised you, heavy with devotion and faith, O Girisha, you yourself stood before them. Does serving you ever fail to bear fruit?
11. Destroyer of Tripura, that ten-headed Ravana won the three worlds without effort, left without a rival, his arms itching for battle, was the blossoming of his steadfast devotion, in which he offered a garland of his own lotus-heads at your lotus feet.
12. When he turned the forest of arms, which had gained its strength by serving you, against Kailasa itself, your dwelling, a lazy flick of your great toe left him no footing even in the underworld. Surely the wicked, once prosperous, fall into delusion.
13. Giver of boons, Bana, whose servants held the three worlds at their command, outdid even Indra's lofty glory. No wonder, in one who served your feet: whose rise does bowing the head before you not bring?
14. Three-eyed one, moved by pity for gods and demons terrified of the untimely end of the universe, you swallowed the poison. Does the dark stain it left on your throat not adorn you? Even a blemish is admirable in one devoted to breaking the world's fear.
15. Kama, whose ever-victorious arrows never return unsuccessful anywhere among gods, demons and men, looked on you, Lord, as just another god, and became a mere memory. Insulting the self-mastered does no good.
16. When you dance to protect the world, the earth is suddenly imperilled by the stamp of your feet, the planets of the sky are battered by your whirling, club-like arms, and heaven reels again and again as your loosened locks lash its shores. Truly, power works in contrary ways.
17. The stream of waters that spans the sky, its foam made brighter by the hosts of stars, looks on your head as small as a drop; yet it shaped the world into islands ringed by oceans. From this alone one may infer the greatness of your divine form.
18. To burn the straw of Tripura, the earth was your chariot, Brahma your charioteer, the king of mountains your bow, the sun and moon your wheels, and Vishnu who holds the discus your arrow. Why all this display? A sovereign mind plays with its instruments; it depends on no one.
19. Destroyer of Tripura, Hari was offering a thousand lotuses at your feet, and when one was missing he plucked out his own lotus eye. That overflowing devotion took the form of the discus, which stays awake to guard the three worlds.
20. When the sacrifice is over and sleeps, you stay awake to join the sacrificers to its fruit; how could a finished act bear fruit without worship of the Supreme Person? So, seeing you as the guarantor of the fruit of sacrifice, people place faith in the Veda and set firmly to their rites.
21. Giver of refuge, Daksha, skilled in ritual and lord of creatures, was master of the sacrifice, the sages were its priests and the gods its assembly; yet that sacrifice was destroyed by you, who grant the fruit of all rites. Surely sacrifices without faith only harm the one who performs them.
22. Lord, when Prajapati in lust pursued his own daughter, who had become a doe, taking the form of a stag, he fled even to the sky, pierced by the arrow of you who hold the bow; and still today the hunter's fury does not let that frightened one (the constellation) go.
23. Destroyer of the cities, even after seeing Kama, who raised his bow trusting his charm, burned before her in an instant like straw, if the Goddess, because she shares half your body, thinks you are ruled by a woman, O ascetic giver of boons, then young women are surely innocent.
24. Destroyer of Kama, cremation grounds are your playground, ghouls your companions, pyre-ash your ointment and a string of human skulls your garland. Let all your ways be called inauspicious; still, giver of boons, for those who remember you, you are the highest good.
25. Yogis who have mastered the breath and duly fixed the mind within the heart, their hair standing on end and their eyes brimming with tears of joy, see a certain inner reality and feel bliss as if plunged in a lake of nectar: that reality is you.
26. You are the sun, you the moon, you the wind, you the fire, you the waters, you the sky, you the earth and the Self: let the wise speak of you in such limited words. We know of nothing at all that you are not.
27. Giver of refuge, the word 'Om', through its three letters A, U and M, names the three Vedas, the three states, the three worlds and the three gods, and through its subtle sound points to your fourth state beyond all change; so it declares you, whole and in your parts.
28. Bhava, Sharva, Rudra, Pashupati, Ugra, Mahadeva, Bhima and Ishana: these are your eight names, O God, and the Veda dwells on each of them. To you, the beloved abode of these names, I bow again and again.
29. Salutations to you, nearest and farthest, lover of solitude; salutations to you, smallest and greatest, destroyer of Kama; salutations to you, eldest and youngest, three-eyed one; salutations to Sharva, who is all, both 'this' and 'that'.
30. Salutations to Bhava, full of rajas for the creation of the world; salutations to Hara, strong in tamas for its dissolution; salutations to Mrida, abounding in sattva for the happiness of beings; salutations to Shiva, in the radiant state beyond the three qualities.
31. Where is this mind of mine, feeble and ruled by afflictions, and where your eternal glory that overflows the bounds of every quality? I was afraid at the thought, but devotion gave me courage and made me lay this offering of word-flowers at your feet, giver of boons.
32. Were there ink like a black mountain in the ocean for an inkpot, the finest branch of the wish-fulfilling tree for a pen and the earth for paper, and were Sharada herself to take them and write for all time, even so, Lord, she would not reach the end of your qualities.
33. Pushpadanta, foremost of all the ganas, composed this hymn in beautiful, long metres to the moon-crested Lord, worshipped by demons, gods and great sages, beyond all qualities yet whose greatness is woven of qualities.
34. Whoever, pure in mind, recites this flawless hymn to the matted-haired Shiva day after day with supreme devotion becomes like Rudra in Shiva's world, and here too gains abundant wealth, long life, children and fame.
35. There is no god beyond Mahesha, no hymn beyond the Mahimna, no mantra beyond Aghora, and no truth higher than the guru.
36. Initiation, charity, austerity, pilgrimage, knowledge and rites such as sacrifice are not worth a sixteenth part of reciting the Mahimna hymn.
37. The king of all the gandharvas, named Kusumadashana (Pushpadanta), was a servant of the God of gods who wears the young crescent moon on his crest. Having fallen from his glory through the Lord's anger, he composed this most divine hymn of greatness.
38. If a person, with folded hands and undivided mind, recites this unfailing hymn composed by Pushpadanta, revered by the best of gods and sages and the sole means to heaven and liberation, they go to Shiva's presence, praised by the kinnaras.
39. This holy hymn spoken by the gandharva is, from beginning to end, peerless, enchanting, and an auspicious description of the Lord.
40. Thus this worship made of words is offered at the feet of Shri Shankara; by it may Sadashiva, Lord of the gods, be pleased with me.
41. I do not know your true nature, O Maheshvara, or what you are like; O Mahadeva, as you are, so to you I bow again and again.
42. Whoever recites it once, twice or three times a day is freed from all sins and honoured in Shiva's world.
43. With this hymn that came from the lotus mouth of Shri Pushpadanta, which takes away sin and is dear to Hara, learned by heart and recited with a collected mind, Mahesha, lord of beings, is well pleased.`,
    significance: 'The Shiva Mahimna Stotram is renowned for resolving inter-faith and sectarian conflict through Verse 3 ("Ruceenam vaicitryad... payasam arnava iva"), demonstrating that all genuine spiritual doctrines (Vedic, Sankhya, Yoga, Shaiva, Vaishnava) converge upon the same non-dual Truth, just as all rivers inevitably reach the sea. This verse was famously cited by Swami Vivekananda at the 1893 Parliament of Religions in Chicago to express the universal tolerance of Sanatana Dharma.',
    significanceHi: 'शिवमहिम्नः स्तोत्र का श्लोक 3 (रुचीनां वैचित्र्यादृजुकुटिलनानापथजुषां...) सनातन धर्म की विश्व-बन्धुत्व और सर्वपंथ-समादर की भावना का अमर प्रतीक है। स्वामी विवेकानन्द ने 1893 में शिकागो की विश्व धर्म संसद में अपने ऐतिहासिक भाषण में इसी श्लोक को उद्धृत कर संसार को समझाया था कि जैसे सभी नदियाँ अंत में एक ही महासागर में मिलती हैं, वैसे ही सभी उपासना पद्धतियाँ उसी एक परब्रह्म तक पहुँचती हैं।',
    faqs: [
      {
        question: 'Who composed the Shiva Mahimna Stotram and what is the story behind it?',
        answer: 'It was composed by Gandharvaraja Pushpadanta. Legend recounts that after accidentally stepping on sacred Bilva leaves while invisible in King Chitraratha’s garden, he lost his power of flight. In deep remorse, he praised Lord Shiva with this sublime hymn, whereupon his divine powers and Shiva\'s grace were fully restored.',
      },
      {
        question: 'Which famous verse from Shiva Mahimna Stotram did Swami Vivekananda quote in Chicago?',
        answer: 'Swami Vivekananda quoted Verse 3: "Ruceenam vaicitryad rju-kutila-nana-patha-jusam, nrnam eko gamyas tvam asi payasam arnava iva" ("As the different streams having their sources in different places all mingle their water in the sea, so, O Lord, the different paths which men take through different tendencies, various though they appear, crooked or straight, all lead to Thee").',
      },
      {
        question: 'On what days is reciting the Shiva Mahimna Stotram especially recommended?',
        answer: 'It is traditionally recited on Somavara (Mondays), Pradosha Vratam, Maha Shivaratri, and throughout the holy month of Shravana.',
      },
    ],
  },
  {
    id: 'lalita-sahasranama',
    slug: 'lalita-sahasranama',
    title: 'Lalita Sahasranama Stotram',
    titleHi: 'ललिता सहस्रनाम स्तोत्रम्',
    sanskrit: `॥ ध्यानम् ॥
सिन्दूरारुणविग्रहां त्रिनयनां माणिक्यमौलिस्फुरत्-
तारानायकशेखरां स्मितमुखीमापीनवक्षोरुहाम् ।
पाणिभ्यामलिपूर्णरत्नचषकं रक्तोत्पलं बिभ्रतीं
सौम्यां रत्नघटस्थरक्तचरणां ध्यायेत्परामम्बिकाम् ॥ 1 ॥
अरुणां करुणातरङ्गिताक्षीं धृतपाशाङ्कुशपुष्पबाणचापाम् ।
अणिमादिभिरावृतां मयूखैरहमित्येव विभावये भवानीम् ॥ 2 ॥
सकुङ्कुमविलेपनामलकचुम्बिकस्तूरिकां
समन्दहसितेक्षणां सशरचापपाशाङ्कुशाम् ।
अशेषजनमोहिनीमरुणमाल्यभूषाम्बरां
जपाकुसुमभासुरां जपविधौ स्मरेदम्बिकाम् ॥ 3 ॥
॥ अथ श्रीललितासहस्रनामस्तोत्रम् ॥
ॐ श्रीमाता श्रीमहाराज्ञी श्रीमत्सिंहासनेश्वरी ।
चिदग्निकुण्डसम्भूता देवकार्यसमुद्यता ॥ 1 ॥
उद्यद्भानुसहस्राभा चतुर्बाहुसमन्विता ।
रागस्वरूपपाशाढ्या क्रोधाकाराङ्कुशोज्ज्वला ॥ 2 ॥
मनोरूपेक्षुकोदण्डा पञ्चतन्मात्रसायका ।
निजारुणप्रभापूरमज्जद्ब्रह्माण्डमण्डला ॥ 3 ॥
चम्पकाशोकपुन्नागसौगन्धिकलसत्कचा ।
कुरुविन्दमणिश्रेणीकनत्कोटीरमण्डिता ॥ 4 ॥
अष्टमीचन्द्रविभ्राजदलिकस्थलशोभिता ।
मुखचन्द्रकलङ्काभमृगनाभिविशेषका ॥ 5 ॥
वदनस्मरमाङ्गल्यगृहतोरणचिल्लिका ।
वक्त्रलक्ष्मीपरीवाहचलन्मीनाभलोचना ॥ 6 ॥
नवचम्पकपुष्पाभनासादण्डविराजिता ।
ताराकान्तितिरस्कारिनासाभरणभासुरा ॥ 7 ॥
कदम्बमञ्जरीक्लृप्तकर्णपूरमनोहरा ।
ताटङ्कयुगलीभूततपनोडुपमण्डला ॥ 8 ॥
पद्मरागशिलादर्शपरिभाविकपोलभूः ।
नवविद्रुमबिम्बश्रीन्यक्कारिरदनच्छदा ॥ 9 ॥
शुद्धविद्याङ्कुराकारद्विजपङ्क्तिद्वयोज्ज्वला ।
कर्पूरवीटिकामोदसमाकर्षद्दिगन्तरा ॥ 10 ॥
निजसल्लापमाधुर्यविनिर्भर्त्सितकच्छपी ।
मन्दस्मितप्रभापूरमज्जत्कामेशमानसा ॥ 11 ॥
अनाकलितसादृश्यचिबुकश्रीविराजिता ।
कामेशबद्धमाङ्गल्यसूत्रशोभितकन्धरा ॥ 12 ॥
कनकाङ्गदकेयूरकमनीयभुजान्विता ।
रत्नग्रैवेयचिन्ताकलोलमुक्ताफलान्विता ॥ 13 ॥
कामेश्वरप्रेमरत्नमणिप्रतिपणस्तनी ।
नाभ्यालवालरोमालिलताफलकुचद्वयी ॥ 14 ॥
लक्ष्यरोमलताधारतासमुन्नेयमध्यमा ।
स्तनभारदलन्मध्यपट्टबन्धवलित्रया ॥ 15 ॥
अरुणारुणकौसुम्भवस्त्रभास्वत्कटीतटी ।
रत्नकिङ्किणिकारम्यरशनादामभूषिता ॥ 16 ॥
कामेशज्ञातसौभाग्यमार्दवोरुद्वयान्विता ।
माणिक्यमुकुटाकारजानुद्वयविराजिता ॥ 17 ॥
इन्द्रगोपपरिक्षिप्तस्मरतूणाभजङ्घिका ।
गूढगुल्फा कूर्मपृष्ठजयिष्णुप्रपदान्विता ॥ 18 ॥
नखदीधितिसञ्छन्ननमज्जनतमोगुणा ।
पदद्वयप्रभाजालपराकृतसरोरुहा ॥ 19 ॥
सिञ्जानमणिमञ्जीरमण्डितश्रीपदाम्बुजा ।
मरालीमन्दगमना महालावण्यशेवधिः ॥ 20 ॥
सर्वारुणाऽनवद्याङ्गी सर्वाभरणभूषिता ।
शिवकामेश्वराङ्कस्था शिवा स्वाधीनवल्लभा ॥ 21 ॥
सुमेरुमध्यशृङ्गस्था श्रीमन्नगरनायिका ।
चिन्तामणिगृहान्तस्था पञ्चब्रह्मासनस्थिता ॥ 22 ॥
महापद्माटवीसंस्था कदम्बवनवासिनी ।
सुधासागरमध्यस्था कामाक्षी कामदायिनी ॥ 23 ॥
देवर्षिगणसङ्घातस्तूयमानात्मवैभवा ।
भण्डासुरवधोद्युक्तशक्तिसेनासमन्विता ॥ 24 ॥
सम्पत्करीसमारूढसिन्धुरव्रजसेविता ।
अश्वारूढाधिष्ठिताश्वकोटिकोटिभिरावृता ॥ 25 ॥
चक्रराजरथारूढसर्वायुधपरिष्कृता ।
गेयचक्ररथारूढमन्त्रिणीपरिसेविता ॥ 26 ॥
किरिचक्ररथारूढदण्डनाथापुरस्कृता ।
ज्वालामालिनिकाक्षिप्तवह्निप्राकारमध्यगा ॥ 27 ॥
भण्डसैन्यवधोद्युक्तशक्तिविक्रमहर्षिता ।
नित्यापराक्रमाटोपनिरीक्षणसमुत्सुका ॥ 28 ॥
भण्डपुत्रवधोद्युक्तबालाविक्रमनन्दिता ।
मन्त्रिण्यम्बाविरचितविषङ्गवधतोषिता ॥ 29 ॥
विशुक्रप्राणहरणवाराहीवीर्यनन्दिता ।
कामेश्वरमुखालोककल्पितश्रीगणेश्वरा ॥ 30 ॥
महागणेशनिर्भिन्नविघ्नयन्त्रप्रहर्षिता ।
भण्डासुरेन्द्रनिर्मुक्तशस्त्रप्रत्यस्त्रवर्षिणी ॥ 31 ॥
कराङ्गुलिनखोत्पन्ननारायणदशाकृतिः ।
महापाशुपतास्त्राग्निनिर्दग्धासुरसैनिका ॥ 32 ॥
कामेश्वरास्त्रनिर्दग्धसभण्डासुरशून्यका ।
ब्रह्मोपेन्द्रमहेन्द्रादिदेवसंस्तुतवैभवा ॥ 33 ॥
हरनेत्राग्निसन्दग्धकामसञ्जीवनौषधिः ।
श्रीमद्वाग्भवकूटैकस्वरूपमुखपङ्कजा ॥ 34 ॥
कण्ठाधःकटिपर्यन्तमध्यकूटस्वरूपिणी ।
शक्तिकूटैकतापन्नकट्यधोभागधारिणी ॥ 35 ॥
मूलमन्त्रात्मिका मूलकूटत्रयकलेवरा ।
कुलामृतैकरसिका कुलसङ्केतपालिनी ॥ 36 ॥
कुलाङ्गना कुलान्तस्था कौलिनी कुलयोगिनी ।
अकुला समयान्तस्था समयाचारतत्परा ॥ 37 ॥
मूलाधारैकनिलया ब्रह्मग्रन्थिविभेदिनी ।
मणिपूरान्तरुदिता विष्णुग्रन्थिविभेदिनी ॥ 38 ॥
आज्ञाचक्रान्तरालस्था रुद्रग्रन्थिविभेदिनी ।
सहस्राराम्बुजारूढा सुधासाराभिवर्षिणी ॥ 39 ॥
तडिल्लतासमरुचिः षट्चक्रोपरिसंस्थिता ।
महाशक्तिः कुण्डलिनी बिसतन्तुतनीयसी ॥ 40 ॥
भवानी भावनागम्या भवारण्यकुठारिका ।
भद्रप्रिया भद्रमूर्तिर्भक्तसौभाग्यदायिनी ॥ 41 ॥
भक्तिप्रिया भक्तिगम्या भक्तिवश्या भयापहा ।
शाम्भवी शारदाराध्या शर्वाणी शर्मदायिनी ॥ 42 ॥
शाङ्करी श्रीकरी साध्वी शरच्चन्द्रनिभानना ।
शातोदरी शान्तिमती निराधारा निरञ्जना ॥ 43 ॥
निर्लेपा निर्मला नित्या निराकारा निराकुला ।
निर्गुणा निष्कला शान्ता निष्कामा निरुपप्लवा ॥ 44 ॥
नित्यमुक्ता निर्विकारा निष्प्रपञ्चा निराश्रया ।
नित्यशुद्धा नित्यबुद्धा निरवद्या निरन्तरा ॥ 45 ॥
निष्कारणा निष्कलङ्का निरुपाधिर्निरीश्वरा ।
नीरागा रागमथनी निर्मदा मदनाशिनी ॥ 46 ॥
निश्चिन्ता निरहङ्कारा निर्मोहा मोहनाशिनी ।
निर्ममा ममताहन्त्री निष्पापा पापनाशिनी ॥ 47 ॥
निष्क्रोधा क्रोधशमनी निर्लोभा लोभनाशिनी ।
निःसंशया संशयघ्नी निर्भवा भवनाशिनी ॥ 48 ॥
निर्विकल्पा निराबाधा निर्भेदा भेदनाशिनी ।
निर्नाशा मृत्युमथनी निष्क्रिया निष्परिग्रहा ॥ 49 ॥
निस्तुला नीलचिकुरा निरपाया निरत्यया ।
दुर्लभा दुर्गमा दुर्गा दुःखहन्त्री सुखप्रदा ॥ 50 ॥
दुष्टदूरा दुराचारशमनी दोषवर्जिता ।
सर्वज्ञा सान्द्रकरुणा समानाधिकवर्जिता ॥ 51 ॥
सर्वशक्तिमयी सर्वमङ्गला सद्गतिप्रदा ।
सर्वेश्वरी सर्वमयी सर्वमन्त्रस्वरूपिणी ॥ 52 ॥
सर्वयन्त्रात्मिका सर्वतन्त्ररूपा मनोन्मनी ।
माहेश्वरी महादेवी महालक्ष्मीर्मृडप्रिया ॥ 53 ॥
महारूपा महापूज्या महापातकनाशिनी ।
महामाया महासत्त्वा महाशक्तिर्महारतिः ॥ 54 ॥
महाभोगा महैश्वर्या महावीर्या महाबला ।
महाबुद्धिर्महासिद्धिर्महायोगेश्वरेश्वरी ॥ 55 ॥
महातन्त्रा महामन्त्रा महायन्त्रा महासना ।
महायागक्रमाराध्या महाभैरवपूजिता ॥ 56 ॥
महेश्वरमहाकल्पमहाताण्डवसाक्षिणी ।
महाकामेशमहिषी महात्रिपुरसुन्दरी ॥ 57 ॥
चतुःषष्ट्युपचाराढ्या चतुःषष्टिकलामयी ।
महाचतुःषष्टिकोटियोगिनीगणसेविता ॥ 58 ॥
मनुविद्या चन्द्रविद्या चन्द्रमण्डलमध्यगा ।
चारुरूपा चारुहासा चारुचन्द्रकलाधरा ॥ 59 ॥
चराचरजगन्नाथा चक्रराजनिकेतना ।
पार्वती पद्मनयना पद्मरागसमप्रभा ॥ 60 ॥
पञ्चप्रेतासनासीना पञ्चब्रह्मस्वरूपिणी ।
चिन्मयी परमानन्दा विज्ञानघनरूपिणी ॥ 61 ॥
ध्यानध्यातृध्येयरूपा धर्माधर्मविवर्जिता ।
विश्वरूपा जागरिणी स्वपन्ती तैजसात्मिका ॥ 62 ॥
सुप्ता प्राज्ञात्मिका तुर्या सर्वावस्थाविवर्जिता ।
सृष्टिकर्त्री ब्रह्मरूपा गोप्त्री गोविन्दरूपिणी ॥ 63 ॥
संहारिणी रुद्ररूपा तिरोधानकरीश्वरी ।
सदाशिवाऽनुग्रहदा पञ्चकृत्यपरायणा ॥ 64 ॥
भानुमण्डलमध्यस्था भैरवी भगमालिनी ।
पद्मासना भगवती पद्मनाभसहोदरी ॥ 65 ॥
उन्मेषनिमिषोत्पन्नविपन्नभुवनावलिः ।
सहस्रशीर्षवदना सहस्राक्षी सहस्रपात् ॥ 66 ॥
आब्रह्मकीटजननी वर्णाश्रमविधायिनी ।
निजाज्ञारूपनिगमा पुण्यापुण्यफलप्रदा ॥ 67 ॥
श्रुतिसीमन्तसिन्दूरीकृतपादाब्जधूलिका ।
सकलागमसन्दोहशुक्तिसम्पुटमौक्तिका ॥ 68 ॥
पुरुषार्थप्रदा पूर्णा भोगिनी भुवनेश्वरी ।
अम्बिकाऽनादिनिधना हरिब्रह्मेन्द्रसेविता ॥ 69 ॥
नारायणी नादरूपा नामरूपविवर्जिता ।
ह्रीङ्कारी ह्रीमती हृद्या हेयोपादेयवर्जिता ॥ 70 ॥
राजराजार्चिता राज्ञी रम्या राजीवलोचना ।
रञ्जनी रमणी रस्या रणत्किङ्किणिमेखला ॥ 71 ॥
रमा राकेन्दुवदना रतिरूपा रतिप्रिया ।
रक्षाकरी राक्षसघ्नी रामा रमणलम्पटा ॥ 72 ॥
काम्या कामकलारूपा कदम्बकुसुमप्रिया ।
कल्याणी जगतीकन्दा करुणारससागरा ॥ 73 ॥
कलावती कलालापा कान्ता कादम्बरीप्रिया ।
वरदा वामनयना वारुणीमदविह्वला ॥ 74 ॥
विश्वाधिका वेदवेद्या विन्ध्याचलनिवासिनी ।
विधात्री वेदजननी विष्णुमाया विलासिनी ॥ 75 ॥
क्षेत्रस्वरूपा क्षेत्रेशी क्षेत्रक्षेत्रज्ञपालिनी ।
क्षयवृद्धिविनिर्मुक्ता क्षेत्रपालसमर्चिता ॥ 76 ॥
विजया विमला वन्द्या वन्दारुजनवत्सला ।
वाग्वादिनी वामकेशी वह्निमण्डलवासिनी ॥ 77 ॥
भक्तिमत्कल्पलतिका पशुपाशविमोचिनी ।
संहृताशेषपाषण्डा सदाचारप्रवर्तिका ॥ 78 ॥
तापत्रयाग्निसन्तप्तसमाह्लादनचन्द्रिका ।
तरुणी तापसाराध्या तनुमध्या तमोऽपहा ॥ 79 ॥
चितिस्तत्पदलक्ष्यार्था चिदेकरसरूपिणी ।
स्वात्मानन्दलवीभूतब्रह्माद्यानन्दसन्ततिः ॥ 80 ॥
परा प्रत्यक्चितीरूपा पश्यन्ती परदेवता ।
मध्यमा वैखरीरूपा भक्तमानसहंसिका ॥ 81 ॥
कामेश्वरप्राणनाडी कृतज्ञा कामपूजिता ।
शृङ्गाररससम्पूर्णा जया जालन्धरस्थिता ॥ 82 ॥
ओड्याणपीठनिलया बिन्दुमण्डलवासिनी ।
रहोयागक्रमाराध्या रहस्तर्पणतर्पिता ॥ 83 ॥
सद्यःप्रसादिनी विश्वसाक्षिणी साक्षिवर्जिता ।
षडङ्गदेवतायुक्ता षाड्गुण्यपरिपूरिता ॥ 84 ॥
नित्यक्लिन्ना निरुपमा निर्वाणसुखदायिनी ।
नित्याषोडशिकारूपा श्रीकण्ठार्धशरीरिणी ॥ 85 ॥
प्रभावती प्रभारूपा प्रसिद्धा परमेश्वरी ।
मूलप्रकृतिरव्यक्ता व्यक्ताव्यक्तस्वरूपिणी ॥ 86 ॥
व्यापिनी विविधाकारा विद्याविद्यास्वरूपिणी ।
महाकामेशनयनकुमुदाह्लादकौमुदी ॥ 87 ॥
भक्तहार्दतमोभेदभानुमद्भानुसन्ततिः ।
शिवदूती शिवाराध्या शिवमूर्तिः शिवङ्करी ॥ 88 ॥
शिवप्रिया शिवपरा शिष्टेष्टा शिष्टपूजिता ।
अप्रमेया स्वप्रकाशा मनोवाचामगोचरा ॥ 89 ॥
चिच्छक्तिश्चेतनारूपा जडशक्तिर्जडात्मिका ।
गायत्री व्याहृतिः सन्ध्या द्विजवृन्दनिषेविता ॥ 90 ॥
तत्त्वासना तत्त्वमयी पञ्चकोशान्तरस्थिता ।
निःसीममहिमा नित्ययौवना मदशालिनी ॥ 91 ॥
मदघूर्णितरक्ताक्षी मदपाटलगण्डभूः ।
चन्दनद्रवदिग्धाङ्गी चाम्पेयकुसुमप्रिया ॥ 92 ॥
कुशला कोमलाकारा कुरुकुल्ला कुलेश्वरी ।
कुलकुण्डालया कौलमार्गतत्परसेविता ॥ 93 ॥
कुमारगणनाथाम्बा तुष्टिः पुष्टिर्मतिर्धृतिः ।
शान्तिः स्वस्तिमती कान्तिर्नन्दिनी विघ्ननाशिनी ॥ 94 ॥
तेजोवती त्रिनयना लोलाक्षीकामरूपिणी ।
मालिनी हंसिनी माता मलयाचलवासिनी ॥ 95 ॥
सुमुखी नलिनी सुभ्रूः शोभना सुरनायिका ।
कालकण्ठी कान्तिमती क्षोभिणी सूक्ष्मरूपिणी ॥ 96 ॥
वज्रेश्वरी वामदेवी वयोऽवस्थाविवर्जिता ।
सिद्धेश्वरी सिद्धविद्या सिद्धमाता यशस्विनी ॥ 97 ॥
विशुद्धिचक्रनिलयाऽऽरक्तवर्णा त्रिलोचना ।
खट्वाङ्गादिप्रहरणा वदनैकसमन्विता ॥ 98 ॥
पायसान्नप्रिया त्वक्स्था पशुलोकभयङ्करी ।
अमृतादिमहाशक्तिसंवृता डाकिनीश्वरी ॥ 99 ॥
अनाहताब्जनिलया श्यामाभा वदनद्वया ।
दंष्ट्रोज्ज्वलाऽक्षमालादिधरा रुधिरसंस्थिता ॥ 100 ॥
कालरात्र्यादिशक्त्यौघवृता स्निग्धौदनप्रिया ।
महावीरेन्द्रवरदा राकिण्यम्बास्वरूपिणी ॥ 101 ॥
मणिपूराब्जनिलया वदनत्रयसंयुता ।
वज्रादिकायुधोपेता डामर्यादिभिरावृता ॥ 102 ॥
रक्तवर्णा मांसनिष्ठा गुडान्नप्रीतमानसा ।
समस्तभक्तसुखदा लाकिन्यम्बास्वरूपिणी ॥ 103 ॥
स्वाधिष्ठानाम्बुजगता चतुर्वक्त्रमनोहरा ।
शूलाद्यायुधसम्पन्ना पीतवर्णाऽतिगर्विता ॥ 104 ॥
मेदोनिष्ठा मधुप्रीता बन्दिन्यादिसमन्विता ।
दध्यन्नासक्तहृदया काकिनीरूपधारिणी ॥ 105 ॥
मूलाधाराम्बुजारूढा पञ्चवक्त्राऽस्थिसंस्थिता ।
अङ्कुशादिप्रहरणा वरदादिनिषेविता ॥ 106 ॥
मुद्गौदनासक्तचित्ता साकिन्यम्बास्वरूपिणी ।
आज्ञाचक्राब्जनिलया शुक्लवर्णा षडानना ॥ 107 ॥
मज्जासंस्था हंसवतीमुख्यशक्तिसमन्विता ।
हरिद्रान्नैकरसिका हाकिनीरूपधारिणी ॥ 108 ॥
सहस्रदलपद्मस्था सर्ववर्णोपशोभिता ।
सर्वायुधधरा शुक्लसंस्थिता सर्वतोमुखी ॥ 109 ॥
सर्वौदनप्रीतचित्ता याकिन्यम्बास्वरूपिणी ।
स्वाहा स्वधाऽमतिर्मेधा श्रुतिः स्मृतिरनुत्तमा ॥ 110 ॥
पुण्यकीर्तिः पुण्यलभ्या पुण्यश्रवणकीर्तना ।
पुलोमजार्चिता बन्धमोचनी बर्बरालका ॥ 111 ॥
विमर्शरूपिणी विद्या वियदादिजगत्प्रसूः ।
सर्वव्याधिप्रशमनी सर्वमृत्युनिवारिणी ॥ 112 ॥
अग्रगण्याऽचिन्त्यरूपा कलिकल्मषनाशिनी ।
कात्यायनी कालहन्त्री कमलाक्षनिषेविता ॥ 113 ॥
ताम्बूलपूरितमुखी दाडिमीकुसुमप्रभा ।
मृगाक्षी मोहिनी मुख्या मृडानी मित्ररूपिणी ॥ 114 ॥
नित्यतृप्ता भक्तनिधिर्नियन्त्री निखिलेश्वरी ।
मैत्र्यादिवासनालभ्या महाप्रलयसाक्षिणी ॥ 115 ॥
परा शक्तिः परा निष्ठा प्रज्ञानघनरूपिणी ।
माध्वीपानालसा मत्ता मातृकावर्णरूपिणी ॥ 116 ॥
महाकैलासनिलया मृणालमृदुदोर्लता ।
महनीया दयामूर्तिर्महासाम्राज्यशालिनी ॥ 117 ॥
आत्मविद्या महाविद्या श्रीविद्या कामसेविता ।
श्रीषोडशाक्षरीविद्या त्रिकूटा कामकोटिका ॥ 118 ॥
कटाक्षकिङ्करीभूतकमलाकोटिसेविता ।
शिरःस्थिता चन्द्रनिभा भालस्थेन्द्रधनुःप्रभा ॥ 119 ॥
हृदयस्था रविप्रख्या त्रिकोणान्तरदीपिका ।
दाक्षायणी दैत्यहन्त्री दक्षयज्ञविनाशिनी ॥ 120 ॥
दरान्दोलितदीर्घाक्षी दरहासोज्ज्वलन्मुखी ।
गुरुमूर्तिर्गुणनिधिर्गोमाता गुहजन्मभूः ॥ 121 ॥
देवेशी दण्डनीतिस्था दहराकाशरूपिणी ।
प्रतिपन्मुख्यराकान्ततिथिमण्डलपूजिता ॥ 122 ॥
कलात्मिका कलानाथा काव्यालापविनोदिनी ।
सचामररमावाणीसव्यदक्षिणसेविता ॥ 123 ॥
आदिशक्तिरमेयाऽऽत्मा परमा पावनाकृतिः ।
अनेककोटिब्रह्माण्डजननी दिव्यविग्रहा ॥ 124 ॥
क्लीङ्कारी केवला गुह्या कैवल्यपददायिनी ।
त्रिपुरा त्रिजगद्वन्द्या त्रिमूर्तिस्त्रिदशेश्वरी ॥ 125 ॥
त्र्यक्षरी दिव्यगन्धाढ्या सिन्दूरतिलकाञ्चिता ।
उमा शैलेन्द्रतनया गौरी गन्धर्वसेविता ॥ 126 ॥
विश्वगर्भा स्वर्णगर्भाऽवरदा वागधीश्वरी ।
ध्यानगम्याऽपरिच्छेद्या ज्ञानदा ज्ञानविग्रहा ॥ 127 ॥
सर्ववेदान्तसंवेद्या सत्यानन्दस्वरूपिणी ।
लोपामुद्रार्चिता लीलाक्लृप्तब्रह्माण्डमण्डला ॥ 128 ॥
अदृश्या दृश्यरहिता विज्ञात्री वेद्यवर्जिता ।
योगिनी योगदा योग्या योगानन्दा युगन्धरा ॥ 129 ॥
इच्छाशक्तिज्ञानशक्तिक्रियाशक्तिस्वरूपिणी ।
सर्वाधारा सुप्रतिष्ठा सदसद्रूपधारिणी ॥ 130 ॥
अष्टमूर्तिरजाजैत्री लोकयात्राविधायिनी ।
एकाकिनी भूमरूपा निर्द्वैता द्वैतवर्जिता ॥ 131 ॥
अन्नदा वसुदा वृद्धा ब्रह्मात्मैक्यस्वरूपिणी ।
बृहती ब्राह्मणी ब्राह्मी ब्रह्मानन्दा बलिप्रिया ॥ 132 ॥
भाषारूपा बृहत्सेना भावाभावविवर्जिता ।
सुखाराध्या शुभकरी शोभना सुलभा गतिः ॥ 133 ॥
राजराजेश्वरी राज्यदायिनी राज्यवल्लभा ।
राजत्कृपा राजपीठनिवेशितनिजाश्रिता ॥ 134 ॥
राज्यलक्ष्मीः कोशनाथा चतुरङ्गबलेश्वरी ।
साम्राज्यदायिनी सत्यसन्धा सागरमेखला ॥ 135 ॥
दीक्षिता दैत्यशमनी सर्वलोकवशङ्करी ।
सर्वार्थदात्री सावित्री सच्चिदानन्दरूपिणी ॥ 136 ॥
देशकालापरिच्छिन्ना सर्वगा सर्वमोहिनी ।
सरस्वती शास्त्रमयी गुहाम्बा गुह्यरूपिणी ॥ 137 ॥
सर्वोपाधिविनिर्मुक्ता सदाशिवपतिव्रता ।
सम्प्रदायेश्वरी साध्वी गुरुमण्डलरूपिणी ॥ 138 ॥
कुलोत्तीर्णा भगाराध्या माया मधुमती मही ।
गणाम्बा गुह्यकाराध्या कोमलाङ्गी गुरुप्रिया ॥ 139 ॥
स्वतन्त्रा सर्वतन्त्रेशी दक्षिणामूर्तिरूपिणी ।
सनकादिसमाराध्या शिवज्ञानप्रदायिनी ॥ 140 ॥
चित्कलाऽऽनन्दकलिका प्रेमरूपा प्रियङ्करी ।
नामपारायणप्रीता नन्दिविद्या नटेश्वरी ॥ 141 ॥
मिथ्याजगदधिष्ठाना मुक्तिदा मुक्तिरूपिणी ।
लास्यप्रिया लयकरी लज्जा रम्भादिवन्दिता ॥ 142 ॥
भवदावसुधावृष्टिः पापारण्यदवानला ।
दौर्भाग्यतूलवातूला जराध्वान्तरविप्रभा ॥ 143 ॥
भाग्याब्धिचन्द्रिका भक्तचित्तकेकिघनाघना ।
रोगपर्वतदम्भोलिर्मृत्युदारुकुठारिका ॥ 144 ॥
महेश्वरी महाकाली महाग्रासा महाशना ।
अपर्णा चण्डिका चण्डमुण्डासुरनिषूदिनी ॥ 145 ॥
क्षराक्षरात्मिका सर्वलोकेशी विश्वधारिणी ।
त्रिवर्गदात्री सुभगा त्र्यम्बका त्रिगुणात्मिका ॥ 146 ॥
स्वर्गापवर्गदा शुद्धा जपापुष्पनिभाकृतिः ।
ओजोवती द्युतिधरा यज्ञरूपा प्रियव्रता ॥ 147 ॥
दुराराध्या दुराधर्षा पाटलीकुसुमप्रिया ।
महती मेरुनिलया मन्दारकुसुमप्रिया ॥ 148 ॥
वीराराध्या विराड्रूपा विरजा विश्वतोमुखी ।
प्रत्यग्रूपा पराकाशा प्राणदा प्राणरूपिणी ॥ 149 ॥
मार्ताण्डभैरवाराध्या मन्त्रिणीन्यस्तराज्यधूः ।
त्रिपुरेशी जयत्सेना निस्त्रैगुण्या परापरा ॥ 150 ॥
सत्यज्ञानानन्दरूपा सामरस्यपरायणा ।
कपर्दिनी कलामाला कामधुक्कामरूपिणी ॥ 151 ॥
कलानिधिः काव्यकला रसज्ञा रसशेवधिः ।
पुष्टा पुरातना पूज्या पुष्करा पुष्करेक्षणा ॥ 152 ॥
परञ्ज्योतिः परन्धाम परमाणुः परात्परा ।
पाशहस्ता पाशहन्त्री परमन्त्रविभेदिनी ॥ 153 ॥
मूर्ताऽमूर्ताऽनित्यतृप्ता मुनिमानसहंसिका ।
सत्यव्रता सत्यरूपा सर्वान्तर्यामिनी सती ॥ 154 ॥
ब्रह्माणी ब्रह्मजननी बहुरूपा बुधार्चिता ।
प्रसवित्री प्रचण्डाऽऽज्ञा प्रतिष्ठा प्रकटाकृतिः ॥ 155 ॥
प्राणेश्वरी प्राणदात्री पञ्चाशत्पीठरूपिणी ।
विशृङ्खला विविक्तस्था वीरमाता वियत्प्रसूः ॥ 156 ॥
मुकुन्दा मुक्तिनिलया मूलविग्रहरूपिणी ।
भावज्ञा भवरोगघ्नी भवचक्रप्रवर्तिनी ॥ 157 ॥
छन्दःसारा शास्त्रसारा मन्त्रसारा तलोदरी ।
उदारकीर्तिरुद्दामवैभवा वर्णरूपिणी ॥ 158 ॥
जन्ममृत्युजरातप्तजनविश्रान्तिदायिनी ।
सर्वोपनिषदुद्घुष्टा शान्त्यतीतकलात्मिका ॥ 159 ॥
गम्भीरा गगनान्तःस्था गर्विता गानलोलुपा ।
कल्पनारहिता काष्ठाऽकान्ता कान्तार्धविग्रहा ॥ 160 ॥
कार्यकारणनिर्मुक्ता कामकेलितरङ्गिता ।
कनत्कनकताटङ्का लीलाविग्रहधारिणी ॥ 161 ॥
अजा क्षयविनिर्मुक्ता मुग्धा क्षिप्रप्रसादिनी ।
अन्तर्मुखसमाराध्या बहिर्मुखसुदुर्लभा ॥ 162 ॥
त्रयी त्रिवर्गनिलया त्रिस्था त्रिपुरमालिनी ।
निरामया निरालम्बा स्वात्मारामा सुधासृतिः ॥ 163 ॥
संसारपङ्कनिर्मग्नसमुद्धरणपण्डिता ।
यज्ञप्रिया यज्ञकर्त्री यजमानस्वरूपिणी ॥ 164 ॥
धर्माधारा धनाध्यक्षा धनधान्यविवर्धिनी ।
विप्रप्रिया विप्ररूपा विश्वभ्रमणकारिणी ॥ 165 ॥
विश्वग्रासा विद्रुमाभा वैष्णवी विष्णुरूपिणी ।
अयोनिर्योनिनिलया कूटस्था कुलरूपिणी ॥ 166 ॥
वीरगोष्ठीप्रिया वीरा नैष्कर्म्या नादरूपिणी ।
विज्ञानकलना कल्या विदग्धा बैन्दवासना ॥ 167 ॥
तत्त्वाधिका तत्त्वमयी तत्त्वमर्थस्वरूपिणी ।
सामगानप्रिया सौम्या सदाशिवकुटुम्बिनी ॥ 168 ॥
सव्यापसव्यमार्गस्था सर्वापद्विनिवारिणी ।
स्वस्था स्वभावमधुरा धीरा धीरसमर्चिता ॥ 169 ॥
चैतन्यार्घ्यसमाराध्या चैतन्यकुसुमप्रिया ।
सदोदिता सदातुष्टा तरुणादित्यपाटला ॥ 170 ॥
दक्षिणादक्षिणाराध्या दरस्मेरमुखाम्बुजा ।
कौलिनीकेवलाऽनर्घ्यकैवल्यपददायिनी ॥ 171 ॥
स्तोत्रप्रिया स्तुतिमती श्रुतिसंस्तुतवैभवा ।
मनस्विनी मानवती महेशी मङ्गलाकृतिः ॥ 172 ॥
विश्वमाता जगद्धात्री विशालाक्षी विरागिणी ।
प्रगल्भा परमोदारा परामोदा मनोमयी ॥ 173 ॥
व्योमकेशी विमानस्था वज्रिणी वामकेश्वरी ।
पञ्चयज्ञप्रिया पञ्चप्रेतमञ्चाधिशायिनी ॥ 174 ॥
पञ्चमी पञ्चभूतेशी पञ्चसङ्ख्योपचारिणी ।
शाश्वती शाश्वतैश्वर्या शर्मदा शम्भुमोहिनी ॥ 175 ॥
धरा धरसुता धन्या धर्मिणी धर्मवर्धिनी ।
लोकातीता गुणातीता सर्वातीता शमात्मिका ॥ 176 ॥
बन्धूककुसुमप्रख्या बाला लीलाविनोदिनी ।
सुमङ्गली सुखकरी सुवेषाढ्या सुवासिनी ॥ 177 ॥
सुवासिन्यर्चनप्रीताऽऽशोभना शुद्धमानसा ।
बिन्दुतर्पणसन्तुष्टा पूर्वजा त्रिपुराम्बिका ॥ 178 ॥
दशमुद्रासमाराध्या त्रिपुराश्रीवशङ्करी ।
ज्ञानमुद्रा ज्ञानगम्या ज्ञानज्ञेयस्वरूपिणी ॥ 179 ॥
योनिमुद्रा त्रिखण्डेशी त्रिगुणाम्बा त्रिकोणगा ।
अनघाऽद्भुतचारित्रा वाञ्छितार्थप्रदायिनी ॥ 180 ॥
अभ्यासातिशयज्ञाता षडध्वातीतरूपिणी ।
अव्याजकरुणामूर्तिरज्ञानध्वान्तदीपिका ॥ 181 ॥
आबालगोपविदिता सर्वानुल्लङ्घ्यशासना ।
श्रीचक्रराजनिलया श्रीमत्त्रिपुरसुन्दरी ॥ 182 ॥
श्रीशिवा शिवशक्त्यैक्यरूपिणी ललिताम्बिका ।
एवं श्रीललितादेव्या नाम्नां साहस्रकं जगुः ॥ 183 ॥`,
    transliteration: `|| dhyānam ||
sindūrāruṇavigrahāṃ trinayanāṃ māṇikyamaulisphurat-
tārānāyakaśekharāṃ smitamukhīmāpīnavakṣoruhām |
pāṇibhyāmalipūrṇaratnacaṣakaṃ raktotpalaṃ bibhratīṃ
saumyāṃ ratnaghaṭastharaktacaraṇāṃ dhyāyetparāmambikām || 1 ||
aruṇāṃ karuṇātaraṅgitākṣīṃ dhṛtapāśāṅkuśapuṣpabāṇacāpām |
aṇimādibhirāvṛtāṃ mayūkhairahamityeva vibhāvaye bhavānīm || 2 ||
sakuṅkumavilepanāmalakacumbikastūrikāṃ
samandahasitekṣaṇāṃ saśaracāpapāśāṅkuśām |
aśeṣajanamohinīmaruṇamālyabhūṣāmbarāṃ
japākusumabhāsurāṃ japavidhau smaredambikām || 3 ||
|| atha śrīlalitāsahasranāmastotram ||
oṃ śrīmātā śrīmahārājñī śrīmatsiṃhāsaneśvarī |
cidagnikuṇḍasambhūtā devakāryasamudyatā || 1 ||
udyadbhānusahasrābhā caturbāhusamanvitā |
rāgasvarūpapāśāḍhyā krodhākārāṅkuśojjvalā || 2 ||
manorūpekṣukodaṇḍā pañcatanmātrasāyakā |
nijāruṇaprabhāpūramajjadbrahmāṇḍamaṇḍalā || 3 ||
campakāśokapunnāgasaugandhikalasatkacā |
kuruvindamaṇiśreṇīkanatkoṭīramaṇḍitā || 4 ||
aṣṭamīcandravibhrājadalikasthalaśobhitā |
mukhacandrakalaṅkābhamṛganābhiviśeṣakā || 5 ||
vadanasmaramāṅgalyagṛhatoraṇacillikā |
vaktralakṣmīparīvāhacalanmīnābhalocanā || 6 ||
navacampakapuṣpābhanāsādaṇḍavirājitā |
tārākāntitiraskārināsābharaṇabhāsurā || 7 ||
kadambamañjarīklṛptakarṇapūramanoharā |
tāṭaṅkayugalībhūtatapanoḍupamaṇḍalā || 8 ||
padmarāgaśilādarśaparibhāvikapolabhūḥ |
navavidrumabimbaśrīnyakkāriradanacchadā || 9 ||
śuddhavidyāṅkurākāradvijapaṅktidvayojjvalā |
karpūravīṭikāmodasamākarṣaddigantarā || 10 ||
nijasallāpamādhuryavinirbhartsitakacchapī |
mandasmitaprabhāpūramajjatkāmeśamānasā || 11 ||
anākalitasādṛśyacibukaśrīvirājitā |
kāmeśabaddhamāṅgalyasūtraśobhitakandharā || 12 ||
kanakāṅgadakeyūrakamanīyabhujānvitā |
ratnagraiveyacintākalolamuktāphalānvitā || 13 ||
kāmeśvarapremaratnamaṇipratipaṇastanī |
nābhyālavālaromālilatāphalakucadvayī || 14 ||
lakṣyaromalatādhāratāsamunneyamadhyamā |
stanabhāradalanmadhyapaṭṭabandhavalitrayā || 15 ||
aruṇāruṇakausumbhavastrabhāsvatkaṭītaṭī |
ratnakiṅkiṇikāramyaraśanādāmabhūṣitā || 16 ||
kāmeśajñātasaubhāgyamārdavorudvayānvitā |
māṇikyamukuṭākārajānudvayavirājitā || 17 ||
indragopaparikṣiptasmaratūṇābhajaṅghikā |
gūḍhagulphā kūrmapṛṣṭhajayiṣṇuprapadānvitā || 18 ||
nakhadīdhitisañchannanamajjanatamoguṇā |
padadvayaprabhājālaparākṛtasaroruhā || 19 ||
siñjānamaṇimañjīramaṇḍitaśrīpadāmbujā |
marālīmandagamanā mahālāvaṇyaśevadhiḥ || 20 ||
sarvāruṇā'navadyāṅgī sarvābharaṇabhūṣitā |
śivakāmeśvarāṅkasthā śivā svādhīnavallabhā || 21 ||
sumerumadhyaśṛṅgasthā śrīmannagaranāyikā |
cintāmaṇigṛhāntasthā pañcabrahmāsanasthitā || 22 ||
mahāpadmāṭavīsaṃsthā kadambavanavāsinī |
sudhāsāgaramadhyasthā kāmākṣī kāmadāyinī || 23 ||
devarṣigaṇasaṅghātastūyamānātmavaibhavā |
bhaṇḍāsuravadhodyuktaśaktisenāsamanvitā || 24 ||
sampatkarīsamārūḍhasindhuravrajasevitā |
aśvārūḍhādhiṣṭhitāśvakoṭikoṭibhirāvṛtā || 25 ||
cakrarājarathārūḍhasarvāyudhapariṣkṛtā |
geyacakrarathārūḍhamantriṇīparisevitā || 26 ||
kiricakrarathārūḍhadaṇḍanāthāpuraskṛtā |
jvālāmālinikākṣiptavahniprākāramadhyagā || 27 ||
bhaṇḍasainyavadhodyuktaśaktivikramaharṣitā |
nityāparākramāṭopanirīkṣaṇasamutsukā || 28 ||
bhaṇḍaputravadhodyuktabālāvikramananditā |
mantriṇyambāviracitaviṣaṅgavadhatoṣitā || 29 ||
viśukraprāṇaharaṇavārāhīvīryananditā |
kāmeśvaramukhālokakalpitaśrīgaṇeśvarā || 30 ||
mahāgaṇeśanirbhinnavighnayantrapraharṣitā |
bhaṇḍāsurendranirmuktaśastrapratyastravarṣiṇī || 31 ||
karāṅgulinakhotpannanārāyaṇadaśākṛtiḥ |
mahāpāśupatāstrāgninirdagdhāsurasainikā || 32 ||
kāmeśvarāstranirdagdhasabhaṇḍāsuraśūnyakā |
brahmopendramahendrādidevasaṃstutavaibhavā || 33 ||
haranetrāgnisandagdhakāmasañjīvanauṣadhiḥ |
śrīmadvāgbhavakūṭaikasvarūpamukhapaṅkajā || 34 ||
kaṇṭhādhaḥkaṭiparyantamadhyakūṭasvarūpiṇī |
śaktikūṭaikatāpannakaṭyadhobhāgadhāriṇī || 35 ||
mūlamantrātmikā mūlakūṭatrayakalevarā |
kulāmṛtaikarasikā kulasaṅketapālinī || 36 ||
kulāṅganā kulāntasthā kaulinī kulayoginī |
akulā samayāntasthā samayācāratatparā || 37 ||
mūlādhāraikanilayā brahmagranthivibhedinī |
maṇipūrāntaruditā viṣṇugranthivibhedinī || 38 ||
ājñācakrāntarālasthā rudragranthivibhedinī |
sahasrārāmbujārūḍhā sudhāsārābhivarṣiṇī || 39 ||
taḍillatāsamaruciḥ ṣaṭcakroparisaṃsthitā |
mahāśaktiḥ kuṇḍalinī bisatantutanīyasī || 40 ||
bhavānī bhāvanāgamyā bhavāraṇyakuṭhārikā |
bhadrapriyā bhadramūrtirbhaktasaubhāgyadāyinī || 41 ||
bhaktipriyā bhaktigamyā bhaktivaśyā bhayāpahā |
śāmbhavī śāradārādhyā śarvāṇī śarmadāyinī || 42 ||
śāṅkarī śrīkarī sādhvī śaraccandranibhānanā |
śātodarī śāntimatī nirādhārā nirañjanā || 43 ||
nirlepā nirmalā nityā nirākārā nirākulā |
nirguṇā niṣkalā śāntā niṣkāmā nirupaplavā || 44 ||
nityamuktā nirvikārā niṣprapañcā nirāśrayā |
nityaśuddhā nityabuddhā niravadyā nirantarā || 45 ||
niṣkāraṇā niṣkalaṅkā nirupādhirnirīśvarā |
nīrāgā rāgamathanī nirmadā madanāśinī || 46 ||
niścintā nirahaṅkārā nirmohā mohanāśinī |
nirmamā mamatāhantrī niṣpāpā pāpanāśinī || 47 ||
niṣkrodhā krodhaśamanī nirlobhā lobhanāśinī |
niḥsaṃśayā saṃśayaghnī nirbhavā bhavanāśinī || 48 ||
nirvikalpā nirābādhā nirbhedā bhedanāśinī |
nirnāśā mṛtyumathanī niṣkriyā niṣparigrahā || 49 ||
nistulā nīlacikurā nirapāyā niratyayā |
durlabhā durgamā durgā duḥkhahantrī sukhapradā || 50 ||
duṣṭadūrā durācāraśamanī doṣavarjitā |
sarvajñā sāndrakaruṇā samānādhikavarjitā || 51 ||
sarvaśaktimayī sarvamaṅgalā sadgatipradā |
sarveśvarī sarvamayī sarvamantrasvarūpiṇī || 52 ||
sarvayantrātmikā sarvatantrarūpā manonmanī |
māheśvarī mahādevī mahālakṣmīrmṛḍapriyā || 53 ||
mahārūpā mahāpūjyā mahāpātakanāśinī |
mahāmāyā mahāsattvā mahāśaktirmahāratiḥ || 54 ||
mahābhogā mahaiśvaryā mahāvīryā mahābalā |
mahābuddhirmahāsiddhirmahāyogeśvareśvarī || 55 ||
mahātantrā mahāmantrā mahāyantrā mahāsanā |
mahāyāgakramārādhyā mahābhairavapūjitā || 56 ||
maheśvaramahākalpamahātāṇḍavasākṣiṇī |
mahākāmeśamahiṣī mahātripurasundarī || 57 ||
catuḥṣaṣṭyupacārāḍhyā catuḥṣaṣṭikalāmayī |
mahācatuḥṣaṣṭikoṭiyoginīgaṇasevitā || 58 ||
manuvidyā candravidyā candramaṇḍalamadhyagā |
cārurūpā cāruhāsā cārucandrakalādharā || 59 ||
carācarajagannāthā cakrarājaniketanā |
pārvatī padmanayanā padmarāgasamaprabhā || 60 ||
pañcapretāsanāsīnā pañcabrahmasvarūpiṇī |
cinmayī paramānandā vijñānaghanarūpiṇī || 61 ||
dhyānadhyātṛdhyeyarūpā dharmādharmavivarjitā |
viśvarūpā jāgariṇī svapantī taijasātmikā || 62 ||
suptā prājñātmikā turyā sarvāvasthāvivarjitā |
sṛṣṭikartrī brahmarūpā goptrī govindarūpiṇī || 63 ||
saṃhāriṇī rudrarūpā tirodhānakarīśvarī |
sadāśivā'nugrahadā pañcakṛtyaparāyaṇā || 64 ||
bhānumaṇḍalamadhyasthā bhairavī bhagamālinī |
padmāsanā bhagavatī padmanābhasahodarī || 65 ||
unmeṣanimiṣotpannavipannabhuvanāvaliḥ |
sahasraśīrṣavadanā sahasrākṣī sahasrapāt || 66 ||
ābrahmakīṭajananī varṇāśramavidhāyinī |
nijājñārūpanigamā puṇyāpuṇyaphalapradā || 67 ||
śrutisīmantasindūrīkṛtapādābjadhūlikā |
sakalāgamasandohaśuktisampuṭamauktikā || 68 ||
puruṣārthapradā pūrṇā bhoginī bhuvaneśvarī |
ambikā'nādinidhanā haribrahmendrasevitā || 69 ||
nārāyaṇī nādarūpā nāmarūpavivarjitā |
hrīṅkārī hrīmatī hṛdyā heyopādeyavarjitā || 70 ||
rājarājārcitā rājñī ramyā rājīvalocanā |
rañjanī ramaṇī rasyā raṇatkiṅkiṇimekhalā || 71 ||
ramā rākenduvadanā ratirūpā ratipriyā |
rakṣākarī rākṣasaghnī rāmā ramaṇalampaṭā || 72 ||
kāmyā kāmakalārūpā kadambakusumapriyā |
kalyāṇī jagatīkandā karuṇārasasāgarā || 73 ||
kalāvatī kalālāpā kāntā kādambarīpriyā |
varadā vāmanayanā vāruṇīmadavihvalā || 74 ||
viśvādhikā vedavedyā vindhyācalanivāsinī |
vidhātrī vedajananī viṣṇumāyā vilāsinī || 75 ||
kṣetrasvarūpā kṣetreśī kṣetrakṣetrajñapālinī |
kṣayavṛddhivinirmuktā kṣetrapālasamarcitā || 76 ||
vijayā vimalā vandyā vandārujanavatsalā |
vāgvādinī vāmakeśī vahnimaṇḍalavāsinī || 77 ||
bhaktimatkalpalatikā paśupāśavimocinī |
saṃhṛtāśeṣapāṣaṇḍā sadācārapravartikā || 78 ||
tāpatrayāgnisantaptasamāhlādanacandrikā |
taruṇī tāpasārādhyā tanumadhyā tamo'pahā || 79 ||
citistatpadalakṣyārthā cidekarasarūpiṇī |
svātmānandalavībhūtabrahmādyānandasantatiḥ || 80 ||
parā pratyakcitīrūpā paśyantī paradevatā |
madhyamā vaikharīrūpā bhaktamānasahaṃsikā || 81 ||
kāmeśvaraprāṇanāḍī kṛtajñā kāmapūjitā |
śṛṅgārarasasampūrṇā jayā jālandharasthitā || 82 ||
oḍyāṇapīṭhanilayā bindumaṇḍalavāsinī |
rahoyāgakramārādhyā rahastarpaṇatarpitā || 83 ||
sadyaḥprasādinī viśvasākṣiṇī sākṣivarjitā |
ṣaḍaṅgadevatāyuktā ṣāḍguṇyaparipūritā || 84 ||
nityaklinnā nirupamā nirvāṇasukhadāyinī |
nityāṣoḍaśikārūpā śrīkaṇṭhārdhaśarīriṇī || 85 ||
prabhāvatī prabhārūpā prasiddhā parameśvarī |
mūlaprakṛtiravyaktā vyaktāvyaktasvarūpiṇī || 86 ||
vyāpinī vividhākārā vidyāvidyāsvarūpiṇī |
mahākāmeśanayanakumudāhlādakaumudī || 87 ||
bhaktahārdatamobhedabhānumadbhānusantatiḥ |
śivadūtī śivārādhyā śivamūrtiḥ śivaṅkarī || 88 ||
śivapriyā śivaparā śiṣṭeṣṭā śiṣṭapūjitā |
aprameyā svaprakāśā manovācāmagocarā || 89 ||
cicchaktiścetanārūpā jaḍaśaktirjaḍātmikā |
gāyatrī vyāhṛtiḥ sandhyā dvijavṛndaniṣevitā || 90 ||
tattvāsanā tattvamayī pañcakośāntarasthitā |
niḥsīmamahimā nityayauvanā madaśālinī || 91 ||
madaghūrṇitaraktākṣī madapāṭalagaṇḍabhūḥ |
candanadravadigdhāṅgī cāmpeyakusumapriyā || 92 ||
kuśalā komalākārā kurukullā kuleśvarī |
kulakuṇḍālayā kaulamārgatatparasevitā || 93 ||
kumāragaṇanāthāmbā tuṣṭiḥ puṣṭirmatirdhṛtiḥ |
śāntiḥ svastimatī kāntirnandinī vighnanāśinī || 94 ||
tejovatī trinayanā lolākṣīkāmarūpiṇī |
mālinī haṃsinī mātā malayācalavāsinī || 95 ||
sumukhī nalinī subhrūḥ śobhanā suranāyikā |
kālakaṇṭhī kāntimatī kṣobhiṇī sūkṣmarūpiṇī || 96 ||
vajreśvarī vāmadevī vayo'vasthāvivarjitā |
siddheśvarī siddhavidyā siddhamātā yaśasvinī || 97 ||
viśuddhicakranilayā''raktavarṇā trilocanā |
khaṭvāṅgādipraharaṇā vadanaikasamanvitā || 98 ||
pāyasānnapriyā tvaksthā paśulokabhayaṅkarī |
amṛtādimahāśaktisaṃvṛtā ḍākinīśvarī || 99 ||
anāhatābjanilayā śyāmābhā vadanadvayā |
daṃṣṭrojjvalā'kṣamālādidharā rudhirasaṃsthitā || 100 ||
kālarātryādiśaktyaughavṛtā snigdhaudanapriyā |
mahāvīrendravaradā rākiṇyambāsvarūpiṇī || 101 ||
maṇipūrābjanilayā vadanatrayasaṃyutā |
vajrādikāyudhopetā ḍāmaryādibhirāvṛtā || 102 ||
raktavarṇā māṃsaniṣṭhā guḍānnaprītamānasā |
samastabhaktasukhadā lākinyambāsvarūpiṇī || 103 ||
svādhiṣṭhānāmbujagatā caturvaktramanoharā |
śūlādyāyudhasampannā pītavarṇā'tigarvitā || 104 ||
medoniṣṭhā madhuprītā bandinyādisamanvitā |
dadhyannāsaktahṛdayā kākinīrūpadhāriṇī || 105 ||
mūlādhārāmbujārūḍhā pañcavaktrā'sthisaṃsthitā |
aṅkuśādipraharaṇā varadādiniṣevitā || 106 ||
mudgaudanāsaktacittā sākinyambāsvarūpiṇī |
ājñācakrābjanilayā śuklavarṇā ṣaḍānanā || 107 ||
majjāsaṃsthā haṃsavatīmukhyaśaktisamanvitā |
haridrānnaikarasikā hākinīrūpadhāriṇī || 108 ||
sahasradalapadmasthā sarvavarṇopaśobhitā |
sarvāyudhadharā śuklasaṃsthitā sarvatomukhī || 109 ||
sarvaudanaprītacittā yākinyambāsvarūpiṇī |
svāhā svadhā'matirmedhā śrutiḥ smṛtiranuttamā || 110 ||
puṇyakīrtiḥ puṇyalabhyā puṇyaśravaṇakīrtanā |
pulomajārcitā bandhamocanī barbarālakā || 111 ||
vimarśarūpiṇī vidyā viyadādijagatprasūḥ |
sarvavyādhipraśamanī sarvamṛtyunivāriṇī || 112 ||
agragaṇyā'cintyarūpā kalikalmaṣanāśinī |
kātyāyanī kālahantrī kamalākṣaniṣevitā || 113 ||
tāmbūlapūritamukhī dāḍimīkusumaprabhā |
mṛgākṣī mohinī mukhyā mṛḍānī mitrarūpiṇī || 114 ||
nityatṛptā bhaktanidhirniyantrī nikhileśvarī |
maitryādivāsanālabhyā mahāpralayasākṣiṇī || 115 ||
parā śaktiḥ parā niṣṭhā prajñānaghanarūpiṇī |
mādhvīpānālasā mattā mātṛkāvarṇarūpiṇī || 116 ||
mahākailāsanilayā mṛṇālamṛdudorlatā |
mahanīyā dayāmūrtirmahāsāmrājyaśālinī || 117 ||
ātmavidyā mahāvidyā śrīvidyā kāmasevitā |
śrīṣoḍaśākṣarīvidyā trikūṭā kāmakoṭikā || 118 ||
kaṭākṣakiṅkarībhūtakamalākoṭisevitā |
śiraḥsthitā candranibhā bhālasthendradhanuḥprabhā || 119 ||
hṛdayasthā raviprakhyā trikoṇāntaradīpikā |
dākṣāyaṇī daityahantrī dakṣayajñavināśinī || 120 ||
darāndolitadīrghākṣī darahāsojjvalanmukhī |
gurumūrtirguṇanidhirgomātā guhajanmabhūḥ || 121 ||
deveśī daṇḍanītisthā daharākāśarūpiṇī |
pratipanmukhyarākāntatithimaṇḍalapūjitā || 122 ||
kalātmikā kalānāthā kāvyālāpavinodinī |
sacāmararamāvāṇīsavyadakṣiṇasevitā || 123 ||
ādiśaktirameyā''tmā paramā pāvanākṛtiḥ |
anekakoṭibrahmāṇḍajananī divyavigrahā || 124 ||
klīṅkārī kevalā guhyā kaivalyapadadāyinī |
tripurā trijagadvandyā trimūrtistridaśeśvarī || 125 ||
tryakṣarī divyagandhāḍhyā sindūratilakāñcitā |
umā śailendratanayā gaurī gandharvasevitā || 126 ||
viśvagarbhā svarṇagarbhā'varadā vāgadhīśvarī |
dhyānagamyā'paricchedyā jñānadā jñānavigrahā || 127 ||
sarvavedāntasaṃvedyā satyānandasvarūpiṇī |
lopāmudrārcitā līlāklṛptabrahmāṇḍamaṇḍalā || 128 ||
adṛśyā dṛśyarahitā vijñātrī vedyavarjitā |
yoginī yogadā yogyā yogānandā yugandharā || 129 ||
icchāśaktijñānaśaktikriyāśaktisvarūpiṇī |
sarvādhārā supratiṣṭhā sadasadrūpadhāriṇī || 130 ||
aṣṭamūrtirajājaitrī lokayātrāvidhāyinī |
ekākinī bhūmarūpā nirdvaitā dvaitavarjitā || 131 ||
annadā vasudā vṛddhā brahmātmaikyasvarūpiṇī |
bṛhatī brāhmaṇī brāhmī brahmānandā balipriyā || 132 ||
bhāṣārūpā bṛhatsenā bhāvābhāvavivarjitā |
sukhārādhyā śubhakarī śobhanā sulabhā gatiḥ || 133 ||
rājarājeśvarī rājyadāyinī rājyavallabhā |
rājatkṛpā rājapīṭhaniveśitanijāśritā || 134 ||
rājyalakṣmīḥ kośanāthā caturaṅgabaleśvarī |
sāmrājyadāyinī satyasandhā sāgaramekhalā || 135 ||
dīkṣitā daityaśamanī sarvalokavaśaṅkarī |
sarvārthadātrī sāvitrī saccidānandarūpiṇī || 136 ||
deśakālāparicchinnā sarvagā sarvamohinī |
sarasvatī śāstramayī guhāmbā guhyarūpiṇī || 137 ||
sarvopādhivinirmuktā sadāśivapativratā |
sampradāyeśvarī sādhvī gurumaṇḍalarūpiṇī || 138 ||
kulottīrṇā bhagārādhyā māyā madhumatī mahī |
gaṇāmbā guhyakārādhyā komalāṅgī gurupriyā || 139 ||
svatantrā sarvatantreśī dakṣiṇāmūrtirūpiṇī |
sanakādisamārādhyā śivajñānapradāyinī || 140 ||
citkalā''nandakalikā premarūpā priyaṅkarī |
nāmapārāyaṇaprītā nandividyā naṭeśvarī || 141 ||
mithyājagadadhiṣṭhānā muktidā muktirūpiṇī |
lāsyapriyā layakarī lajjā rambhādivanditā || 142 ||
bhavadāvasudhāvṛṣṭiḥ pāpāraṇyadavānalā |
daurbhāgyatūlavātūlā jarādhvāntaraviprabhā || 143 ||
bhāgyābdhicandrikā bhaktacittakekighanāghanā |
rogaparvatadambholirmṛtyudārukuṭhārikā || 144 ||
maheśvarī mahākālī mahāgrāsā mahāśanā |
aparṇā caṇḍikā caṇḍamuṇḍāsuraniṣūdinī || 145 ||
kṣarākṣarātmikā sarvalokeśī viśvadhāriṇī |
trivargadātrī subhagā tryambakā triguṇātmikā || 146 ||
svargāpavargadā śuddhā japāpuṣpanibhākṛtiḥ |
ojovatī dyutidharā yajñarūpā priyavratā || 147 ||
durārādhyā durādharṣā pāṭalīkusumapriyā |
mahatī merunilayā mandārakusumapriyā || 148 ||
vīrārādhyā virāḍrūpā virajā viśvatomukhī |
pratyagrūpā parākāśā prāṇadā prāṇarūpiṇī || 149 ||
mārtāṇḍabhairavārādhyā mantriṇīnyastarājyadhūḥ |
tripureśī jayatsenā nistraiguṇyā parāparā || 150 ||
satyajñānānandarūpā sāmarasyaparāyaṇā |
kapardinī kalāmālā kāmadhukkāmarūpiṇī || 151 ||
kalānidhiḥ kāvyakalā rasajñā rasaśevadhiḥ |
puṣṭā purātanā pūjyā puṣkarā puṣkarekṣaṇā || 152 ||
parañjyotiḥ parandhāma paramāṇuḥ parātparā |
pāśahastā pāśahantrī paramantravibhedinī || 153 ||
mūrtā'mūrtā'nityatṛptā munimānasahaṃsikā |
satyavratā satyarūpā sarvāntaryāminī satī || 154 ||
brahmāṇī brahmajananī bahurūpā budhārcitā |
prasavitrī pracaṇḍā''jñā pratiṣṭhā prakaṭākṛtiḥ || 155 ||
prāṇeśvarī prāṇadātrī pañcāśatpīṭharūpiṇī |
viśṛṅkhalā viviktasthā vīramātā viyatprasūḥ || 156 ||
mukundā muktinilayā mūlavigraharūpiṇī |
bhāvajñā bhavarogaghnī bhavacakrapravartinī || 157 ||
chandaḥsārā śāstrasārā mantrasārā talodarī |
udārakīrtiruddāmavaibhavā varṇarūpiṇī || 158 ||
janmamṛtyujarātaptajanaviśrāntidāyinī |
sarvopaniṣadudghuṣṭā śāntyatītakalātmikā || 159 ||
gambhīrā gaganāntaḥsthā garvitā gānalolupā |
kalpanārahitā kāṣṭhā'kāntā kāntārdhavigrahā || 160 ||
kāryakāraṇanirmuktā kāmakelitaraṅgitā |
kanatkanakatāṭaṅkā līlāvigrahadhāriṇī || 161 ||
ajā kṣayavinirmuktā mugdhā kṣipraprasādinī |
antarmukhasamārādhyā bahirmukhasudurlabhā || 162 ||
trayī trivarganilayā tristhā tripuramālinī |
nirāmayā nirālambā svātmārāmā sudhāsṛtiḥ || 163 ||
saṃsārapaṅkanirmagnasamuddharaṇapaṇḍitā |
yajñapriyā yajñakartrī yajamānasvarūpiṇī || 164 ||
dharmādhārā dhanādhyakṣā dhanadhānyavivardhinī |
viprapriyā viprarūpā viśvabhramaṇakāriṇī || 165 ||
viśvagrāsā vidrumābhā vaiṣṇavī viṣṇurūpiṇī |
ayoniryoninilayā kūṭasthā kularūpiṇī || 166 ||
vīragoṣṭhīpriyā vīrā naiṣkarmyā nādarūpiṇī |
vijñānakalanā kalyā vidagdhā baindavāsanā || 167 ||
tattvādhikā tattvamayī tattvamarthasvarūpiṇī |
sāmagānapriyā saumyā sadāśivakuṭumbinī || 168 ||
savyāpasavyamārgasthā sarvāpadvinivāriṇī |
svasthā svabhāvamadhurā dhīrā dhīrasamarcitā || 169 ||
caitanyārghyasamārādhyā caitanyakusumapriyā |
sadoditā sadātuṣṭā taruṇādityapāṭalā || 170 ||
dakṣiṇādakṣiṇārādhyā darasmeramukhāmbujā |
kaulinīkevalā'narghyakaivalyapadadāyinī || 171 ||
stotrapriyā stutimatī śrutisaṃstutavaibhavā |
manasvinī mānavatī maheśī maṅgalākṛtiḥ || 172 ||
viśvamātā jagaddhātrī viśālākṣī virāgiṇī |
pragalbhā paramodārā parāmodā manomayī || 173 ||
vyomakeśī vimānasthā vajriṇī vāmakeśvarī |
pañcayajñapriyā pañcapretamañcādhiśāyinī || 174 ||
pañcamī pañcabhūteśī pañcasaṅkhyopacāriṇī |
śāśvatī śāśvataiśvaryā śarmadā śambhumohinī || 175 ||
dharā dharasutā dhanyā dharmiṇī dharmavardhinī |
lokātītā guṇātītā sarvātītā śamātmikā || 176 ||
bandhūkakusumaprakhyā bālā līlāvinodinī |
sumaṅgalī sukhakarī suveṣāḍhyā suvāsinī || 177 ||
suvāsinyarcanaprītā''śobhanā śuddhamānasā |
bindutarpaṇasantuṣṭā pūrvajā tripurāmbikā || 178 ||
daśamudrāsamārādhyā tripurāśrīvaśaṅkarī |
jñānamudrā jñānagamyā jñānajñeyasvarūpiṇī || 179 ||
yonimudrā trikhaṇḍeśī triguṇāmbā trikoṇagā |
anaghā'dbhutacāritrā vāñchitārthapradāyinī || 180 ||
abhyāsātiśayajñātā ṣaḍadhvātītarūpiṇī |
avyājakaruṇāmūrtirajñānadhvāntadīpikā || 181 ||
ābālagopaviditā sarvānullaṅghyaśāsanā |
śrīcakrarājanilayā śrīmattripurasundarī || 182 ||
śrīśivā śivaśaktyaikyarūpiṇī lalitāmbikā |
evaṃ śrīlalitādevyā nāmnāṃ sāhasrakaṃ jaguḥ || 183 ||`,
    category: 'stotra',
    categoryLabel: 'Classical Devi Stotra',
    categoryLabelHi: 'भगवती ललिता महात्रिपुरसुन्दरी स्तुति',
    rishi: 'Vashinyadi Vagdevatas (अष्ट वाग्देवता)',
    devata: 'Shri Lalita Maha Tripurasundari (श्रीललिता महात्रिपुरसुन्दरी)',
    chhandas: 'Anushtup (अनुष्टुप्)',
    source: 'Brahmanda Purana (Uttara Khanda)',
    sourceCoordinates: 'Brahmanda Purana, Uttarakhanda (Hayagriva to Agastya): dhyana and 182½ verses (complete)',
    sourceHref: '/panchang/varas/shukravara/',
    wordMeanings: [
      {
        sanskrit: 'सिन्दूरारुणविग्रहाम्',
        iast: 'sindūrāruṇa-vigrahām',
        hindi: 'सिन्दूर के समान प्रातःकालीन लाल (अरुण) वर्ण वाले दिव्य विग्रह वाली',
        english: 'Whose divine form glows with the auspicious crimson hue of dawn and vermilion',
      },
      {
        sanskrit: 'त्रिनयनाम्',
        iast: 'trinayanām',
        hindi: 'तीन नेत्रों (सूर्य, चन्द्र और अग्नि रूपी ज्ञान चक्षुओं) से युक्त',
        english: 'Possessing three eyes representing the Sun, Moon, and Fire (omniscience)',
      },
      {
        sanskrit: 'करुणातरङ्गिताक्षीम्',
        iast: 'karuṇā-taraṅgitākṣīm',
        hindi: 'जिनके नेत्रों में अहैतुकी करुणा और दया की तरङ्गें उमड़ रही हैं',
        english: 'Whose eyes ripple continuously with waves of maternal compassion and grace',
      },
      {
        sanskrit: 'धृतपाशाङ्कुशपुष्पबाणचापाम्',
        iast: 'dhṛta-pāśāṅkuśa-puṣpa-bāṇa-cāpām',
        hindi: 'जिन्होंने अपने चार हाथों में पाश, अङ्कुश, पुष्प-बाण और इक्षु-धनुष धारण किए हैं',
        english: 'Holding in Her four hands the noose, the goad, five flower arrows, and the sugarcane bow',
      },
      {
        sanskrit: 'अहमित्येव विभावये भवानीम्',
        iast: 'ahamityeva vibhāvaye bhavānīm',
        hindi: 'मैं उस पराशक्ति भवानी का अपने आत्मस्वरूप (‘अहं ब्रह्म’) के रूप में ध्यान करता हूँ',
        english: 'I contemplate Mother Bhavani as non-different from my own inner consciousness (Aham)',
      },
      {
        sanskrit: 'श्रीमाता श्रीमहाराज्ञी श्रीमत्सिंहासनेश्वरी',
        iast: 'śrīmātā śrīmahārājñī śrīmatsiṃhāsaneśvarī',
        hindi: 'समस्त ब्रह्माण्ड की परम जननी, साम्राज्येश्वरियों की अधिष्ठात्री और चिन्तामणि सिंहासन पर विराजमान ईश्वरी',
        english: 'The Auspicious Mother of the Cosmos, the Supreme Empress of all realms, and Sovereign of the Divine Throne',
      },
      {
        sanskrit: 'चिदग्निकुण्डसम्भूता देवकार्यसमुद्यता',
        iast: 'cidagni-kuṇḍa-sambhūtā deva-kārya-samudyatā',
        hindi: 'चेतनारूपी पवित्र अग्निकुण्ड से प्रकट होने वाली और देवताओं के कार्य (सद्गुणों की रक्षा) के लिए उद्यत रहने वाली',
        english: 'Arising from the sacrificial fire-pit of pure consciousness (Chidagni) to fulfill the cosmic divine mission',
      },
      {
        sanskrit: 'रागस्वरूपपाशाढ्या क्रोधाकाराङ्कुशोज्ज्वला',
        iast: 'rāga-svarūpa-pāśāḍhyā krodhākārāṅkuśojjvalā',
        hindi: 'जिनका पाश भक्तों के प्रेम (राग) का स्वरूप है और अङ्कुश विवेकपूर्ण नियंत्रण (सत्-क्रोध) का प्रतीक है',
        english: 'Whose noose represents divine love and attachment to truth, and whose goad signifies righteous discernment over impulses',
      },
      {
        sanskrit: 'मनोरूपेक्षुकोदण्डा पञ्चतन्मात्रसायका',
        iast: 'mano-rūpekṣu-kodaṇḍā pañca-tanmātra-sāyakā',
        hindi: 'जिनका ईख (गन्ने) का धनुष मन का प्रतीक है और पाँच पुष्प-बाण शब्द, स्पर्श, रूप, रस, गन्ध रूपी पाँच तन्मात्राओं के प्रतीक हैं',
        english: 'Whose sugarcane bow symbolizes the mind, and whose five flower arrows represent the five subtle senses (tanmatras)',
      },
      {
        sanskrit: 'निजारुणप्रभापूरमज्जद्ब्रह्माण्डमण्डला',
        iast: 'nijāruṇa-prabhāpūra-majjad-brahmāṇḍa-maṇḍalā',
        hindi: 'जिनके अपने दिव्य लाल तेज की बाढ़ में सम्पूर्ण ब्रह्माण्डमण्डल निमग्न हो रहा है',
        english: 'In the inundation of whose radiant red effulgence the entire cosmos is blissfully bathed',
      },
    ],
    hindiMeaning: `ध्यान 1. सिन्दूर जैसे लाल शरीर वाली, तीन नेत्रों वाली, जिनके माणिक्य-मुकुट पर चन्द्रमा चमकता है, मुस्कुराते मुख वाली, उन्नत वक्षःस्थल वाली, दोनों हाथों में मधु से भरा रत्न-पात्र और लाल कमल धारण करने वाली, सौम्य, रत्न-कलश पर लाल चरण रखे हुए परम अम्बिका का ध्यान करना चाहिए।
ध्यान 2. लाल आभा वाली, करुणा की लहरों से भरे नेत्रों वाली, पाश, अंकुश, पुष्प-बाण और धनुष धारण करने वाली, अणिमा आदि सिद्धियों रूपी किरणों से घिरी भवानी का मैं 'मैं वही हूँ' इस भाव से ध्यान करता हूँ।
ध्यान 3. जप करते समय उन अम्बिका का स्मरण करना चाहिए जिनके अंगों पर कुमकुम का लेप है, जिनकी अलकों को कस्तूरी छूती है, जिनकी दृष्टि में मन्द मुस्कान है, जो बाण, धनुष, पाश और अंकुश लिए हैं, जो सब प्राणियों को मोहित करती हैं, लाल माला, आभूषण और वस्त्रों से सजी हैं और जपा के फूल जैसी दमकती हैं।
1. वे श्री माता हैं, महान साम्राज्ञी हैं, श्रेष्ठ सिंहासन की स्वामिनी हैं; चेतना रूपी अग्निकुण्ड से प्रकट हुई हैं और देवताओं का कार्य करने के लिए तत्पर हैं।
2. उनकी आभा उगते हुए हजार सूर्यों जैसी है, वे चार भुजाओं वाली हैं; राग (प्रेम-आकर्षण) रूपी पाश और क्रोध रूपी अंकुश धारण करती हैं।
3. मन रूपी गन्ने का धनुष और पाँच तन्मात्राओं (शब्द, स्पर्श, रूप, रस, गन्ध) रूपी बाण उनके हाथ में हैं; उनकी लाल आभा की बाढ़ में सारा ब्रह्माण्ड डूबा हुआ है।
4. उनके केश चम्पा, अशोक, पुन्नाग और सौगन्धिक फूलों से सुशोभित हैं; उनका मुकुट कुरुविन्द मणियों की पंक्तियों से चमक रहा है।
5. उनका ललाट अष्टमी के चन्द्रमा जैसा शोभायमान है; मुख रूपी चन्द्रमा पर कस्तूरी का तिलक चन्द्रमा के कलंक जैसा लगता है।
6. उनकी भौंहें मुख रूपी कामदेव के मंगल-भवन के तोरण जैसी हैं; उनकी आँखें मुख की शोभा रूपी धारा में तैरती चंचल मछलियों जैसी हैं।
7. उनकी नासिका नए चम्पा के फूल जैसी सुन्दर है; उनका नथ तारों की चमक को भी फीका करता हुआ दमक रहा है।
8. कदम्ब की मंजरी से बने कर्णफूल उन्हें मनोहर बनाते हैं; सूर्य और चन्द्रमा उनके कानों के जोड़ी कुण्डल बने हैं।
9. उनके कपोल पद्मराग मणि के दर्पण को भी मात करते हैं; उनके होंठ नए मूँगे और बिम्बफल की शोभा को भी लज्जित करते हैं।
10. उनके दाँतों की दोनों पंक्तियाँ शुद्ध विद्या के अंकुरों जैसी चमकती हैं; कपूर वाले पान की सुगन्ध से वे दिशाओं को आकर्षित करती हैं।
11. उनकी बातचीत की मधुरता सरस्वती की कच्छपी वीणा को भी मात करती है; उनकी मन्द मुस्कान की आभा में कामेश्वर (शिव) का मन डूब जाता है।
12. उनकी ठोड़ी की शोभा अतुलनीय है; उनका कण्ठ कामेश्वर द्वारा बाँधे गए मंगलसूत्र से सुशोभित है।
13. उनकी भुजाएँ सोने के बाजूबन्द और केयूर से सुन्दर हैं; वे रत्नों के हार, चिन्ताक और हिलते मोतियों से सजी हैं।
14. उनके स्तन कामेश्वर के प्रेम रूपी रत्न के बदले दी गई मणियों जैसे हैं; नाभि की क्यारी से उठी रोमावली की लता पर वे दो फलों जैसे हैं।
15. उनकी पतली कमर का अनुमान रोमावली की लता के आधार से ही होता है; स्तनों के भार से झुकती कमर पर पट्टबन्ध जैसी तीन रेखाएँ (त्रिवली) हैं।
16. उनकी कमर पर उगते सूर्य जैसा लाल कुसुम्भी वस्त्र चमकता है; वे रत्नों की घुँघरुओं वाली सुन्दर करधनी से सजी हैं।
17. उनकी दोनों जाँघों की कोमलता और सौभाग्य केवल कामेश्वर जानते हैं; उनके दोनों घुटने माणिक्य के मुकुट जैसे शोभित हैं।
18. उनकी पिंडलियाँ कामदेव के तरकश जैसी हैं, जिस पर इन्द्रगोप (लाल कीड़े) बिखरे हों; उनके टखने छिपे हुए हैं और पैरों के ऊपरी भाग कछुए की पीठ को भी मात करते हैं।
19. उनके नखों की चमक प्रणाम करने वालों के तमोगुण (अज्ञान) को ढक देती है; उनके दोनों चरणों की आभा कमलों को भी हरा देती है।
20. उनके सुन्दर चरण-कमल बजते हुए मणियों के नूपुरों से सजे हैं; उनकी चाल हंसिनी जैसी मन्द है और वे महान सौन्दर्य का खजाना हैं।
21. वे पूरी तरह अरुण (लाल) वर्ण की हैं, उनके सब अंग निर्दोष हैं और वे सब आभूषणों से सजी हैं; वे शिव कामेश्वर की गोद में बैठी हैं, स्वयं शिवा (कल्याणमयी) हैं और उनके प्रियतम उनके अधीन हैं।
22. वे सुमेरु के मध्य शिखर पर रहती हैं और श्रीनगर (श्रीपुर) की स्वामिनी हैं; वे चिन्तामणि के महल में रहती हैं और पाँच ब्रह्मों से बने आसन पर विराजती हैं।
23. वे महापद्मों के वन में और कदम्ब वन में रहती हैं; वे अमृत के सागर के बीच रहती हैं, कामाक्षी हैं और कामनाएँ पूरी करती हैं।
24. देवता, ऋषि और गणों के समूह उनकी महिमा की स्तुति करते हैं; भण्डासुर के वध के लिए तैयार शक्तियों की सेना उनके साथ है।
25. सम्पत्करी देवी द्वारा चलाए गए हाथियों का झुण्ड उनकी सेवा करता है; अश्वारूढा देवी द्वारा चलाए गए करोड़ों घोड़े उन्हें घेरे हुए हैं।
26. वे चक्रराज रथ पर सवार हैं और सब अस्त्रों से सुसज्जित हैं; गेयचक्र रथ पर सवार मन्त्रिणी देवी उनकी सेवा करती हैं।
27. किरिचक्र रथ पर सवार दण्डनाथा (वाराही) उनके आगे चलती हैं; वे ज्वालामालिनी द्वारा बनाए गए अग्नि के परकोटे के बीच में हैं।
28. भण्डासुर की सेना को मारने में लगी शक्तियों के पराक्रम से वे प्रसन्न होती हैं; नित्या देवियों के पराक्रम को देखने के लिए वे उत्सुक रहती हैं।
29. भण्डासुर के पुत्रों को मारने वाली बाला के पराक्रम से वे आनन्दित होती हैं; मन्त्रिणी द्वारा किए गए विषंग के वध से वे सन्तुष्ट होती हैं।
30. विशुक्र के प्राण हरने वाली वाराही के पराक्रम से वे प्रसन्न होती हैं; कामेश्वर के मुख की ओर देखकर उन्होंने श्री गणेश को प्रकट किया।
31. महागणेश द्वारा विघ्न-यन्त्र तोड़े जाने से वे अत्यन्त प्रसन्न हुईं; भण्डासुर के छोड़े हर शस्त्र के उत्तर में वे प्रति-अस्त्रों की वर्षा करती हैं।
32. उनके हाथ की अंगुलियों के नखों से नारायण के दस अवतार प्रकट हुए; महापाशुपत अस्त्र की आग से उन्होंने असुरों की सेना को जला दिया।
33. कामेश्वर अस्त्र से उन्होंने भण्डासुर और उसकी नगरी शून्यका को जला दिया; ब्रह्मा, विष्णु, इन्द्र आदि देवता उनकी महिमा की स्तुति करते हैं।
34. शिव के नेत्र की आग से जले कामदेव के लिए वे संजीवनी औषधि हैं; उनका मुख-कमल श्रीविद्या मन्त्र के वाग्भव कूट का स्वरूप है।
35. कण्ठ से कमर तक का उनका भाग मन्त्र के मध्य कूट का स्वरूप है; कमर से नीचे का भाग शक्ति कूट से एकरूप है।
36. वे मूल मन्त्र स्वरूपा हैं और मूल मन्त्र के तीन कूट उनका शरीर हैं; वे कुल के अमृत की रसिका हैं और कुल के संकेतों की रक्षा करती हैं।
37. वे कुल की अंगना हैं, कुल के भीतर रहती हैं, कौलिनी और कुलयोगिनी हैं; वे कुल से परे (अकुला) भी हैं, समय मार्ग के भीतर रहती हैं और समयाचार में तत्पर हैं।
38. उनका एकमात्र निवास मूलाधार है और वे ब्रह्मग्रन्थि को भेदती हैं; वे मणिपूर में उदित होती हैं और विष्णुग्रन्थि को भेदती हैं।
39. वे आज्ञाचक्र के भीतर रहती हैं और रुद्रग्रन्थि को भेदती हैं; वे सहस्रार कमल पर पहुँचकर अमृत की धारा बरसाती हैं।
40. उनकी कान्ति बिजली की लता जैसी है और वे छहों चक्रों के ऊपर स्थित हैं; वे महाशक्ति कुण्डलिनी हैं, कमल-नाल के तन्तु जैसी सूक्ष्म।
41. वे भवानी हैं, भावना (ध्यान) से प्राप्त होती हैं, संसार रूपी वन को काटने वाली कुल्हाड़ी हैं; उन्हें कल्याण प्रिय है, वे कल्याण की मूर्ति हैं और भक्तों को सौभाग्य देती हैं।
42. उन्हें भक्ति प्रिय है, वे भक्ति से जानी जाती हैं, भक्ति के वश में होती हैं और भय दूर करती हैं; वे शम्भु की शक्ति शाम्भवी हैं, सरस्वती द्वारा पूजित हैं, शर्व की पत्नी शर्वाणी हैं और सुख देने वाली हैं।
43. वे शंकर की शक्ति हैं, लक्ष्मी देने वाली हैं, पतिव्रता हैं और उनका मुख शरद के चन्द्रमा जैसा है; उनकी कमर पतली है, वे शान्त हैं, किसी आधार पर टिकी नहीं हैं और निर्मल हैं।
44. वे किसी चीज़ से लिप्त नहीं होतीं, निर्मल हैं, नित्य हैं, आकार से परे हैं और कभी व्याकुल नहीं होतीं; वे गुणों से परे हैं, अंशों से रहित हैं, शान्त हैं, कामना से रहित हैं और किसी उपद्रव से प्रभावित नहीं होतीं।
45. वे सदा मुक्त हैं, विकार से रहित हैं, संसार के प्रपंच से परे हैं और किसी पर आश्रित नहीं हैं; वे सदा शुद्ध हैं, सदा ज्ञानमयी हैं, निर्दोष हैं और सर्वत्र निरन्तर व्याप्त हैं।
46. उनका कोई कारण नहीं, कोई कलंक नहीं, कोई उपाधि (सीमा) नहीं और उनके ऊपर कोई स्वामी नहीं; वे राग से रहित हैं और राग को मथ डालती हैं, अहंकार के मद से रहित हैं और मद का नाश करती हैं।
47. वे चिन्ता से रहित हैं, अहंकार से रहित हैं, मोह से रहित हैं और मोह का नाश करती हैं; वे ममता से रहित हैं और ममता को मिटाती हैं, पाप से रहित हैं और पाप का नाश करती हैं।
48. वे क्रोध से रहित हैं और क्रोध को शान्त करती हैं, लोभ से रहित हैं और लोभ का नाश करती हैं; वे संशय से रहित हैं और संशय मिटाती हैं, जन्म से रहित हैं और जन्म-मरण के चक्र का नाश करती हैं।
49. वे विकल्पों (मानसिक भेदों) से परे हैं, कोई बाधा उन्हें नहीं रोकती, वे भेद से रहित हैं और भेद का नाश करती हैं; उनका नाश नहीं होता, वे मृत्यु को मथ डालती हैं, कर्म से परे हैं और कुछ भी संग्रह नहीं करतीं।
50. उनकी कोई तुलना नहीं, उनके केश नीले-काले हैं, उनका कभी ह्रास नहीं होता और वे कभी नहीं मिटतीं; वे दुर्लभ हैं, कठिनाई से पहुँची जाती हैं, दुर्गा हैं, दुःख का नाश करती हैं और सुख देती हैं।
51. दुष्ट लोग उनसे दूर रहते हैं, वे दुराचार को शान्त करती हैं और दोषों से रहित हैं; वे सब कुछ जानती हैं, उनकी करुणा घनी है और उनके समान या उनसे बड़ा कोई नहीं है।
52. वे सम्पूर्ण शक्ति से युक्त हैं, सर्वमंगला हैं और सद्गति देती हैं; वे सबकी ईश्वरी हैं, सबमें व्याप्त हैं और सभी मन्त्रों का स्वरूप हैं।
53. वे सभी यन्त्रों की आत्मा हैं, सभी तन्त्रों का रूप हैं और मन से परे की अवस्था मनोन्मनी हैं; वे महेश्वर की शक्ति माहेश्वरी हैं, महादेवी हैं, महालक्ष्मी हैं और मृड (शिव) की प्रिया हैं।
54. उनका रूप विराट है, वे परम पूजनीय हैं और बड़े से बड़े पापों का नाश करती हैं; वे महामाया हैं, महान सत्त्व वाली हैं, महाशक्ति हैं और परम आनन्द रूपी रति हैं।
55. उनका भोग महान है, ऐश्वर्य महान है, पराक्रम महान है और बल महान है; उनकी बुद्धि महान है, सिद्धि महान है और वे महायोगेश्वरों की भी ईश्वरी हैं।
56. वे महातन्त्र, महामन्त्र और महायन्त्र हैं और उनका आसन महान है; वे महायाग के क्रम से पूजी जाती हैं और महाभैरव (शिव) उनकी पूजा करते हैं।
57. वे महाकल्प (प्रलय) के समय महेश्वर के महाताण्डव नृत्य की साक्षी हैं; वे महाकामेश्वर की महारानी हैं और महात्रिपुरसुन्दरी हैं।
58. वे चौंसठ उपचारों से पूजित होती हैं और चौंसठ कलाओं से युक्त हैं; चौंसठ करोड़ योगिनियों के महान समूह उनकी सेवा करते हैं।
59. वे मनु द्वारा उपासित विद्या और चन्द्र द्वारा उपासित विद्या हैं और चन्द्रमण्डल के मध्य में रहती हैं; उनका रूप सुन्दर है, मुस्कान सुन्दर है और वे सुन्दर चन्द्रकला धारण करती हैं।
60. वे चर और अचर जगत की स्वामिनी हैं और चक्रराज (श्रीचक्र) उनका निवास है; वे पार्वती हैं, उनके नेत्र कमल जैसे हैं और उनकी आभा पद्मराग मणि जैसी है।
61. वे पाँच प्रेतों (ब्रह्मा, विष्णु, रुद्र, ईश्वर, सदाशिव) के आसन पर बैठी हैं और पंचब्रह्म का स्वरूप हैं; वे चेतनामयी हैं, परम आनन्द हैं और घने विज्ञान (शुद्ध ज्ञान) का रूप हैं।
62. वे ध्यान, ध्याता और ध्येय तीनों का रूप हैं और धर्म तथा अधर्म दोनों से परे हैं; वे विश्वरूपा हैं, जाग्रत अवस्था हैं, स्वप्न देखने वाली हैं और स्वप्न की साक्षी तैजस हैं।
63. वे सुषुप्ति हैं, उसकी साक्षी प्राज्ञ हैं, चौथी अवस्था तुरीया हैं और सभी अवस्थाओं से परे हैं; वे सृष्टि करने वाली हैं और ब्रह्मा का रूप हैं, पालन करने वाली हैं और गोविन्द का रूप हैं।
64. वे संहार करने वाली हैं और रुद्र का रूप हैं, तिरोधान (आवरण) करने वाली ईश्वरी हैं; वे सदाशिव के रूप में अनुग्रह देती हैं और इन पाँच कार्यों (सृष्टि, पालन, संहार, तिरोधान, अनुग्रह) में सदा लगी रहती हैं।
65. वे सूर्यमण्डल के मध्य में रहती हैं, भैरवी हैं और भगमालिनी हैं; वे कमल पर आसीन हैं, भगवती हैं और पद्मनाभ (विष्णु) की बहन हैं।
66. उनकी आँखें खुलने और बन्द होने से असंख्य लोक उत्पन्न और नष्ट होते हैं; उनके हज़ारों सिर और मुख हैं, हज़ारों आँखें और हज़ारों पैर हैं।
67. वे ब्रह्मा से लेकर कीड़े तक सबकी जननी हैं और वर्ण तथा आश्रम की व्यवस्था करती हैं; वेद उनकी अपनी आज्ञा का रूप हैं और वे पुण्य तथा पाप का फल देती हैं।
68. उनके चरण-कमलों की धूल श्रुतियों (वेदों) की माँग का सिन्दूर बनी है; वे समस्त आगमों रूपी सीपियों के सम्पुट में रखा मोती हैं।
69. वे चारों पुरुषार्थ देती हैं, पूर्ण हैं, भोग करने वाली हैं और भुवनेश्वरी हैं; वे अम्बिका हैं, जिनका न आदि है न अन्त, और हरि, ब्रह्मा तथा इन्द्र उनकी सेवा करते हैं।
70. वे नारायणी हैं, नाद (आदि ध्वनि) का रूप हैं और नाम तथा रूप से परे हैं; वे ह्रीं बीजमन्त्र का स्वरूप हैं, लज्जा से युक्त हैं, हृदय को प्रिय हैं और त्यागने तथा ग्रहण करने योग्य दोनों से परे हैं।
71. राजाओं के राजा (कुबेर, या कामेश्वर) उनकी पूजा करते हैं, वे रानी हैं, रमणीय हैं और उनके नेत्र कमल जैसे हैं; वे आनन्द देने वाली हैं, रमण करने वाली हैं, रस से भरी हैं और उनकी करधनी में घुँघरू झनकते हैं।
72. वे रमा (लक्ष्मी) हैं, उनका मुख पूर्णिमा के चन्द्रमा जैसा है, वे रति का रूप हैं और उन्हें रति प्रिय है; वे रक्षा करती हैं, राक्षसों का नाश करती हैं, रामा हैं और अपने प्रियतम (शिव) में लीन रहती हैं।
73. वे सबकी चाहने योग्य हैं, कामकला का रूप हैं और उन्हें कदम्ब के फूल प्रिय हैं; वे कल्याणी हैं, जगत की जड़ हैं और करुणा के रस का सागर हैं।
74. वे कलाओं से युक्त हैं, उनकी वाणी मधुर है, वे सुन्दर हैं और उन्हें कादम्बरी (मधु) प्रिय है; वे वर देती हैं, उनके नेत्र सुन्दर हैं और वे वारुणी (आनन्द-रस) के मद में विभोर हैं।
75. वे विश्व से भी परे हैं, वेदों से जानी जाती हैं और विन्ध्याचल पर निवास करती हैं; वे सबको धारण करती हैं, वेदों की जननी हैं, विष्णु की माया हैं और लीला करती हैं।
76. वे क्षेत्र (शरीर) का स्वरूप हैं, क्षेत्र की स्वामिनी हैं और क्षेत्र तथा क्षेत्रज्ञ दोनों का पालन करती हैं; वे घटने-बढ़ने से मुक्त हैं और क्षेत्रपाल उनकी पूजा करते हैं।
77. वे विजया हैं, निर्मल हैं, वन्दनीय हैं और वन्दना करने वालों पर वात्सल्य रखती हैं; वे वाणी की देवी वाग्वादिनी हैं, वामकेशी हैं और अग्निमण्डल में निवास करती हैं।
78. वे भक्तों के लिए कल्पलता (मनोकामना पूरी करने वाली बेल) हैं और जीवों को बन्धन के पाश से छुड़ाती हैं; वे सारे पाखण्डों का नाश करती हैं और सदाचार का प्रचार करती हैं।
79. तीनों तापों (आध्यात्मिक, आधिदैविक, आधिभौतिक) की आग में जलते लोगों को वे चाँदनी की तरह शीतल आनन्द देती हैं; वे सदा युवा हैं, तपस्वी उनकी आराधना करते हैं, उनकी कमर पतली है और वे अन्धकार को दूर करती हैं।
80. वे शुद्ध चेतना हैं, "तत्" पद का लक्ष्यार्थ हैं और एकमात्र चैतन्य-रस का रूप हैं; ब्रह्मा आदि का सम्पूर्ण आनन्द उनके अपने आत्मानन्द का एक कण मात्र है।
81. वे परा वाणी हैं, भीतर की ओर मुड़ी चेतना का रूप हैं, पश्यन्ती वाणी हैं और परम देवता हैं; वे मध्यमा और वैखरी वाणी का रूप हैं और भक्तों के मन रूपी मानसरोवर में विहार करने वाली हंसिनी हैं।
82. वे कामेश्वर की प्राण-नाड़ी हैं, किए हुए उपकार को जानती हैं और कामदेव उनकी पूजा करते हैं; वे शृंगार रस से परिपूर्ण हैं, जया हैं और जालन्धर पीठ में स्थित हैं।
83. ओड्याण पीठ उनका घर है और वे बिन्दुमण्डल में रहती हैं; वे गुप्त यज्ञ के क्रम से पूजी जाती हैं और गुप्त तर्पणों से प्रसन्न होती हैं।
84. वे तुरन्त प्रसन्न होती हैं, विश्व की साक्षी हैं और उनका कोई साक्षी नहीं है; वे छह अंग-देवताओं से युक्त हैं और छहों ऐश्वर्यों से परिपूर्ण हैं।
85. वे सदा करुणा से आर्द्र हैं, अनुपम हैं और निर्वाण का सुख देती हैं; वे सोलह नित्या देवियों का रूप हैं और श्रीकण्ठ (शिव) के आधे शरीर में रहती हैं।
86. वे प्रभा से युक्त हैं, स्वयं प्रभा का रूप हैं, प्रसिद्ध हैं और परमेश्वरी हैं; वे मूल प्रकृति हैं, अव्यक्त हैं और व्यक्त तथा अव्यक्त दोनों का स्वरूप हैं।
87. वे सर्वत्र व्याप्त हैं, अनेक रूपों वाली हैं और विद्या तथा अविद्या दोनों का स्वरूप हैं; वे महाकामेश्वर के नेत्र रूपी कुमुदों को खिलाने वाली चाँदनी हैं।
88. भक्तों के हृदय के अन्धकार को चीरने के लिए वे सूर्य की किरणों की धारा हैं; वे शिव को दूत बनाने वाली शिवदूती हैं, शिव द्वारा पूजित हैं, शिव की मूर्ति हैं और कल्याण करती हैं।
89. वे शिव की प्रिया हैं, शिव में लीन हैं, सज्जनों की इष्ट हैं और सज्जनों द्वारा पूजित हैं; वे अप्रमेय हैं, स्वयं प्रकाशित हैं और मन तथा वाणी की पहुँच से परे हैं।
90. वे चित्-शक्ति हैं, चेतना का रूप हैं, जड़ की शक्ति हैं और जड़ जगत की आत्मा भी हैं; वे गायत्री हैं, व्याहृति हैं, सन्ध्या हैं और द्विजों का समूह उनकी उपासना करता है।
91. तत्त्व उनके आसन हैं, वे तत्त्वमयी हैं और पाँच कोशों के भीतर स्थित हैं; उनकी महिमा असीम है, उनका यौवन नित्य है और वे आनन्द के मद से शोभित हैं।
92. आनन्द के मद से उनकी लाल आँखें घूमती हैं और उनके गाल गुलाबी हैं; उनके अंगों पर चन्दन का लेप है और उन्हें चम्पा के फूल प्रिय हैं।
93. वे कुशल हैं, उनका रूप कोमल है, वे कुरुकुल्ला हैं और कुल की ईश्वरी हैं; कुलकुण्ड (मूलाधार) उनका घर है और कौलमार्ग में लगे साधक उनकी सेवा करते हैं।
94. वे कुमार (कार्तिकेय) और गणनाथ (गणेश) की माता हैं, वे सन्तोष, पोषण, बुद्धि और धैर्य हैं; वे शान्ति हैं, कल्याणमयी हैं, कान्ति हैं, आनन्द देने वाली हैं और विघ्नों का नाश करती हैं।
95. वे तेज से युक्त हैं, तीन नेत्रों वाली हैं, उनकी आँखें चंचल हैं और वे इच्छानुसार रूप धारण करती हैं; वे मालिनी हैं, हंसिनी हैं, माता हैं और मलय पर्वत पर रहती हैं।
96. उनका मुख सुन्दर है, वे कमल जैसी हैं, उनकी भौंहें सुन्दर हैं, वे शोभायमान हैं और देवताओं की नायिका हैं; वे कालकण्ठ (शिव) की पत्नी हैं, कान्तिमती हैं, हलचल पैदा करने वाली हैं और सूक्ष्म रूप वाली हैं।
97. वे वज्रेश्वरी हैं, वामदेवी हैं और आयु की अवस्थाओं से परे हैं; वे सिद्धों की ईश्वरी हैं, सिद्ध विद्या हैं, सिद्धों की माता हैं और यशस्विनी हैं।
98. (डाकिनी रूप में) वे विशुद्धि चक्र में रहती हैं, हल्के लाल रंग की हैं और तीन नेत्रों वाली हैं; खट्वांग आदि उनके अस्त्र हैं और उनका एक ही मुख है।
99. उन्हें खीर प्रिय है, वे त्वचा (धातु) में स्थित हैं और अज्ञानी जीवों को भय देती हैं; अमृता आदि महाशक्तियाँ उन्हें घेरे रहती हैं और वे डाकिनी देवियों की ईश्वरी हैं।
100. (राकिणी रूप में) अनाहत कमल उनका घर है, उनका रंग श्याम है और उनके दो मुख हैं; उनकी दाढ़ें चमकती हैं, वे अक्षमाला आदि धारण करती हैं और रक्त (धातु) में स्थित हैं।
101. कालरात्रि आदि शक्तियों का समूह उन्हें घेरे रहता है और उन्हें घी से भरा भात प्रिय है; वे महावीरों को वर देती हैं और राकिणी माता का स्वरूप हैं।
102. (लाकिनी रूप में) मणिपूर कमल उनका घर है और उनके तीन मुख हैं; वे वज्र आदि अस्त्र धारण करती हैं और डामरी आदि शक्तियाँ उन्हें घेरे रहती हैं।
103. उनका रंग लाल है, वे मांस (धातु) में स्थित हैं और गुड़ वाले अन्न से प्रसन्न होती हैं; वे सभी भक्तों को सुख देती हैं और लाकिनी माता का स्वरूप हैं।
104. (काकिनी रूप में) वे स्वाधिष्ठान कमल में रहती हैं और चार मुखों से मनोहर लगती हैं; वे शूल आदि अस्त्रों से युक्त हैं, पीले रंग की हैं और अत्यन्त गौरवशाली हैं।
105. वे मेद (धातु) में स्थित हैं, उन्हें मधु प्रिय है और बन्दिनी आदि शक्तियाँ उनके साथ हैं; उनका मन दही-भात में रमता है और वे काकिनी का रूप धारण करती हैं।
106. (साकिनी रूप में) वे मूलाधार कमल पर आरूढ़ हैं, पाँच मुखों वाली हैं और अस्थि (धातु) में स्थित हैं; अंकुश आदि उनके अस्त्र हैं और वरदा आदि शक्तियाँ उनकी सेवा करती हैं।
107. उनका मन मूँग-भात में रमता है और वे साकिनी माता का स्वरूप हैं; (हाकिनी रूप में) आज्ञाचक्र का कमल उनका घर है, वे श्वेत वर्ण की हैं और छह मुखों वाली हैं।
108. वे मज्जा (धातु) में स्थित हैं और हंसवती आदि प्रमुख शक्तियाँ उनके साथ हैं; उन्हें हल्दी वाला अन्न ही प्रिय है और वे हाकिनी का रूप धारण करती हैं।
109. (याकिनी रूप में) वे सहस्रदल कमल में स्थित हैं और सभी रंगों से शोभित हैं; वे सभी अस्त्र धारण करती हैं, शुक्र (धातु) में स्थित हैं और उनके मुख सब दिशाओं में हैं।
110. उनका मन सब प्रकार के अन्न से प्रसन्न होता है और वे याकिनी माता का स्वरूप हैं; वे स्वाहा हैं, स्वधा हैं, अमति (अज्ञान) भी हैं, मेधा हैं, श्रुति हैं और सर्वश्रेष्ठ स्मृति हैं।
111. उनकी कीर्ति पवित्र है, वे पुण्य से प्राप्त होती हैं और उनके नाम का श्रवण तथा कीर्तन पुण्य देता है; पुलोमजा (इन्द्राणी) उनकी पूजा करती हैं, वे बन्धन से छुड़ाती हैं और उनके केश घुँघराले हैं।
112. वे विमर्श (आत्म-चेतना) का रूप हैं, विद्या हैं और आकाश आदि से बने जगत की जननी हैं; वे सब रोगों को शान्त करती हैं और सब प्रकार की मृत्यु को रोकती हैं।
113. वे सबसे पहले गिनी जाती हैं, उनका रूप अचिन्त्य है और वे कलियुग के पापों का नाश करती हैं; वे कात्यायनी हैं, काल का नाश करती हैं और कमलनयन (विष्णु) उनकी सेवा करते हैं।
114. उनका मुख ताम्बूल (पान) से भरा है और उनकी आभा अनार के फूल जैसी है; उनकी आँखें हिरनी जैसी हैं, वे मोहिनी हैं, मुख्य हैं, मृड (शिव) की पत्नी मृडानी हैं और मित्र (सूर्य) का रूप हैं।
115. वे सदा तृप्त हैं, भक्तों का खज़ाना हैं, सबका नियमन करती हैं और सम्पूर्ण जगत की ईश्वरी हैं; मैत्री आदि भावनाओं से वे प्राप्त होती हैं और महाप्रलय की साक्षी हैं।
116. वे परा शक्ति हैं, परम निष्ठा हैं और घने प्रज्ञान (शुद्ध ज्ञान) का रूप हैं; वे माध्वी रस के पान से अलसाई हुई हैं, आनन्द में मत्त हैं और मातृका वर्णों (अक्षरों) का रूप हैं।
117. महाकैलास उनका घर है और उनकी भुजाएँ कमल-नाल की तरह कोमल हैं; वे पूजनीय हैं, दया की मूर्ति हैं और महान साम्राज्य से शोभित हैं।
118. वे आत्मविद्या हैं, महाविद्या हैं, श्रीविद्या हैं और कामदेव उनकी सेवा करते हैं; वे सोलह अक्षरों वाली श्रीविद्या हैं, तीन कूटों वाली हैं और कामकोटि (कामाक्षी) हैं।
119. करोड़ों लक्ष्मियाँ उनके कटाक्ष की दासी बनकर उनकी सेवा करती हैं; वे सिर (सहस्रार) में चन्द्रमा जैसी और ललाट में इन्द्रधनुष जैसी आभा के साथ स्थित हैं।
120. हृदय में वे सूर्य की तरह चमकती हैं और त्रिकोण के भीतर दीपक की तरह जलती हैं; वे दक्ष की पुत्री दाक्षायणी हैं, दैत्यों का नाश करती हैं और दक्ष के यज्ञ का विनाश करने वाली हैं।
121. उनकी बड़ी-बड़ी आँखें हल्की चंचल हैं और मन्द मुस्कान से उनका मुख चमकता है; वे गुरु की मूर्ति हैं, गुणों की निधि हैं, गौ माता हैं और गुह (कार्तिकेय) की जन्मभूमि हैं।
122. वे देवताओं की ईश्वरी हैं, दण्डनीति (न्याय-शासन) में स्थित हैं और दहराकाश (हृदय के सूक्ष्म आकाश) का रूप हैं; प्रतिपदा से पूर्णिमा तक की तिथियों का मण्डल उनकी पूजा करता है।
123. वे कलाओं की आत्मा हैं, कलाओं की स्वामिनी हैं और काव्य-चर्चा से आनन्दित होती हैं; चँवर लिए लक्ष्मी और सरस्वती उनके बाएँ और दाएँ सेवा करती हैं।
124. वे आदिशक्ति हैं, अमेय हैं, सबकी आत्मा हैं, परम हैं और उनका रूप पवित्र करने वाला है; वे अनेक करोड़ ब्रह्माण्डों की जननी हैं और उनका शरीर दिव्य है।
125. वे क्लीं बीजमन्त्र का स्वरूप हैं, एकमात्र हैं, गुह्य हैं और कैवल्य पद देती हैं; वे त्रिपुरा हैं, तीनों लोकों द्वारा वन्दित हैं, त्रिमूर्ति हैं और देवताओं की ईश्वरी हैं।
126. वे तीन अक्षरों वाली हैं, दिव्य सुगन्ध से भरी हैं और सिन्दूर के तिलक से सजी हैं; वे उमा हैं, पर्वतराज हिमालय की पुत्री हैं, गौरी हैं और गन्धर्व उनकी सेवा करते हैं।
127. सारा विश्व उनके गर्भ में है, वे स्वर्णगर्भा हैं, दुष्टों को वर नहीं देतीं और वाणी की अधीश्वरी हैं; वे ध्यान से प्राप्त होती हैं, उन्हें सीमा में नहीं बाँधा जा सकता, वे ज्ञान देती हैं और ज्ञान ही उनका शरीर है।
128. सारे वेदान्त से वे जानी जाती हैं और सत्य तथा आनन्द उनका स्वरूप है; लोपामुद्रा उनकी पूजा करती हैं और उन्होंने खेल-खेल में ब्रह्माण्डों के मण्डल रच दिए हैं।
129. वे आँखों से नहीं दिखतीं, उनके लिए देखने योग्य कुछ अलग नहीं है, वे जानने वाली हैं और जानने योग्य विषय से परे हैं; वे योगिनी हैं, योग देती हैं, योग्य हैं, योग का आनन्द हैं और युगों को धारण करती हैं।
130. वे इच्छाशक्ति, ज्ञानशक्ति और क्रियाशक्ति का स्वरूप हैं; वे सबका आधार हैं, दृढ़ता से स्थित हैं और सत् तथा असत् दोनों रूप धारण करती हैं।
131. वे आठ मूर्तियों वाली हैं, अविद्या को जीतती हैं और लोक-जीवन की यात्रा की व्यवस्था करती हैं; वे अकेली हैं, विराट रूपा हैं, अद्वैत हैं और द्वैत से रहित हैं।
132. वे अन्न और धन देती हैं, सबसे प्राचीन हैं और ब्रह्म तथा आत्मा की एकता का स्वरूप हैं; वे बृहती हैं, ब्राह्मणी हैं, ब्राह्मी हैं, ब्रह्म का आनन्द हैं और उन्हें बलि (भेंट) प्रिय है।
133. वे भाषा का रूप हैं, उनकी सेना विशाल है और वे होने और न होने दोनों से परे हैं; वे सुख से आराधित होती हैं, शुभ करती हैं, शोभायमान हैं, सुलभ हैं और सबकी गति हैं।
134. वे राजराजेश्वरी हैं, राज्य देती हैं और राज्य उन्हें प्रिय है; उनकी कृपा शोभायमान है और वे अपने आश्रितों को राजसिंहासन पर बिठाती हैं।
135. वे राज्यलक्ष्मी हैं, खज़ाने की स्वामिनी हैं और चतुरंगिणी सेना की ईश्वरी हैं; वे साम्राज्य देती हैं, सत्य की प्रतिज्ञा वाली हैं और समुद्र उनकी करधनी है।
136. वे दीक्षा देने वाली हैं, दैत्यों को शान्त करती हैं और सब लोकों को वश में रखती हैं; वे सब इच्छित फल देती हैं, सावित्री हैं और सत्-चित्-आनन्द का रूप हैं।
137. देश और काल उन्हें सीमित नहीं कर सकते, वे सर्वत्र हैं और सबको मोहित करती हैं; वे सरस्वती हैं, शास्त्रमयी हैं, गुह की माता हैं और उनका रूप गुह्य है।
138. वे सब उपाधियों से मुक्त हैं और सदाशिव की पतिव्रता पत्नी हैं; वे गुरु-परम्पराओं की ईश्वरी हैं, साध्वी हैं और गुरुमण्डल का रूप हैं।
139. वे कुल से परे हैं, भग (ऐश्वर्य) रूप में आराधित हैं, माया हैं, मधुमती हैं और पृथ्वी हैं; वे गणों की माता हैं, गुह्यक उनकी आराधना करते हैं, उनके अंग कोमल हैं और उन्हें गुरु प्रिय हैं।
140. वे स्वतन्त्र हैं, सभी तन्त्रों की ईश्वरी हैं और दक्षिणामूर्ति का रूप हैं; सनक आदि ऋषि उनकी आराधना करते हैं और वे शिव का ज्ञान देती हैं।
141. वे चेतना की कला हैं, आनन्द की कली हैं, प्रेम का रूप हैं और प्रिय करती हैं; उन्हें नामों का पाठ प्रिय है, वे नन्दी की विद्या हैं और नटराज की ईश्वरी हैं।
142. मिथ्या जगत का आधार वही हैं, वे मुक्ति देती हैं और मुक्ति का रूप हैं; उन्हें लास्य नृत्य प्रिय है, वे लय करती हैं, लज्जा हैं और रम्भा आदि अप्सराएँ उनकी वन्दना करती हैं।
143. संसार रूपी दावानल पर वे अमृत की वर्षा हैं और पाप रूपी वन के लिए दावानल हैं; दुर्भाग्य रूपी रुई के लिए वे आँधी हैं और बुढ़ापे रूपी अन्धकार के लिए सूर्य की प्रभा हैं।
144. वे सौभाग्य रूपी सागर के लिए चाँदनी हैं और भक्तों के मन रूपी मोरों के लिए घने बादल हैं; रोग रूपी पर्वत के लिए वे वज्र हैं और मृत्यु रूपी लकड़ी के लिए कुल्हाड़ी हैं।
145. वे महेश्वरी हैं, महाकाली हैं, सबको ग्रस लेने वाली हैं और सबका भोग करने वाली हैं; वे अपर्णा हैं, चण्डिका हैं और चण्ड-मुण्ड असुरों का वध करने वाली हैं।
146. वे नश्वर और अविनाशी दोनों की आत्मा हैं, सब लोकों की ईश्वरी हैं और विश्व को धारण करती हैं; वे धर्म, अर्थ और काम देती हैं, सौभाग्यवती हैं, त्र्यम्बका हैं और तीनों गुणों की आत्मा हैं।
147. वे स्वर्ग और मोक्ष देती हैं, शुद्ध हैं और उनका रूप जपा (गुड़हल) के फूल जैसा लाल है; वे ओज से युक्त हैं, कान्ति धारण करती हैं, यज्ञ का रूप हैं और प्रिय व्रतों वाली हैं।
148. उनकी आराधना कठिन है, उन्हें कोई पराजित नहीं कर सकता और उन्हें पाटली के फूल प्रिय हैं; वे महान हैं, मेरु पर्वत पर रहती हैं और उन्हें मन्दार के फूल प्रिय हैं।
149. वीर साधक उनकी आराधना करते हैं, वे विराट रूप हैं, रजोगुण से रहित हैं और उनके मुख सब ओर हैं; वे अन्तरात्मा का रूप हैं, परम आकाश हैं, प्राण देती हैं और प्राण का रूप हैं।
150. मार्तण्ड भैरव उनकी आराधना करते हैं और उन्होंने राज्य का भार मन्त्रिणी देवी को सौंपा है; वे त्रिपुरेशी हैं, उनकी सेना विजयी है, वे तीनों गुणों से परे हैं और परा तथा अपरा दोनों हैं।
151. वे सत्य, ज्ञान और आनन्द का रूप हैं और शिव-शक्ति के समरस भाव में लीन हैं; वे कपर्दिनी हैं, कलाओं की माला हैं, कामधेनु हैं और इच्छानुसार रूप धारण करती हैं।
152. वे कलाओं की निधि हैं, काव्य की कला हैं, रस को जानती हैं और रस का खज़ाना हैं; वे पुष्ट हैं, पुरातन हैं, पूज्य हैं, पुष्कर (कमल) हैं और कमल जैसे नेत्रों वाली हैं।
153. वे परम ज्योति हैं, परम धाम हैं, परम सूक्ष्म अणु हैं और श्रेष्ठ से भी श्रेष्ठ हैं; उनके हाथ में पाश है, वे बन्धन के पाश को काटती हैं और शत्रुओं के मन्त्रों को निष्फल कर देती हैं।
154. वे साकार भी हैं और निराकार भी, नश्वर वस्तुओं से तृप्त नहीं होतीं और मुनियों के मन रूपी सरोवर की हंसिनी हैं; वे सत्य के व्रत वाली हैं, सत्य का रूप हैं, सबके भीतर की नियन्ता हैं और सती हैं।
155. वे ब्रह्माणी हैं, ब्रह्मा की जननी हैं, अनेक रूपों वाली हैं और ज्ञानी उनकी पूजा करते हैं; वे सबको जन्म देती हैं, उनकी आज्ञा प्रचण्ड है, वे सबकी प्रतिष्ठा हैं और प्रकट रूप वाली हैं।
156. वे प्राणों की ईश्वरी हैं, प्राण देती हैं और पचास शक्तिपीठों का रूप हैं; वे किसी बन्धन में नहीं हैं, एकान्त में रहती हैं, वीरों की माता हैं और आकाश को जन्म देती हैं।
157. वे मुक्ति देने वाली मुकुन्दा हैं, मुक्ति का घर हैं और मूल विग्रह का रूप हैं; वे भावों को जानती हैं, संसार रूपी रोग का नाश करती हैं और संसार चक्र को चलाती हैं।
158. वे छन्दों का सार, शास्त्रों का सार और मन्त्रों का सार हैं और उनका उदर पतला है; उनकी कीर्ति उदार है, उनका वैभव असीम है और वे वर्णों (अक्षरों) का रूप हैं।
159. जन्म, मृत्यु और बुढ़ापे से तपे हुए लोगों को वे विश्राम देती हैं; सभी उपनिषद उनकी घोषणा करते हैं और वे शान्ति से भी परे की कला का स्वरूप हैं।
160. वे गम्भीर हैं, आकाश के भीतर स्थित हैं, गौरवशाली हैं और उन्हें संगीत प्रिय है; वे कल्पना से रहित हैं, परम सीमा हैं, पाप से रहित हैं और अपने प्रियतम (शिव) का आधा शरीर हैं।
161. वे कार्य और कारण दोनों से मुक्त हैं और काम-क्रीड़ा की तरंगों में लहराती हैं; उनके कानों में चमकते सोने के कुण्डल हैं और वे लीला के लिए शरीर धारण करती हैं।
162. वे अजन्मा हैं, क्षय से मुक्त हैं, मनोहर हैं और शीघ्र प्रसन्न होती हैं; भीतर की ओर मुड़े साधक उनकी आराधना करते हैं और बाहर भटकने वालों के लिए वे अत्यन्त दुर्लभ हैं।
163. वे तीनों वेद हैं, धर्म-अर्थ-काम का घर हैं, तीनों लोकों में स्थित हैं और त्रिपुरमालिनी हैं; वे रोग से रहित हैं, किसी आलम्बन पर टिकी नहीं हैं, अपनी आत्मा में रमती हैं और अमृत की धारा हैं।
164. संसार के कीचड़ में डूबे लोगों को बाहर निकालने में वे कुशल हैं; उन्हें यज्ञ प्रिय है, वे यज्ञ करने वाली हैं और यजमान का स्वरूप हैं।
165. वे धर्म का आधार हैं, धन की अध्यक्ष हैं और धन-धान्य को बढ़ाती हैं; उन्हें विद्वान प्रिय हैं, वे विद्वान का रूप हैं और विश्व को घुमाती हैं।
166. वे विश्व को ग्रस लेती हैं, मूँगे जैसी आभा वाली हैं, वैष्णवी हैं और विष्णु का रूप हैं; उनका कोई उद्गम नहीं, फिर भी वे सबका उद्गम हैं, वे कूटस्थ (अचल) हैं और कुल का रूप हैं।
167. उन्हें वीरों की सभा प्रिय है, वे वीरा हैं, कर्म से परे हैं और नाद का रूप हैं; वे विज्ञान की अनुभूति हैं, समर्थ हैं, चतुर हैं और बिन्दु उनका आसन है।
168. वे तत्त्वों से परे हैं, तत्त्वमयी हैं और "तत्त्वमसि" (तू वही है) के अर्थ का स्वरूप हैं; उन्हें सामगान प्रिय है, वे सौम्य हैं और सदाशिव की गृहिणी हैं।
169. वे दक्षिण और वाम दोनों मार्गों में स्थित हैं और सब विपत्तियाँ दूर करती हैं; वे अपने आप में स्थित हैं, स्वभाव से मधुर हैं, धीर हैं और धीर पुरुष उनकी पूजा करते हैं।
170. चैतन्य रूपी अर्घ्य से उनकी आराधना होती है और उन्हें चैतन्य रूपी फूल प्रिय हैं; वे सदा उदित हैं, सदा सन्तुष्ट हैं और उगते सूर्य जैसी गुलाबी आभा वाली हैं।
171. दक्षिण और अदक्षिण (विद्वान और साधारण) दोनों उनकी आराधना करते हैं और उनका मुख-कमल मन्द मुस्कान से खिला है; वे कौलिनी हैं, केवल हैं और अमूल्य कैवल्य पद देती हैं।
172. उन्हें स्तोत्र प्रिय हैं, वे स्तुति के योग्य हैं और वेद उनके वैभव की स्तुति करते हैं; वे दृढ़ मन वाली हैं, सम्मानित हैं, महेशी हैं और उनका रूप मंगलमय है।
173. वे विश्व की माता हैं, जगत को धारण करती हैं, उनकी आँखें विशाल हैं और वे वैराग्यमयी हैं; वे प्रगल्भ हैं, परम उदार हैं, परम आनन्दमयी हैं और मनोमयी हैं।
174. आकाश उनके केश हैं, वे विमान में स्थित हैं, वज्र धारण करती हैं और वामकेश्वरी हैं; उन्हें पाँच यज्ञ प्रिय हैं और वे पाँच प्रेतों के मंच पर शयन करती हैं।
175. वे पंचमी हैं, पाँच महाभूतों की ईश्वरी हैं और पाँच संख्या वाले उपचारों से पूजी जाती हैं; वे शाश्वत हैं, उनका ऐश्वर्य शाश्वत है, वे सुख देती हैं और शम्भु को मोहित करती हैं।
176. वे धरा (पृथ्वी) हैं, पर्वत की पुत्री हैं, धन्य हैं, धर्ममयी हैं और धर्म को बढ़ाती हैं; वे लोकों से परे हैं, गुणों से परे हैं, सबसे परे हैं और शान्ति का स्वरूप हैं।
177. उनकी आभा बन्धूक के फूल जैसी है, वे बाला हैं और लीला में आनन्द लेती हैं; वे सदा सुहागिन हैं, सुख देती हैं, सुन्दर वेश से सजी हैं और सौभाग्यवती हैं।
178. सौभाग्यवती स्त्रियों द्वारा की गई पूजा से वे प्रसन्न होती हैं, सब ओर शोभायमान हैं और उनका मन शुद्ध है; बिन्दु में किए तर्पण से वे सन्तुष्ट होती हैं, सबसे पहले जन्मी हैं और त्रिपुराम्बिका हैं।
179. दस मुद्राओं से उनकी आराधना होती है और त्रिपुराश्री उनके वश में हैं; वे ज्ञानमुद्रा हैं, ज्ञान से प्राप्त होती हैं और ज्ञान तथा ज्ञेय दोनों का स्वरूप हैं।
180. वे योनिमुद्रा हैं, तीन खण्डों की ईश्वरी हैं, तीनों गुणों की माता हैं और त्रिकोण में स्थित हैं; वे निष्पाप हैं, उनके चरित्र अद्भुत हैं और वे मनचाहा फल देती हैं।
181. वे गहन अभ्यास से जानी जाती हैं और छहों मार्गों (अध्वाओं) से परे हैं; वे बिना किसी कारण की करुणा की मूर्ति हैं और अज्ञान के अन्धकार में दीपक हैं।
182. बच्चे और ग्वाले तक उन्हें जानते हैं और उनकी आज्ञा का कोई उल्लंघन नहीं कर सकता; श्रीचक्रराज उनका घर है और वे श्रीमत् त्रिपुरसुन्दरी हैं।
183. वे श्रीशिवा हैं, शिव और शक्ति की एकता का रूप हैं, ललिताम्बिका हैं; इस प्रकार श्री ललिता देवी के एक हज़ार नामों का गान किया गया।`,
    englishMeaning: `Dhyana 1. One should meditate on the supreme Mother: her body red as vermilion, three-eyed, the moon gleaming on her ruby crown, smiling, full-bosomed, holding in her hands a jewelled cup brimming with honey and a red lotus, gentle, her red feet resting on a jewelled pot.
Dhyana 2. I contemplate Bhavani as my very Self: rosy-red, her eyes rippling with waves of compassion, holding the noose, the goad, the flower arrows and the bow, surrounded by rays that are the powers beginning with Anima.
Dhyana 3. At the time of japa one should remember the Mother: anointed with kumkum, musk touching her curls, her glance soft with a smile, holding arrows, bow, noose and goad, enchanting all beings, adorned with red garlands, ornaments and robes, shining like the hibiscus flower.
1. She is the Holy Mother, the great Empress, Queen of the glorious throne; born from the fire-altar of pure consciousness, ready to do the work of the gods.
2. She shines like a thousand rising suns and has four arms; she holds the noose that is desire and the goad that is anger, blazing bright.
3. Her bow of sugarcane is the mind and her arrows are the five subtle elements; the whole universe is bathed in the flood of her rosy radiance.
4. Her hair is lovely with champaka, ashoka, punnaga and saugandhika flowers; her crown glitters with rows of kuruvinda gems.
5. Her forehead shines like the moon on the eighth night; the musk mark on her moon-like face looks like the moon's dark spot.
6. Her brows are the arched gateway of Kama's auspicious house, her face; her eyes are like fish darting in the stream of her face's beauty.
7. Her nose is lovely as a fresh champaka bud; her nose ornament outshines the glitter of the stars.
8. Ear ornaments made of kadamba blossoms make her enchanting; the sun and moon have become her pair of earrings.
9. Her cheeks outshine mirrors of ruby; her lips put to shame the beauty of fresh coral and the bimba fruit.
10. Her two rows of teeth gleam like sprouts of pure knowledge; the fragrance of her camphor betel draws in every direction.
11. The sweetness of her speech outdoes Sarasvati's kacchapi vina; Kameshvara's mind is immersed in the flood of her gentle smile.
12. Her chin has a beauty beyond compare; her neck is adorned with the marriage thread tied by Kameshvara.
13. Her arms are lovely with golden armlets and bracelets; she wears a jewelled necklace, a pendant and swaying pearls.
14. Her breasts are gems given in exchange for the jewel of Kameshvara's love; they are the two fruits on the creeper of fine hair rising from the basin of her navel.
15. Her waist is so slender it can be inferred only as the support of that line of hair; the three folds at her waist are like a belt holding it under the weight of her bosom.
16. Her hips shine in cloth dyed deep red as the dawn; she wears a lovely girdle of jewelled bells.
17. The softness and grace of her thighs is known only to Kameshvara; her knees shine like crowns of ruby.
18. Her shins are like Kama's quiver strewn with red indragopa beetles; her ankles are hidden, and the arches of her feet surpass a tortoise's back.
19. The radiance of her toenails covers the darkness of those who bow; the glow of her two feet defeats the lotus.
20. Her lotus feet are adorned with jingling jewelled anklets; she walks slowly like a swan and is a treasure of great beauty.
21. She is wholly rose-red, flawless in every limb and adorned with every ornament; she sits on the lap of Shiva Kameshvara, she is Shivaa the auspicious, and her beloved is devoted to her.
22. She dwells on the central peak of Meru and is queen of the holy city; she lives in the palace of wish-granting gems and sits on a seat formed of the five Brahmas.
23. She dwells in the forest of great lotuses and in the kadamba grove; she lives amid the ocean of nectar, she is Kamakshi and grants every wish.
24. Hosts of gods, sages and attendants praise her glory; she is joined by an army of shaktis ready to slay Bhandasura.
25. She is served by the herd of elephants led by Sampatkari, and surrounded by millions of horses commanded by Ashvarudha.
26. She rides the chariot Chakraraja, equipped with every weapon; she is attended by Mantrini, who rides the chariot Geyachakra.
27. Dandanatha (Varahi), riding the chariot Kirichakra, goes before her; she stands within the wall of fire raised by Jvalamalini.
28. She delights in the valour of the shaktis slaying Bhanda's army, and is eager to watch the might of the Nitya goddesses.
29. She rejoices in the valour of Bala, who slew Bhanda's sons, and is pleased by Mantrini's slaying of Vishanga.
30. She delights in the might of Varahi, who took Vishukra's life; by gazing at Kameshvara's face she brought forth Shri Ganesha.
31. She rejoiced when Mahaganesha shattered the device of obstacles; to every weapon Bhandasura hurled she answered with a rain of counter-weapons.
32. From the nails of her fingers arose Narayana's ten forms; with the fire of the great Pashupata weapon she burned the demon army.
33. With the Kameshvara weapon she burned Bhandasura and his city Shunyaka; Brahma, Vishnu, Indra and the gods praise her glory.
34. She is the life-restoring herb for Kama, burned by the fire of Shiva's eye; her lotus face is the form of the Vagbhava section of the Shrividya mantra.
35. From throat to waist she is the middle section of the mantra; below the waist she is one with the Shakti section.
36. She is the root mantra itself, its three sections forming her body; she delights in the nectar of Kula and guards the secrets of the Kula path.
37. She is the lady of the Kula, dwells within it, is Kaulini and Kulayogini; she is also beyond Kula (Akula), dwells within the Samaya path and is devoted to its inner worship.
38. Her one abode is the Muladhara, and she pierces the knot of Brahma; she rises in the Manipura and pierces the knot of Vishnu.
39. She dwells within the Ajna chakra and pierces the knot of Rudra; reaching the thousand-petalled lotus, she showers streams of nectar.
40. She gleams like a streak of lightning and rests above the six chakras; she is the great power Kundalini, fine as a lotus-stalk fibre.
41. She is Bhavani, reached through meditation, the axe that clears the forest of worldly existence; she loves what is auspicious, is auspiciousness itself, and grants good fortune to her devotees.
42. She loves devotion, is known through devotion, is won over by devotion, and takes away fear; she is Shambhavi, worshipped by Sharada, consort of Sharva, and giver of happiness.
43. She is Shankari, giver of prosperity, the virtuous one, with a face like the autumn moon; slender-waisted, full of peace, needing no support, and free of all stain.
44. She is untouched, pure, eternal, beyond form, and never troubled; beyond the qualities, without parts, tranquil, free of desire, and beyond all disturbance.
45. She is ever free, changeless, beyond the world's expanse, depending on nothing; ever pure, ever awake, faultless, and present everywhere without a break.
46. She has no cause, no blemish, no limiting adjunct, and no lord above her; free of attachment, she churns attachment away; free of pride, she destroys pride.
47. She is free of worry, of ego, and of delusion, and destroys delusion; free of possessiveness, she removes possessiveness; sinless, she destroys sin.
48. She is free of anger and calms anger, free of greed and destroys greed; free of doubt, she dispels doubt; unborn, she ends the cycle of birth and death.
49. She is beyond mental distinctions, unobstructed, without division, and destroys division; imperishable, she crushes death; beyond action, she possesses nothing.
50. She is incomparable, with dark blue-black hair, never declining, never passing away; rare to attain, hard to reach, she is Durga, who destroys sorrow and gives joy.
51. The wicked stay far from her; she puts an end to wrongdoing and is free of every fault; she knows all, her compassion is deep, and none is equal to or greater than her.
52. She is full of all power, wholly auspicious, and grants the good destination; she is the ruler of all, pervades all, and is the form of every mantra.
53. She is the soul of every yantra, the form of every tantra, and Manonmani, the state beyond mind; she is Maheshvari, the great Goddess, Mahalakshmi, beloved of Mrida (Shiva).
54. Her form is vast, she is supremely worthy of worship, and she destroys the gravest sins; she is the great Maya, of great goodness, the great Power, and supreme delight.
55. Great is her enjoyment, her sovereignty, her valour and her strength; great is her wisdom and her attainment, and she is the ruler even of the great masters of yoga.
56. She is the great tantra, the great mantra, the great yantra, seated on a great throne; she is worshipped through the order of the great sacrifice and is honoured by Mahabhairava.
57. She is the witness of Maheshvara's great Tandava dance at the great dissolution; she is the queen of Mahakameshvara and is Mahatripurasundari.
58. She is honoured with the sixty-four offerings and embodies the sixty-four arts; she is served by the great host of sixty-four crore yoginis.
59. She is the vidya worshipped by Manu and the vidya worshipped by the Moon, and dwells at the centre of the lunar orb; her form is lovely, her smile is lovely, and she wears a lovely crescent moon.
60. She is ruler of the moving and unmoving world, and the king of chakras (the Shri Chakra) is her home; she is Parvati, lotus-eyed, glowing like a ruby.
61. She sits on the seat of the five inert forms (Brahma, Vishnu, Rudra, Ishvara, Sadashiva) and is the form of the five Brahmas; she is pure consciousness, supreme bliss, and solid knowledge.
62. She is meditation, meditator and the object of meditation, beyond both merit and demerit; she is the cosmic form, the waking state, the dreamer, and Taijasa, the witness of dream.
63. She is deep sleep and Prajna, its witness; she is Turiya, the fourth state, and beyond all states; she is the creator in the form of Brahma, and the protector in the form of Govinda.
64. She is the destroyer in the form of Rudra and the Ruler who veils; as Sadashiva she bestows grace, ever engaged in the five acts of creation, preservation, destruction, veiling and grace.
65. She dwells at the centre of the solar orb; she is Bhairavi and Bhagamalini; seated on a lotus, she is Bhagavati, sister of Padmanabha (Vishnu).
66. Rows of worlds arise and vanish as her eyes open and close; she has a thousand heads and faces, a thousand eyes and a thousand feet.
67. She is mother of all, from Brahma down to the insect, and ordains the order of social duties and stages of life; the Vedas are the form of her own command, and she gives the fruit of merit and sin.
68. The dust of her lotus feet is the vermilion in the parting of the Vedas' hair; she is the pearl held within the shell of all the scriptures.
69. She grants the four aims of life, is complete, the enjoyer, and Bhuvaneshvari; she is Ambika, without beginning or end, served by Hari, Brahma and Indra.
70. She is Narayani, the form of primal sound, beyond name and form; she is the seed-syllable Hrim, modest, dear to the heart, and beyond what is to be rejected or accepted.
71. She is worshipped by the king of kings, she is the Queen, delightful and lotus-eyed; she gladdens, she delights, she is full of rasa, and her girdle tinkles with little bells.
72. She is Rama (Lakshmi), with a face like the full moon, the form of delight and fond of delight; she protects, destroys demons, is Rama, and is devoted to her beloved.
73. She is the one all long for, the form of Kamakala, fond of kadamba flowers; she is Kalyani, the root of the world, and an ocean of the nectar of compassion.
74. She is full of the arts, sweet of speech, beautiful, and fond of kadambari; she grants boons, has lovely eyes, and is overcome by the rapture of varuni (the wine of bliss).
75. She transcends the universe, is known through the Vedas, and dwells on the Vindhya mountains; she sustains all, is mother of the Vedas, the Maya of Vishnu, and is ever at play.
76. She is the field (the body), ruler of the field, protector of both the field and its knower; she is free from decay and growth and is worshipped by the guardians of the field.
77. She is victorious, pure, worthy of praise, and tender towards those who bow to her; she is Vagvadini, goddess of speech, Vamakeshi, and dwells in the orb of fire.
78. She is the wish-fulfilling creeper for her devotees and frees bound souls from their fetters; she destroys all false creeds and sets right conduct in motion.
79. To those scorched by the fire of the three afflictions she is moonlight bringing cool joy; she is ever young, worshipped by ascetics, slender-waisted, and dispels darkness.
80. She is pure consciousness, the true meaning pointed to by the word "That", the form of undivided awareness; the whole bliss of Brahma and the gods is but a drop of her own bliss.
81. She is Para, the highest level of speech, the inward-turned consciousness, Pashyanti, and the supreme deity; she is Madhyama and Vaikhari speech, and the swan gliding on the lake of her devotees' minds.
82. She is the very life-breath of Kameshvara, mindful of every good deed, worshipped by Kama; she is full of the essence of love, victorious, and dwells at the Jalandhara seat.
83. The Odyana seat is her home and she dwells in the orb of the bindu; she is worshipped through the secret inner rite and is gratified by secret offerings.
84. She is quick to bless, the witness of the universe, with no witness over her; she is attended by the six limb-deities and is full of the six divine excellences.
85. She is ever moist with compassion, peerless, and gives the joy of liberation; she is the form of the sixteen Nitya goddesses and forms half the body of Shrikantha (Shiva).
86. She is radiant, radiance itself, renowned, and the supreme Ruler; she is primordial Nature, unmanifest, and the form of both the manifest and the unmanifest.
87. She pervades all, takes countless forms, and is the form of both knowledge and ignorance; she is the moonlight that makes the lilies of Mahakameshvara's eyes bloom.
88. She is a stream of sunbeams that pierces the darkness in her devotees' hearts; she is Shivaduti, who sent Shiva as her messenger, worshipped by Shiva, the form of Shiva, and the maker of good.
89. She is beloved of Shiva and devoted to Shiva, cherished and worshipped by the good; she is immeasurable, self-luminous, and beyond the reach of mind and speech.
90. She is the power of consciousness, the form of awareness, the power of matter, and the self of matter too; she is Gayatri, the vyahritis, Sandhya, and is worshipped by the twice-born.
91. The principles of existence are her seat, she is made of them, and she dwells within the five sheaths; her glory is boundless, her youth eternal, and she glows with rapture.
92. Her reddened eyes roll with rapture and her cheeks are flushed pink; her limbs are anointed with sandal paste, and she loves champaka flowers.
93. She is skilful, of gentle form, Kurukulla, and ruler of the Kula; the Kula-kunda is her abode, and she is served by those devoted to the Kaula path.
94. She is mother of Kumara and Ganesha; she is contentment, nourishment, understanding and steadfastness; she is peace, well-being, radiance, joy, and the destroyer of obstacles.
95. She is full of splendour, three-eyed, with restless eyes, taking any form she wills; she is Malini, Hamsini, the Mother, dwelling on the Malaya mountain.
96. She has a lovely face, is like a lotus, with lovely brows, radiant, the leader of the gods; she is consort of Kalakantha (Shiva), full of lustre, the one who stirs, and subtle in form.
97. She is Vajreshvari, Vamadevi, beyond the stages of age; she is ruler of the perfected ones, the perfected knowledge, mother of the siddhas, and full of glory.
98. (As Dakini) she dwells in the Vishuddhi chakra, rosy in colour and three-eyed; she bears the khatvanga and other weapons and has a single face.
99. She loves sweet rice pudding, presides over the skin, and strikes fear into the unawakened; she is surrounded by Amrita and the other great powers, and is ruler of the Dakinis.
100. (As Rakini) the Anahata lotus is her home; she is dark in hue, with two faces, gleaming tusks, holding a rosary and more, and presides over the blood.
101. She is surrounded by Kalaratri and the host of powers, and loves rice rich with ghee; she grants boons to great heroes and is Mother Rakini.
102. (As Lakini) the Manipura lotus is her home and she has three faces; she bears the thunderbolt and other weapons and is surrounded by Damari and the other powers.
103. She is red in colour, presides over the flesh, and is pleased by rice cooked with jaggery; she gives happiness to all devotees and is Mother Lakini.
104. (As Kakini) she dwells in the Svadhishthana lotus, charming with four faces; she bears the trident and other weapons, is yellow in hue, and supremely proud.
105. She presides over the fat, loves honey, and is accompanied by Bandini and the other powers; her heart delights in curd rice, and she takes the form of Kakini.
106. (As Sakini) she is seated on the Muladhara lotus, five-faced, presiding over the bones; she bears the goad and other weapons and is served by Varada and the other powers.
107. Her mind delights in rice with mung beans, and she is Mother Sakini; (as Hakini) the Ajna lotus is her home, and she is white in colour with six faces.
108. She presides over the marrow and is accompanied by Hamsavati and the other chief powers; she relishes only turmeric rice and takes the form of Hakini.
109. (As Yakini) she rests in the thousand-petalled lotus, adorned with every colour; she bears all weapons, presides over the vital seed, and faces every direction.
110. Her mind is pleased by every kind of food, and she is Mother Yakini; she is Svaha, Svadha, she is even unknowing, she is intelligence, the Veda, and the unsurpassed Smriti.
111. Her fame is holy, she is won through merit, and hearing and singing of her brings merit; Pulomaja (Indrani) worships her; she frees from bondage, and her hair falls in curls.
112. She is the form of self-awareness (vimarsha), she is knowledge, and the mother of the world that unfolds from space; she heals every disease and wards off every kind of death.
113. She is counted first of all, her form is beyond thought, and she destroys the sins of the Kali age; she is Katyayani, slayer of Time, served by the lotus-eyed Vishnu.
114. Her mouth is filled with betel and she glows like a pomegranate flower; she is doe-eyed, enchanting, foremost, Mridani (consort of Shiva), and the form of the sun.
115. She is ever content, the treasure of her devotees, the controller and ruler of all; she is reached through friendliness and the other noble attitudes, and witnesses the great dissolution.
116. She is the supreme Power, the final goal, and the form of solid wisdom; languid from drinking the sweet madhvi, she is rapt in bliss and is the form of the letters of the alphabet.
117. Great Kailasa is her home and her arms are soft as lotus stalks; she is worthy of honour, the embodiment of mercy, and resplendent with a great empire.
118. She is knowledge of the Self, the great knowledge, Shri Vidya, served by Kama; she is the sixteen-syllable Shri Vidya, the three-peaked mantra, and Kamakotika.
119. Crores of Lakshmis serve her, becoming handmaids of her glance; she rests in the crown of the head shining like the moon, and on the forehead with the glow of a rainbow.
120. In the heart she shines like the sun, a lamp within the triangle; she is Dakshayani, daughter of Daksha, slayer of demons, and destroyer of Daksha's sacrifice.
121. Her long eyes move gently and her face glows with a soft smile; she is the form of the Guru, a treasury of virtues, Mother Cow, and the birthplace of Guha (Kartikeya).
122. She is ruler of the gods, abides in the rule of justice, and is the subtle space within the heart; she is worshipped by the circle of lunar days from the first to the full moon.
123. She is the soul of the arts, their mistress, and delights in poetry; Lakshmi and Sarasvati attend her on the left and right, holding fly-whisks.
124. She is the primal Power, immeasurable, the Self, supreme, of purifying form; she is mother of countless crores of universes, with a divine body.
125. She is the seed-syllable Klim, the one alone, the secret, giver of final liberation; she is Tripura, revered by the three worlds, the Trinity, and ruler of the gods.
126. She is the three-syllabled one, rich with divine fragrance, adorned with a vermilion mark; she is Uma, daughter of the king of mountains, Gauri, served by the Gandharvas.
127. The universe lies in her womb; she is the golden womb, withholds boons from the wicked, and rules over speech; reached through meditation, she cannot be bounded; she gives knowledge, and knowledge is her body.
128. She is known through all of Vedanta, and truth and bliss are her nature; Lopamudra worships her, and in play she has fashioned the circles of the universes.
129. She is unseen, with nothing apart from her to be seen; she is the knower, beyond any object of knowing; she is the yogini, giver of yoga, worthy, the bliss of yoga, and the upholder of the ages.
130. She is the power of will, the power of knowledge and the power of action; she is the support of all, firmly established, and takes the forms of both being and non-being.
131. She has eight forms, conquers ignorance, and orders the journey of the world; she is alone, vast in form, non-dual, and free of all duality.
132. She gives food and wealth, is the most ancient, and is the oneness of Brahman and the Self; she is Brihati, Brahmani, Brahmi, the bliss of Brahman, and fond of offerings.
133. She is the form of language, has a vast army, and is beyond both being and non-being; she is easily worshipped, does good, is radiant, easy to reach, and the refuge of all.
134. She is the Queen of the king of kings, gives kingdoms, and holds them dear; her grace shines, and she seats those who take refuge in her on royal thrones.
135. She is the fortune of the kingdom, mistress of the treasury, and ruler of the fourfold army; she grants empire, keeps her word, and has the ocean for her girdle.
136. She initiates, subdues the demons, and holds all worlds under her sway; she grants every aim, is Savitri, and is the form of being, consciousness and bliss.
137. Space and time cannot limit her; she is everywhere and enchants all; she is Sarasvati, made of the scriptures, mother of Guha, and secret in form.
138. She is free of every limiting adjunct and is the faithful wife of Sadashiva; she is ruler of the traditions, virtuous, and the form of the circle of gurus.
139. She transcends the Kula, is worshipped as divine splendour, is Maya, Madhumati, and the Earth; she is mother of the ganas, worshipped by the Guhyakas, tender-limbed, and dear to the Guru.
140. She is free, ruler of all tantras, and the form of Dakshinamurti; Sanaka and the sages worship her, and she bestows the knowledge of Shiva.
141. She is the spark of consciousness, the bud of bliss, the form of love, and does what is dear; she delights in the recitation of her names, is the vidya of Nandi, and the queen of the Lord of dance.
142. She is the ground on which the illusory world rests, gives liberation and is liberation itself; she loves the graceful lasya dance, brings dissolution, is modesty, and is revered by Rambha and the celestial dancers.
143. She is a rain of nectar on the forest fire of worldly life, and a forest fire to the jungle of sin; a gale to the cotton-fluff of misfortune, and sunlight to the darkness of old age.
144. She is moonlight to the ocean of good fortune, and the dense rain-cloud to the peacocks of her devotees' hearts; a thunderbolt to the mountain of disease, and an axe to the timber of death.
145. She is the great Ruler, Mahakali, the great devourer, who consumes all; she is Aparna, Chandika, slayer of the demons Chanda and Munda.
146. She is the self of both the perishable and the imperishable, ruler of all worlds, upholder of the universe; she grants duty, wealth and pleasure, is blessed, three-eyed, and the essence of the three qualities.
147. She grants heaven and liberation, is pure, and her form is red like the hibiscus flower; she is full of vigour, radiant, the form of sacrifice, and fond of sacred vows.
148. She is hard to worship, impossible to overcome, and fond of patali flowers; she is great, dwells on Mount Meru, and loves mandara blossoms.
149. She is worshipped by the heroic, is the cosmic form, free of passion, facing every direction; she is the inner Self, the supreme space, giver of life-breath and life-breath itself.
150. She is worshipped by Martanda Bhairava, and has entrusted the burden of rule to the goddess Mantrini; she is Tripureshi, whose army conquers, beyond the three qualities, both the highest and the lower.
151. She is the form of truth, knowledge and bliss, absorbed in the oneness of Shiva and Shakti; she is Kapardini, a garland of the arts, the wish-granting cow, taking any form at will.
152. She is the treasury of the arts, the art of poetry, a knower of rasa and a storehouse of it; she is full, ancient, worshipful, the lotus, and lotus-eyed.
153. She is the supreme light, the supreme abode, the subtlest atom, higher than the highest; she holds the noose, cuts the noose of bondage, and breaks the spells of enemies.
154. She has form and is formless, is not satisfied by passing things, and is the swan on the lake of sages' minds; she is true to her vow, truth itself, the inner ruler of all, and Sati.
155. She is Brahmani, mother of Brahma, of many forms, worshipped by the wise; she brings all to birth, her command is fierce, she is the foundation of all, and manifest in form.
156. She is ruler of the life-breaths, giver of life, and the form of the fifty sacred seats; she is unfettered, dwells in solitude, is mother of heroes, and gives birth to space.
157. She is Mukunda, giver of freedom, the home of liberation, the form of the root deity; she knows every feeling, cures the disease of worldly existence, and turns the wheel of the world.
158. She is the essence of the metres, of the scriptures and of the mantras, slender-waisted; her fame is noble, her splendour unbounded, and she is the form of the letters.
159. She gives rest to those burned by birth, death and old age; all the Upanishads proclaim her, and she is the phase that lies beyond even peace.
160. She is profound, dwells within the sky, is proud, and loves music; she is free of imagining, the final limit, untouched by sin, and half the body of her beloved.
161. She is free of both effect and cause, rippling with the waves of love's play; she wears gleaming golden earrings and takes a body for the sake of play.
162. She is unborn, free from decay, charming, and quick to bless; those who turn inward worship her, while she is very hard to find for those who look outward.
163. She is the three Vedas, the home of the three aims of life, present in the three worlds, Tripuramalini; free of disease, without support, delighting in her own Self, a stream of nectar.
164. She is skilled at lifting out those sunk in the mire of worldly life; she loves sacrifice, performs it, and is the form of the one who offers it.
165. She is the foundation of dharma, overseer of wealth, and increases riches and grain; she loves the learned, takes the form of the learned, and sets the universe whirling.
166. She swallows the universe, glows like coral, is Vaishnavi and the form of Vishnu; without origin, she is the source of all; she is changeless, and the form of the Kula.
167. She loves the assembly of heroes, is heroic, beyond action, the form of sound; she is the experience of true knowledge, capable, wise, and seated on the bindu.
168. She transcends the principles yet is made of them, and is the meaning of "That thou art"; she loves the chanting of the Sama Veda, is gentle, and is the householder-wife of Sadashiva.
169. She abides in both the right-hand and left-hand paths and wards off every calamity; she rests in herself, is sweet by nature, steadfast, and worshipped by the steadfast.
170. She is worshipped with the offering of awareness, and loves the flower of awareness; she is ever risen, ever content, rosy like the young morning sun.
171. She is worshipped by the learned and the simple alike, her lotus face blooming with a gentle smile; she is Kaulini, the one alone, and grants the priceless state of liberation.
172. She loves hymns, is worthy of praise, and the Vedas sing her glory; she is high-minded, honoured, the great Ruler, and auspicious in form.
173. She is mother of the universe, sustainer of the world, wide-eyed, and free of attachment; she is bold, supremely generous, supremely joyful, and made of mind.
174. The sky is her hair; she rides a celestial car, bears the thunderbolt, and is Vamakeshvari; she loves the five daily sacrifices and reclines on the couch formed by the five inert forms.
175. She is Panchami, ruler of the five elements, worshipped with the fivefold offerings; she is eternal, her sovereignty eternal; she gives happiness and enchants Shambhu.
176. She is the Earth, daughter of the mountain, blessed, righteous, and she increases dharma; she is beyond the worlds, beyond the qualities, beyond all, and peace itself.
177. She glows like the bandhuka flower; she is Bala, the young girl, who delights in play; she is ever-auspicious, gives happiness, is richly adorned, and a blessed wife.
178. She is pleased by the worship of married women, radiant on every side, pure of mind; she is satisfied by offerings to the bindu, the first-born, and Tripurambika.
179. She is worshipped with the ten mudras, and Tripurashri is under her sway; she is the gesture of knowledge, reached by knowledge, and is both knowledge and what is known.
180. She is the Yoni mudra, ruler of the three sections, mother of the three qualities, dwelling in the triangle; she is sinless, her deeds are wondrous, and she grants what is desired.
181. She is known through intense practice and lies beyond the six paths; she is the embodiment of compassion that needs no reason, and a lamp in the darkness of ignorance.
182. She is known to all, down to children and cowherds, and none can transgress her command; the Shri Chakra is her home, and she is the glorious Tripurasundari.
183. She is the auspicious Shiva, the form of the union of Shiva and Shakti, Mother Lalita; thus have the thousand names of the goddess Shri Lalita been sung.`,
    significance: 'In Shakta theology and Srividya tradition, the Lalita Sahasranama is regarded as the ultimate hymn of the Divine Mother. Unlike other stotras composed by human sages, it was authored by the divine Vagdevatas under the direct gaze of Sri Lalita Tripurasundari at the Sri Yantra. Reciting its 1,000 names awakens the Kundalini Shakti through the six chakras, cleanses subconscious karmic impressions, dissolves planetary grief, and nurtures pure devotion and unshakeable inner peace.',
    significanceHi: 'शाक्त दर्शन और श्रीविद्या साधना में ललिता सहस्रनाम का स्थान सर्वोपरि है। यह एकमात्र ऐसा सहस्रनाम है जिसकी रचना स्वयं श्रीललिता महात्रिपुरसुन्दरी के आदेश से अष्ट वाग्देवताओं द्वारा की गई थी। इसके पाठ से षट्चक्रों में कुण्डलिनी शक्ति का जागरण, नकारात्मक मानसिक संस्कारों का शमन और आन्तरिक आनन्द की अनुभूति होती है। शुक्रवार, पूर्णिमा और नवरात्र में इसका पाठ विशेष फलदायी माना गया है।',
    faqs: [
      {
        question: 'What is the origin and scriptural source of the Lalita Sahasranama?',
        answer: 'The Lalita Sahasranama is found in the Uttara Khanda of the Brahmanda Purana. It forms part of the dialogue between Lord Hayagriva and Sage Agastya. It was composed by the eight Vagdevatas (Vashini, Kameshwari, Modini, Vimala, Aruna, Jayini, Sarveshwari, and Kaulini) at the direct command of Goddess Lalita.',
      },
      {
        question: 'What do the four implements held by Goddess Lalita symbolize in Srividya?',
        answer: 'The four implements are deeply symbolic: the sugarcane bow (Ikshu-kodanda) represents the human mind (Manas); the five flower arrows (Pushpa-banas) represent the five subtle senses or perceptions (Tanmatras: sound, touch, sight, taste, smell); the noose (Pasha) represents divine attachment or love (Raga); and the goad (Ankusha) represents wrath against evil and intellectual discernment (Krodha / Viveka).',
      },
      {
        question: 'On what occasions and days is reciting the Lalita Sahasranama especially recommended?',
        answer: 'It is traditionally chanted on Shukravara (Fridays), Purnima (Full Moon nights), all nine days of Sharad and Chaitra Navaratri, Sankranti days, and Janma Nakshatra (birth stars). In South Indian and temple traditions, Friday evening Sahasranama archana with kumkuma is an enduring sacred practice.',
      },
    ],
  },
  {
    id: 'baglamukhi-mula-mantra',
    slug: 'baglamukhi-mula-mantra',
    title: 'Baglamukhi Mula Mantra',
    titleHi: 'बगलामुखी मूल मन्त्र',
    sanskrit: `॥ मूलमन्त्रः ॥
ॐ ह्लीं बगलामुखि सर्वदुष्टानां वाचं मुखं पदं स्तम्भय जिह्वां कीलय बुद्धिं विनाशय ह्लीं ॐ स्वाहा ॥

॥ ध्यानम् ॥
सौवर्णासनसंस्थिता त्रिनयनां पीतांशुकोल्लासिनीं
हेमाभाङ्गरुचिं शशाङ्कमुकुटां सच्चम्पकस्रग्युताम् ।
हस्तैर्मुद्गरपाशवज्ररसनाः सम्बिभ्रतीं भूषणै-
र्व्याप्ताङ्गीं बगलामुखीं त्रिजगतां संस्तम्भिनीं चिन्तयेत् ॥`,
    transliteration: `|| mūlamantraḥ ||
oṃ hlīṃ bagalāmukhi sarvaduṣṭānāṃ vācaṃ mukhaṃ padaṃ stambhaya jihvāṃ kīlaya buddhiṃ vināśaya hlīṃ oṃ svāhā ||

|| dhyānam ||
sauvarṇāsanasaṃsthitā trinayanāṃ pītāṃśukollāsinīṃ
hemābhāṅgaruciṃ śaśāṅkamukuṭāṃ saccampakasragyutām |
hastairmudgarapāśavajrarasanāḥ sambibhratīṃ bhūṣaṇair-
vyāptāṅgīṃ bagalāmukhīṃ trijagatāṃ saṃstambhinīṃ cintayet ||`,
    category: 'stotra',
    categoryLabel: 'Tantric Mahavidya Mantra',
    categoryLabelHi: 'तान्त्रिक महाविद्या मन्त्र',
    rishi: 'नारद (Sage Narada)',
    devata: 'बगलामुखी (Bagalamukhi, the yellow-clad Goddess who stills)',
    chhandas: 'बृहती (Bṛhatī)',
    source: 'Mantramahodadhi of Mahidhara; Narada Purana',
    sourceCoordinates: 'Mantramahodadhi 10.1–6; Narada Purana, Purvabhaga, Adhyaya 86 (vv. 83–89 on Dharma Granth)',
    sourceHref: '/scripture/naradapuran/chapter/85/',
    wordMeanings: [
      { sanskrit: 'ॐ ह्लीं', iast: 'oṃ hlīṃ', hindi: 'प्रणव और भगवती बगलामुखी का बीज', english: 'The pranava and the seed syllable (bija) of Bagalamukhi' },
      { sanskrit: 'बगलामुखि', iast: 'bagalāmukhi', hindi: 'हे बगलामुखी! (सम्बोधन)', english: 'O Bagalamukhi (addressing the Goddess)' },
      { sanskrit: 'सर्वदुष्टानाम्', iast: 'sarvaduṣṭānām', hindi: 'सभी दुष्टों (अनिष्ट करने वालों) की', english: 'Of all the wicked, all who intend harm' },
      { sanskrit: 'वाचं मुखं पदम्', iast: 'vācaṃ mukhaṃ padam', hindi: 'वाणी, मुख और पद (गति) को', english: 'Their speech, their mouth and their steps' },
      { sanskrit: 'स्तम्भय', iast: 'stambhaya', hindi: 'स्तम्भित करो, रोक दो', english: 'Bring to a standstill' },
      { sanskrit: 'जिह्वां कीलय', iast: 'jihvāṃ kīlaya', hindi: 'जिह्वा को कीलित करो, बाँध दो', english: 'Pin down their tongue' },
      { sanskrit: 'बुद्धिं विनाशय', iast: 'buddhiṃ vināśaya', hindi: 'बुद्धि का नाश करो', english: 'Undo their intellect, the mind that plans the harm' },
      { sanskrit: 'ह्लीं ॐ स्वाहा', iast: 'hlīṃ oṃ svāhā', hindi: 'बीज, प्रणव और समर्पण का शब्द स्वाहा, जिनसे मन्त्र पूरा होता है', english: 'The bija, the pranava and svaha, the word of offering, which close the mantra' },
      { sanskrit: 'सौवर्णासनसंस्थिता', iast: 'sauvarṇāsanasaṃsthitā', hindi: 'स्वर्ण के आसन पर विराजमान', english: 'Seated on a golden throne' },
      { sanskrit: 'त्रिनयनाम्', iast: 'trinayanām', hindi: 'तीन नेत्रों वाली', english: 'Three-eyed' },
      { sanskrit: 'पीतांशुकोल्लासिनीम्', iast: 'pītāṃśukollāsinīm', hindi: 'पीले वस्त्रों से शोभायमान', english: 'Shining in yellow garments' },
      { sanskrit: 'हेमाभाङ्गरुचिम्', iast: 'hemābhāṅgarucim', hindi: 'जिनके अंगों की कान्ति स्वर्ण जैसी है', english: 'Her limbs glowing like gold' },
      { sanskrit: 'शशाङ्कमुकुटाम्', iast: 'śaśāṅkamukuṭām', hindi: 'जिनके मुकुट में चन्द्रमा है', english: 'Crowned with the moon' },
      { sanskrit: 'सच्चम्पकस्रग्युताम्', iast: 'saccampakasragyutām', hindi: 'सुन्दर चम्पा के फूलों की माला धारण किए', english: 'Wearing a garland of fine champaka flowers' },
      { sanskrit: 'मुद्गरपाशवज्ररसनाः', iast: 'mudgarapāśavajrarasanāḥ', hindi: 'मुद्गर, पाश, वज्र और जिह्वा (परम्परा में शत्रु की जिह्वा मानी जाती है)', english: 'Club, noose, thunderbolt and a tongue (traditionally understood as the adversary\'s)' },
      { sanskrit: 'त्रिजगतां संस्तम्भिनीम्', iast: 'trijagatāṃ saṃstambhinīm', hindi: 'तीनों लोकों को स्तम्भित करने वाली', english: 'She who stills the three worlds' },
      { sanskrit: 'चिन्तयेत्', iast: 'cintayet', hindi: 'ध्यान करना चाहिए', english: 'One should meditate on her' },
    ],
    hindiMeaning: `मूल मन्त्र: ॐ ह्लीं। हे बगलामुखी! सभी दुष्टों की वाणी, मुख और पद (गति) को स्तम्भित करो, उनकी जिह्वा को कीलित करो, उनकी बुद्धि का नाश करो। ह्लीं ॐ स्वाहा।
ध्यान: जो स्वर्ण के आसन पर विराजमान हैं, जिनके तीन नेत्र हैं, जो पीले वस्त्रों से शोभित हैं, जिनके अंगों की कान्ति स्वर्ण जैसी है, जिनके मुकुट में चन्द्रमा है, जो सुन्दर चम्पा के फूलों की माला पहने हैं, जो अपने हाथों में मुद्गर, पाश, वज्र और जिह्वा धारण करती हैं और जिनके अंग आभूषणों से भरे हैं, तीनों लोकों को स्तम्भित करने वाली उन बगलामुखी का ध्यान करना चाहिए।`,
    englishMeaning: `Mula mantra: Om. Hlim. O Bagalamukhi, bring to a standstill the speech, the mouth and the steps of all the wicked; pin down their tongue; undo their intellect. Hlim. Om. Svaha.
Dhyana: One should meditate on Bagalamukhi, who stills the three worlds: seated on a golden throne, three-eyed, shining in yellow garments, her limbs glowing like gold, crowned with the moon, wearing a garland of fine champaka flowers, holding in her hands a club, a noose, a thunderbolt and a tongue, her limbs covered with ornaments.`,
    significance: 'Bagalamukhi is one of the ten Mahavidyas, worshipped as the Goddess of stambhana, the power that brings things to a standstill. Her 36-syllable mula mantra is set out in two classical texts that agree closely. The 16th-century Mantramahodadhi of Mahidhara (10.1–6) spells it out in coded letters, names Narada as its rishi, Brihati as its metre and Bagalamukhi as its deity, and gives the dhyana shown here. The Narada Purana (Purvabhaga, Adhyaya 86) has Sanatkumara teach the same mantra to Narada, with the same rishi, metre and deity, and introduces it as another form of Lakshmi. Both texts prescribe one lakh repetitions after meditating on her golden, yellow-clad form, followed by ten thousand oblations of champaka flowers, and both ask the worshipper to wear yellow, offer yellow flowers and count the japa on a mala of turmeric. The mantra asks her to still the speech, mouth and steps of all who intend harm and to undo the intent behind it. In practice today it is widely recited for protection from slander, hostile disputes and enemies.',
    significanceHi: 'भगवती बगलामुखी दस महाविद्याओं में से एक हैं और स्तम्भन, अर्थात् हर अनिष्ट को रोक देने वाली शक्ति, की देवी के रूप में पूजी जाती हैं। उनका छत्तीस अक्षरों का मूल मन्त्र दो शास्त्रीय ग्रन्थों में मिलता है, जो आपस में लगभग पूरी तरह मेल खाते हैं। महीधर के सोलहवीं शताब्दी के ग्रन्थ मन्त्रमहोदधि (10.1–6) में यह मन्त्र सांकेतिक वर्णों में दिया गया है; वहाँ इसके ऋषि नारद, छन्द बृहती और देवता बगलामुखी बताए गए हैं, और यहाँ दिया गया ध्यान भी वहीं से है। नारद पुराण (पूर्वभाग, अध्याय 86) में सनत्कुमार यही मन्त्र इन्हीं ऋषि, छन्द और देवता के साथ नारद को बताते हैं और इसे लक्ष्मी का एक और अवतार कहकर प्रस्तुत करते हैं। दोनों ग्रन्थ उनके स्वर्णवर्ण, पीताम्बरधारी रूप का ध्यान करके एक लाख जप और फिर चम्पा के फूलों से दस हज़ार आहुतियों का विधान करते हैं, और दोनों में साधक के लिए पीले वस्त्र, पीले फूल और हल्दी की माला से जप का निर्देश है। मन्त्र देवी से प्रार्थना करता है कि अनिष्ट चाहने वालों की वाणी, मुख और गति को रोक दें और उनके अनिष्ट संकल्प को निष्फल कर दें। आज के व्यवहार में यह मन्त्र निन्दा, विवाद और शत्रुओं से रक्षा के लिए बहुत जपा जाता है।',
    faqs: [
      {
        question: 'Where does the Baglamukhi mula mantra come from?',
        answer: 'It is given in Mahidhara\'s Mantramahodadhi, Taranga 10, verses 1–6, which also states that the mantra has 36 syllables, and in the Narada Purana, Purvabhaga, Adhyaya 86 (verses 83–89 as numbered on Dharma Granth\'s Narada Purana page). Both name Narada as the rishi, Brihati as the metre and Bagalamukhi as the deity, and both describe her golden form holding a club, a noose, a thunderbolt and a tongue.',
      },
      {
        question: 'Is the bija ह्लीं (hlīṃ) or ह्रीं (hrīṃ)?',
        answer: 'Mantramahodadhi builds the bija from coded letters: gagana (ह), prithvi (ल), shanti (ई) and bindu (ं), which gives ह्लीं, and this page follows it. Some modern renderings print ह्रीं instead, and some manuals give a different metre in the viniyoga. The Narada Purana gives the bija in its own coded wording, which this page has not decoded independently. If you have received the mantra from a teacher, follow the form of your lineage.',
      },
      {
        question: 'How do the texts say this mantra is to be practised?',
        answer: 'Both texts prescribe one lakh (100,000) japa after meditating on the dhyana, followed by ten thousand homa oblations of champaka flowers (Mantramahodadhi 10.6; Narada Purana vv. 88–89). For her worship the practitioner wears yellow, uses a yellow garland and yellow flowers, and counts the japa on a mala made from turmeric (Mantramahodadhi 10.13–14; Narada Purana vv. 94–95). Separately from these texts, teachers in living traditions generally ask that the mula mantras of the Mahavidyas be received through initiation (diksha) from a qualified guru.',
      },
      {
        question: 'Which text does this page follow, and were any words corrected?',
        answer: 'The mantra and dhyana follow Mantramahodadhi 10.1–5. Where the transcription we read had evident typing slips (हेमाभाङरुचिं, जिहवाम, र्व्याप्ताङ्गी), we used the grammatical forms हेमाभाङ्गरुचिं, जिह्वां and र्व्याप्ताङ्गीं, which another published copy of the same dhyana also has. The opening word सौवर्णासनसंस्थिता is kept as the sources print it.',
      },
    ],
  },
];

export function getMantraBySlug(slug: string): SacredMantra | undefined {
  return SACRED_MANTRAS.find((m) => m.slug === slug || m.id === slug);
}

