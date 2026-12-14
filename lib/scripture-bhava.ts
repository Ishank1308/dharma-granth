import type { ScriptureCategory } from '@/data/types';
import type { PhotoId } from './scene-photos';

/**
 * The bhāva of each scripture: the feeling its verses are read in, which the picture behind
 * a verse should carry. A chapter's picture is still chosen by what the chapter is about
 * (lib/chapter-scenes.ts, lib/chapter-paintings.ts); the bhāva then
 *   1. keeps that picture only when it belongs to this scripture's feeling, and otherwise
 *      (or when the chapter has no picture at all) shows one of the scripture's own pictures,
 *      so a battle painting never sits behind an Upanishad and no chapter is left bare; every
 *      third chapter also opens on the scripture's own picture (see bhavaPhoto);
 *   2. colours the picture (app/styles/scene-photos.css, [data-bhava]); and
 *   3. chooses the light that moves over a picture that has none of its own.
 * Server-only: nothing here ships to the browser.
 */
export const BHAVA_IDS = ['shanta', 'vira', 'karuna', 'bhakti', 'shakti', 'shaiva', 'tejas', 'vairagya', 'dharma'] as const;
export type BhavaId = (typeof BHAVA_IDS)[number];
export type PhotoLight = 'embers' | 'mist' | 'glints' | 'dust' | 'stars' | 'none';

interface Bhava {
  /** The feeling, for readers of this file. */
  feeling: string;
  /** The light over a picture that has none of its own. */
  light: PhotoLight;
  /** Pictures that belong to this feeling; 'all' for the encyclopedic texts. */
  fits: readonly PhotoId[] | 'all';
  /** The scripture's own pictures, for a chapter whose picture does not fit or is missing. */
  home: readonly PhotoId[];
}

/** Fire, water, forest, sky and mountain: the elements belong to every feeling. */
const ELEMENTS: readonly PhotoId[] = ['forest', 'dawn', 'dusk', 'stars', 'cosmos', 'ocean', 'ganga', 'lotus', 'kailash', 'lamp', 'storm', 'yajna'];

export const BHAVAS: Record<BhavaId, Bhava> = {
  // शान्त: the stillness of the forest teaching (Upanishads, Vedanta, Yoga).
  shanta: {
    feeling: 'stillness',
    light: 'mist',
    fits: [
      ...ELEMENTS,
      'ashram',
      'gurukul',
      'manuscript',
      'stepwell',
      'vishvarupa',
      'corridor',
      'katha-yama',
      'mundaka-bow',
      'prashna-pippalada',
      'shvetashvatara-rudra',
      'kaushitaki-prana',
      'maitri-chariot',
      'maha-vasudha',
      'kaivalya-cave',
      'amrita-drop',
      'tejobindu-flame',
      'jabala-kashi',
      'niralamba-sky',
      'muktika-library',
      'rasayana-alchemy',
      'deity-dakshinamurthy',
      'deity-saraswati',
      'deity-dhanvantari',
    ],
    home: ['gurukul', 'forest', 'dawn', 'stars'],
  },
  // वीर: resolve on the field of dharma (Gita, Mahabharata, Vidura).
  vira: { feeling: 'resolve', light: 'dust', fits: [...ELEMENTS, 'gita-chariot', 'kurukshetra', 'vishvarupa', 'palace', 'vyasa', 'manuscript', 'ashram'], home: ['gita-chariot', 'kurukshetra'] },
  // करुण: tenderness and longing (Ramayana, Ramcharitmanas).
  karuna: { feeling: 'tenderness', light: 'mist', fits: [...ELEMENTS, 'rama', 'ashram', 'lanka', 'palace', 'kishkindha', 'setu', 'deity-hanuman', 'deity-sita', 'deity-ram-darbar'], home: ['rama', 'ashram'] },
  // भक्ति: loving devotion (Bhagavata, Harivamsha, the Vishnu Puranas, the bhakti sutras, Vinaya Patrika).
  bhakti: {
    feeling: 'devotion',
    light: 'glints',
    fits: [
      ...ELEMENTS,
      'krishna',
      'vrindavan',
      'vishnu',
      'vishvarupa',
      'rama',
      'temple',
      'ashram',
      'palace',
      'pillar',
      'kurukshetra',
      'vyasa',
      'manuscript',
      'lanka',
      'palmleaf',
      'narada-veena',
      'vamana-umbrella',
      'bhakti-flute',
      'shandilya-offering',
      'deity-ganesha',
      'deity-lakshmi',
      'deity-hanuman',
      'deity-radha-krishna',
      'deity-matsya',
      'deity-kurma',
      'deity-vamana',
      'deity-dhanvantari',
      'deity-narada',
      'deity-garuda',
      'deity-ram-darbar',
    ],
    home: ['krishna', 'vrindavan', 'lotus'],
  },
  // शक्ति: the fierce, protecting power of the Goddess.
  shakti: { feeling: 'power', light: 'embers', fits: [...ELEMENTS, 'devi', 'devi-shakti', 'deity-lalita', 'deity-lakshmi', 'deity-saraswati', 'deity-kali', 'markandeya-shrine', 'shiva', 'temple', 'ashram', 'palace'], home: ['devi'] },
  // शैव: awe and silence on the mountain (the Shiva texts).
  shaiva: {
    feeling: 'awe',
    light: 'mist',
    fits: [...ELEMENTS, 'shiva', 'devi', 'temple', 'ashram', 'manuscript', 'lanka', 'linga-jyoti', 'kurma-churning', 'reva-narmada', 'skanda-ghat', 'deity-nataraja', 'deity-dakshinamurthy', 'deity-ganesha', 'deity-kartikeya', 'deity-kurma'],
    home: ['shiva', 'kailash', 'stars'],
  },
  // तेज: the sacred fire and the wonder of dawn (Vedas, daily rites).
  tejas: { feeling: 'radiance', light: 'embers', fits: [...ELEMENTS, 'ashram', 'temple', 'palace', 'sama-chant', 'atharva-herbs', 'deity-surya', 'deity-ganesha', 'deity-saraswati', 'deity-agni'], home: ['yajna', 'dawn'] },
  // वैराग्य: dusk, impermanence and release (Garuda Purana).
  vairagya: { feeling: 'release', light: 'none', fits: [...ELEMENTS, 'vishnu', 'temple', 'ashram', 'manuscript', 'kurukshetra', 'deity-garuda', 'deity-dattatreya'], home: ['dusk', 'lamp', 'ganga'] },
  // धर्म: the wide, lamp-lit telling of the Puranas, Smritis and Sutras. Every picture fits.
  dharma: { feeling: 'telling', light: 'embers', fits: 'all', home: ['vyasa', 'manuscript', 'temple', 'lamp'] },
};

