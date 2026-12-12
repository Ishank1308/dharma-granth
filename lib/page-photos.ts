import type { PhotoId } from './scene-photos';

/**
 * Pictures for pages outside the reader: festival, character and mantra pages, and the main
 * section pages (Library, Learn, Practice and the rest). They reuse the pictures already
 * behind the chapters (app/styles/photos/, illustrations made with Adobe Firefly, listed in
 * data/scene-pictures/pictures.json). Next emits a picture a stylesheet names once, as one
 * hashed file, so showing it on more pages adds no file to the export.
 *
 * Every PhotoId in pictures.json has a file on disk in app/styles/photos/.
 * tests/page-photos.spec.ts checks that a festival, a character, a mantra and a section page
 * each load their picture.
 */
export type CoverPhoto = PhotoId;

export const FESTIVAL_PHOTOS: Readonly<Record<string, CoverPhoto>> = {
  diwali: 'lamp',
  holi: 'vrindavan', // the Holi of Braj
  navaratri: 'devi',
  janmashtami: 'krishna', // the Pahari night scene: Krishna with his flute under a dark sky
  shivaratri: 'kailash',
  'ganesh-chaturthi': 'temple',
  ramnavami: 'rama', // Rama with Sita, Lakshmana and Hanuman
  'gita-jayanti': 'gita-chariot',
  'guru-purnima': 'ashram',
  'makar-sankranti': 'dawn', // the sun turning north
  'vasant-panchami': 'lotus', // Sarasvatī on her white lotus
  'hanuman-jayanti': 'setu', // the leap across the sea
  'akshaya-tritiya': 'yajna', // what is given and offered never wanes
  'raksha-bandhan': 'storm', // Indra in the monsoon, whom Indrani tied the raksha on
  dussehra: 'lanka', // the war for Lanka
  'sharad-purnima': 'ocean', // the full moon
  dhanteras: 'lamp', // the lamp set out for Yama
  'govardhan-puja': 'vrindavan', // Braj, where the hill stands
  'bhai-dooj': 'dusk', // the river at evening: Yamuna
  'kartik-purnima': 'ganga', // lamps on the Ganga ghats
  'rath-yatra': 'temple',
  'mauni-amavasya': 'ganga', // the bath at the confluence
  'ratha-saptami': 'dawn', // the rising sun
  'ugadi-gudi-padwa': 'cosmos', // the day Brahma made the world
  'vat-savitri': 'forest', // the forest where Savitri followed Yama
  'ganga-dussehra': 'kailash', // where Shiva caught the falling river
  'nag-panchami': 'shiva', // who wears Vasuki
  'hartalika-teej': 'kailash', // where Parvati's penance was answered
  onam: 'palace', // the kingdom of Mahabali
  'pitru-paksha': 'ganga', // tarpana at the river
  'karwa-chauth': 'stars', // the night sky before moonrise
  'chhath-puja': 'dawn', // the offering to the rising sun
  'dev-uthani-ekadashi': 'ocean', // the ocean of milk where Vishnu sleeps
  'nirjala-ekadashi': 'ganga', // water, given and given up
  'devshayani-ekadashi': 'ocean', // the ocean of milk where Vishnu sleeps
  'anant-chaturdashi': 'cosmos', // the endless
  'narasimha-jayanti': 'pillar', // the pillar he came out of
  'tulsi-vivah': 'vrindavan', // the grove of Vrinda
  'buddha-purnima': 'yogi', // the one who sat still and woke
  'sankashti-chaturthi': 'stars', // the night sky at moonrise
  'pradosh-vrat': 'shiva', // worshipped at dusk
  'radha-ashtami': 'vrindavan', // her home
  'skanda-shashthi': 'kailash', // the son of Shiva and Parvati
  'vamana-jayanti': 'yajna', // Bali's sacrifice, where he asked for three steps
  'dattatreya-jayanti': 'yogi', // the avadhuta who learnt from twenty-four teachers
  'masik-shivaratri': 'shiva', // worshipped at midnight
  'vaikuntha-ekadashi': 'vishnu', // whose gate is opened
  pongal: 'dawn', // the rice is offered to the rising sun
  lohri: 'yajna', // the fire that everyone gathers round
  'kalabhairav-jayanti': 'shiva', // the fierce form of Shiva
  'bhishma-ashtami': 'kurukshetra', // where he lay on the bed of arrows
  'magha-purnima': 'ganga', // the bath at the confluence
  'hariyali-teej': 'forest', // the green of the rains
  'narmada-jayanti': 'ganga', // a river at dawn
  'sheetala-ashtami': 'devi',
  gangaur: 'palace', // the processions of Rajasthan
  'rishi-panchami': 'gurukul', // the sages and their students
  'akshaya-navami': 'forest', // the meal under the tree
  'ganga-saptami': 'ganga',
  'sita-navami': 'palace', // Janaka's Mithila
  'shani-jayanti': 'yogi', // Pippalada under the peepal
  'narak-chaturdashi': 'lamp', // the first row of lamps
  'somvati-amavasya': 'forest', // the peepal
  baisakhi: 'dawn', // the sun entering Mesha
};

