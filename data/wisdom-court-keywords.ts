/** Human-problem search vocabulary synthesized from current Supreme Court filing categories. */
export interface CourtKeywordCluster {
  category: string;
  codes: string[];
  keywords: string[];
}

export interface CourtKeywordQuestion {
  questionEn: string;
  questionHi: string;
  explanationEn: string;
  explanationHi: string;
  references: string[];
}

export const courtKeywordClusters: CourtKeywordCluster[] = [
  { category: 'Family, marriage & children', codes: ['21'], keywords: ['marriage', 'interfaith marriage', 'choice of partner', 'divorce', 'separation', 'restitution of conjugal rights', 'alimony', 'maintenance', 'child custody', 'guardianship', 'adoption', 'pregnancy', 'IVF', 'surrogacy', 'inheritance', 'succession', 'partition', 'senior citizens'] },
  { category: 'Personal liberty, privacy & detention', codes: ['22', '27'], keywords: ['habeas corpus', 'illegal detention', 'family confinement', 'preventive detention', 'personal liberty', 'privacy', 'data protection', 'self-determination', 'police protection'] },
  { category: 'Violence, harassment & safety', codes: ['15'], keywords: ['domestic violence', 'dowry harassment', 'dowry death', 'sexual harassment', 'sexual offences', 'trafficking', 'kidnapping', 'child protection', 'POCSO', 'workplace harassment'] },
  { category: 'Caste, gender & equal treatment', codes: ['15', '17', '21'], keywords: ['SC/ST atrocities', 'untouchability', 'caste discrimination', 'reservation', 'gender identity', 'disability discrimination', 'equal treatment', 'dignity'] },
  { category: 'Criminal process & police action', codes: ['15', '22'], keywords: ['FIR', 'criminal investigation', 're-investigation', 'quashing proceedings', 'framing of charges', 'summons', 'regular bail', 'anticipatory bail', 'bail cancellation', 'acquittal appeal', 'speedy trial', 'parole', 'remission', 'police atrocity'] },
  { category: 'Education & student life', codes: ['17'], keywords: ['school admission', 'college admission', 'medical admission', 'engineering admission', 'entrance examination', 'exam result', 'evaluation of marks', 'expulsion', 'tuition fees', 'reservation in education', 'Right to Education', 'coaching institution'] },
  { category: 'Work, wages & job security', codes: ['29', '43'], keywords: ['appointment', 'recruitment', 'termination', 'dismissal', 'retrenchment', 'disciplinary action', 'unpaid wages', 'minimum wage', 'overtime', 'bonus', 'provident fund', 'gratuity', 'contract labour', 'regularisation', 'equal pay', 'pension', 'transfer'] },
  { category: 'Health, disability & medical care', codes: ['36', '11', '26'], keywords: ['mental health care', 'disability rights', 'medical negligence', 'medical insurance', 'emergency treatment', 'patient dignity', 'rehabilitation', 'accident injury compensation'] },
  { category: 'Housing, rent & eviction', codes: ['23', '41', '13'], keywords: ['rent dispute', 'eviction', 'tenant rights', 'slum rehabilitation', 'demolition', 'encroachment', 'building permit', 'urban planning', 'builder-buyer dispute', 'RERA', 'refund of flat deposit'] },
  { category: 'Land, property & livelihood', codes: ['08', '30', '31', '09'], keywords: ['land acquisition', 'land compensation', 'land records', 'mutation', 'agricultural tenancy', 'land transfer', 'SC/ST land transfer', 'ownership', 'possession', 'benami property', 'property partition', 'specific performance', 'injunction'] },
  { category: 'Loans, debt & banking', codes: ['06', '25'], keywords: ['loan recovery', 'bank debt', 'mortgage', 'money lending', 'pledge', 'hypothecation', 'debt insolvency', 'bank guarantee', 'cheque dishonour'] },
  { category: 'Consumer, insurance & compensation', codes: ['13', '26', '11'], keywords: ['consumer complaint', 'defective goods', 'deficient service', 'refund', 'insurance claim', 'accident compensation', 'railway compensation', 'disability compensation'] },
  { category: 'Road, transport & injury', codes: ['11', '34'], keywords: ['road accident', 'motor vehicle compensation', 'permanent disability', 'injury claim', 'driving licence', 'vehicle permit', 'public transport'] },
  { category: 'Environment, water & public health', codes: ['20', '35', '19'], keywords: ['air pollution', 'water pollution', 'environmental clearance', 'forest rights', 'wildlife', 'water dispute', 'electricity connection', 'essential services'] },
  { category: 'Religion, belief & community institutions', codes: ['38', '27'], keywords: ['religious freedom', 'temple administration', 'religious endowment', 'trust management', 'faith and conscience', 'speech and belief'] },
  { category: 'Contracts, civil disputes & mediation', codes: ['09', '03'], keywords: ['contract dispute', 'specific performance', 'declaration', 'injunction', 'execution of decree', 'arbitration', 'mediation', 'conciliation', 'Lok Adalat'] },
  { category: 'Public employment, pensions & service rights', codes: ['43', '04'], keywords: ['public service recruitment', 'promotion', 'seniority', 'salary arrears', 'equal pay', 'retirement benefits', 'pension', 'compassionate appointment', 'armed forces pension'] },
  { category: 'Armed forces & service conditions', codes: ['04'], keywords: ['armed forces recruitment', 'court martial', 'disciplinary action', 'salary and emoluments', 'service conditions', 'pension', 'benefits'] },
  { category: 'Business, companies & commercial loss', codes: ['10', '12', '25', '42'], keywords: ['company winding up', 'business insolvency', 'sick industry', 'competition dispute', 'securities', 'shareholder dispute', 'business closure', 'commercial loss'] },
  { category: 'Travel, shipping & aviation', codes: ['01', '05', '11', '34'], keywords: ['air passenger dispute', 'aviation safety', 'shipping dispute', 'maritime injury', 'port issue', 'travel accident compensation'] },
  { category: 'Professional licence & discipline', codes: ['07'], keywords: ['professional registration', 'licence refusal', 'licence cancellation', 'professional misconduct', 'disciplinary action', 'advocate enrolment', 'medical council'] },
  { category: 'Electricity, fuel & essential utilities', codes: ['19'], keywords: ['electricity connection', 'disconnection', 'power supply', 'fuel distribution', 'essential service', 'utility complaint'] },
  { category: 'Mining, minerals & local livelihood', codes: ['33', '20', '30'], keywords: ['mining lease', 'mineral rights', 'royalty', 'land affected by mining', 'environmental clearance', 'loss of livelihood'] },
  { category: 'Digital rights, creative work & data', codes: ['27'], keywords: ['data protection', 'online privacy', 'copyright', 'patent', 'trademark', 'digital content', 'technology dispute'] },
  { category: 'Public appointments, elections & civic voice', codes: ['02', '18'], keywords: ['public appointment', 'election dispute', 'candidate disqualification', 'voting rights', 'local government election', 'freedom of expression'] },
  { category: 'Games, betting & lottery disputes', codes: ['32'], keywords: ['lottery claim', 'betting dispute', 'gambling law', 'prize payment'] },
  { category: 'Court orders, delay & compliance', codes: ['09', '14'], keywords: ['appeal', 'execution of order', 'delay in justice', 'non-compliance', 'contempt', 'interim injunction', 'stay order'] },
  { category: 'Tax, fees & government demands', codes: ['16', '24', '37'], keywords: ['income tax', 'GST', 'customs duty', 'property tax', 'tax penalty', 'tax assessment', 'government fee', 'challenging a tax order'] },
  { category: 'Public participation & elections', codes: ['18'], keywords: ['election petition', 'vote counting', 'candidate disqualification', 'local body election', 'reservation of seats', 'electoral rights'] },
  { category: 'Civil claims after injury or loss', codes: ['11', '09'], keywords: ['compensation claim', 'negligence', 'death in accident', 'loss of livelihood', 'injunction', 'appeal against civil order'] },
];

