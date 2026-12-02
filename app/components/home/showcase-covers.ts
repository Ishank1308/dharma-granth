/**
 * The designed cover on each home-page library card: one large Devanagari letter for the book,
 * set over a pattern drawn from its subject, on a deep ground in the book's own colour. Every book
 * has its own letter and colour, and no two books in one tab share a pattern, so each cover is
 * its own. Plain data read by HomeLibrary (a server component); the browser gets two short
 * strings per book and draws the rest in CSS (colour.css, .library-cover).
 */

export type CoverMotif = 'rays' | 'rings' | 'bands' | 'arches' | 'lotus' | 'waves' | 'lattice' | 'dots' | 'stripes';

export interface ShowcaseCover {
  /** One akshara (or ॐ) that names the book at a glance. */
  glyph: string;
  /** The pattern behind it, chosen for the book's subject. */
  motif: CoverMotif;
}

const COVERS: Record<string, ShowcaseCover> = {
  bhagavadgita: { glyph: 'गी', motif: 'rays' }, // the light of knowledge on the field
  ishavasya: { glyph: 'ई', motif: 'rings' }, // all this is pervaded by the Lord
  rigveda: { glyph: 'ऋ', motif: 'bands' }, // hymn upon hymn, the courses of the altar
  ramayana: { glyph: 'रा', motif: 'arches' }, // the gates of Ayodhya
  yogasutra: { glyph: 'यो', motif: 'lotus' },
  bhagavatapurana: { glyph: 'भा', motif: 'waves' }, // the Yamuna
  katha: { glyph: 'क', motif: 'rays' }, // Nachiketa's fire
  mundaka: { glyph: 'मु', motif: 'lattice' }, // the two birds on one tree
  mandukya: { glyph: 'ॐ', motif: 'dots' }, // Om and the four states
  kena: { glyph: 'के', motif: 'lotus' },
  chandogya: { glyph: 'छा', motif: 'bands' }, // the measures of the Sama chant
  samaveda: { glyph: 'सा', motif: 'waves' }, // sound
  yajurveda: { glyph: 'य', motif: 'rays' }, // the sacrificial fire
  atharvaveda: { glyph: 'अ', motif: 'lattice' },
  vivekchudamani: { glyph: 'चू', motif: 'dots' }, // the crest-jewel
  brahmasutra: { glyph: 'ब्र', motif: 'lattice' },
  mahabharata: { glyph: 'म', motif: 'stripes' }, // the arrows of Kurukshetra
  ramcharitmanas: { glyph: 'मा', motif: 'lotus' }, // the lake of Manas
  vishnupurana: { glyph: 'वि', motif: 'rings' }, // the Sudarshana chakra
  shivpurana: { glyph: 'शि', motif: 'bands' }, // the tripundra
};

const MOTIFS: CoverMotif[] = ['rays', 'rings', 'bands', 'arches', 'lotus', 'waves', 'lattice', 'dots', 'stripes'];

/** A book with no cover of its own above still gets one: its first akshara over a steady pattern. */
export function showcaseCover(id: string, titleSa: string): ShowcaseCover {
  const known = COVERS[id];
  if (known) return known;
  const first = Array.from(new Intl.Segmenter('hi', { granularity: 'grapheme' }).segment(titleSa))[0]?.segment ?? 'ग्र';
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return { glyph: first, motif: MOTIFS[hash % MOTIFS.length] };
}
