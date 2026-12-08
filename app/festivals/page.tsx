import { festivals } from '@/data/festivals';
import { FestivalsIndex, type FestivalCard } from './FestivalsIndex';

const VRATA = /(जागरण|व्रत|उपवास)/;

/** The festival list. The full festival records stay on the server; the browser gets what the cards and filters use. */
export default function FestivalsPage() {
  const cards: FestivalCard[] = festivals.map((f) => ({
    id: f.id,
    name: f.name,
    sanskrit: f.sanskrit,
    transliteration: f.transliteration,
    shortDesc: f.shortDesc,
    category: f.category,
    relatedDeity: f.relatedDeity,
    gradient: f.gradient,
    timing: f.timing,
    vrata: f.traditionalPractices.some((p) => VRATA.test(p)),
  }));
  return <FestivalsIndex festivals={cards} />;
}
