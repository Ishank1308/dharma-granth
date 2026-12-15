import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { JsonLd } from '@/app/components/JsonLd';
import { collectionPageLd } from '@/lib/jsonld';
import { sacredLocations } from '@/data/locations';

export const metadata: Metadata = {
  title: 'Sacred Geography — Holy Places of Hindu Scripture',
  description:
    'Map of sacred places in Hindu scripture — Ayodhya, Kurukshetra, Vrindavan, Kashi and more — with the texts, stories, and pilgrimage significance of each site.',
  alternates: { canonical: '/locations/' },
  openGraph: {
    title: 'Sacred Geography — Holy Places of Hindu Scripture',
    description:
      'Map of sacred places in Hindu scripture — Ayodhya, Kurukshetra, Vrindavan, Kashi and more — with the texts, stories, and pilgrimage significance of each site.',
    url: '/locations/',
    images: [DEFAULT_OG_IMAGE],
  },
};

const LOCATIONS_JSON_LD = collectionPageLd({
  path: '/locations/',
  crumbName: 'Locations',
  name: 'Sacred Geography — Holy Places of Hindu Scripture',
  description:
    'Map of sacred places in Hindu scripture — Ayodhya, Kurukshetra, Vrindavan, Kashi and more — with the texts, stories, and pilgrimage significance of each site.',
  items: sacredLocations.map((loc) => ({
    id: loc.id,
    name: loc.name,
    alt: loc.sanskrit,
    description: loc.shortDesc,
    type: 'Place',
  })),
});

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={LOCATIONS_JSON_LD} />
      {children}
    </>
  );
}
