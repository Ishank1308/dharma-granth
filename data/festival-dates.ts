// Major festival and observance dates for the practice dashboard's
// festival reminder. Hindu festivals follow the lunar calendar, so exact
// dates vary by region and pañcāṅga — these are widely published dates for
// India and should be treated as approximate. The UI surfaces a "confirm
// locally" note wherever these are shown.
//
// Rich cultural detail for each festival lives in `data/festivals.ts`
// (the /festivals page); this file is only the dated calendar.

export interface FestivalDate {
  name: string;
  nameHindi?: string;
  /** ISO date, local calendar day. */
  date: string;
  note?: string;
  /** id into data/festivals.ts, when a detail page section exists. */
  festivalId?: string;
}

export const FESTIVAL_DATES: FestivalDate[] = [
  { name: 'Guru Purnima', nameHindi: 'गुरु पूर्णिमा', date: '2026-07-29', note: 'Honouring the guru — reading Vyasa and one\'s own teachers.', festivalId: 'guru-purnima' },
  { name: 'Nag Panchami', nameHindi: 'नाग पंचमी', date: '2026-08-17', festivalId: 'nag-panchami' },
  { name: 'Raksha Bandhan', nameHindi: 'रक्षा बंधन', date: '2026-08-28', festivalId: 'raksha-bandhan' },
  { name: 'Krishna Janmashtami', nameHindi: 'कृष्ण जन्माष्टमी', date: '2026-09-04', note: 'A day for the Bhagavad Gita and Bhagavata Purana.', festivalId: 'janmashtami' },
  { name: 'Ganesh Chaturthi', nameHindi: 'गणेश चतुर्थी', date: '2026-09-14', festivalId: 'ganesh-chaturthi' },
  { name: 'Sharad Navaratri begins', nameHindi: 'शरद नवरात्रि', date: '2026-10-11', note: 'Nine nights of the Devi — Durga Saptashati recitation.', festivalId: 'navaratri' },
  { name: 'Durga Ashtami', nameHindi: 'दुर्गा अष्टमी', date: '2026-10-18' },
  { name: 'Vijayadashami (Dussehra)', nameHindi: 'विजयादशमी', date: '2026-10-20', festivalId: 'dussehra' },
  { name: 'Sharad Purnima', nameHindi: 'शरद पूर्णिमा', date: '2026-10-25', festivalId: 'sharad-purnima' },
  { name: 'Dhanteras', nameHindi: 'धनतेरस', date: '2026-11-06', festivalId: 'dhanteras' },
  { name: 'Diwali', nameHindi: 'दीपावली', date: '2026-11-08', festivalId: 'diwali' },
  { name: 'Govardhan Puja', nameHindi: 'गोवर्धन पूजा', date: '2026-11-10', festivalId: 'govardhan-puja' },
  { name: 'Bhai Dooj', nameHindi: 'भाई दूज', date: '2026-11-11', festivalId: 'bhai-dooj' },
  { name: 'Kartik Purnima / Dev Deepawali', nameHindi: 'कार्तिक पूर्णिमा', date: '2026-11-24', festivalId: 'kartik-purnima' },
  { name: 'Masik Shivaratri', nameHindi: 'मासिक शिवरात्रि', date: '2026-12-07', note: 'Night worship of Shiva on Krishna Chaturdashi.', festivalId: 'masik-shivaratri' },
  { name: 'Gita Jayanti', nameHindi: 'गीता जयंती', date: '2026-12-20', note: 'The day the Bhagavad Gita was spoken — a day to read it.', festivalId: 'gita-jayanti' },
  { name: 'Vaikuntha Ekadashi', nameHindi: 'वैकुंठ एकादशी', date: '2026-12-20', note: 'The Vaikuntha gate is opened in Vishnu temples of the South.', festivalId: 'vaikuntha-ekadashi' },
  { name: 'Dattatreya Jayanti', nameHindi: 'दत्तात्रेय जयंती', date: '2026-12-23', festivalId: 'dattatreya-jayanti' },
  { name: 'Kalashtami', nameHindi: 'कालाष्टमी', date: '2026-12-30', note: 'The monthly fast for Kalabhairava.', festivalId: 'kalabhairav-jayanti' },
  { name: 'Kalashtami', nameHindi: 'कालाष्टमी', date: '2027-01-29', note: 'The monthly fast for Kalabhairava.', festivalId: 'kalabhairav-jayanti' },
  { name: 'Masik Shivaratri', nameHindi: 'मासिक शिवरात्रि', date: '2027-01-05', note: 'Night worship of Shiva on Krishna Chaturdashi.', festivalId: 'masik-shivaratri' },
  { name: 'Lohri', nameHindi: 'लोहड़ी', date: '2027-01-14', note: 'The evening before Makar Sankranti; many calendars print 13 January.', festivalId: 'lohri' },
  { name: 'Pongal (Thai Pongal)', nameHindi: 'पोंगल', date: '2027-01-15', note: 'Bhogi the day before; Mattu Pongal the day after.', festivalId: 'pongal' },
  { name: 'Makar Sankranti', nameHindi: 'मकर संक्रांति', date: '2027-01-15', festivalId: 'makar-sankranti' },
  { name: 'Masik Shivaratri', nameHindi: 'मासिक शिवरात्रि', date: '2027-02-04', note: 'Night worship of Shiva on Krishna Chaturdashi.', festivalId: 'masik-shivaratri' },
  { name: 'Sakat Chauth (Sankashti Chaturthi)', nameHindi: 'सकट चौथ', date: '2027-01-25', festivalId: 'sankashti-chaturthi' },
  { name: 'Vasant Panchami', nameHindi: 'वसंत पंचमी', date: '2027-02-11', note: 'Saraswati Puja — auspicious for beginning study.', festivalId: 'vasant-panchami' },
  { name: 'Mauni Amavasya', nameHindi: 'मौनी अमावस्या', date: '2027-02-06', festivalId: 'mauni-amavasya' },
  { name: 'Ratha Saptami', nameHindi: 'रथ सप्तमी', date: '2027-02-13', festivalId: 'ratha-saptami' },
  { name: 'Narmada Jayanti', nameHindi: 'नर्मदा जयंती', date: '2027-02-13', festivalId: 'narmada-jayanti' },
  { name: 'Bhishma Ashtami', nameHindi: 'भीष्म अष्टमी', date: '2027-02-14', note: 'Tarpana of sesame and water for Bhishma.', festivalId: 'bhishma-ashtami' },
  { name: 'Magha Purnima', nameHindi: 'माघ पूर्णिमा', date: '2027-02-20', note: 'The last bath of Magha; Kalpavas ends at Prayag.', festivalId: 'magha-purnima' },
  { name: 'Maha Shivaratri', nameHindi: 'महा शिवरात्रि', date: '2027-03-06', note: 'Night vigil and japa of Shiva.', festivalId: 'shivaratri' },
  { name: 'Somvati Amavasya', nameHindi: 'सोमवती अमावस्या', date: '2027-03-08', note: 'Amavasya lasts till mid-afternoon.', festivalId: 'somvati-amavasya' },
  { name: 'Holi', nameHindi: 'होली', date: '2027-03-22', festivalId: 'holi' },
  { name: 'Sheetala Ashtami (Basoda)', nameHindi: 'शीतला अष्टमी', date: '2027-03-30', note: 'Food is cooked the day before, on Sheetala Saptami.', festivalId: 'sheetala-ashtami' },
  { name: 'Gangaur', nameHindi: 'गणगौर', date: '2027-04-09', festivalId: 'gangaur' },
  { name: 'Ugadi / Gudi Padwa', nameHindi: 'उगादि · गुड़ी पड़वा', date: '2027-04-07', festivalId: 'ugadi-gudi-padwa' },
  { name: 'Baisakhi (Mesha Sankranti)', nameHindi: 'बैसाखी', date: '2027-04-14', note: 'Solar new year; Vishu and Puthandu are kept on 14 or 15 April by local rule.', festivalId: 'baisakhi' },
  { name: 'Ram Navami', nameHindi: 'राम नवमी', date: '2027-04-15', note: 'Birth of Sri Rama — Ramayana and Ramcharitmanas path.', festivalId: 'ramnavami' },
  { name: 'Hanuman Jayanti', nameHindi: 'हनुमान जयंती', date: '2027-04-20', festivalId: 'hanuman-jayanti' },
  { name: 'Akshaya Tritiya', nameHindi: 'अक्षय तृतीया', date: '2027-05-09', festivalId: 'akshaya-tritiya' },
  { name: 'Ganga Saptami', nameHindi: 'गंगा सप्तमी', date: '2027-05-12', festivalId: 'ganga-saptami' },
  { name: 'Sita Navami', nameHindi: 'सीता नवमी', date: '2027-05-14', festivalId: 'sita-navami' },
  { name: 'Narasimha Jayanti', nameHindi: 'नृसिंह जयंती', date: '2027-05-18', festivalId: 'narasimha-jayanti' },
  { name: 'Buddha Purnima', nameHindi: 'बुद्ध पूर्णिमा', date: '2027-05-20', festivalId: 'buddha-purnima' },
  { name: 'Vat Savitri Vrat', nameHindi: 'वट सावित्री व्रत', date: '2027-06-04', note: 'Jyeshtha Amavasya, kept in North India.', festivalId: 'vat-savitri' },
  { name: 'Shani Jayanti', nameHindi: 'शनि जयंती', date: '2027-06-04', note: 'Jyeshtha Amavasya; Vaishakha Amavasya in the southern and western calendars.', festivalId: 'shani-jayanti' },
  { name: 'Ganga Dussehra', nameHindi: 'गंगा दशहरा', date: '2027-06-13', festivalId: 'ganga-dussehra' },
  { name: 'Nirjala Ekadashi', nameHindi: 'निर्जला एकादशी', date: '2027-06-14', festivalId: 'nirjala-ekadashi' },
  { name: 'Vat Purnima', nameHindi: 'वट पूर्णिमा', date: '2027-06-18', note: 'Jyeshtha Purnima, kept in Maharashtra, Gujarat and the South.', festivalId: 'vat-savitri' },
  { name: 'Jagannath Ratha Yatra', nameHindi: 'जगन्नाथ रथयात्रा', date: '2027-07-05', festivalId: 'rath-yatra' },
  { name: 'Devshayani Ekadashi', nameHindi: 'देवशयनी एकादशी', date: '2027-07-14', note: 'Chaturmasya begins.', festivalId: 'devshayani-ekadashi' },
  { name: 'Guru Purnima', nameHindi: 'गुरु पूर्णिमा', date: '2027-07-18', festivalId: 'guru-purnima' },
  { name: 'Somvati Amavasya', nameHindi: 'सोमवती अमावस्या', date: '2027-08-02', note: 'Amavasya lasts till mid-afternoon.', festivalId: 'somvati-amavasya' },
  { name: 'Hariyali Teej', nameHindi: 'हरियाली तीज', date: '2027-08-04', festivalId: 'hariyali-teej' },
  { name: 'Nag Panchami', nameHindi: 'नाग पंचमी', date: '2027-08-06', festivalId: 'nag-panchami' },
  { name: 'Raksha Bandhan', nameHindi: 'रक्षा बंधन', date: '2027-08-17', festivalId: 'raksha-bandhan' },
  { name: 'Krishna Janmashtami', nameHindi: 'कृष्ण जन्माष्टमी', date: '2027-08-25', note: 'A day for the Bhagavad Gita and Bhagavata Purana.', festivalId: 'janmashtami' },
  { name: 'Hartalika Teej', nameHindi: 'हरतालिका तीज', date: '2027-09-03', festivalId: 'hartalika-teej' },
  { name: 'Ganesh Chaturthi', nameHindi: 'गणेश चतुर्थी', date: '2027-09-04', festivalId: 'ganesh-chaturthi' },
  { name: 'Rishi Panchami', nameHindi: 'ऋषि पंचमी', date: '2027-09-05', festivalId: 'rishi-panchami' },
  { name: 'Radha Ashtami', nameHindi: 'राधा अष्टमी', date: '2027-09-08', festivalId: 'radha-ashtami' },
  { name: 'Vamana Jayanti', nameHindi: 'वामन जयंती', date: '2027-09-12', festivalId: 'vamana-jayanti' },
  { name: 'Onam (Thiruvonam)', nameHindi: 'ओणम', date: '2027-09-12', festivalId: 'onam' },
  { name: 'Anant Chaturdashi', nameHindi: 'अनंत चतुर्दशी', date: '2027-09-14', note: 'Ganesh Visarjan.', festivalId: 'anant-chaturdashi' },
  { name: 'Pitru Paksha begins', nameHindi: 'पितृ पक्ष आरंभ', date: '2027-09-16', festivalId: 'pitru-paksha' },
  { name: 'Sarva Pitru Amavasya', nameHindi: 'सर्वपितृ अमावस्या', date: '2027-09-29', note: 'The last day of Pitru Paksha.', festivalId: 'pitru-paksha' },
  { name: 'Sharad Navaratri begins', nameHindi: 'शारदीय नवरात्रि', date: '2027-09-30', note: 'Nine nights of the Devi — Durga Saptashati recitation.', festivalId: 'navaratri' },
  { name: 'Durga Ashtami', nameHindi: 'दुर्गा अष्टमी', date: '2027-10-07' },
  { name: 'Vijayadashami (Dussehra)', nameHindi: 'विजयादशमी', date: '2027-10-09', festivalId: 'dussehra' },
  { name: 'Sharad Purnima', nameHindi: 'शरद पूर्णिमा', date: '2027-10-14', festivalId: 'sharad-purnima' },
  { name: 'Karwa Chauth', nameHindi: 'करवा चौथ', date: '2027-10-18', festivalId: 'karwa-chauth' },
  { name: 'Dhanteras', nameHindi: 'धनतेरस', date: '2027-10-27', festivalId: 'dhanteras' },
  { name: 'Narak Chaturdashi (Chhoti Diwali)', nameHindi: 'नरक चतुर्दशी', date: '2027-10-28', note: 'Oil bath before sunrise.', festivalId: 'narak-chaturdashi' },
  { name: 'Diwali', nameHindi: 'दीपावली', date: '2027-10-29', festivalId: 'diwali' },
  { name: 'Govardhan Puja', nameHindi: 'गोवर्धन पूजा', date: '2027-10-30', festivalId: 'govardhan-puja' },
  { name: 'Bhai Dooj', nameHindi: 'भाई दूज', date: '2027-10-31', festivalId: 'bhai-dooj' },
  { name: 'Chhath Puja', nameHindi: 'छठ पूजा', date: '2027-11-04', note: 'Evening arghya; the morning arghya follows on 5 November.', festivalId: 'chhath-puja' },
  { name: 'Skanda Shashthi (Soorasamharam)', nameHindi: 'स्कंद षष्ठी', date: '2027-11-04', festivalId: 'skanda-shashthi' },
  { name: 'Akshaya Navami (Amla Navami)', nameHindi: 'अक्षय नवमी', date: '2027-11-07', festivalId: 'akshaya-navami' },
  { name: 'Dev Uthani Ekadashi', nameHindi: 'देवउठनी एकादशी', date: '2027-11-10', note: 'Tulsi Vivah follows on 11 November.', festivalId: 'dev-uthani-ekadashi' },
  { name: 'Tulsi Vivah', nameHindi: 'तुलसी विवाह', date: '2027-11-11', festivalId: 'tulsi-vivah' },
  { name: 'Kartik Purnima / Dev Deepawali', nameHindi: 'कार्तिक पूर्णिमा', date: '2027-11-14', festivalId: 'kartik-purnima' },
  { name: 'Kalabhairav Jayanti', nameHindi: 'कालभैरव जयंती', date: '2027-11-20', note: 'Fast and night vigil; some calendars give 21 November.', festivalId: 'kalabhairav-jayanti' },
  { name: 'Gita Jayanti', nameHindi: 'गीता जयंती', date: '2027-12-09', note: 'A day to read the Bhagavad Gita.', festivalId: 'gita-jayanti' },
  { name: 'Dattatreya Jayanti', nameHindi: 'दत्तात्रेय जयंती', date: '2027-12-13', festivalId: 'dattatreya-jayanti' },
  { name: 'Somvati Amavasya', nameHindi: 'सोमवती अमावस्या', date: '2027-12-27', festivalId: 'somvati-amavasya' },
  { name: 'Vaikuntha Ekadashi', nameHindi: 'वैकुंठ एकादशी', date: '2028-01-08', note: 'The Vaikuntha gate is opened in Vishnu temples of the South.', festivalId: 'vaikuntha-ekadashi' },
  { name: 'Lohri', nameHindi: 'लोहड़ी', date: '2028-01-14', note: 'The evening before Makar Sankranti; many calendars print 13 January.', festivalId: 'lohri' },
  { name: 'Pongal (Thai Pongal)', nameHindi: 'पोंगल', date: '2028-01-15', note: 'Bhogi the day before; Mattu Pongal the day after.', festivalId: 'pongal' },
  // 2027–2030 additions are major dates from the linked Indian/Hindu calendar
  // references at the end of this list. Observance dates can vary by region,
  // sunrise rule, and tradition; the UI explicitly asks readers to confirm locally.
  { name: 'Makar Sankranti', nameHindi: 'मकर संक्रांति', date: '2028-01-15', festivalId: 'makar-sankranti' },
  { name: 'Vasant Panchami', nameHindi: 'वसंत पंचमी', date: '2028-01-31', festivalId: 'vasant-panchami' },
  { name: 'Maha Shivaratri', nameHindi: 'महा शिवरात्रि', date: '2028-02-23', note: 'Night vigil and japa of Shiva.', festivalId: 'shivaratri' },
  { name: 'Holi', nameHindi: 'होली', date: '2028-03-11', festivalId: 'holi' },
  { name: 'Rama Navami', nameHindi: 'राम नवमी', date: '2028-04-03', note: 'Smarta observance; regional dates may differ.' },
  { name: 'Akshaya Tritiya', nameHindi: 'अक्षय तृतीया', date: '2028-04-27', festivalId: 'akshaya-tritiya' },
  { name: 'Jagannath Ratha Yatra', nameHindi: 'जगन्नाथ रथयात्रा', date: '2028-06-24', festivalId: 'rath-yatra' },
  { name: 'Guru Purnima', nameHindi: 'गुरु पूर्णिमा', date: '2028-07-06', note: 'Honouring the guru — reading Vyasa and one’s own teachers.', festivalId: 'guru-purnima' },
  { name: 'Raksha Bandhan', nameHindi: 'रक्षा बंधन', date: '2028-08-05', festivalId: 'raksha-bandhan' },
  { name: 'Krishna Janmashtami', nameHindi: 'कृष्ण जन्माष्टमी', date: '2028-08-13', note: 'A day for the Bhagavad Gita and Bhagavata Purana.', festivalId: 'janmashtami' },
  { name: 'Ganesh Chaturthi', nameHindi: 'गणेश चतुर्थी', date: '2028-08-23', festivalId: 'ganesh-chaturthi' },
  { name: 'Sharad Navaratri begins', nameHindi: 'शारदीय नवरात्रि', date: '2028-09-19', note: 'Nine nights of the Devi — Durga Saptashati recitation.', festivalId: 'navaratri' },
  { name: 'Durga Ashtami', nameHindi: 'दुर्गा अष्टमी', date: '2028-09-26' },
  { name: 'Vijayadashami (Dussehra)', nameHindi: 'विजयादशमी', date: '2028-09-27', festivalId: 'dussehra' },
  { name: 'Sharad Purnima', nameHindi: 'शरद पूर्णिमा', date: '2028-10-02', festivalId: 'sharad-purnima' },
  { name: 'Diwali', nameHindi: 'दीपावली', date: '2028-10-17', festivalId: 'diwali' },
  { name: 'Makar Sankranti', nameHindi: 'मकर संक्रांति', date: '2029-01-14', festivalId: 'makar-sankranti' },
  { name: 'Vasant Panchami', nameHindi: 'वसंत पंचमी', date: '2029-01-19', festivalId: 'vasant-panchami' },
  { name: 'Maha Shivaratri', nameHindi: 'महा शिवरात्रि', date: '2029-02-11', note: 'Night vigil and japa of Shiva.', festivalId: 'shivaratri' },
  { name: 'Holi', nameHindi: 'होली', date: '2029-03-01', festivalId: 'holi' },
  { name: 'Ugadi / Gudi Padwa', nameHindi: 'उगादि · गुड़ी पड़वा', date: '2029-04-14', festivalId: 'ugadi-gudi-padwa' },
  { name: 'Rama Navami', nameHindi: 'राम नवमी', date: '2029-04-23' },
  { name: 'Jagannath Ratha Yatra', nameHindi: 'जगन्नाथ रथयात्रा', date: '2029-07-13', festivalId: 'rath-yatra' },
  { name: 'Guru Purnima', nameHindi: 'गुरु पूर्णिमा', date: '2029-07-25', festivalId: 'guru-purnima' },
  { name: 'Raksha Bandhan', nameHindi: 'रक्षा बंधन', date: '2029-08-23', festivalId: 'raksha-bandhan' },
  { name: 'Krishna Janmashtami', nameHindi: 'कृष्ण जन्माष्टमी', date: '2029-09-01', note: 'A day for the Bhagavad Gita and Bhagavata Purana.', festivalId: 'janmashtami' },
  { name: 'Ganesh Chaturthi', nameHindi: 'गणेश चतुर्थी', date: '2029-09-11', festivalId: 'ganesh-chaturthi' },
  { name: 'Sharad Navaratri begins', nameHindi: 'शारदीय नवरात्रि', date: '2029-10-08', note: 'Nine nights of the Devi — Durga Saptashati recitation.', festivalId: 'navaratri' },
  { name: 'Durga Ashtami', nameHindi: 'दुर्गा अष्टमी', date: '2029-10-14' },
  { name: 'Vijayadashami (Dussehra)', nameHindi: 'विजयादशमी', date: '2029-10-16', festivalId: 'dussehra' },
  { name: 'Sharad Purnima', nameHindi: 'शरद पूर्णिमा', date: '2029-10-21', festivalId: 'sharad-purnima' },
  { name: 'Diwali', nameHindi: 'दीपावली', date: '2029-11-05', festivalId: 'diwali' },
  { name: 'Gita Jayanti', nameHindi: 'गीता जयंती', date: '2029-12-16', note: 'A day to read the Bhagavad Gita.', festivalId: 'gita-jayanti' },
  { name: 'Makar Sankranti', nameHindi: 'मकर संक्रांति', date: '2030-01-14', festivalId: 'makar-sankranti' },
  { name: 'Vasant Panchami', nameHindi: 'वसंत पंचमी', date: '2030-02-07', festivalId: 'vasant-panchami' },
  { name: 'Maha Shivaratri', nameHindi: 'महा शिवरात्रि', date: '2030-03-02', note: 'Night vigil and japa of Shiva.', festivalId: 'shivaratri' },
  { name: 'Holi', nameHindi: 'होली', date: '2030-03-20', festivalId: 'holi' },
  { name: 'Ugadi / Gudi Padwa', nameHindi: 'उगादि · गुड़ी पड़वा', date: '2030-04-03', festivalId: 'ugadi-gudi-padwa' },
  { name: 'Rama Navami', nameHindi: 'राम नवमी', date: '2030-04-12' },
  { name: 'Jagannath Ratha Yatra', nameHindi: 'जगन्नाथ रथयात्रा', date: '2030-07-02', festivalId: 'rath-yatra' },
  { name: 'Guru Purnima', nameHindi: 'गुरु पूर्णिमा', date: '2030-07-15', festivalId: 'guru-purnima' },
  { name: 'Raksha Bandhan', nameHindi: 'रक्षा बंधन', date: '2030-08-13', festivalId: 'raksha-bandhan' },
  { name: 'Krishna Janmashtami', nameHindi: 'कृष्ण जन्माष्टमी', date: '2030-08-21', note: 'A day for the Bhagavad Gita and Bhagavata Purana.', festivalId: 'janmashtami' },
  { name: 'Ganesh Chaturthi', nameHindi: 'गणेश चतुर्थी', date: '2030-09-01', festivalId: 'ganesh-chaturthi' },
  { name: 'Sharad Navaratri begins', nameHindi: 'शारदीय नवरात्रि', date: '2030-09-28', note: 'Nine nights of the Devi — Durga Saptashati recitation.', festivalId: 'navaratri' },
  { name: 'Durga Ashtami', nameHindi: 'दुर्गा अष्टमी', date: '2030-10-04' },
  { name: 'Vijayadashami (Dussehra)', nameHindi: 'विजयादशमी', date: '2030-10-06', festivalId: 'dussehra' },
  { name: 'Sharad Purnima', nameHindi: 'शरद पूर्णिमा', date: '2030-10-10', festivalId: 'sharad-purnima' },
  { name: 'Diwali', nameHindi: 'दीपावली', date: '2030-10-26', festivalId: 'diwali' },
  { name: 'Gita Jayanti', nameHindi: 'गीता जयंती', date: '2030-12-05', note: 'A day to read the Bhagavad Gita.', festivalId: 'gita-jayanti' },
];