/**
 * A scripture whose own pictures differ from its bhāva's: the same devotion turns to Vishnu
 * in the Vishnu Purana and to Rama in the Vinaya Patrika. `fits` narrows the bhāva's list.
 * Every scripture leads (`home[0]`) with its own unique, vibe-matched photograph from lib/book-covers.ts.
 */
const OWN: Record<string, { home: readonly PhotoId[]; fits?: readonly PhotoId[]; chapters?: Readonly<Record<number, PhotoId>> }> = {
  // The Gita is one conversation: its chapters keep to Krishna and Arjuna, and to the images Krishna himself names.
  bhagavadgita: { home: ['gita-chariot', 'kurukshetra'], fits: ['gita-chariot', 'kurukshetra', 'vishvarupa', 'cosmos', 'dawn', 'dusk', 'forest', 'kailash', 'lotus', 'ganga', 'stars', 'lamp', 'ocean'] },
  mahabharata: { home: ['kurukshetra', 'vyasa', 'gita-chariot'] },
  ramayana: { home: ['rama', 'ashram', 'palace'] },
  ramcharitmanas: { home: ['deity-ram-darbar', 'ganga', 'rama'] },
  viduraniti: { home: ['palace', 'vyasa', 'lamp'] },
  // Four Vedas
  rigveda: { home: ['dawn', 'yajna', 'stars'] },
  yajurveda: { home: ['yajna', 'dawn'] },
  samaveda: { home: ['sama-chant', 'dawn', 'yajna'] },
  atharvaveda: { home: ['atharva-herbs', 'yajna', 'dawn'] },
  // Upanishads (21)
  ishavasya: { home: ['lotus', 'dawn'] },
  kena: { home: ['storm', 'stars', 'dawn'] },
  katha: { home: ['katha-yama', 'dusk', 'lamp'] },
  mundaka: { home: ['mundaka-bow', 'yajna', 'forest'] },
  mandukya: { home: ['stars', 'cosmos'] },
  prashna: { home: ['prashna-pippalada', 'ashram', 'stars'] },
  taittiriya: { home: ['stepwell', 'gurukul', 'dawn'] },
  chandogya: { home: ['forest', 'gurukul', 'dawn'] },
  brihadaranyaka: { home: ['ashram', 'forest', 'yajna'] },
  shvetashvatara: { home: ['deity-dakshinamurthy', 'shvetashvatara-rudra', 'kailash'] },
  aitareya: { home: ['vishvarupa', 'cosmos', 'dawn'] },
  kaushitaki: { home: ['kaushitaki-prana', 'stars', 'ganga'] },
  maitri: { home: ['maitri-chariot', 'forest', 'ashram'] },
  mahanarayana: { home: ['corridor', 'yajna', 'temple'] },
  mahaupanishad: { home: ['maha-vasudha', 'dawn', 'cosmos'] },
  kaivalya: { home: ['kaivalya-cave', 'yogi', 'kailash'] },
  amritabindu: { home: ['amrita-drop', 'lotus', 'stars'] },
  tejobindu: { home: ['tejobindu-flame', 'lamp', 'stars'] },
  jabala: { home: ['jabala-kashi', 'ganga', 'dusk'] },
  niralamba: { home: ['niralamba-sky', 'kailash', 'cosmos'] },
  muktika: { home: ['muktika-library', 'manuscript', 'rama'] },
  // Puranas (19)
  vishnupurana: { home: ['vishnu', 'lotus', 'ocean'] },
  shivpurana: { home: ['shiva', 'kailash', 'temple'] },
  bhagavatapurana: { home: ['krishna', 'vrindavan', 'vishnu'] },
  devibhagavat: { home: ['deity-lalita', 'devi-shakti', 'devi'] },
  garudpurana: { home: ['deity-garuda', 'dusk', 'vishnu', 'ganga'] },
  agnipuran: { home: ['deity-agni', 'agni-sanctum', 'yajna'] },
  brahmapuran: { home: ['deity-brahma', 'brahma-sunrise', 'cosmos'] },
  brahmandpuran: { home: ['cosmos', 'stars', 'devi'] },
  markandeypuran: { home: ['markandeya-shrine', 'devi', 'ashram'] },
  harivanshpuran: { home: ['deity-radha-krishna', 'vrindavan', 'krishna'] },
  narasimhapuran: { home: ['pillar', 'vishnu', 'lotus'] },
  naradapuran: { home: ['deity-narada', 'narada-veena', 'vishnu'] },
  matsyapuran: { home: ['deity-matsya', 'ocean', 'vishnu'] },
  lingapuran: { home: ['linga-jyoti', 'shiva', 'kailash'] },
  kurmapuran: { home: ['deity-kurma', 'kurma-churning', 'ocean'] },
  vamanpuran: { home: ['deity-vamana', 'vamana-umbrella', 'vishnu'] },
  vayupuran: { home: ['reva-narmada', 'ganga', 'kailash'] },
  skandapuran: { home: ['deity-kartikeya', 'skanda-ghat', 'shiva'] },
  // Every chapter's picture is chosen by hand from what the chapter tells (35 adhyayas in 3 amshas).
  // 'storm' is Indra on Airavata, so it is not used here.
  kalkipuran: {
    home: ['kalki', 'vishnu', 'lotus'],
    chapters: {
      1: 'dusk', // the line of Kali and the dark age
      2: 'vishnu', // the gods before Vishnu; Kalki is born at Shambhala
      3: 'shiva', // Kalki praises Shiva and receives the horse, the parrot and the sword
      4: 'kalki', // teaching king Vishakhayupa; news of Padma
      5: 'palace', // Padma's svayamvara at Simhala
      6: 'lotus', // the parrot meets Padma
      7: 'vishnu', // Padma describes the meditation on Vishnu
      8: 'temple', // the worship of Vishnu; Kalki sets out
      9: 'lotus', // Kalki and Padma meet by the lake
      10: 'vishnu', // the kings' hymn to the ten avatars; the wedding
      11: 'ashram', // the sage Ananta's story
      12: 'ashram', // Ananta's story, continued
      13: 'palace', // Shambhala rebuilt; the return home
      14: 'kalki', // the war at Kikata
      15: 'kurukshetra', // the war, continued
      16: 'forest', // the rakshasi Kuthodari
      17: 'rama', // the solar line and the story of Rama
      18: 'palace', // Maru and Devapi; the royal lines
      19: 'cosmos', // the yugas and manvantaras
      20: 'kalki', // Dharma arrives; the war against Kali
      21: 'kurukshetra', // Koka and Vikoka
      22: 'kurukshetra', // the battle with Shashidhvaja
      23: 'kurukshetra', // the battle, continued
      24: 'temple', // Sushanta's hymn
      25: 'lotus', // Shashidhvaja's former lives of devotion
      26: 'lotus', // the teaching on bhakti
      27: 'forest', // Dvivida and the Syamantaka jewel
      28: 'kalki', // the kings installed; the reign at Shambhala
      29: 'devi', // the hymn to Maya
      30: 'ashram', // Narada teaches Vishnuyasha
      31: 'temple', // the Rukmini vow
      32: 'lotus', // Kalki's life with Padma and Rama
      33: 'vishnu', // Kalki returns to Vaikuntha; Satya Yuga
      34: 'ganga', // the hymn to Ganga
      35: 'kalki', // the fruit of hearing the Purana
    },
  },
  // Vedanta, Sutras, Shakta, Smriti, Tantra & Stotra (12)
  vivekchudamani: { home: ['gurukul', 'forest', 'dawn'] },
  brahmasutra: { home: ['vyasa', 'gurukul', 'manuscript'] },
  yogasutra: { home: ['yogi', 'dawn', 'stars', 'forest'] },
  naradabhaktisutra: { home: ['bhakti-flute', 'vrindavan', 'lamp'] },
  shandilyabhaktisutra: { home: ['shandilya-offering', 'lamp', 'lotus'] },
  durgasaptashati: { home: ['devi'] },
  manusmriti: { home: ['manuscript', 'yajna', 'palace'] },
  nityakarmakriya: { home: ['lamp', 'yajna', 'dawn'] },
  shivasamhita: { home: ['kailash', 'yogi', 'shiva'] },
  yogarasayanam: { home: ['deity-dhanvantari', 'rasayana-alchemy', 'dawn', 'forest'] },
  // Tulsidas's petition to Rama: the temple photographs give way to Rama himself.
  vinayapatrika: { home: ['temple', 'rama', 'lamp', 'rama'], fits: ['rama', 'lotus', 'lamp', 'ganga', 'dawn', 'temple'] },
  bhaktamal: { home: ['palmleaf', 'manuscript', 'temple'] },
};

