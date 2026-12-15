'use client';

import { useEffect, useState } from 'react';
import Link from '@/app/components/SiteLink';
import { MapPin, MoonStar } from 'lucide-react';
import type { LocationConfig } from '@/lib/panchang';

interface LivePanchangSummary {
  cityHi: string;
  pakshaHi: string;
  isWaxing: boolean;
  illuminationPercent: number;
  tithiHi: string;
  nakshatraHi: string;
  nakshatraPada: number;
  yogaHi: string;
  varaHi: string;
  sunrise: string;
  sunset: string;
  rituHi: string;
}

const LOCATION_KEY = 'dharma.panchang.location';

type PanchangLib = typeof import('@/lib/panchang');

/**
 * The home page's Panchang card. Times are worked out for one city; the pill beside the title is
 * a city picker (a native select, so it costs almost nothing), and the choice is the same one the
 * Panchang page uses (localStorage dharma.panchang.location).
 */
export function HomeLivePanchang() {
  const [panchang, setPanchang] = useState<LivePanchangSummary | null>(null);
  const [lib, setLib] = useState<PanchangLib | null>(null);
  const [locId, setLocId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    import('@/lib/panchang')
      .then((mod) => {
        if (!active) return;
        let id = mod.PRESET_LOCATIONS[0].id;
        try {
          const raw = window.localStorage.getItem(LOCATION_KEY);
          if (raw) {
            const parsed = JSON.parse(raw) as Partial<LocationConfig>;
            if (mod.PRESET_LOCATIONS.some((item) => item.id === parsed.id)) id = parsed.id as string;
          }
        } catch {
          // keep default location
        }
        setLib(mod);
        setLocId(id);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!lib || !locId) return;
    const loc = lib.PRESET_LOCATIONS.find((item) => item.id === locId) ?? lib.PRESET_LOCATIONS[0];
    const p = lib.calculateEducationalPanchang(new Date(), loc);
    setPanchang({
      cityHi: loc.nameHi,
      pakshaHi: p.paksha.nameHi,
      isWaxing: p.paksha.isWaxing,
      illuminationPercent: Math.round(p.paksha.illuminationPercent),
      tithiHi: p.tithi.nameHi,
      nakshatraHi: p.nakshatra.nameHi,
      nakshatraPada: p.nakshatra.pada,
      yogaHi: p.yoga.nameHi,
      varaHi: p.dayOfWeekHi,
      sunrise: p.solarTimes.sunrise,
      sunset: p.solarTimes.sunset,
      rituHi: p.ritu.nameHi,
    });
  }, [lib, locId]);

  const pickCity = (id: string) => {
    const loc = lib?.PRESET_LOCATIONS.find((item) => item.id === id);
    if (!loc) return;
    setLocId(id);
    try {
      window.localStorage.setItem(LOCATION_KEY, JSON.stringify(loc));
    } catch {
      // the choice still applies on this page
    }
  };
  const cities = lib?.PRESET_LOCATIONS.filter((item) => item.hasReliableCoordinates) ?? [];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-dharma-saffron">
          <MoonStar className="h-4 w-4" aria-hidden="true" />
          <span>Kāla-Darśana</span>
          <span aria-hidden="true">·</span>
          <span lang="hi" className="font-devanagari normal-case">वैदिक पंचांग</span>
        </span>
        {panchang && (
          <span lang="hi" className="rounded-full border border-dharma-border/80 bg-dharma-bg/65 px-2.5 py-0.5 font-devanagari text-xs font-medium text-dharma-muted backdrop-blur-sm">
            {panchang.isWaxing ? '🌔' : '🌖'} {panchang.pakshaHi} ({panchang.illuminationPercent}%)
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-dharma-text sm:text-2xl">
          <Link href="/panchang/" className="focus-ring rounded hover:text-dharma-saffron transition-colors">
            <span data-bi="en">Today&apos;s Vedic Almanac</span>{' '}
            <span data-bi="sep" aria-hidden="true" className="font-normal text-dharma-muted">· </span>
            <span lang="hi" data-bi="hi" data-bi-lead className="font-devanagari font-normal text-dharma-muted">
              आज का पंचांग
            </span>
          </Link>
        </h3>
        {panchang && cities.length > 0 && (
          <label className="focus-within:ring-2 focus-within:ring-saffron-500 relative inline-flex min-h-[40px] items-center gap-1.5 rounded-pill border border-dharma-saffron/40 bg-dharma-saffron/10 px-3 text-footnote font-semibold text-dharma-text transition-colors hover:border-dharma-saffron" data-testid="home-panchang-city">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-dharma-saffron" aria-hidden="true" />
            <span className="sr-only">City for these times · शहर</span>
            <select
              id="home-panchang-city"
              name="home-panchang-city"
              value={locId ?? ''}
              onChange={(e) => pickCity(e.target.value)}
              className="cursor-pointer appearance-none bg-transparent pr-4 font-devanagari outline-none"
            >
              {cities.map((city) => (
                <option key={city.id} value={city.id} className="bg-dharma-card text-dharma-text">
                  {city.nameHi.replace(/\s*\(.*\)\s*$/, '')} · {city.name.replace(/\s*\(.*\)\s*$/, '')}
                </option>
              ))}
            </select>
            <span aria-hidden="true" className="pointer-events-none absolute right-3 text-caption-2 text-dharma-muted">▾</span>
          </label>
        )}
      </div>

      {panchang ? (
        <div className="mt-2.5 space-y-2">
          <p lang="hi" className="rounded-xl border border-dharma-saffron/25 bg-dharma-saffron/8 px-3.5 py-2.5 font-devanagari text-sm font-medium text-dharma-text shadow-[inset_0_1px_0_var(--glass-specular-top)] backdrop-blur-sm">
            <strong>{panchang.tithiHi}</strong> · {panchang.nakshatraHi} नक्षत्र (पाद {panchang.nakshatraPada}) · {panchang.yogaHi} · {panchang.varaHi}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-dharma-muted">
            <span className="rounded-md bg-dharma-bg/65 px-2 py-0.5 border border-dharma-border/60 backdrop-blur-sm">
              🌅 सूर्योदय {panchang.sunrise}
            </span>
            <span className="rounded-md bg-dharma-bg/65 px-2 py-0.5 border border-dharma-border/60 backdrop-blur-sm">
              🌇 सूर्यास्त {panchang.sunset}
            </span>
            <span className="rounded-md bg-dharma-bg/65 px-2 py-0.5 border border-dharma-border/60 backdrop-blur-sm">
              🌿 {panchang.rituHi} ऋतु
            </span>
          </div>
        </div>
      ) : (
        <p className="mt-2.5 text-sm leading-relaxed text-dharma-muted">
          Live Udaya Tithi, Nakshatra, Yoga, Karana, Vrata dates, and classical Panchanga-Shuddhi study.
        </p>
      )}
    </>
  );
}