export const courtKeywordMethod = {
  en: 'The question groups and search terms below are derived from subject labels in the Supreme Court of India’s official taxonomy, including the categories effective 21 April 2025. The scripture notes are editorial ethical reflections on those keywords, not interpretations of individual legal matters. They do not determine rights or remedies under Indian law. For legal questions, use current law and qualified legal advice.',
  hi: 'नीचे दिए प्रश्न-समूह और खोज-शब्द सर्वोच्च न्यायालय की आधिकारिक विषय-वर्ग सूची से बनाए गए हैं; इसमें 21 अप्रैल 2025 से लागू वर्ग भी हैं। शास्त्र-आधारित टिप्पणियाँ इन शब्दों पर संपादकीय नैतिक चिंतन हैं, किसी न्यायिक प्रकरण की व्याख्या नहीं। वे भारतीय विधि के अधिकार या उपाय तय नहीं करतीं। विधिक प्रश्नों के लिए प्रचलित विधि और योग्य विधिक परामर्श लें।',
};

const reflectionsByCategory: Record<string, CourtKeywordQuestion> = {
  'Family, marriage & children': {
    questionEn: 'How can I make family decisions with care for both agency and responsibility?', questionHi: 'स्वतंत्र निर्णय और उत्तरदायित्व — दोनों का ध्यान रखकर पारिवारिक चुनाव कैसे करूँ?',
    explanationEn: 'The Gita asks Arjuna to reflect fully before choosing, and praises compassion toward others. Applied here, it invites honest thought about consent, care and responsibility without claiming to decide anyone’s legal status or family rights.', explanationHi: 'गीता अर्जुन से पूरा विचार करके चुनाव करने को कहती है और दूसरों के प्रति करुणा को महत्व देती है। यहाँ यह सहमति, देखभाल और उत्तरदायित्व पर सच्चे विचार का आमंत्रण है; इससे किसी की विधिक स्थिति या पारिवारिक अधिकार तय नहीं होते।', references: ['Bhagavad Gita 18.63', 'Bhagavad Gita 12.13–14'],
  },
  'Personal liberty, privacy & detention': {
    questionEn: 'How should I think about personal freedom, privacy and safety?', questionHi: 'व्यक्तिगत स्वतंत्रता, निजता और सुरक्षा के बारे में कैसे सोचूँ?',
    explanationEn: 'The Gita’s invitation to examine a teaching and then choose can support careful self-reflection. It is a spiritual lens on agency; questions of detention, privacy rights and protection are governed by the Constitution and law.', explanationHi: 'गीता उपदेश पर विचार करके चुनाव करने का आमंत्रण देती है, जो आत्म-विचार में सहायक हो सकता है। यह स्वायत्तता पर आध्यात्मिक दृष्टि है; निरोध, निजता के अधिकार और संरक्षण के प्रश्न संविधान और विधि से तय होते हैं।', references: ['Bhagavad Gita 18.63'],
  },
  'Violence, harassment & safety': {
    questionEn: 'What does compassion require when someone is facing violence or harassment?', questionHi: 'हिंसा या उत्पीड़न झेल रहे व्यक्ति के प्रति करुणा क्या माँगती है?',
    explanationEn: 'The Gita names non-harm and compassion as virtues. In practice, that supports safety, dignity and seeking protection; it must never be used to tell someone to endure abuse, stay silent or reconcile unsafely.', explanationHi: 'गीता अहिंसा और करुणा को गुण बताती है। व्यवहार में इसका अर्थ सुरक्षा, गरिमा और संरक्षण खोजना है; किसी को हिंसा सहने, चुप रहने या असुरक्षित मेल-मिलाप के लिए कहना नहीं।', references: ['Bhagavad Gita 16.2', 'Bhagavad Gita 12.13'],
  },
  'Caste, gender & equal treatment': {
    questionEn: 'How can I uphold the dignity of people facing unequal treatment?', questionHi: 'असमान व्यवहार झेल रहे लोगों की गरिमा का सम्मान कैसे करूँ?',
    explanationEn: 'The Gita’s equal-vision teaching can prompt reflection on seeing human worth beyond social labels. This is an ethical reading, not a complete account of caste, gender, disability or equality law.', explanationHi: 'गीता का समदृष्टि उपदेश सामाजिक पहचान से परे मनुष्य का मूल्य देखने की प्रेरणा देता है। यह नैतिक चिंतन है, जाति, लिंग, दिव्यांगता या समानता की विधि का पूरा विवेचन नहीं।', references: ['Bhagavad Gita 5.18', 'Bhagavad Gita 12.13'],
  },
  'Criminal process & police action': {
    questionEn: 'What values should guide people when truth and accountability are at stake?', questionHi: 'सत्य और उत्तरदायित्व के प्रश्न में कौन से मूल्य मार्गदर्शन दें?',
    explanationEn: 'The Gita values truthful, measured speech and non-harm. These principles can guide personal conduct, while facts, guilt, bail, investigation and procedure must be determined through evidence and law.', explanationHi: 'गीता सत्य और संयमित वाणी तथा अहिंसा को महत्व देती है। ये व्यक्तिगत आचरण को दिशा दे सकते हैं; तथ्य, दोष, प्रतिभूति, जाँच और प्रक्रिया प्रमाण तथा विधि से तय होते हैं।', references: ['Bhagavad Gita 17.15', 'Bhagavad Gita 16.2'],
  },
  'Education & student life': {
    questionEn: 'How can I keep learning when study feels difficult or uncertain?', questionHi: 'पढ़ाई कठिन या अनिश्चित लगे, तब सीखना कैसे जारी रखूँ?',
    explanationEn: 'The Gita describes learning through sincere questions and guidance, and encourages a person to lift themselves through practice. The reflection points toward patience and seeking good instruction, not judging a learner by one result.', explanationHi: 'गीता सच्चे प्रश्न और मार्गदर्शन के साथ सीखने तथा अभ्यास से स्वयं को ऊपर उठाने की बात करती है। यह धैर्य और उचित शिक्षा खोजने की दिशा देती है, किसी विद्यार्थी का मूल्य एक परिणाम से तय करने की नहीं।', references: ['Bhagavad Gita 4.34', 'Bhagavad Gita 6.5'],
  },
  'Work, wages & job security': {
    questionEn: 'How can I act responsibly at work without letting results define my worth?', questionHi: 'परिणाम को अपना पूरा मूल्य बनाए बिना काम में उत्तरदायी कैसे रहूँ?',
    explanationEn: 'The Gita asks for care in action without claiming control over every result. This can steady effort, but it does not mean accepting unpaid work, unsafe conditions or unfair treatment as spiritual duty.', explanationHi: 'गीता कर्म में सावधानी रखने और हर परिणाम पर अपना अधिकार न मानने को कहती है। इससे प्रयत्न स्थिर हो सकता है; इसका अर्थ बिना वेतन, असुरक्षित स्थिति या अनुचित व्यवहार को आध्यात्मिक कर्तव्य मानना नहीं।', references: ['Bhagavad Gita 2.47–48', 'Bhagavad Gita 3.19'],
  },
  'Health, disability & medical care': {
    questionEn: 'How can compassion guide care when health or disability changes life?', questionHi: 'स्वास्थ्य या दिव्यांगता से जीवन बदले, तब करुणा देखभाल को कैसे दिशा दे?',
    explanationEn: 'The Gita’s teaching on compassion can support patient, respectful care. Its reflections on the self and body do not diagnose illness, decide treatment or replace accessibility, medical care and a person’s rights.', explanationHi: 'गीता का करुणा-संबंधी उपदेश धैर्यपूर्ण और सम्मानजनक देखभाल को सहारा दे सकता है। आत्मा और देह पर उसके विचार बीमारी का निदान, उपचार का निर्णय या सुगम्यता, चिकित्सा और व्यक्ति के अधिकारों का विकल्प नहीं हैं।', references: ['Bhagavad Gita 12.13–14', 'Bhagavad Gita 2.13'],
  },
  'Housing, rent & eviction': {
    questionEn: 'How should we treat another person’s need for a safe home?', questionHi: 'सुरक्षित घर की दूसरे व्यक्ति की आवश्यकता का आदर कैसे करें?',
    explanationEn: 'The Gita’s teachings on compassion and shared welfare invite us to take shelter and security seriously. They do not settle tenancy, eviction, building or housing rights, which depend on applicable law.', explanationHi: 'गीता के करुणा और साझा कल्याण के उपदेश आश्रय और सुरक्षा की आवश्यकता को गंभीरता से लेने की प्रेरणा देते हैं। वे आवास-भाड़ा, निष्कासन, निर्माण या आवास के अधिकार तय नहीं करते; वे लागू विधि से तय होते हैं।', references: ['Bhagavad Gita 12.13', 'Bhagavad Gita 3.20'],
  },
  'Land, property & livelihood': {
    questionEn: 'How can decisions about land and property account for everyone affected?', questionHi: 'भूमि और संपत्ति के निर्णय में प्रभावित सभी लोगों का ध्यान कैसे रखें?',
    explanationEn: 'The Gita praises action that sustains the wider community. Read as an ethical prompt, it asks us to consider livelihood and shared wellbeing; it does not determine ownership, title or compensation.', explanationHi: 'गीता ऐसे कर्म का आदर करती है जो व्यापक समुदाय के कल्याण को सँभाले। नैतिक प्रश्न के रूप में यह आजीविका और साझा हित पर विचार कराती है; यह स्वामित्व, अधिकार या क्षतिपूर्ति तय नहीं करती।', references: ['Bhagavad Gita 3.20'],
  },
  'Loans, debt & banking': {
    questionEn: 'How can I respond to debt with honesty and care for long-term wellbeing?', questionHi: 'ऋण की स्थिति में सत्यनिष्ठा और दीर्घकालीन हित का ध्यान कैसे रखूँ?',
    explanationEn: 'The Gita’s emphasis on self-restraint and truthful conduct can prompt reflection before making financial promises. It is not financial planning or debt advice; loan terms and remedies require qualified, situation-specific guidance.', explanationHi: 'गीता का आत्म-संयम और सत्यनिष्ठ आचरण पर बल आर्थिक वचन देने से पहले विचार करने की प्रेरणा देता है। यह वित्तीय योजना या ऋण-परामर्श नहीं; ऋण के नियमों और उपायों के लिए परिस्थिति के अनुसार योग्य परामर्श लें।', references: ['Bhagavad Gita 17.15', 'Bhagavad Gita 16.21'],
  },
  'Consumer, insurance & compensation': {
    questionEn: 'What does fair dealing ask of a person who sells or provides a service?', questionHi: 'वस्तु बेचने या सेवा देने वाले से उचित व्यवहार क्या माँगता है?',
    explanationEn: 'The Gita’s account of disciplined speech values truth and words that benefit rather than deceive. This supports honest dealing as an ethical principle; consumer claims and insurance entitlements depend on evidence, contracts and law.', explanationHi: 'गीता संयमित वाणी में सत्य और हितकारी बात को महत्व देती है। यह सत्यनिष्ठ व्यवहार का नैतिक आधार है; उपभोक्ता दावे और बीमा-अधिकार प्रमाण, अनुबंध और विधि से तय होते हैं।', references: ['Bhagavad Gita 17.15'],
  },
  'Road, transport & injury': {
    questionEn: 'How should a community respond when someone is injured or loses a livelihood?', questionHi: 'कोई घायल हो या आजीविका खोए, तो समुदाय को कैसे उत्तर देना चाहिए?',
    explanationEn: 'The Gita’s teaching on compassion supports practical concern for an injured person and those affected by loss. Compensation and liability are legal questions; spiritual reflection should strengthen care, not replace those processes.', explanationHi: 'गीता का करुणा-उपदेश घायल व्यक्ति और हानि से प्रभावित लोगों की व्यावहारिक देखभाल को बल देता है। क्षतिपूर्ति और उत्तरदायित्व विधिक प्रश्न हैं; आध्यात्मिक चिंतन देखभाल बढ़ाए, उन प्रक्रियाओं का स्थान न ले।', references: ['Bhagavad Gita 12.13–14'],
  },
  'Environment, water & public health': {
    questionEn: 'How can I consider the effects of my actions on shared natural resources?', questionHi: 'साझे प्राकृतिक साधनों पर अपने कर्मों का प्रभाव कैसे समझूँ?',
    explanationEn: 'The Gita presents life as interdependent and praises action for the welfare of the world. This can inspire care for land, water and living beings; environmental duties and remedies are defined by law and evidence.', explanationHi: 'गीता जीवन को परस्पर जुड़ा हुआ दिखाती है और लोक-कल्याण के कर्म का आदर करती है। यह भूमि, जल और जीवों की देखभाल की प्रेरणा दे सकती है; पर्यावरण के कर्तव्य और उपाय विधि तथा प्रमाण से तय होते हैं।', references: ['Bhagavad Gita 3.14', 'Bhagavad Gita 3.20'],
  },
  'Religion, belief & community institutions': {
    questionEn: 'How can I hold my beliefs while treating other people with respect?', questionHi: 'अपनी मान्यता रखते हुए दूसरों का आदर कैसे करूँ?',
    explanationEn: 'The Gita presents different approaches to devotion and asks the listener to reflect before choosing. This supports humility in matters of belief; it does not resolve institutional governance or legal freedom of religion.', explanationHi: 'गीता उपासना के भिन्न मार्ग बताती है और सुनने वाले से विचार करके चुनाव करने को कहती है। यह मान्यता के विषय में विनम्रता को सहारा देती है; धार्मिक संस्थाओं का शासन या धार्मिक स्वतंत्रता की विधि इससे तय नहीं होती।', references: ['Bhagavad Gita 7.21', 'Bhagavad Gita 18.63'],
  },
  'Contracts, civil disputes & mediation': {
    questionEn: 'How can disagreement be handled with truth and a willingness to listen?', questionHi: 'मतभेद में सत्य और सुनने की तत्परता कैसे बनाए रखें?',
    explanationEn: 'The Gita’s guidance on truthful, measured speech can support clear conversation and fair-minded mediation. It does not decide contract terms, remedies or enforceability.', explanationHi: 'गीता की सत्य और संयमित वाणी की शिक्षा स्पष्ट बातचीत और निष्पक्ष मध्यस्थता को सहारा दे सकती है। यह अनुबंध के नियम, उपाय या लागू होने का निर्णय नहीं करती।', references: ['Bhagavad Gita 17.15'],
  },
  'Public employment, pensions & service rights': {
    questionEn: 'How can authority and public service be exercised responsibly?', questionHi: 'अधिकार और सार्वजनिक सेवा का उत्तरदायी उपयोग कैसे हो?',
    explanationEn: 'The Gita values steady action directed toward the welfare of the wider community. It can prompt reflection on fairness and responsibility; recruitment, pension and service entitlements come from applicable law.', explanationHi: 'गीता व्यापक समुदाय के कल्याण की ओर उन्मुख स्थिर कर्म को महत्व देती है। यह निष्पक्षता और उत्तरदायित्व पर विचार करा सकती है; भर्ती, पेंशन और सेवा-अधिकार लागू विधि से मिलते हैं।', references: ['Bhagavad Gita 3.19–20'],
  },
  'Armed forces & service conditions': {
    questionEn: 'How should discipline be balanced with care for human life?', questionHi: 'अनुशासन और मानव-जीवन की देखभाल में संतुलन कैसे रखें?',
    explanationEn: 'The Gita’s teachings on restraint and non-harm invite reflection on the weight of action. They do not determine military orders, service conditions or the legality of force.', explanationHi: 'गीता का संयम और अहिंसा का उपदेश कर्म के भार पर विचार का आमंत्रण देता है। इससे सैन्य आदेश, सेवा-नियम या बल-प्रयोग की वैधता तय नहीं होती।', references: ['Bhagavad Gita 16.2', 'Bhagavad Gita 17.15'],
  },
  'Business, companies & commercial loss': {
    questionEn: 'How can business decisions balance livelihood with the common good?', questionHi: 'व्यापार के निर्णय में आजीविका और लोक-कल्याण का संतुलन कैसे हो?',
    explanationEn: 'The Gita praises work that helps sustain the larger community. This ethical lens asks decision-makers to consider the people affected; it is not corporate, investment or insolvency advice.', explanationHi: 'गीता ऐसे कर्म का आदर करती है जो व्यापक समुदाय को सँभाले। यह नैतिक दृष्टि निर्णय लेने वालों से प्रभावित लोगों का ध्यान रखने को कहती है; यह कंपनी, निवेश या दिवालियापन का परामर्श नहीं।', references: ['Bhagavad Gita 3.20', 'Bhagavad Gita 17.20'],
  },
  'Travel, shipping & aviation': {
    questionEn: 'What responsibilities come with carrying people and goods safely?', questionHi: 'लोगों और वस्तुओं को सुरक्षित ले जाने के साथ कौन से उत्तरदायित्व आते हैं?',
    explanationEn: 'The Gita’s values of non-harm, truthfulness and care offer an ethical frame for safety and accountability. Transport standards, liability and compensation are determined by law and evidence.', explanationHi: 'गीता के अहिंसा, सत्य और देखभाल के मूल्य सुरक्षा और उत्तरदायित्व का नैतिक आधार देते हैं। परिवहन के मानक, उत्तरदायित्व और क्षतिपूर्ति विधि तथा प्रमाण से तय होते हैं।', references: ['Bhagavad Gita 16.2', 'Bhagavad Gita 17.15'],
  },
  'Professional licence & discipline': {
    questionEn: 'What does responsible professional conduct require?', questionHi: 'उत्तरदायी पेशेवर आचरण में क्या आवश्यक है?',
    explanationEn: 'The Gita’s account of disciplined speech and learning supports honesty, competence and openness to correction. Licensing rules and disciplinary decisions must be understood through the relevant professional standards and law.', explanationHi: 'गीता की संयमित वाणी और सीखने की शिक्षा सत्यनिष्ठा, योग्यता और सुधार स्वीकारने को बल देती है। लाइसेंस के नियम और अनुशासन के निर्णय संबंधित पेशेवर मानकों तथा विधि से समझें।', references: ['Bhagavad Gita 4.34', 'Bhagavad Gita 17.15'],
  },
  'Electricity, fuel & essential utilities': {
    questionEn: 'How should essential services be managed for the wellbeing of all?', questionHi: 'सभी के कल्याण के लिए आवश्यक सेवाओं का संचालन कैसे हो?',
    explanationEn: 'The Gita’s idea of action for the common good invites attention to how shared services affect daily life. It is an ethical reflection; access, billing and supply obligations are set by current rules and law.', explanationHi: 'गीता का लोक-कल्याणकारी कर्म का विचार साझा सेवाओं के दैनिक जीवन पर प्रभाव की ओर ध्यान दिलाता है। यह नैतिक चिंतन है; पहुँच, बिल और आपूर्ति के दायित्व मौजूदा नियमों और विधि से तय होते हैं।', references: ['Bhagavad Gita 3.20'],
  },
  'Mining, minerals & local livelihood': {
    questionEn: 'How can development account for people and the land they depend on?', questionHi: 'विकास में लोगों और उनकी निर्भर भूमि का ध्यान कैसे रखा जाए?',
    explanationEn: 'The Gita’s teaching on interdependence and shared welfare can prompt thought about livelihoods and environmental effects. It does not decide land rights, permits or compensation.', explanationHi: 'गीता की परस्पर निर्भरता और साझा कल्याण की शिक्षा आजीविका तथा पर्यावरणीय प्रभाव पर विचार करा सकती है। यह भूमि-अधिकार, अनुमति या क्षतिपूर्ति तय नहीं करती।', references: ['Bhagavad Gita 3.14', 'Bhagavad Gita 3.20'],
  },
  'Digital rights, creative work & data': {
    questionEn: 'How can I use speech and information responsibly?', questionHi: 'वाणी और जानकारी का उत्तरदायी उपयोग कैसे करूँ?',
    explanationEn: 'The Gita’s guidance on speech values truth, benefit and restraint. It offers an ethical prompt for digital conduct, not a historical doctrine about data protection, intellectual property or online privacy law.', explanationHi: 'गीता वाणी में सत्य, हित और संयम को महत्व देती है। यह डिजिटल आचरण पर नैतिक विचार दे सकती है; डेटा-संरक्षण, बौद्धिक संपदा या ऑनलाइन निजता की विधि का प्राचीन सिद्धांत नहीं।', references: ['Bhagavad Gita 17.15'],
  },
  'Public appointments, elections & civic voice': {
    questionEn: 'How can I make public choices thoughtfully and fairly?', questionHi: 'सार्वजनिक चुनाव सोच-विचार और निष्पक्षता से कैसे करूँ?',
    explanationEn: 'The Gita asks the listener to reflect before choosing and values action for the common good. This may guide civic conscience; election rules and constitutional rights are determined by law.', explanationHi: 'गीता चुनाव से पहले विचार करने और लोक-कल्याण के कर्म को महत्व देती है। यह नागरिक विवेक को दिशा दे सकती है; निर्वाचन के नियम और संवैधानिक अधिकार विधि से तय होते हैं।', references: ['Bhagavad Gita 18.63', 'Bhagavad Gita 3.20'],
  },
  'Games, betting & lottery disputes': {
    questionEn: 'How can I notice when excitement or gain is clouding judgment?', questionHi: 'उत्तेजना या लाभ की चाह विवेक ढक रही हो, तो उसे कैसे पहचानूँ?',
    explanationEn: 'The Gita describes how fixation and desire can disturb judgment. This can prompt self-examination without shaming a person; gambling-related rights, addiction care and financial remedies need practical specialist support.', explanationHi: 'गीता बताती है कि आसक्ति और कामना विवेक को विचलित कर सकती हैं। यह बिना लज्जित किए आत्म-जाँच की प्रेरणा दे सकता है; जुए से जुड़े अधिकार, व्यसन की देखभाल और आर्थिक उपायों के लिए व्यावहारिक विशेषज्ञ सहायता लें।', references: ['Bhagavad Gita 2.62–63', 'Bhagavad Gita 16.21'],
  },
  'Court orders, delay & compliance': {
    questionEn: 'How can people preserve truth and patience while seeking a fair resolution?', questionHi: 'निष्पक्ष समाधान खोजते समय सत्य और धैर्य कैसे बनाए रखें?',
    explanationEn: 'The Taittiriya Upanishad asks learners to speak truth and act in accordance with dharma. These are ethical commitments, not a reason to accept injustice or delay without seeking lawful remedies.', explanationHi: 'तैत्तिरीय उपनिषद् शिष्य को सत्य बोलने और धर्म के अनुसार चलने को कहता है। ये नैतिक संकल्प हैं; अन्याय या विलंब स्वीकार करने अथवा विधिक उपाय न खोजने का कारण नहीं।', references: ['Taittiriya Upanishad 1.11.1–2'],
  },
  'Tax, fees & government demands': {
    questionEn: 'What values should guide a fair relationship between public contribution and public good?', questionHi: 'जन-योगदान और जन-कल्याण के निष्पक्ष संबंध में कौन से मूल्य मार्गदर्शन दें?',
    explanationEn: 'The Gita’s teaching on work for the welfare of the world can invite reflection on shared duties and public benefit. It does not determine tax liability, assessment or appeal rights; those depend on current law.', explanationHi: 'गीता का लोक-कल्याण के लिए कर्म का उपदेश साझा कर्तव्य और सार्वजनिक हित पर विचार करा सकता है। यह कर-दायित्व, आकलन या अपील के अधिकार तय नहीं करता; वे प्रचलित विधि से तय होते हैं।', references: ['Bhagavad Gita 3.20'],
  },
  'Public participation & elections': {
    questionEn: 'How can I take part in civic life with discernment and regard for others?', questionHi: 'विवेक और दूसरों के हित का ध्यान रखकर नागरिक जीवन में भाग कैसे लूँ?',
    explanationEn: 'The Gita joins reflection before action with concern for the wider community. This can support thoughtful participation, while voting rights and election disputes are governed by constitutional and election law.', explanationHi: 'गीता कर्म से पहले विचार को व्यापक समुदाय की चिंता से जोड़ती है। यह सोच-विचार से भागीदारी का आधार हो सकता है; मतदान-अधिकार और चुनावी विवाद संविधान तथा निर्वाचन-विधि से तय होते हैं।', references: ['Bhagavad Gita 18.63', 'Bhagavad Gita 3.20'],
  },
  'Civil claims after injury or loss': {
    questionEn: 'How can I respond to another person’s injury or loss with fairness?', questionHi: 'दूसरे की चोट या हानि पर निष्पक्षता से कैसे उत्तर दूँ?',
    explanationEn: 'The Gita’s compassion and truthful-speech teachings support taking another person’s suffering seriously and communicating honestly. They do not decide negligence, compensation or liability.', explanationHi: 'गीता की करुणा और सत्य-वाणी की शिक्षा दूसरे के दुःख को गंभीरता से लेने और सत्यनिष्ठा से बात करने को बल देती है। वे असावधानी, क्षतिपूर्ति या उत्तरदायित्व तय नहीं करतीं।', references: ['Bhagavad Gita 12.13', 'Bhagavad Gita 17.15'],
  },
};

export const courtKeywordQuestions = courtKeywordClusters.map((cluster) => ({
  ...cluster,
  ...reflectionsByCategory[cluster.category],
}));