const BY_CATEGORY: Record<ScriptureCategory, BhavaId> = {
  veda: 'tejas',
  upanishad: 'shanta',
  vedanta: 'shanta',
  sutra: 'dharma',
  shakta: 'shakti',
  purana: 'dharma',
  itihasa: 'vira',
  smriti: 'dharma',
  tantra: 'shaiva',
  stotra: 'bhakti',
  other: 'dharma',
};

const BY_ID: Record<string, BhavaId> = {
  ramayana: 'karuna',
  ramcharitmanas: 'karuna',
  // Krishna, Vishnu and his avatars
  bhagavatapurana: 'bhakti',
  harivanshpuran: 'bhakti',
  vishnupurana: 'bhakti',
  narasimhapuran: 'bhakti',
  naradapuran: 'bhakti',
  kalkipuran: 'bhakti',
  vamanpuran: 'bhakti',
  matsyapuran: 'bhakti',
  naradabhaktisutra: 'bhakti',
  shandilyabhaktisutra: 'bhakti',
  // Shiva
  shivpurana: 'shaiva',
  lingapuran: 'shaiva',
  skandapuran: 'shaiva',
  vayupuran: 'shaiva',
  kurmapuran: 'shaiva',
  // The Goddess
  devibhagavat: 'shakti',
  markandeypuran: 'shakti',
  // Others
  garudpurana: 'vairagya',
  nityakarmakriya: 'tejas',
  yogasutra: 'shanta',
  brahmasutra: 'shanta',
  yogarasayanam: 'shanta',
};

