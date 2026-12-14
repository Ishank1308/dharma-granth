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
  holi: 'deity-radha-krishna', // the Holi of Braj
  navaratri: 'devi',
  janmashtami: 'krishna', // Krishna playing the flute by the Yamuna
  shivaratri: 'deity-nataraja',
  'ganesh-chaturthi': 'deity-ganesha',
  ramnavami: 'rama',
  'gita-jayanti': 'gita-chariot',
  'guru-purnima': 'deity-dakshinamurthy',
  'makar-sankranti': 'deity-surya', // the sun turning north
  'vasant-panchami': 'deity-saraswati', // Sarasvati playing her veena on a white lotus
  'hanuman-jayanti': 'deity-hanuman',
  'akshaya-tritiya': 'deity-lakshmi', // radiant abundance & sacred offering
  'raksha-bandhan': 'storm', // Indra in the monsoon, whom Indrani tied the raksha on
  dussehra: 'lanka', // the war for Lanka
  'sharad-purnima': 'deity-radha-krishna', // the full moon of Rasa Lila
  dhanteras: 'rasayana-alchemy', // Dhanvantari Trayodashi Ayurvedic vessel & hearth glow
  'govardhan-puja': 'vrindavan', // Braj, where the hill stands
  'bhai-dooj': 'dusk', // the river at evening: Yamuna
  'kartik-purnima': 'ganga', // lamps on the Ganga ghats
  'rath-yatra': 'corridor', // grand carved temple colonnade
  'mauni-amavasya': 'kaivalya-cave', // silent meditation cave of mauna
  'ratha-saptami': 'deity-surya', // Surya riding his seven-horse solar chariot
  'ugadi-gudi-padwa': 'cosmos', // the day Brahma made the world
  'vat-savitri': 'forest', // the forest where Savitri followed Yama
  'ganga-dussehra': 'kailash', // where Shiva caught the falling river
  'nag-panchami': 'shiva', // who wears Vasuki
  'hartalika-teej': 'deity-lalita', // Gauri-Shakti devotion
  onam: 'palace', // the kingdom of Mahabali
  'pitru-paksha': 'katha-yama', // three lamps at the dusk stone gateway of Yama
  'karwa-chauth': 'stars', // the night sky before moonrise
  'chhath-puja': 'deity-surya', // worship of Lord Surya at the river
  'dev-uthani-ekadashi': 'kurma-churning', // twilight coastal pavilion overlooking the ocean
  'nirjala-ekadashi': 'amrita-drop', // still sacred reflection pool catching light
  'devshayani-ekadashi': 'ocean', // the ocean of milk where Vishnu sleeps
  'anant-chaturdashi': 'vishvarupa', // the infinite cosmic form
  'narasimha-jayanti': 'pillar', // the pillar he came out of
  'tulsi-vivah': 'atharva-herbs', // sacred green tulsi plant & copper kalasha
  'buddha-purnima': 'yogi', // the one who sat still and woke
  'sankashti-chaturthi': 'deity-ganesha', // sacred Chaturthi of Lord Ganesha
  'pradosh-vrat': 'deity-nataraja', // Lord Shiva's twilight dance
  'radha-ashtami': 'deity-radha-krishna', // Radha & Krishna by the Yamuna
  'skanda-shashthi': 'skanda-ghat', // pilgrimage stone steps & riverfront shrines
  'vamana-jayanti': 'vamana-umbrella', // woven palm-leaf parasol & copper kamandalu
  'dattatreya-jayanti': 'niralamba-sky', // supportless Himalayan ridge above clouds
  'masik-shivaratri': 'shvetashvatara-rudra', // misty Himalayan stone shrine with rudraksha mala
  'vaikuntha-ekadashi': 'vishnu', // whose gate is opened
  pongal: 'atharva-herbs', // sacred dawn harvest courtyard & hearth
  lohri: 'agni-sanctum', // soaring golden flames inside carved fire hall
  'kalabhairav-jayanti': 'jabala-kashi', // pre-dawn misty sandstone ghats of Kashi
  'bhishma-ashtami': 'kurukshetra', // where he lay on the bed of arrows
  'magha-purnima': 'kaushitaki-prana', // moonlit river sanctuary
  'hariyali-teej': 'forest', // the green of the rains
  'narmada-jayanti': 'reva-narmada', // marble cliffs and emerald gorge of the Narmada
  'sheetala-ashtami': 'deity-lalita', // Shakti sanctum devotion
  gangaur: 'narada-veena', // twilight carved courtyard with jasmine & standing lamp
  'rishi-panchami': 'muktika-library', // candlelit palm-leaf scripture sanctuary
  'akshaya-navami': 'maitri-chariot', // golden-hour forest clearing beside sacred trees
  'ganga-saptami': 'markandeya-shrine', // rushing turquoise Himalayan river beside cliff shrine
  'sita-navami': 'lotus', // Mithila's serene lotus purity
  'shani-jayanti': 'prashna-pippalada', // Pippalada beneath the sacred peepal tree
  'narak-chaturdashi': 'tejobindu-flame', // steady glowing brass lamp in stone alcove
  'somvati-amavasya': 'shandilya-offering', // jasmine, sandalwood & rising incense on altar
  baisakhi: 'dawn', // the sun entering Mesha
};

