import { readHref } from '@/lib/verse-paths';

/**
 * A guided, non-exhaustive map of recurring life questions from birth to death.
 * Answers are editorial summaries; references point readers to the source texts.
 */
export interface WisdomLifeQuestion {
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
  references: string[];
}

export interface WisdomLifeStage {
  id: string;
  titleEn: string;
  titleHi: string;
  introductionEn: string;
  introductionHi: string;
  questions: WisdomLifeQuestion[];
}

/** Stable anchor id for one life question, used by deep links (/#life-q-… on /wisdom-pathways/). */
export function wisdomQuestionAnchor(questionEn: string): string {
  return `life-q-${questionEn
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 48)}`;
}

/** Resolves a display citation from the life-questions library to its canonical reader URL. */
export function wisdomReferenceHref(reference: string): string {
  const gitaMatch = reference.match(/^Bhagavad Gita (\d+)\.(\d+)(?:[–-].*)?$/);
  if (gitaMatch) {
    return readHref('bhagavadgita', Number(gitaMatch[1]), Number(gitaMatch[2]));
  }
  if (reference === 'Bhagavata Purana 11.9.29') {
    return readHref('bhagavatapurana', 300, 29);
  }
  if (reference === 'Chandogya Upanishad 6.8.7') {
    return readHref('chandogya', 105, '6.8.7');
  }
  if (/^Taittiriya Upanishad 1\.11\./.test(reference)) {
    return readHref('taittiriya', 1, 11);
  }
  if (reference === 'Taittiriya Upanishad 2.1.1') {
    return readHref('taittiriya', 2, 1);
  }
  if (reference === 'Katha Upanishad 1.2.1–2') {
    return readHref('katha', 2, 1);
  }
  if (reference === 'Katha Upanishad 1.1–2.20') {
    return readHref('katha', 1, 20);
  }
  return '/scriptures/';
}