export function scriptureBhava(id: string, category: ScriptureCategory): BhavaId {
  return BY_ID[id] ?? BY_CATEGORY[category] ?? 'dharma';
}

/**
 * The picture a chapter shows in this scripture's feeling.
 *   - Every third chapter, starting with the first, opens on one of the scripture's own pictures
 *     (Krishna in the Bhagavata, Shiva in the Shiva Purana), turning through them, so the text's
 *     own figure is never far away. A chapter with a hand-drawn scene (`curated`) is left alone.
 *   - Otherwise the chapter's own picture stays when it fits the feeling.
 *   - A picture that does not fit, or a chapter with none, takes one of the scripture's pictures.
 * `has` says which pictures have files.
 */
export function bhavaPhoto(
  scriptureId: string,
  bhava: BhavaId,
  chapterId: number,
  own: PhotoId | undefined,
  has: (id: string) => boolean,
  curated = false,
): PhotoId | undefined {
  const mine = OWN[scriptureId];
  const chosen = mine?.chapters?.[Math.trunc(chapterId)];
  if (chosen && has(chosen)) return chosen;
  const fits = mine?.fits ?? BHAVAS[bhava].fits;
  const home = (mine?.home ?? BHAVAS[bhava].home).filter(has);
  const ownFits = !!own && has(own) && (fits === 'all' || fits.includes(own));
  const turn = Math.abs(Math.trunc(chapterId) - 1);
  if (home.length === 0) return own && has(own) ? own : undefined;
  if (curated) return ownFits ? own : home[turn % home.length];
  if (turn % 3 === 0) return home[(turn / 3) % home.length];
  return ownFits ? own : home[turn % home.length];
}
