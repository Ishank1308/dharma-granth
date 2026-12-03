/**
 * Curated, non-clinical entry points into existing Wisdom for Life topics.
 * Each slug resolves to a topic whose passages and source citations are
 * validated by scripts/test-life-discovery.ts. Search terms are for discovery;
 * they are never used to infer a reader's state.
 */
export type LifeDiscoveryKind = 'emotion' | 'situation' | 'question' | 'practice';

export interface LifeDiscoveryIntent {
  slug: string;
  kind: LifeDiscoveryKind;
  labelEn: string;
  labelHi: string;
  searchTerms: readonly string[];
  quickPick?: boolean;
  seo?: {
    titleHi: string;
    gitaTitle: string;
    libraryTitle: string;
  };
}

export const LIFE_DISCOVERY_INTENTS: readonly LifeDiscoveryIntent[] = [
  {
    slug: 'stress-and-worry',
    kind: 'emotion',
    labelEn: 'Worry and overthinking',
    labelHi: 'चिंता और बार-बार विचार',
    searchTerms: ['anxiety', 'stress', 'racing mind', 'pressure', 'उद्वेग', 'तनाव'],
    quickPick: true,
    seo: {
      titleHi: 'चिंता और मन की चंचलता',
      gitaTitle: 'What the Bhagavad Gita says about a restless mind',
      libraryTitle: 'Study passages on worry and uncertainty',
    },
  },
  {
    slug: 'fear-and-courage',
    kind: 'emotion',
    labelEn: 'Fear and uncertainty',
    labelHi: 'भय और अनिश्चितता',
    searchTerms: ['courage', 'fear of the future', 'भविष्य का भय', 'साहस'],
    quickPick: true,
    seo: {
      titleHi: 'भय और साहस',
      gitaTitle: 'What the Bhagavad Gita says about fear and courage',
      libraryTitle: 'Study passages on fear and courage',
    },
  },
  {
    slug: 'anger',
    kind: 'emotion',
    labelEn: 'Anger and frustration',
    labelHi: 'क्रोध और खिन्नता',
    searchTerms: ['irritation', 'resentment', 'क्रोध', 'अशान्ति'],
    quickPick: true,
    seo: {
      titleHi: 'क्रोध',
      gitaTitle: 'What the Bhagavad Gita says about anger',
      libraryTitle: 'Study passages on anger',
    },
  },
  {
    slug: 'grief-and-loss',
    kind: 'emotion',
    labelEn: 'Grief and loss',
    labelHi: 'शोक और वियोग',
    searchTerms: ['bereavement', 'heartbreak', 'loss', 'शोक', 'वियोग'],
    quickPick: true,
    seo: {
      titleHi: 'शोक और वियोग',
      gitaTitle: 'What the Bhagavad Gita says about grief and loss',
      libraryTitle: 'Study passages on grief and loss',
    },
  },
  {
    slug: 'duty-and-decision-making',
    kind: 'situation',
    labelEn: 'Difficult decisions',
    labelHi: 'कठिन निर्णय',
    searchTerms: ['choices', 'duty', 'dilemma', 'कर्तव्य', 'द्वंद्व'],
    quickPick: true,
    seo: {
      titleHi: 'कठिन निर्णय और कर्तव्य-संकट',
      gitaTitle: 'What the Bhagavad Gita says about duty and tough decisions',
      libraryTitle: 'Study passages on duty and decision-making',
    },
  },
  {
    slug: 'discipline',
    kind: 'practice',
    labelEn: 'Discipline and resolve',
    labelHi: 'अनुशासन और संकल्प',
    searchTerms: ['willpower', 'procrastination', 'आलस्य', 'संकल्प'],
    quickPick: true,
    seo: {
      titleHi: 'अनुशासन और संकल्प',
      gitaTitle: 'What the Bhagavad Gita says about discipline',
      libraryTitle: 'Study passages on discipline',
    },
  },
  {
    slug: 'concentration',
    kind: 'practice',
    labelEn: 'Focus and attention',
    labelHi: 'एकाग्रता और ध्यान',
    searchTerms: ['distraction', 'attention', 'focus', 'मन का भटकाव'],
    quickPick: true,
    seo: {
      titleHi: 'एकाग्रता',
      gitaTitle: 'What the Bhagavad Gita says about attention',
      libraryTitle: 'Study passages on attention and focus',
    },
  },
  {
    slug: 'leadership',
    kind: 'situation',
    labelEn: 'Leadership responsibilities',
    labelHi: 'नेतृत्व का दायित्व',
    searchTerms: ['responsibility', 'team', 'नेतृत्व', 'दायित्व'],
    quickPick: true,
    seo: {
      titleHi: 'नेतृत्व और उत्तरदायित्व',
      gitaTitle: 'What the Bhagavad Gita says about leadership',
      libraryTitle: 'Study passages on leadership',
    },
  },
  {
    slug: 'family-responsibilities',
    kind: 'situation',
    labelEn: 'Family responsibilities',
    labelHi: 'पारिवारिक दायित्व',
    searchTerms: ['family', 'caregiving', 'परिवार', 'गृहस्थ'],
    quickPick: true,
    seo: {
      titleHi: 'पारिवारिक दायित्व और गृहस्थ धर्म',
      gitaTitle: 'What the Bhagavad Gita says about family duties',
      libraryTitle: 'Study passages on family responsibilities and Grihastha dharma',
    },
  },
  {
    slug: 'relationships',
    kind: 'situation',
    labelEn: 'Relationships and belonging',
    labelHi: 'संबंध और अपनत्व',
    searchTerms: ['conflict', 'communication', 'loneliness', 'belonging', 'connection', 'सम्बन्ध', 'संवाद', 'अपनत्व'],
    quickPick: true,
    seo: {
      titleHi: 'संबंध, सहानुभूति और अपनत्व',
      gitaTitle: 'What the Bhagavad Gita says about relationships',
      libraryTitle: 'Study passages on relationships, empathy and harmony',
    },
  },
  {
    slug: 'devotion',
    kind: 'question',
    labelEn: 'Questions of faith and devotion',
    labelHi: 'श्रद्धा और भक्ति के प्रश्न',
    searchTerms: ['spiritual dryness', 'faith', 'भक्ति', 'श्रद्धा'],
    quickPick: true,
    seo: {
      titleHi: 'श्रद्धा और भक्ति के प्रश्न',
      gitaTitle: 'What the Bhagavad Gita says about devotion and surrender',
      libraryTitle: 'Study passages on devotion, faith and surrender',
    },
  },
  {
    slug: 'self-knowledge',
    kind: 'question',
    labelEn: 'Who am I? Self-knowledge',
    labelHi: 'मैं कौन हूँ? आत्मज्ञान',
    searchTerms: ['identity', 'self', 'आत्मस्वरूप', 'पहचान'],
    quickPick: true,
    seo: {
      titleHi: 'आत्मज्ञान और आत्मस्वरूप',
      gitaTitle: 'What the Bhagavad Gita says about self-knowledge',
      libraryTitle: 'Study passages on self-knowledge and the true Self',
    },
  },
  {
    slug: 'meaning-of-life',
    kind: 'question',
    labelEn: 'Purpose and meaning',
    labelHi: 'उद्देश्य और जीवन का अर्थ',
    searchTerms: ['purpose', 'meaning', 'direction', 'ध्येय'],
    quickPick: true,
    seo: {
      titleHi: 'उद्देश्य और जीवन का अर्थ',
      gitaTitle: 'What the Bhagavad Gita says about purpose',
      libraryTitle: 'Study passages on purpose and meaning',
    },
  },
  {
    slug: 'failure-and-setbacks',
    kind: 'situation',
    labelEn: 'Failure and setbacks',
    labelHi: 'असफलता और बाधाएँ',
    searchTerms: ['setback', 'disappointment', 'असफलता', 'विघ्न'],
    seo: {
      titleHi: 'असफलता और बाधाएँ',
      gitaTitle: 'What the Bhagavad Gita says about handling failure and setbacks',
      libraryTitle: 'Study passages on overcoming failure and disappointment',
    },
  },
  {
    slug: 'skill-in-work',
    kind: 'practice',
    labelEn: 'Skill in action',
    labelHi: 'कर्म-कौशल',
    searchTerms: ['work', 'productivity', 'action', 'कर्म में कुशलता'],
    seo: {
      titleHi: 'कर्म-कौशल (योगः कर्मसु कौशलम्)',
      gitaTitle: 'What the Bhagavad Gita says about skill in action and work',
      libraryTitle: 'Study passages on skill in action and selfless work',
    },
  },
  {
    slug: 'success',
    kind: 'question',
    labelEn: 'Success and achievement',
    labelHi: 'सफलता और सिद्धि',
    searchTerms: ['achievement', 'results', 'सिद्धि', 'फल'],
    seo: {
      titleHi: 'सफलता और सिद्धि',
      gitaTitle: 'What the Bhagavad Gita says about success',
      libraryTitle: 'Study passages on success',
    },
  },
  {
    slug: 'attachment',
    kind: 'question',
    labelEn: 'Attachment and care',
    labelHi: 'आसक्ति और अनुराग',
    searchTerms: ['attachment', 'clinging', 'आसक्ति', 'मोह'],
    seo: {
      titleHi: 'आसक्ति और मोह',
      gitaTitle: 'What the Bhagavad Gita says about attachment and desire',
      libraryTitle: 'Study passages on attachment, desire and possessiveness',
    },
  },
  {
    slug: 'detachment',
    kind: 'question',
    labelEn: 'Non-attachment',
    labelHi: 'अनासक्ति',
    searchTerms: ['detachment', 'letting go', 'वैराग्य', 'अनासक्ति'],
    seo: {
      titleHi: 'अनासक्ति और वैराग्य',
      gitaTitle: 'What the Bhagavad Gita says about non-attachment and freedom',
      libraryTitle: 'Study passages on non-attachment and mental freedom',
    },
  },
  {
    slug: 'death',
    kind: 'question',
    labelEn: 'Life, death, and the Self',
    labelHi: 'जीवन, मृत्यु और आत्मा',
    searchTerms: ['mortality', 'death', 'मृत्यु', 'आत्मा'],
    seo: {
      titleHi: 'जीवन, मृत्यु और अमर आत्मा',
      gitaTitle: 'What the Bhagavad Gita says about death and the eternal soul',
      libraryTitle: 'Study passages on death, transition and the immortal Self',
    },
  },
  {
    slug: 'contentment',
    kind: 'practice',
    labelEn: 'Contentment and gratitude',
    labelHi: 'संतोष और कृतज्ञता',
    searchTerms: ['gratitude', 'satisfaction', 'संतोष', 'कृतज्ञता'],
    seo: {
      titleHi: 'संतोष और कृतज्ञता',
      gitaTitle: 'What the Bhagavad Gita says about contentment and gratitude',
      libraryTitle: 'Study passages on contentment, peace and inner joy',
    },
  },
  {
    slug: 'self-control',
    kind: 'practice',
    labelEn: 'Self-control',
    labelHi: 'आत्मसंयम',
    searchTerms: ['self regulation', 'restraint', 'आत्मसंयम', 'संयम'],
    seo: {
      titleHi: 'आत्मसंयम और इंद्रिय-निग्रह',
      gitaTitle: 'What the Bhagavad Gita says about self-control and mastery',
      libraryTitle: 'Study passages on self-control and sensory discipline',
    },
  },
  // Real-life questions (data/wisdom-real-life.ts).
  {
    slug: 'family-property-disputes',
    kind: 'situation',
    labelEn: 'Family property disputes',
    labelHi: 'पारिवारिक सम्पत्ति का विवाद',
    searchTerms: ['inheritance', 'partition', 'siblings', 'सम्पत्ति', 'बँटवारा'],
    quickPick: true,
    seo: {
      titleHi: 'पारिवारिक सम्पत्ति के विवाद पर शास्त्र',
      gitaTitle: 'What the Bhagavad Gita says about family property disputes',
      libraryTitle: 'What the scriptures say about fighting over family property',
    },
  },
  {
    slug: 'caring-for-ageing-parents',
    kind: 'situation',
    labelEn: 'Ageing parents',
    labelHi: 'वृद्ध माता-पिता',
    searchTerms: ['elderly parents', 'old age care', 'माता-पिता की सेवा'],
    seo: {
      titleHi: 'वृद्ध माता-पिता की सेवा पर शास्त्र',
      gitaTitle: 'What the Bhagavad Gita says about caring for parents',
      libraryTitle: 'What the scriptures say about caring for ageing parents',
    },
  },
  {
    slug: 'marriage-breaking-down',
    kind: 'situation',
    labelEn: 'A marriage in trouble',
    labelHi: 'विवाह में कठिनाई',
    searchTerms: ['divorce', 'separation', 'marital conflict', 'पति-पत्नी'],
    seo: {
      titleHi: 'टूटते विवाह में गरिमा',
      gitaTitle: 'What the Bhagavad Gita says about a marriage in trouble',
      libraryTitle: 'What the scriptures say when a marriage is breaking down',
    },
  },
  {
    slug: 'harm-at-home',
    kind: 'situation',
    labelEn: 'Harm at home and dowry',
    labelHi: 'घर में उत्पीड़न और दहेज',
    searchTerms: ['domestic violence', 'dowry', 'abuse', 'दहेज', 'उत्पीड़न'],
    seo: {
      titleHi: 'घर में उत्पीड़न और दहेज पर शास्त्र',
      gitaTitle: 'What the Bhagavad Gita says about harm at home',
      libraryTitle: 'What the scriptures say about harm at home and dowry',
    },
  },
  {
    slug: 'asked-to-lie-as-a-witness',
    kind: 'situation',
    labelEn: 'Asked to lie as a witness',
    labelHi: 'झूठी साक्षी का दबाव',
    searchTerms: ['false evidence', 'testimony', 'witness', 'साक्षी'],
    seo: {
      titleHi: 'साक्षी और सत्य पर शास्त्र',
      gitaTitle: 'What the Bhagavad Gita says about telling the truth',
      libraryTitle: 'What the scriptures say about witnesses and truth',
    },
  },
  {
    slug: 'loyalty-or-what-is-right',
    kind: 'question',
    labelEn: 'Loyalty or what is right',
    labelHi: 'निष्ठा या उचित',
    searchTerms: ['whistleblowing', 'conscience', 'speaking up', 'निष्ठा'],
    seo: {
      titleHi: 'निष्ठा और धर्म का द्वंद्व',
      gitaTitle: 'What the Bhagavad Gita says about loyalty and doing right',
      libraryTitle: 'What the scriptures say about loyalty when someone close does wrong',
    },
  },
  {
    slug: 'pressure-to-take-a-bribe',
    kind: 'situation',
    labelEn: 'Bribes and honesty at work',
    labelHi: 'घूस और काम पर सत्यनिष्ठा',
    searchTerms: ['bribe', 'corruption', 'integrity', 'घूस', 'भ्रष्टाचार'],
    seo: {
      titleHi: 'घूस और भ्रष्टाचार पर शास्त्र',
      gitaTitle: 'What the Bhagavad Gita says about bribes and greed',
      libraryTitle: 'What the scriptures say about bribes and honesty at work',
    },
  },
  {
    slug: 'unpaid-loans-and-broken-promises',
    kind: 'situation',
    labelEn: 'Unpaid loans and promises',
    labelHi: 'न चुका ऋण और वचन',
    searchTerms: ['debt', 'loan', 'promise', 'ऋण', 'वचन'],
    seo: {
      titleHi: 'ऋण और वचन पर शास्त्र',
      gitaTitle: 'What the Bhagavad Gita says about keeping one\'s word',
      libraryTitle: 'What the scriptures say about debts and broken promises',
    },
  },
  {
    slug: 'gambling-and-betting-debt',
    kind: 'situation',
    labelEn: 'Gambling and betting debt',
    labelHi: 'जुआ, सट्टा और ऋण',
    searchTerms: ['gambling', 'betting', 'online games', 'जुआ', 'सट्टा'],
    seo: {
      titleHi: 'जुआ और सट्टे पर ऋग्वेद',
      gitaTitle: 'What the Bhagavad Gita says about gambling',
      libraryTitle: 'What the Rigveda and the Gita say about gambling and debt',
    },
  },
  {
    slug: 'treated-as-lesser',
    kind: 'question',
    labelEn: 'Being treated as lesser',
    labelHi: 'छोटा समझा जाना',
    searchTerms: ['discrimination', 'equality', 'caste', 'भेदभाव', 'समानता'],
    seo: {
      titleHi: 'समदर्शिता और भेदभाव पर शास्त्र',
      gitaTitle: 'What the Bhagavad Gita says about equality and discrimination',
      libraryTitle: 'What the scriptures say about equal regard for every person',
    },
  },
  {
    slug: 'loneliness',
    kind: 'emotion',
    labelEn: 'Loneliness',
    labelHi: 'अकेलापन',
    searchTerms: ['lonely', 'alone', 'isolation', 'अकेला'],
    quickPick: true,
    seo: {
      titleHi: 'अकेलेपन पर शास्त्र',
      gitaTitle: 'What the Bhagavad Gita says about loneliness',
      libraryTitle: 'What the scriptures say about loneliness',
    },
  },
  {
    slug: 'breaking-a-habit',
    kind: 'practice',
    labelEn: 'Breaking a habit',
    labelHi: 'लत से छुटकारा',
    searchTerms: ['addiction', 'alcohol', 'phone habit', 'craving', 'लत', 'व्यसन'],
    quickPick: true,
    seo: {
      titleHi: 'लत और व्यसन से छुटकारा',
      gitaTitle: 'What the Bhagavad Gita says about breaking a habit',
      libraryTitle: 'What the scriptures say about addiction and breaking a habit',
    },
  },
  {
    slug: 'jealousy-and-comparison',
    kind: 'emotion',
    labelEn: 'Jealousy and comparison',
    labelHi: 'ईर्ष्या और तुलना',
    searchTerms: ['envy', 'comparison', 'jealous', 'ईर्ष्या'],
    seo: {
      titleHi: 'ईर्ष्या और तुलना पर शास्त्र',
      gitaTitle: 'What the Bhagavad Gita says about jealousy',
      libraryTitle: 'What the scriptures say about jealousy and comparison',
    },
  },
  {
    slug: 'when-hope-runs-out',
    kind: 'emotion',
    labelEn: 'When hope runs out',
    labelHi: 'जब आशा छूटने लगे',
    searchTerms: ['hopeless', 'despair', 'suicidal thoughts', 'निराशा'],
    seo: {
      titleHi: 'निराशा में गीता का आश्वासन',
      gitaTitle: 'What the Bhagavad Gita says when hope runs out',
      libraryTitle: 'What the scriptures say when hope runs out',
    },
  },
  {
    slug: 'exam-and-study-pressure',
    kind: 'situation',
    labelEn: 'Exam and study pressure',
    labelHi: 'परीक्षा का दबाव',
    searchTerms: ['exams', 'students', 'marks', 'परीक्षा', 'पढ़ाई'],
    seo: {
      titleHi: 'परीक्षा के दबाव पर शास्त्र',
      gitaTitle: 'What the Bhagavad Gita says about exam pressure',
      libraryTitle: 'What the Yoga Sutra and the Gita say about exam and study pressure',
    },
  },
  {
    slug: 'am-i-in-the-right-work',
    kind: 'question',
    labelEn: 'Am I in the right work?',
    labelHi: 'क्या यह काम मेरे लिए है?',
    searchTerms: ['career', 'job', 'calling', 'स्वधर्म', 'व्यवसाय'],
    seo: {
      titleHi: 'स्वधर्म और काम का चुनाव',
      gitaTitle: 'What the Bhagavad Gita says about choosing your work',
      libraryTitle: 'What the scriptures say about finding your own work',
    },
  },
  {
    slug: 'harassment-at-work',
    kind: 'situation',
    labelEn: 'Harassment at work',
    labelHi: 'काम पर उत्पीड़न',
    searchTerms: ['bullying', 'workplace harassment', 'boss', 'उत्पीड़न'],
    seo: {
      titleHi: 'कार्यस्थल पर उत्पीड़न और कठोर वाणी',
      gitaTitle: 'What the Bhagavad Gita says about harshness and harassment',
      libraryTitle: 'What the scriptures say about harassment and harsh words at work',
    },
  },
  {
    slug: 'family-opposes-my-marriage',
    kind: 'situation',
    labelEn: 'Family opposes my marriage',
    labelHi: 'परिवार विवाह के विरुद्ध',
    searchTerms: ['inter-caste marriage', 'love marriage', 'parents oppose', 'अंतरजातीय विवाह'],
    seo: {
      titleHi: 'जब परिवार विवाह का विरोध करे',
      gitaTitle: 'What the Bhagavad Gita says when family opposes a marriage',
      libraryTitle: 'What the scriptures say when family opposes a marriage',
    },
  },
  {
    slug: 'caring-for-a-sick-loved-one',
    kind: 'situation',
    labelEn: 'Caring for someone sick',
    labelHi: 'बीमार अपने की देखभाल',
    searchTerms: ['caregiver', 'illness', 'burnout', 'देखभाल', 'रोगी'],
    seo: {
      titleHi: 'रोगी की सेवा और देखभाल करने वाले का संतुलन',
      gitaTitle: 'What the Bhagavad Gita says about caring for the sick',
      libraryTitle: 'What the scriptures say about caring for a sick loved one',
    },
  },
  {
    slug: 'end-of-life-decisions',
    kind: 'situation',
    labelEn: 'A parent\'s last days',
    labelHi: 'माता-पिता के अंतिम दिन',
    searchTerms: ['end of life', 'ICU', 'palliative care', 'अंतिम समय'],
    seo: {
      titleHi: 'अंतिम समय के निर्णय और शोक',
      gitaTitle: 'What the Bhagavad Gita says about a parent\'s last days',
      libraryTitle: 'What the scriptures say about end-of-life decisions',
    },
  },
  {
    slug: 'cheated-online',
    kind: 'situation',
    labelEn: 'Cheated online',
    labelHi: 'ऑनलाइन ठगी',
    searchTerms: ['scam', 'fraud', 'cyber fraud', 'ठगी', 'धोखा'],
    seo: {
      titleHi: 'ठगी, लोभ और विश्वास पर विदुरनीति',
      gitaTitle: 'What the Bhagavad Gita says after being cheated',
      libraryTitle: 'What the scriptures say about scams, greed and trust',
    },
  },
  {
    slug: 'retirement-and-feeling-useless',
    kind: 'situation',
    labelEn: 'Retirement and purpose',
    labelHi: 'सेवानिवृत्ति और उद्देश्य',
    searchTerms: ['retired', 'old age', 'purpose', 'सेवानिवृत्ति'],
    seo: {
      titleHi: 'सेवानिवृत्ति के बाद कर्म और उद्देश्य',
      gitaTitle: 'What the Bhagavad Gita says about retirement and purpose',
      libraryTitle: 'What the scriptures say about retirement and purpose',
    },
  },
  {
    slug: 'leaving-home-for-work',
    kind: 'emotion',
    labelEn: 'Leaving home for work',
    labelHi: 'काम के लिए घर से दूर',
    searchTerms: ['homesick', 'migration', 'abroad', 'परदेश'],
    seo: {
      titleHi: 'घर से दूर रहने पर गीता',
      gitaTitle: 'What the Bhagavad Gita says about leaving home',
      libraryTitle: 'What the scriptures say about leaving home for work',
    },
  },
  {
    slug: 'losing-a-job-or-business',
    kind: 'situation',
    labelEn: 'Losing a job or business',
    labelHi: 'नौकरी या व्यवसाय छूटना',
    searchTerms: ['job loss', 'laid off', 'unemployed', 'business loss', 'नौकरी छूट गई', 'बेरोज़गारी'],
    seo: {
      titleHi: 'नौकरी छूटने पर गीता क्या कहती है',
      gitaTitle: 'What the Bhagavad Gita says about losing a job',
      libraryTitle: 'What the scriptures say about losing a job or a business',
    },
  },
  {
    slug: 'money-worries-and-debt',
    kind: 'situation',
    labelEn: 'Money worries and debt',
    labelHi: 'धन की चिंता और ऋण',
    searchTerms: ['debt', 'loan', 'EMI', 'money problems', 'कर्ज़', 'आर्थिक तंगी'],
    seo: {
      titleHi: 'कर्ज़ और धन की चिंता पर गीता',
      gitaTitle: 'What the Bhagavad Gita says about money worries and debt',
      libraryTitle: 'What the scriptures say about money worries and debt',
    },
  },
  {
    slug: 'betrayed-by-someone-close',
    kind: 'emotion',
    labelEn: 'Betrayed by someone close',
    labelHi: 'अपनों से धोखा',
    searchTerms: ['betrayal', 'broken trust', 'cheated', 'धोखा', 'विश्वासघात'],
    seo: {
      titleHi: 'जब कोई अपना धोखा दे: गीता और विदुरनीति',
      gitaTitle: 'What the Bhagavad Gita says about betrayal',
      libraryTitle: 'What the scriptures say when someone close betrays you',
    },
  },
  {
    slug: 'how-to-forgive',
    kind: 'question',
    labelEn: 'How to forgive',
    labelHi: 'क्षमा कैसे करें',
    searchTerms: ['forgiveness', 'forgive', 'grudge', 'क्षमा', 'माफ़ करना'],
    seo: {
      titleHi: 'क्षमा पर गीता और विदुरनीति',
      gitaTitle: 'What the Bhagavad Gita says about forgiveness',
      libraryTitle: 'What the scriptures say about how to forgive',
    },
  },
  {
    slug: 'guilt-and-regret',
    kind: 'emotion',
    labelEn: 'Guilt and regret',
    labelHi: 'अपराध-बोध और पछतावा',
    searchTerms: ['guilt', 'regret', 'shame', 'mistake', 'पछतावा', 'ग्लानि'],
    seo: {
      titleHi: 'पछतावे और अपराध-बोध पर गीता',
      gitaTitle: 'What the Bhagavad Gita says about guilt and regret',
      libraryTitle: 'What the scriptures say about guilt and regret',
    },
  },
  {
    slug: 'when-children-do-not-listen',
    kind: 'situation',
    labelEn: 'When children do not listen',
    labelHi: 'जब बच्चे बात न मानें',
    searchTerms: ['parenting', 'teenager', 'child not listening', 'बच्चे बात नहीं मानते', 'परवरिश'],
    seo: {
      titleHi: 'जब बच्चे बात न मानें: गीता से सीख',
      gitaTitle: 'What the Bhagavad Gita says to parents when children do not listen',
      libraryTitle: 'What the scriptures say when children do not listen',
    },
  },
  {
    slug: 'phone-and-screen-habit',
    kind: 'practice',
    labelEn: 'Phone and screen habit',
    labelHi: 'मोबाइल की लत',
    searchTerms: ['phone addiction', 'social media', 'screen time', 'reels', 'मोबाइल की लत', 'सोशल मीडिया'],
    seo: {
      titleHi: 'मोबाइल की लत पर गीता क्या कहती है',
      gitaTitle: 'What the Bhagavad Gita says about phone and screen addiction',
      libraryTitle: 'What the scriptures say about the phone and screen habit',
    },
  },
  {
    slug: 'overthinking-at-night',
    kind: 'emotion',
    labelEn: 'Overthinking at night',
    labelHi: 'रात में बहुत सोचना',
    searchTerms: ['overthinking', 'insomnia', 'racing thoughts', 'नींद नहीं आती', 'ज़्यादा सोचना'],
    seo: {
      titleHi: 'ज़्यादा सोचने और नींद न आने पर गीता',
      gitaTitle: 'What the Bhagavad Gita says about overthinking',
      libraryTitle: 'What the scriptures say about overthinking at night',
    },
  },
  {
    slug: 'pressure-to-marry',
    kind: 'situation',
    labelEn: 'Pressure to marry',
    labelHi: 'विवाह का दबाव',
    searchTerms: ['marriage pressure', 'late marriage', 'single', 'शादी नहीं हो रही', 'शादी का दबाव'],
    seo: {
      titleHi: 'विवाह के दबाव और देरी पर गीता',
      gitaTitle: 'What the Bhagavad Gita says about pressure to marry',
      libraryTitle: 'What the scriptures say about pressure to marry',
    },
  },
  {
    slug: 'feeling-worthless',
    kind: 'emotion',
    labelEn: 'Feeling worthless',
    labelHi: 'स्वयं को व्यर्थ समझना',
    searchTerms: ['worthless', 'low self-esteem', 'self-worth', 'हीन भावना', 'आत्मविश्वास की कमी'],
    seo: {
      titleHi: 'हीन भावना पर गीता क्या कहती है',
      gitaTitle: 'What the Bhagavad Gita says about feeling worthless',
      libraryTitle: 'What the scriptures say about feeling worthless',
    },
  },
] as const;

export const LIFE_DISCOVERY_QUICK_PICKS = LIFE_DISCOVERY_INTENTS.filter(
  (intent) => intent.quickPick,
);

export const LIFE_DISCOVERY_SEO_INTENTS = LIFE_DISCOVERY_INTENTS.filter(
  (intent) => intent.seo,
);