export const CHARACTER_PHOTOS: Readonly<Record<string, CoverPhoto>> = {
  krishna: 'krishna',
  arjuna: 'gita-chariot',
  bhishma: 'dusk', // waiting by the river for the sun's turn north
  rama: 'rama',
  sita: 'ashram',
  hanuman: 'setu', // the leap across the sea
  yudhishthira: 'amrita-drop', // the Yaksha's still reflection pool
  duryodhana: 'kurukshetra',
  karna: 'brahma-sunrise', // son of Surya — golden Sun-chariot wheel
  shiva: 'shiva', // with Parvati and their family on Kailash
  vishnu: 'vishnu', // resting on Ananta
  valmiki: 'markandeya-shrine', // ancient riverside forest hermitage
  vyasa: 'vyasa', // dictating the Mahabharata
  shankara: 'gurukul', // teacher with his students
  ramanuja: 'corridor', // grand carved temple pillared hall
  nachiketa: 'katha-yama', // three-night vigil at Yama's dusk gateway
  janaka: 'maitri-chariot', // royal sage's forest meditation seat beyond distant pavilion
  vidura: 'palace',
  ganesha: 'deity-ganesha', // Lord Ganesha seated in warm temple lamp-light
  durga: 'devi',
  saraswati: 'deity-saraswati', // Goddess Saraswati playing her veena
  lakshmi: 'deity-lakshmi', // Goddess Mahalakshmi on her pink lotus
  draupadi: 'agni-sanctum', // born of the soaring sacrificial fire
  lakshmana: 'mundaka-bow', // ceremonial wooden bow & golden arrow
  prahlada: 'pillar',
};

export const MANTRA_PHOTOS: Readonly<Record<string, CoverPhoto>> = {
  'gayatri-mantra': 'dawn', // Savitr, the rising sun
  mahamrityunjaya: 'shvetashvatara-rudra', // misty Himalayan Shiva shrine & rudraksha mala
  'asato-ma-sadgamaya': 'lamp', // from darkness to light
  purnamadah: 'amrita-drop', // still pool & luminous concentric ripples
  'sahana-vavatu': 'gurukul', // teacher and student under banyan
  'sarve-bhavantu-sukhinah': 'maha-vasudha', // expansive golden sunrise valley
  'nirvana-shatakam': 'niralamba-sky', // boundless open sky above Himalayan clouds
  'shiva-tandava': 'storm',
  'purusha-sukta': 'yajna', // the first sacrifice
  'hanuman-chalisa': 'deity-hanuman',
  'aditya-hridaya-stotra': 'deity-surya', // Lord Surya in solar chariot
  'shri-suktam': 'deity-lakshmi',
  'kanakadhara-stotram': 'deity-lakshmi',
  madhurashtakam: 'deity-radha-krishna', // Radha & Krishna by the Yamuna
  lingashtakam: 'linga-jyoti', // pillar of golden sunlight onto granite Shiva linga
  'shiva-panchakshara-stotram': 'jabala-kashi', // sacred Kashi riverfront temples
  achyutashtakam: 'narada-veena', // veena, kartals & jasmine in twilight temple courtyard
  'ganapati-atharvashirsha': 'deity-ganesha',
  'sankat-mochan-hanuman-ashtak': 'deity-hanuman',
  'bajrang-baan': 'deity-hanuman',
  'mahishasura-mardini-stotram': 'devi',
  'shiv-chalisa': 'shiva', // Shiva in meditation before Kailash
  'argala-stotram': 'markandeya-shrine', // Markandeya Purana / Chandi hermitage
  'devi-kavacham': 'agni-sanctum', // protective sacred fire sanctum
  'keelaka-stotram': 'kaivalya-cave', // intimate single-lamp mountain sanctum
  'tantroktam-ratri-suktam': 'stars', // the hymn to night
  'navagraha-stotram': 'cosmos',
  'dakshinamurthy-stotram': 'deity-dakshinamurthy', // Lord Dakshinamurthy beneath the banyan
  'shiva-mahimna-stotram': 'deity-nataraja',
  'lalita-sahasranama': 'deity-lalita', // Goddess Lalita Tripurasundari
  'baglamukhi-mula-mantra': 'tejobindu-flame', // motionless upright brass flame
};