/**
 * Calendar references used for 2027–2030: Drik Panchang's India calendar
 * (2027 and 2030), Hindu calendars for Delhi/India (2028), Ujjain/India
 * (2029), and Haveri/India (2030). Gita Jayanti dates use its date pages.
 * Local pañcāṅga rules may produce different dates:
 * https://www.drikpanchang.com/calendars/indian/indiancalendar.html
 */

export interface UpcomingFestival extends FestivalDate {
  /** 0 = today, 1 = tomorrow, … */
  daysAway: number;
}

/** The next `count` festivals on or after `from` (by the browser's local day), with day distances. */
export function upcomingFestivals(count = 4, from: Date = new Date()): UpcomingFestival[] {
  const todayUtc = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  return FESTIVAL_DATES.flatMap((f) => {
    const [y, m, d] = f.date.split('-').map(Number);
    const daysAway = Math.round((Date.UTC(y, m - 1, d) - todayUtc) / 86_400_000);
    return daysAway >= 0 ? [{ ...f, daysAway }] : [];
  })
    .sort((a, b) => a.daysAway - b.daysAway)
    .slice(0, count);
}

/**
 * The next listed date of a festival page's festival, on or after `from` (build time for the
 * static pages, so each deploy moves the title and hero to the coming year's date).
 */
export function nextFestivalDate(festivalId: string, from: Date = new Date()): FestivalDate | undefined {
  const today = `${from.getFullYear()}-${String(from.getMonth() + 1).padStart(2, '0')}-${String(from.getDate()).padStart(2, '0')}`;
  return FESTIVAL_DATES.filter((f) => f.festivalId === festivalId && f.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0];
}
