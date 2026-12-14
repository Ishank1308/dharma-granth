import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/og';
import { SplashScreen } from '@/app/components/SplashScreen';
import { HomeDynamicBackground } from '@/app/components/home/HomeDynamicBackground';
import { HomeHero } from '@/app/components/home/HomeHero';
import { HomeLifeQuestions } from '@/app/components/home/HomeLifeQuestions';
import { ContinueReading } from '@/app/components/ContinueReading';
import { HomeLibrary } from '@/app/components/home/HomeLibrary';
import { HomeSanctuaryGateway } from '@/app/components/home/HomeSanctuaryGateway';
import { HomeLifeAndKala } from '@/app/components/home/HomeLifeAndKala';
import { HomeTrustStrip } from '@/app/components/HomeTrustStrip';

export const metadata: Metadata = {
  title: { absolute: 'Dharma Granth — Gita, Vedas, Upanishads & Puranas with Hindi Meaning' },
  description:
    'Bhagavad Gita, Vedas, Upanishads, Ramayana, Mahabharata and Puranas, verse by verse: Sanskrit with हिंदी अर्थ, English translation and व्याख्या. Free, no ads.',
  keywords: [
    'Bhagavad Gita',
    'Bhagavad Gita in Hindi',
    'भगवद्गीता हिन्दी अर्थ',
    'Upanishads',
    'उपनिषद',
    'Vedas',
    'वेद',
    'Ramayana',
    'Hindu scriptures online',
    'Dharma Granth',
    'Sanskrit verses with meaning',
    'Panchang',
    'सनातन धर्म',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Dharma Granth — Gita, Vedas, Upanishads & Puranas with Hindi Meaning',
    description:
      'Bhagavad Gita, Vedas, Upanishads, Ramayana, Mahabharata and Puranas, verse by verse: Sanskrit with हिंदी अर्थ, English translation and व्याख्या. Free, no ads.',
    url: '/',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function HomePage() {
  return (
    <>
      <main className="relative min-h-screen overflow-x-clip bg-dharma-bg text-dharma-text">
        {/* Dynamic fluid background canvas */}
        <HomeDynamicBackground />

        {/* Brand splash: CSS-only, once per session, hidden from assistive tech */}
        {/* React hoists this into <head>; only the home page shows the splash, so only it preloads the logo. */}
        <link rel="preload" href="/logo-splash.webp" as="image" type="image/webp" fetchPriority="high" />
        <SplashScreen />

        {/* 1. The promise, search, the way in, and today's verse */}
        <HomeHero />

        {/* 2. What this site is for: life's questions answered from scripture */}
        <HomeLifeQuestions />

        {/* 3. The reader's own place (nothing on a first visit) */}
        <div className="mx-auto flex max-w-content flex-col gap-4 px-gutter 2xl:max-w-wide">
          <ContinueReading />
        </div>

        {/* 4. The library as book tiles */}
        <HomeLibrary />

        {/* 5. Direct gateway to live Panchang, Wisdom Pathways, Sacred Mantras, and Daily Sadhana */}
        <HomeSanctuaryGateway />

        {/* 6. Daily rotating life question & upcoming Hindu festivals and Ekadashis */}
        <HomeLifeAndKala />

        {/* 7. Sourcing and the library's numbers */}
        <HomeTrustStrip />
      </main>
    </>
  );
}
