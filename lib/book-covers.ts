import type { ScriptureCategory } from '@/data/types';
import type { PhotoId } from './scene-photos';
import { AVAILABLE_PHOTOS } from './scene-photos.generated';

/**
 * The picture facing each scripture's title page when its book opens on the scripture page
 * (app/components/vibe/ScriptureBook): a frontispiece, as in a printed devotional edition.
 * Only the pictures already in app/styles/photos/ are used (listed on; a text with no fitting picture, or one whose file is missing,
 * shows its emblem on the page instead. Server-only: nothing here ships to the browser.
 */
const BY_CATEGORY: Record<ScriptureCategory, PhotoId> = {
  veda: 'yajna',
  upanishad: 'forest',
  vedanta: 'gurukul',
  sutra: 'manuscript',
  shakta: 'devi',
  purana: 'vyasa',
  itihasa: 'kurukshetra',
  smriti: 'manuscript',
  tantra: 'cosmos',
  stotra: 'lamp',
  other: 'lotus',
};

const BY_ID: Record<string, PhotoId> = {
  // Itihasa & Gita (5)
  bhagavadgita: 'gita-chariot',
  mahabharata: 'kurukshetra',
  ramayana: 'rama',
  ramcharitmanas: 'deity-ram-darbar',
  viduraniti: 'palace',
  // Four Vedas (4)
  rigveda: 'dawn',
  yajurveda: 'yajna',
  samaveda: 'sama-chant',
  atharvaveda: 'atharva-herbs',
  // Upanishads (21)
  ishavasya: 'lotus',
  kena: 'storm',
  katha: 'katha-yama',
  mundaka: 'mundaka-bow',
  mandukya: 'stars',
  prashna: 'prashna-pippalada',
  taittiriya: 'stepwell',
  chandogya: 'forest',
  brihadaranyaka: 'ashram',
  shvetashvatara: 'deity-dakshinamurthy',
  aitareya: 'vishvarupa',
  kaushitaki: 'kaushitaki-prana',
  maitri: 'maitri-chariot',
  mahanarayana: 'corridor',
  mahaupanishad: 'maha-vasudha',
  kaivalya: 'kaivalya-cave',
  amritabindu: 'amrita-drop',
  tejobindu: 'tejobindu-flame',
  jabala: 'jabala-kashi',
  niralamba: 'niralamba-sky',
  muktika: 'muktika-library',
  // Puranas (19)
  vishnupurana: 'vishnu',
  shivpurana: 'shiva',
  bhagavatapurana: 'krishna',
  devibhagavat: 'deity-lalita',
  garudpurana: 'deity-garuda',
  agnipuran: 'deity-agni',
  brahmapuran: 'deity-brahma',
  brahmandpuran: 'cosmos',
  markandeypuran: 'markandeya-shrine',
  harivanshpuran: 'deity-radha-krishna',
  kalkipuran: 'kalki',
  narasimhapuran: 'pillar',
  naradapuran: 'deity-narada',
  matsyapuran: 'deity-matsya',
  lingapuran: 'linga-jyoti',
  kurmapuran: 'deity-kurma',
  vamanpuran: 'deity-vamana',
  vayupuran: 'reva-narmada',
  skandapuran: 'deity-kartikeya',
  // Vedanta, Sutras, Shakta, Smriti, Tantra & Stotra (12)
  vivekchudamani: 'gurukul',
  brahmasutra: 'vyasa',
  yogasutra: 'yogi',
  naradabhaktisutra: 'bhakti-flute',
  shandilyabhaktisutra: 'shandilya-offering',
  durgasaptashati: 'devi',
  manusmriti: 'manuscript',
  nityakarmakriya: 'lamp',
  shivasamhita: 'kailash',
  yogarasayanam: 'deity-dhanvantari',
  vinayapatrika: 'temple',
  bhaktamal: 'palmleaf',
};

const available = new Set<string>(AVAILABLE_PHOTOS);

/** The frontispiece picture for a scripture, only when its file exists. */
export function bookFrontispiece(id: string, category: ScriptureCategory): PhotoId | undefined {
  const photo = BY_ID[id] ?? BY_CATEGORY[category] ?? BY_CATEGORY.other;
  return available.has(photo) ? photo : undefined;
}
