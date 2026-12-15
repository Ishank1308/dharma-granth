import { JsonLd } from '@/app/components/JsonLd';
import { collectionPageLd } from '@/lib/jsonld';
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
  const structuredData = collectionPageLd({
    path: '/festivals/',
    crumbName: 'Festivals',
    name: 'Sacred Hindu Festivals & Vratas (पर्व एवं व्रत)',
    description:
      'Classical calendar, scriptural stories, vratas and spiritual practices behind major Hindu festivals.',
    items: festivals.map((f) => ({
      id: f.id,
      name: f.name,
      alt: f.sanskrit,
      description: f.shortDesc,
      path: `/festivals/${f.id}/`,
      type: 'Thing',
    })),
  });

  return (
    <>
      <JsonLd data={structuredData} />
      <FestivalsIndex festivals={cards} />
    </>
  );
}