export const wisdomLifeStages: WisdomLifeStage[] = [
  {
    id: 'beginnings',
    titleEn: 'Beginnings, care & belonging',
    titleHi: 'आरम्भ, देखभाल और अपनापन',
    introductionEn: 'The earliest questions are often carried by families: how to welcome, protect and nurture a new life.',
    introductionHi: 'आरम्भ के प्रश्न प्रायः परिवार के होते हैं — नए जीवन का स्वागत, रक्षा और पालन कैसे करें।',
    questions: [
      { questionEn: 'Why am I born, and what can I do with this life?', questionHi: 'मेरा जन्म क्यों हुआ, और इस जीवन का क्या करूँ?', answerEn: 'The Bhagavata Purana presents human birth as a rare opportunity to seek the highest good and freedom. It does not assign one predetermined personal purpose; it asks how a person will use this life for understanding and spiritual growth.', answerHi: 'भागवत पुराण मानव जन्म को परम कल्याण और मुक्ति की खोज का दुर्लभ अवसर बताता है। वह हर व्यक्ति के लिए पहले से तय उद्देश्य नहीं बताता; वह पूछता है कि इस जीवन का उपयोग समझ और आध्यात्मिक उन्नति के लिए कैसे होगा।', references: ['Bhagavata Purana 11.9.29'] },
      { questionEn: 'What gives human life its deeper worth?', questionHi: 'मानव जीवन का गहरा मूल्य किसमें है?', answerEn: 'The Taittiriya Upanishad asks the student to honour the mother, father, teacher and guest. Its closing instruction joins learning with truth, responsible action and care for others; a person is valued through the way knowledge becomes conduct.', answerHi: 'तैत्तिरीय उपनिषद् शिष्य को माता, पिता, आचार्य और अतिथि का आदर करना सिखाता है। उसका अंतिम उपदेश ज्ञान को सत्य, उत्तरदायी कर्म और दूसरों की देखभाल से जोड़ता है; ज्ञान आचरण बने, यही जीवन का मूल्य है।', references: ['Taittiriya Upanishad 1.11.1–4'] },
      { questionEn: 'How should parents and elders care for the young?', questionHi: 'माता-पिता और बड़े बच्चों की देखभाल कैसे करें?', answerEn: 'The Taittiriya teaching makes reverence and responsibility part of a student’s return to family and society. Applied to care, it asks elders to model truthfulness, generosity and learning rather than demand respect without example.', answerHi: 'तैत्तिरीय उपनिषद् शिक्षा पूरी कर लौटते शिष्य को परिवार और समाज के प्रति उत्तरदायित्व स्मरण कराता है। देखभाल में इसका अर्थ है कि बड़े सत्य, उदारता और सीखने का उदाहरण दें; केवल आदर की माँग न करें।', references: ['Taittiriya Upanishad 1.11.1–4'] },
      { questionEn: 'Are we only the body that grows and changes?', questionHi: 'क्या हम केवल बढ़ता और बदलता शरीर हैं?', answerEn: 'The Gita compares embodied life to moving through childhood, youth and old age: bodily change is real, yet the knower is not reduced to any one stage. This is a contemplative teaching about identity, not a denial of bodily needs or care.', answerHi: 'गीता देहधारी जीवन में बाल्य, युवावस्था और वृद्धावस्था के बदलाव बताती है। शरीर बदलता है, फिर भी जानने वाले को किसी एक अवस्था तक सीमित नहीं किया जाता। यह आत्म-पहचान का चिंतन है, शरीर की आवश्यकताओं या देखभाल से अस्वीकार नहीं।', references: ['Bhagavad Gita 2.13'] },
      { questionEn: 'What does a good education prepare us for?', questionHi: 'अच्छी शिक्षा हमें किसके लिए तैयार करती है?', answerEn: 'The student’s closing instructions in the Taittiriya Upanishad are practical: speak truth, live by dharma, keep learning, and give with care. Education is fulfilled when understanding guides choices and relationships.', answerHi: 'तैत्तिरीय उपनिषद् के समापन निर्देश व्यावहारिक हैं — सत्य बोलें, धर्म से जिएँ, सीखते रहें और सोच-विचारकर दें। शिक्षा तब पूरी होती है जब समझ हमारे चुनाव और संबंधों को दिशा देती है।', references: ['Taittiriya Upanishad 1.11.1–4'] },
    ],
  },
  {
    id: 'learning',
    titleEn: 'Childhood, learning & character',
    titleHi: 'बाल्यावस्था, शिक्षा और चरित्र',
    introductionEn: 'Learning includes knowledge, self-regulation and the courage to ask for guidance.',
    introductionHi: 'शिक्षा में ज्ञान, आत्म-संयम और मार्गदर्शन माँगने का साहस — तीनों आते हैं।',
    questions: [
      { questionEn: 'How do I learn from someone wiser than me?', questionHi: 'अपने से अधिक जानने वाले से कैसे सीखूँ?', answerEn: 'The Gita describes learning through humility, sincere questions and service, followed by instruction from those who see clearly. It presents learning as an active relationship: listen, examine, ask and practise.', answerHi: 'गीता विनम्रता, सच्चे प्रश्न और सेवा के साथ स्पष्टदर्शी आचार्यों से सीखने को कहती है। सीखना सक्रिय संबंध है — सुनें, जाँचें, पूछें और अभ्यास करें।', references: ['Bhagavad Gita 4.34'] },
      { questionEn: 'How can I guide my mind when it is restless?', questionHi: 'चंचल मन को दिशा कैसे दूँ?', answerEn: 'Krishna tells Arjuna that the mind is difficult to steady, yet it can be trained through practice and dispassion. The point is patient repetition, not blaming oneself for distraction.', answerHi: 'श्रीकृष्ण अर्जुन से कहते हैं कि मन को स्थिर करना कठिन है, फिर भी अभ्यास और वैराग्य से उसे साधा जा सकता है। आशय धैर्य से बार-बार लौटना है, भटकने पर स्वयं को दोष देना नहीं।', references: ['Bhagavad Gita 6.35'] },
      { questionEn: 'How do habits shape what I become?', questionHi: 'नित्य के अभ्यास मेरे व्यक्तित्व को कैसे गढ़ते हैं?', answerEn: 'The Gita traces a chain from dwelling on objects to attachment, desire, anger and confused judgment. It invites us to notice the earliest links in a habit and redirect attention before the chain gathers force.', answerHi: 'गीता विषयों के चिंतन से आसक्ति, कामना, क्रोध और विवेक के भ्रम तक की कड़ी दिखाती है। अभ्यास के आरम्भिक चरण पहचानकर ध्यान को मोड़ना इस क्रम को बढ़ने से रोक सकता है।', references: ['Bhagavad Gita 2.62–63'] },
      { questionEn: 'What qualities help a person grow well?', questionHi: 'व्यक्ति के अच्छे विकास में कौन से गुण सहायक हैं?', answerEn: 'The Gita’s account of qualities that support freedom includes fearlessness, truthfulness, self-restraint, compassion and steadiness. These are cultivated capacities, not labels for judging a child or another person.', answerHi: 'गीता मुक्ति में सहायक गुणों में अभय, सत्य, आत्म-संयम, करुणा और स्थिरता गिनाती है। ये अभ्यास से बढ़ने वाले गुण हैं, किसी बच्चे या दूसरे व्यक्ति पर ठप्पा लगाने के साधन नहीं।', references: ['Bhagavad Gita 16.1–3'] },
    ],
  },
  {
    id: 'identity',
    titleEn: 'Youth, identity & direction',
    titleHi: 'युवावस्था, पहचान और दिशा',
    introductionEn: 'Questions about identity and desire can be met with honest self-inquiry and discernment.',
    introductionHi: 'पहचान और कामना के प्रश्नों का सामना सच्चे आत्म-विचार और विवेक से किया जा सकता है।',
    questions: [
      { questionEn: 'Who am I beneath changing roles and moods?', questionHi: 'बदलती भूमिकाओं और मनोदशाओं के पीछे मैं कौन हूँ?', answerEn: 'The Chandogya Upanishad’s teaching “That thou art” directs inquiry toward the underlying reality of the self. The Gita similarly distinguishes the changing body from the enduring self; these are contemplative claims within their traditions.', answerHi: 'छान्दोग्य उपनिषद् का “तत्त्वमसि” उपदेश आत्मा के मूल स्वरूप की ओर विचार ले जाता है। गीता भी बदलते शरीर और नित्य आत्मा में भेद करती है; ये अपनी परम्परा के दार्शनिक उपदेश हैं।', references: ['Chandogya Upanishad 6.8.7', 'Bhagavad Gita 2.13'] },
      { questionEn: 'How do I choose my path when others expect something else?', questionHi: 'जब दूसरों की अपेक्षाएँ अलग हों, तब अपना मार्ग कैसे चुनूँ?', answerEn: 'The Gita says one’s own dharma, even imperfectly practised, is preferable to another’s path performed well. Read with care: it asks for discernment about one’s responsibilities and capacities, not obedience to harm or a fixed social role.', answerHi: 'गीता कहती है कि अपने धर्म का अपूर्ण पालन भी दूसरे के मार्ग के अच्छे अनुकरण से श्रेष्ठ है। इसे सावधानी से समझें: यह अपनी जिम्मेदारियों और क्षमताओं पर विवेक माँगती है, हानि सहने या किसी तय सामाजिक भूमिका में बँधने को नहीं कहती।', references: ['Bhagavad Gita 3.35', 'Bhagavad Gita 18.47'] },
      { questionEn: 'How can I relate wisely to desire?', questionHi: 'कामना के साथ विवेकपूर्ण संबंध कैसे रखूँ?', answerEn: 'The Gita does not ask us to pretend that desire is absent; it describes how unexamined fixation can cloud judgment. Awareness, restraint and a larger purpose help keep desire from governing every choice.', answerHi: 'गीता कामना के न होने का दिखावा नहीं कहती; वह बताती है कि बिना जाँचा आग्रह विवेक ढक सकता है। सजगता, संयम और व्यापक उद्देश्य कामना को हर चुनाव पर प्रभावी होने से रोकते हैं।', references: ['Bhagavad Gita 2.62–63', 'Bhagavad Gita 3.37'] },
      { questionEn: 'How can I build confidence without arrogance?', questionHi: 'अहंकार के बिना आत्मविश्वास कैसे बढ़ाऊँ?', answerEn: 'The Gita honours courage and self-discipline while warning against pride and harshness. Confidence can rest on preparation, truthful self-assessment and willingness to learn, rather than superiority over others.', answerHi: 'गीता साहस और आत्म-संयम का आदर करती है और दम्भ तथा कठोरता से सावधान करती है। आत्मविश्वास तैयारी, सच्चे आत्म-मूल्यांकन और सीखने की तत्परता पर टिक सकता है, दूसरों से श्रेष्ठ होने पर नहीं।', references: ['Bhagavad Gita 16.1–4'] },
      { questionEn: 'How do I tell the merely pleasant from what is truly good for me?', questionHi: 'जो अच्छा लगता है और जो सच में हितकारी है, उनमें भेद कैसे करूँ?', answerEn: 'The Katha Upanishad contrasts the immediately pleasant with the good that supports lasting growth. It invites patient discernment about consequences and values, rather than treating every pleasure as wrong or every difficult choice as automatically right.', answerHi: 'कठोपनिषद् तत्काल प्रिय लगने वाली बात और दीर्घ कल्याण देने वाले श्रेय में भेद करता है। यह परिणाम और मूल्यों पर धैर्य से विचार करने को कहता है; हर सुख को अनुचित या हर कठिन चुनाव को स्वतः उचित नहीं बताता।', references: ['Katha Upanishad 1.2.1–2'] },
      { questionEn: 'Whose guidance should I trust when I face a difficult choice?', questionHi: 'कठिन चुनाव में किसके मार्गदर्शन पर विश्वास करूँ?', answerEn: 'The Gita recommends learning through respectful questions and guidance from people with insight, then asks the listener to reflect and choose. This suggests checking advice with reason, experience and conscience instead of surrendering judgment to status or pressure.', answerHi: 'गीता विनम्र प्रश्नों और ज्ञानी जनों के मार्गदर्शन से सीखने को कहती है, फिर सुनने वाले से विचार करके चुनाव करने को कहती है। इससे सीख मिलती है कि सलाह को विवेक, अनुभव और अंतरात्मा से परखें; पद या बाहरी आग्रह के आगे अपना निर्णय न छोड़ें।', references: ['Bhagavad Gita 4.34', 'Bhagavad Gita 18.63'] },
    ],
  },
  {
    id: 'relationships',
    titleEn: 'Relationships, work & responsibility',
    titleHi: 'संबंध, काम और उत्तरदायित्व',
    introductionEn: 'Scriptural guidance connects inner discipline with how we speak, work and care for other people.',
    introductionHi: 'शास्त्रीय शिक्षा भीतर के अनुशासन को वाणी, काम और दूसरों की देखभाल से जोड़ती है।',
    questions: [
      { questionEn: 'How can I act without being consumed by results?', questionHi: 'फल की चिंता में डूबे बिना कर्म कैसे करूँ?', answerEn: 'The Gita asks a person to act, while relinquishing ownership of the fruits and avoiding attachment to inaction. It does not promise control over outcomes; it clarifies where care and responsibility belong: in the quality of one’s action.', answerHi: 'गीता कर्म करने, फल पर अपना अधिकार छोड़ने और अकर्मण्यता से बचने को कहती है। वह परिणामों पर नियंत्रण का वचन नहीं देती; वह बताती है कि हमारी सावधानी और जिम्मेदारी कर्म की गुणवत्ता में है।', references: ['Bhagavad Gita 2.47', 'Bhagavad Gita 2.48'] },
      { questionEn: 'What makes work meaningful?', questionHi: 'काम को अर्थपूर्ण क्या बनाता है?', answerEn: 'The Gita presents work done without selfish clinging as a way of contributing to the larger order of life. Meaning grows through skill, responsibility and offering one’s effort, even when outcomes remain uncertain.', answerHi: 'गीता स्वार्थपूर्ण आसक्ति से मुक्त कर्म को जीवन की व्यापक व्यवस्था में योगदान का मार्ग बताती है। कौशल, जिम्मेदारी और अपने प्रयत्न को अर्पित करना काम को अर्थ देता है, भले परिणाम अनिश्चित रहें।', references: ['Bhagavad Gita 3.19', 'Bhagavad Gita 3.30'] },
      { questionEn: 'How should I speak when emotions are strong?', questionHi: 'भाव तीव्र हों तब मुझे कैसे बोलना चाहिए?', answerEn: 'The Gita describes disciplined speech as truthful, kind, beneficial and not needlessly agitating. This does not require silence about harm; it asks us to speak clearly without cruelty.', answerHi: 'गीता संयमित वाणी को सत्य, हितकारी, प्रिय और अनावश्यक उद्वेग न देने वाली बताती है। इसका अर्थ हानि पर चुप रहना नहीं; स्पष्ट बोलना है, कठोरता के बिना।', references: ['Bhagavad Gita 17.15'] },
      { questionEn: 'How do I care for others while keeping inner steadiness?', questionHi: 'भीतर स्थिर रहते हुए दूसरों की देखभाल कैसे करूँ?', answerEn: 'The Gita praises compassion, friendliness and freedom from possessiveness as marks of a devotee dear to Krishna. Care is not indifference: it is concern expressed without making another person an object to control.', answerHi: 'गीता करुणा, मैत्री और ममता के बंधन से मुक्त भाव को प्रिय भक्त के लक्षण कहती है। देखभाल उदासीनता नहीं; यह दूसरे को अपने वश में किए बिना प्रकट हुई चिंता है।', references: ['Bhagavad Gita 12.13–14'] },
      { questionEn: 'What should guide a difficult ethical choice?', questionHi: 'कठिन नैतिक चुनाव में किस बात को आधार बनाऊँ?', answerEn: 'The Gita asks Arjuna to examine duty, consequence, motive and steadiness rather than act from panic or self-interest alone. Its teaching on one’s own dharma should be read alongside compassion, non-harm and sound counsel.', answerHi: 'गीता अर्जुन से केवल घबराहट या स्वार्थ से नहीं, बल्कि कर्तव्य, परिणाम, हेतु और स्थिरता पर विचार कर कर्म करने को कहती है। अपने धर्म की शिक्षा को करुणा, अहिंसा और उचित परामर्श के साथ पढ़ना चाहिए।', references: ['Bhagavad Gita 18.30', 'Bhagavad Gita 18.47'] },
      { questionEn: 'Can I forgive someone and still keep a boundary?', questionHi: 'क्या क्षमा करते हुए भी अपनी सीमा बनाए रख सकता हूँ?', answerEn: 'The Gita praises freedom from hatred and goodwill toward others. Forgiveness can be an inner release; it does not require renewed contact, unsafe reconciliation or giving up protection and accountability.', answerHi: 'गीता द्वेष से मुक्त रहने और सबके प्रति मैत्री रखने को महत्व देती है। क्षमा मन का भार छोड़ना हो सकती है; इसके लिए फिर से संपर्क, असुरक्षित मेल-मिलाप, सुरक्षा छोड़ना या उत्तरदायित्व से पीछे हटना आवश्यक नहीं।', references: ['Bhagavad Gita 12.13–14', 'Bhagavad Gita 16.2–3'] },
      { questionEn: 'How should I use power or authority over others?', questionHi: 'दूसरों पर मिले अधिकार या शक्ति का उपयोग कैसे करूँ?', answerEn: 'The Gita observes that people learn from the conduct of those they follow and commends action for the welfare of the world. Authority therefore carries responsibility to model fairness and care; scripture does not replace the rules that govern a role.', answerHi: 'गीता बताती है कि लोग अपने मार्गदर्शकों के आचरण से सीखते हैं और लोक-कल्याण के कर्म को महत्व देती है। इसलिए अधिकार के साथ निष्पक्षता और देखभाल का उदाहरण देने की जिम्मेदारी आती है; किसी पद के नियमों का स्थान शास्त्र नहीं लेता।', references: ['Bhagavad Gita 3.20–21'] },
    ],
  },
  {
    id: 'hardship',
    titleEn: 'Suffering, change & later life',
    titleHi: 'दुःख, परिवर्तन और जीवन का उत्तरार्ध',
    introductionEn: 'The texts offer ways to contemplate change and respond with steadiness; they do not replace practical care or companionship.',
    introductionHi: 'ग्रंथ परिवर्तन पर विचार और स्थिर उत्तर देने के मार्ग बताते हैं; वे व्यावहारिक देखभाल या साथ का स्थान नहीं लेते।',
    questions: [
      { questionEn: 'Why does life include pain and change?', questionHi: 'जीवन में पीड़ा और परिवर्तन क्यों आते हैं?', answerEn: 'The Gita notes that contact with changing conditions brings heat and cold, pleasure and pain, which arise and pass. It invites endurance and discernment; it does not say that another person’s pain should be dismissed.', answerHi: 'गीता बताती है कि बदलती परिस्थितियों के संपर्क से सुख-दुःख और शीत-उष्ण आते-जाते हैं। वह धैर्य और विवेक का आमंत्रण देती है; किसी के दुःख को छोटा मानने की अनुमति नहीं।', references: ['Bhagavad Gita 2.14'] },
      { questionEn: 'How can I meet failure or success with balance?', questionHi: 'सफलता या असफलता में संतुलन कैसे रखूँ?', answerEn: 'The Gita calls for evenness in success and failure and identifies that steadiness as yoga. Balance does not erase learning or emotion; it helps us respond without letting either outcome define our whole worth.', answerHi: 'गीता सफलता और असफलता में समत्व को योग कहती है। संतुलन सीखने या भावों को मिटाता नहीं; वह किसी एक परिणाम को हमारे पूरे मूल्य का निर्णय बनने से रोकता है।', references: ['Bhagavad Gita 2.48'] },
      { questionEn: 'How can I steady myself when the mind is distressed?', questionHi: 'मन व्याकुल हो तब स्वयं को कैसे स्थिर करूँ?', answerEn: 'The Gita’s practice is gradual: whenever the restless mind wanders, bring it back and place it in the self. This is a contemplative discipline, not a substitute for medical or mental-health support when needed.', answerHi: 'गीता का अभ्यास धीरे-धीरे है: मन जहाँ-जहाँ भटके, उसे लौटाकर आत्मा में स्थिर करें। यह ध्यान का अनुशासन है; आवश्यकता होने पर उपचार या मानसिक स्वास्थ्य सहायता का स्थान नहीं।', references: ['Bhagavad Gita 6.26'] },
      { questionEn: 'What can give direction in old age?', questionHi: 'वृद्धावस्था में दिशा किससे मिल सकती है?', answerEn: 'The Gita’s account of bodily change reminds readers that identity need not rest only on youth, strength or social role. Its wider path calls for knowledge, devotion and steadiness in action at every stage of life.', answerHi: 'देह के बदलाव पर गीता का विचार स्मरण कराता है कि पहचान केवल युवावस्था, बल या सामाजिक भूमिका पर न टिके। उसका व्यापक मार्ग जीवन की हर अवस्था में ज्ञान, भक्ति और कर्म की स्थिरता को महत्व देता है।', references: ['Bhagavad Gita 2.13', 'Bhagavad Gita 12.13–14'] },
      { questionEn: 'How do I live with loss?', questionHi: 'हानि के साथ जीवन कैसे जिऊँ?', answerEn: 'In the Gita, Krishna responds to Arjuna’s grief by distinguishing what changes from the enduring self. The teaching offers a contemplative frame for grief; it should accompany, not silence, mourning and human support.', answerHi: 'गीता में श्रीकृष्ण अर्जुन के शोक के उत्तर में बदलने वाली देह और नित्य आत्मा का भेद बताते हैं। यह शोक पर चिंतन का आधार देता है; शोक-प्रकटन और मानवीय सहारे को दबाने के लिए नहीं।', references: ['Bhagavad Gita 2.11–25'] },
      { questionEn: 'What can I do when anger is taking over my judgment?', questionHi: 'क्रोध विवेक पर प्रबल हो रहा हो, तब मैं क्या करूँ?', answerEn: 'The Gita traces how fixation can feed desire, anger and confused judgment. Noticing the chain early, pausing and choosing a non-harmful response can interrupt it; this is guidance for conduct, not blame for strong feelings.', answerHi: 'गीता बताती है कि किसी बात में अटकना कामना, क्रोध और भ्रमित विवेक को बढ़ा सकता है। इस क्रम को जल्दी पहचानना, रुकना और अहिंसक उत्तर चुनना उसे तोड़ सकता है; यह आचरण का मार्गदर्शन है, तीव्र भावों के लिए दोष नहीं।', references: ['Bhagavad Gita 2.62–63', 'Bhagavad Gita 16.21'] },
      { questionEn: 'How can I keep hope when I cannot control what happens next?', questionHi: 'आगे क्या होगा यह मेरे वश में न हो, तब आशा कैसे बनाए रखूँ?', answerEn: 'The Gita directs attention toward the next responsible action and describes the mind as something that can be trained through practice. Hope here is not a promise of a desired outcome; it is the possibility of meeting uncertainty with care and steadiness.', answerHi: 'गीता ध्यान को अगले उत्तरदायी कर्म पर ले जाती है और अभ्यास से मन को साधने की बात करती है। यहाँ आशा मनचाहा परिणाम मिलने का वचन नहीं; अनिश्चितता में सावधानी और स्थिरता से आगे बढ़ने की संभावना है।', references: ['Bhagavad Gita 6.5', 'Bhagavad Gita 6.26', 'Bhagavad Gita 2.47'] },
      { questionEn: 'How should I respond to illness without blaming myself?', questionHi: 'बीमारी का सामना स्वयं को दोष दिए बिना कैसे करूँ?', answerEn: 'The Gita teaches steadiness amid changing bodily conditions, while the Upanishadic tradition also honours food, breath and embodied life. These teachings can support courage and care; illness is not proof of spiritual failure, and scripture is no substitute for medical care.', answerHi: 'गीता शरीर की बदलती दशाओं में स्थिरता का उपदेश देती है, और उपनिषद् की परम्परा अन्न, प्राण तथा देहधारी जीवन का भी आदर करती है। ये शिक्षाएँ साहस और देखभाल को सहारा दे सकती हैं; बीमारी आध्यात्मिक कमी का प्रमाण नहीं, और शास्त्र उपचार का स्थान नहीं।', references: ['Bhagavad Gita 2.14', 'Taittiriya Upanishad 2.1.1'] },
      { questionEn: 'What does a wise response to poverty and need look like?', questionHi: 'गरीबी और आवश्यकता के समय विवेकपूर्ण व्यवहार क्या है?', answerEn: 'The Taittiriya Upanishad teaches giving with faith, care, modesty and understanding. The Gita likewise distinguishes generous giving from giving that humiliates or burdens the recipient; giving should respect dignity and does not replace public responsibility or practical support.', answerHi: 'तैत्तिरीय उपनिषद् श्रद्धा, आदर, विनम्रता और समझ के साथ दान देने की शिक्षा देता है। गीता भी ऐसे दान को उचित मानती है जो पाने वाले को लज्जित या बोझिल न करे; दान में गरिमा का ध्यान हो और वह सार्वजनिक उत्तरदायित्व या व्यावहारिक सहारे का स्थान न ले।', references: ['Taittiriya Upanishad 1.11.3', 'Bhagavad Gita 17.20–22'] },
    ],
  },
  {
    id: 'death',
    titleEn: 'Death, remembrance & liberation',
    titleHi: 'मृत्यु, स्मरण और मुक्ति',
    introductionEn: 'The Gita and Upanishads treat mortality directly, inviting reflection on the self, attention and liberation.',
    introductionHi: 'गीता और उपनिषद् मृत्यु पर सीधे विचार करते हैं और आत्मा, ध्यान तथा मुक्ति की खोज का आमंत्रण देते हैं।',
    questions: [
      { questionEn: 'What happens to us at death?', questionHi: 'मृत्यु के समय हमारे साथ क्या होता है?', answerEn: 'The Gita teaches that the embodied self leaves one body and takes another, comparing this to changing worn garments. This expresses the text’s view of rebirth; traditions and readers interpret the teaching in different ways.', answerHi: 'गीता कहती है कि देहधारी आत्मा एक शरीर छोड़कर दूसरा धारण करती है; इसकी तुलना पुराने वस्त्र बदलने से की गई है। यह पुनर्जन्म के विषय में ग्रंथ का मत है; परम्पराओं और पाठकों की व्याख्याएँ भिन्न हो सकती हैं।', references: ['Bhagavad Gita 2.22'] },
      { questionEn: 'Does death end the self?', questionHi: 'क्या मृत्यु आत्मा का अंत है?', answerEn: 'The Gita describes the self as unborn, enduring and not destroyed when the body is destroyed. This is a central spiritual teaching of the Gita, offered for reflection rather than as a biological claim.', answerHi: 'गीता आत्मा को अजन्मा, नित्य और शरीर के नष्ट होने पर भी अविनाशी बताती है। यह गीता का प्रमुख आध्यात्मिक उपदेश है, जैविक दावा नहीं।', references: ['Bhagavad Gita 2.20'] },
      { questionEn: 'How should awareness of death shape today?', questionHi: 'मृत्यु का स्मरण आज के जीवन को कैसे दिशा दे?', answerEn: 'The Katha Upanishad places Nachiketa’s search for what survives death at the heart of its teaching. The Gita also urges remembrance of the highest reality; together, they turn mortality into a call to examine what is truly worth pursuing.', answerHi: 'कठोपनिषद् में नचिकेता की मृत्यु के पार के सत्य की खोज उपदेश के केंद्र में है। गीता भी परम सत्य के स्मरण को कहती है; ये शिक्षाएँ मृत्यु-बोध से यह पूछने को प्रेरित करती हैं कि वास्तव में किसका अनुसरण करना चाहिए।', references: ['Katha Upanishad 1.1–2.20', 'Bhagavad Gita 8.5–7'] },
      { questionEn: 'How can I face the death of someone I love?', questionHi: 'प्रिय जन की मृत्यु का सामना कैसे करूँ?', answerEn: 'Krishna does not answer Arjuna’s grief with contempt; he offers a teaching about the enduring self and the changing body. The text can support reflection, while grief itself deserves time, community and compassionate care.', answerHi: 'श्रीकृष्ण अर्जुन के शोक को तुच्छ नहीं कहते; वे नित्य आत्मा और बदलती देह का उपदेश देते हैं। यह चिंतन का आधार हो सकता है, और शोक को समय, अपने जनों तथा करुणामय देखभाल की आवश्यकता रहती है।', references: ['Bhagavad Gita 2.11–25'] },
      { questionEn: 'What is liberation, and how may one seek it?', questionHi: 'मुक्ति क्या है और उसकी खोज कैसे करें?', answerEn: 'The Gita describes knowing Krishna in truth as leading to entry into the divine, and closes by inviting refuge in the highest. The Katha Upanishad asks the seeker to choose the good over the merely pleasant. These are distinct but related paths of liberation in their texts.', answerHi: 'गीता श्रीकृष्ण को तत्त्व से जानने को दिव्य प्राप्ति का मार्ग बताती है और अंत में परम आश्रय का आमंत्रण देती है। कठोपनिषद् साधक से प्रिय लगने वाले और वास्तव में श्रेयस्कर के बीच चुनाव करने को कहता है। दोनों ग्रंथ मुक्ति के जुड़े हुए, पर अलग मार्ग बताते हैं।', references: ['Bhagavad Gita 18.55', 'Bhagavad Gita 18.66', 'Katha Upanishad 1.2.1–2'] },
      { questionEn: 'How can I support someone who is nearing death?', questionHi: 'मृत्यु के निकट व्यक्ति का साथ कैसे दूँ?', answerEn: 'The Gita’s descriptions of compassion and steadiness can guide a caring presence: listen, honour the person’s wishes and let them remain connected with people and practices that matter to them. Spiritual comfort should accompany appropriate medical care and must not impose beliefs.', answerHi: 'गीता की करुणा और स्थिरता की शिक्षा स्नेहपूर्ण साथ का मार्ग दे सकती है: सुनें, व्यक्ति की इच्छा का आदर करें और उन्हें अपने प्रिय लोगों तथा साधना से जुड़े रहने दें। आध्यात्मिक सहारा उचित उपचार के साथ हो और किसी पर मान्यता न थोपी जाए।', references: ['Bhagavad Gita 12.13–14', 'Bhagavad Gita 6.26'] },
      { questionEn: 'What kind of legacy is worth leaving?', questionHi: 'किस प्रकार की विरासत छोड़ना सार्थक है?', answerEn: 'The Gita honours actions that sustain the common good, while the Taittiriya Upanishad asks learners to live truthfully and continue learning. A meaningful legacy can be the care, knowledge and integrity passed on through one’s conduct, not only possessions or status.', answerHi: 'गीता लोक-कल्याण को सँभालने वाले कर्म का आदर करती है, और तैत्तिरीय उपनिषद् सत्य से जीने तथा सीखते रहने को कहता है। सार्थक विरासत आचरण से आगे पहुँचाई गई देखभाल, ज्ञान और सत्यनिष्ठा हो सकती है; केवल संपत्ति या पद नहीं।', references: ['Bhagavad Gita 3.20', 'Taittiriya Upanishad 1.11.1–4'] },
    ],
  },
];