export const CHARACTER_PHOTOS: Readonly<Record<string, CoverPhoto>> = {
  krishna: 'krishna',
  arjuna: 'gita-chariot',
  bhishma: 'dusk', // waiting by the river for the sun's turn north
  rama: 'rama',
  sita: 'ashram',
  hanuman: 'setu', // the leap across the sea
  yudhishthira: 'lotus', // the Yaksha's lake
  duryodhana: 'kurukshetra',
  karna: 'kurukshetra', // the painting is Arjuna and Krishna facing Karna
  shiva: 'shiva', // with Parvati and their family on Kailash
  vishnu: 'vishnu', // resting on Ananta
  valmiki: 'forest',
  vyasa: 'vyasa', // dictating the Mahabharata
  shankara: 'gurukul', // Ravi Varma's painting of Shankara with his students
  ramanuja: 'temple',
  nachiketa: 'yajna', // the fire Yama taught him
  janaka: 'dawn', // Sita found in the furrow
  vidura: 'palace',
  ganesha: 'vyasa', // the scribe of the Mahabharata
  durga: 'devi',
  saraswati: 'lotus',
  lakshmi: 'lamp',
  draupadi: 'yajna', // born of the sacrificial fire
  lakshmana: 'forest',
  prahlada: 'pillar',
};

export const MANTRA_PHOTOS: Readonly<Record<string, CoverPhoto>> = {
  'gayatri-mantra': 'dawn', // Savitr, the rising sun
  mahamrityunjaya: 'kailash',
  'asato-ma-sadgamaya': 'lamp', // from darkness to light
  purnamadah: 'ocean',
  'sahana-vavatu': 'ashram', // teacher and student
  'sarve-bhavantu-sukhinah': 'lotus',
  'nirvana-shatakam': 'kailash',
  'shiva-tandava': 'storm',
  'purusha-sukta': 'yajna', // the first sacrifice
  'hanuman-chalisa': 'setu',
  'aditya-hridaya-stotra': 'dawn', // the rising sun (vishvarupa is now the painting of the cosmic form)
  'shri-suktam': 'lotus',
  'kanakadhara-stotram': 'lotus',
  madhurashtakam: 'krishna',
  lingashtakam: 'temple', // Kandariya Mahadeva, a Shiva temple
  'shiva-panchakshara-stotram': 'temple',
  achyutashtakam: 'krishna',
  'ganapati-atharvashirsha': 'temple',
  'sankat-mochan-hanuman-ashtak': 'lanka',
  'bajrang-baan': 'kishkindha',
  'mahishasura-mardini-stotram': 'devi',
  'shiv-chalisa': 'kailash',
  'argala-stotram': 'devi',
  'devi-kavacham': 'devi',
  'keelaka-stotram': 'lamp',
  'tantroktam-ratri-suktam': 'stars', // the hymn to night
  'navagraha-stotram': 'cosmos',
  'dakshinamurthy-stotram': 'forest', // the teacher under the banyan
  'shiva-mahimna-stotram': 'kailash',
  'lalita-sahasranama': 'devi',
  'baglamukhi-mula-mantra': 'devi',
};
