'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import Link from '@/app/components/SiteLink';
import { MapPin } from 'lucide-react';
import type { LocationConfig } from '@/lib/panchang';

/**
 * सन्ध्या काल · The day's sadhana clock.
 *
 * A 24-hour dial for the reader's city (the same city the Panchang page uses): the day arc from
 * sunrise to sunset, the four traditional junctions of the day marked on it, and a small sun at
 * the present moment. Beside it: which window the reader is in now, the next one with a
 * countdown, and one practice that suits it, linked to the tool further down this page.
 *
 * Windows (approximate, for orientation only):
 *   ब्रह्म मुहूर्त — the two muhurtas before sunrise (about 96 to 48 minutes before)
 *   प्रातः / मध्याह्न / सायं सन्ध्या — about 24 minutes either side of sunrise, solar noon, sunset
 *
 * Everything is worked out on this device after mount (the static HTML is built on another day),
 * and refreshed every 30 seconds. Nothing is stored or sent.
 */

const LOCATION_KEY = 'dharma.panchang.location';
const DAY = 1440;

type KalaId = 'brahma' | 'pratah' | 'madhyahna' | 'sayam';

interface Kala {
  id: KalaId;
  hi: string;
  en: string;
  color: string;
  /** Deeper shade (>= 5:1 WCAG AA contrast against white text) for filled status pills. */
  badgeColor: string;
  practiceHi: string;
  practiceEn: string;
  href: string;
}

const KALAS: Record<KalaId, Kala> = {
  brahma: {
    id: 'brahma', hi: 'ब्रह्म मुहूर्त', en: 'Brahma muhurta', color: '#6366f1', badgeColor: '#4f46e5',
    practiceHi: 'शान्त बैठकर ध्यान करें — मन इस समय सबसे स्थिर रहता है।',
    practiceEn: 'Sit quietly for meditation; the mind is at its stillest.',
    href: '#practice-meditation',
  },
  pratah: {
    id: 'pratah', hi: 'प्रातः सन्ध्या', en: 'Dawn sandhya', color: '#f59e0b', badgeColor: '#b45309',
    practiceHi: 'सूर्य की ओर मुख करके जप करें।',
    practiceEn: 'Face the rising sun and begin your japa.',
    href: '#practice-japa',
  },
  madhyahna: {
    id: 'madhyahna', hi: 'मध्याह्न सन्ध्या', en: 'Midday sandhya', color: '#ea580c', badgeColor: '#c2410c',
    practiceHi: 'काम के बीच कुछ क्षण रुकें और श्वास को सम करें।',
    practiceEn: 'Pause your work and even out the breath for a few minutes.',
    href: '#practice-pranayama',
  },
  sayam: {
    id: 'sayam', hi: 'सायं सन्ध्या', en: 'Dusk sandhya', color: '#db2777', badgeColor: '#be123c',
    practiceHi: 'दीप जलाएँ और दिन भर के लिए कृतज्ञता व्यक्त करें।',
    practiceEn: 'Light a lamp and give thanks for the day.',
    href: '#practice-meditation',
  },
};

interface KalaWindow {
  id: KalaId;
  start: number; // minutes from local midnight
  end: number;
}

interface Clock {
  city: string;
  sunrise: number;
  sunset: number;
  now: number;
  windows: KalaWindow[];
}

const mod = (n: number) => ((n % DAY) + DAY) % DAY;

function windowsFor(sunrise: number, sunset: number): KalaWindow[] {
  const noon = (sunrise + sunset) / 2;
  return [
    { id: 'brahma', start: sunrise - 96, end: sunrise - 48 },
    { id: 'pratah', start: sunrise - 24, end: sunrise + 24 },
    { id: 'madhyahna', start: noon - 24, end: noon + 24 },
    { id: 'sayam', start: sunset - 24, end: sunset + 24 },
  ];
}

function hhmm(minutes: number): string {
  const m = Math.round(mod(minutes));
  const h = Math.floor(m / 60) % 24;
  return `${String(h).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

function duration(minutes: number): string {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60);
  return h > 0 ? `${h} घं ${m % 60} मि` : `${m} मि`;
}

/** Point on the dial: midnight at the bottom, noon at the top, time running clockwise. */
function point(minute: number, r: number, c = 100): [number, number] {
  const a = (mod(minute) / DAY) * 2 * Math.PI + Math.PI / 2;
  return [c + r * Math.cos(a), c + r * Math.sin(a)];
}

function arc(start: number, end: number, r: number): string {
  const span = mod(end - start) || DAY;
  const [x1, y1] = point(start, r);
  const [x2, y2] = point(start + span, r);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${span > DAY / 2 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

export function SandhyaKala() {
  const [clock, setClock] = useState<Clock | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let alive = true;
    let timer: number | undefined;

    import('@/lib/panchang')
      .then((lib) => {
        if (!alive) return;
        let loc: LocationConfig = lib.PRESET_LOCATIONS[0];
        try {
          const raw = window.localStorage.getItem(LOCATION_KEY);
          if (raw) {
            const id = (JSON.parse(raw) as Partial<LocationConfig>).id;
            loc = lib.PRESET_LOCATIONS.find((l) => l.id === id && l.hasReliableCoordinates) ?? loc;
          }
        } catch {
          /* keep the default city */
        }

        const tick = () => {
          const date = new Date();
          const daylight = lib.calculateEducationalPanchang(date, loc).solarTimes.daylight;
          if (!daylight) {
            setUnavailable(true);
            return;
          }
          // Minutes past midnight in the city's own standard time.
          const now = mod(date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60 + loc.utcOffsetHours * 60);
          setClock({
            city: loc.nameHi,
            sunrise: daylight.sunriseMinute,
            sunset: daylight.sunsetMinute,
            now,
            windows: windowsFor(daylight.sunriseMinute, daylight.sunsetMinute),
          });
        };
        tick();
        timer = window.setInterval(tick, 30_000);
      })
      .catch(() => setUnavailable(true));

    return () => {
      alive = false;
      if (timer) window.clearInterval(timer);
    };
  }, []);

  // Where the reader stands: inside a window, or waiting for the next one.
  let current: KalaWindow | undefined;
  let next: KalaWindow | undefined;
  let wait = 0;
  if (clock) {
    current = clock.windows.find((w) => mod(clock.now - w.start) < w.end - w.start);
    const upcoming = clock.windows
      .map((w) => ({ w, in: mod(w.start - clock.now) }))
      .filter(({ w }) => w !== current)
      .sort((a, b) => a.in - b.in)[0];
    next = upcoming?.w;
    wait = upcoming?.in ?? 0;
  }
  const focus = KALAS[(current ?? next)?.id ?? 'brahma'];
  const isDay = clock ? clock.now >= clock.sunrise && clock.now < clock.sunset : true;
  const [sunX, sunY] = clock ? point(clock.now, 78) : [100, 22];

  return (
    <section
      aria-labelledby="sandhya-kala-heading"
      className="apple-card relative isolate overflow-hidden p-5 sm:p-6"
      style={{ '--chip': focus.color } as CSSProperties}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 -z-10 h-64 w-64 rounded-full opacity-20 blur-3xl transition-colors duration-slow ease-standard"
        style={{ backgroundColor: focus.color }}
      />

      <div className="grid items-center gap-6 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] md:gap-8">
        {/* The dial */}
        <figure className="mx-auto w-full max-w-[13rem]">
          <svg viewBox="0 0 200 200" role="img" aria-labelledby="sandhya-dial-title" className="h-auto w-full">
            <title id="sandhya-dial-title">
              {clock
                ? `24 घण्टे की घड़ी: सूर्योदय ${hhmm(clock.sunrise)}, सूर्यास्त ${hhmm(clock.sunset)}, अभी ${hhmm(clock.now)}`
                : '24 घण्टे की सन्ध्या घड़ी'}
            </title>
            <defs>
              <linearGradient id="sandhya-day" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#ea580c" />
              </linearGradient>
            </defs>
            {/* Night track */}
            <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth="10" className="text-indigo-900/15 dark:text-indigo-300/15" />
            {/* Day arc */}
            {clock && (
              <path d={arc(clock.sunrise, clock.sunset, 78)} fill="none" stroke="url(#sandhya-day)" strokeWidth="10" strokeLinecap="round" opacity="0.55" />
            )}
            {/* The four junctions */}
            {clock?.windows.map((w) => (
              <path
                key={w.id}
                d={arc(w.start, w.end, 78)}
                fill="none"
                stroke={KALAS[w.id].color}
                strokeWidth={current?.id === w.id ? 16 : 12}
                strokeLinecap="round"
                className="transition-[stroke-width] duration-standard"
              />
            ))}
            {/* Hour ticks: midnight, 6, noon, 18 */}
            {[0, 360, 720, 1080].map((m) => {
              const [x1, y1] = point(m, 62);
              const [x2, y2] = point(m, 67);
              return <line key={m} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.5" className="text-dharma-muted/60" />;
            })}
            <text x="100" y="56" textAnchor="middle" fontSize="9" className="fill-dharma-muted tabular-nums">12</text>
            <text x="100" y="151" textAnchor="middle" fontSize="9" className="fill-dharma-muted tabular-nums">0</text>
            <text x="52" y="103" textAnchor="middle" fontSize="9" className="fill-dharma-muted tabular-nums">6</text>
            <text x="148" y="103" textAnchor="middle" fontSize="9" className="fill-dharma-muted tabular-nums">18</text>
            {/* Centre: the time now */}
            <text x="100" y="98" textAnchor="middle" fontSize="22" className="fill-dharma-text font-semibold tabular-nums">
              {clock ? hhmm(clock.now) : '--:--'}
            </text>
            <text x="100" y="116" textAnchor="middle" lang="hi" fontSize="10" className="fill-dharma-muted font-devanagari">
              {clock ? (isDay ? 'दिन' : 'रात्रि') : ''}
            </text>
            {/* The sun (or moon) at the present moment */}
            {clock && (
              <g className="transition-transform duration-slow ease-standard">
                <circle cx={sunX} cy={sunY} r="9" fill={isDay ? '#fbbf24' : '#e0e7ff'} opacity="0.35" className="motion-safe:animate-pulse" />
                <circle cx={sunX} cy={sunY} r="5.5" fill={isDay ? '#f59e0b' : '#c7d2fe'} stroke="white" strokeWidth="1.5" />
              </g>
            )}
          </svg>
        </figure>

        {/* What now */}
        <div className="min-w-0">
          <p className="text-footnote font-semibold uppercase tracking-wider text-dharma-muted">Sandhya</p>
          <h2 id="sandhya-kala-heading" className="mt-0.5 text-title-2 font-semibold leading-tight text-dharma-text">
            <span data-bi="en">The day&rsquo;s sadhana clock</span>{' '}
            <span lang="hi" data-bi="hi" data-bi-lead className="mt-1 block font-devanagari text-title-3 font-normal text-dharma-muted">सन्ध्या काल</span>
          </h2>

          <div aria-live="polite" className="mt-4 min-h-[7.5rem]">
            {unavailable ? (
              <p lang="hi" className="font-devanagari text-subhead text-dharma-muted">इस नगर के लिए सूर्योदय का समय उपलब्ध नहीं है।</p>
            ) : clock ? (
              <>
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-caption-2 font-semibold text-white"
                    style={{ backgroundColor: focus.badgeColor, color: '#ffffff' }}
                  >
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current motion-safe:animate-pulse" />
                    <span lang="hi" className="font-devanagari">{current ? 'अभी' : 'अगला'}</span>
                  </span>
                  <span lang="hi" className="font-devanagari text-title-3 font-semibold text-dharma-text">{focus.hi}</span>
                  <span className="text-footnote text-dharma-muted">{focus.en}</span>
                </p>
                <p lang="hi" className="mt-1 font-devanagari text-subhead tabular-nums text-dharma-muted">
                  {current
                    ? `${hhmm(current.end)} तक · ${duration(mod(current.end - clock.now))} शेष`
                    : next
                      ? `${hhmm(next.start)} से · ${duration(wait)} में`
                      : ''}
                </p>
                <Link
                  href={focus.href}
                  className="glass-pill group mt-3 flex items-start gap-3 rounded-2xl border p-3 transition-colors duration-fast ease-standard hover:border-dharma-text/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dharma-saffron"
                >
                  <span aria-hidden="true" className="mt-1 h-8 w-1 shrink-0 rounded-full" style={{ backgroundColor: focus.color }} />
                  <span className="min-w-0 flex-1">
                    <span lang="hi" className="block font-devanagari text-subhead leading-snug text-dharma-text">{focus.practiceHi}</span>
                    <span className="mt-0.5 block text-footnote leading-snug text-dharma-muted">{focus.practiceEn}</span>
                  </span>
                  <span aria-hidden="true" className="self-center text-dharma-muted transition-transform duration-standard ease-standard group-hover:translate-x-0.5">›</span>
                </Link>
              </>
            ) : (
              <div aria-hidden="true" className="space-y-2">
                <div className="h-6 w-48 rounded-full bg-dharma-text/[0.06]" />
                <div className="h-4 w-36 rounded-full bg-dharma-text/[0.06]" />
                <div className="h-14 w-full rounded-2xl bg-dharma-text/[0.04]" />
              </div>
            )}
          </div>

          {/* The day's four windows */}
          <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="आज की सन्ध्याएँ (Today's windows)">
            {(['brahma', 'pratah', 'madhyahna', 'sayam'] as KalaId[]).map((id) => {
              const w = clock?.windows.find((x) => x.id === id);
              const k = KALAS[id];
              const active = current?.id === id;
              return (
                <li
                  key={id}
                  className={`rounded-xl border px-2.5 py-2 transition-colors duration-standard ${active ? 'glass-pill border-transparent shadow-xs' : 'border-dharma-border/70 bg-dharma-text/[0.02]'}`}
                  style={active ? { boxShadow: `0 0 0 1.5px ${k.color}` } : undefined}
                >
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: k.color }} />
                    <span lang="hi" className="truncate font-devanagari text-footnote font-semibold text-dharma-text">{k.hi}</span>
                  </span>
                  <span className="mt-0.5 block min-h-[1.1rem] text-caption-2 tabular-nums text-dharma-muted">
                    {w ? `${hhmm(w.start)}–${hhmm(w.end)}` : ''}
                  </span>
                </li>
              );
            })}
          </ol>

          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-caption-2 text-dharma-muted">
            {clock && (
              <Link href="/panchang/" className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-1.5 hover:text-dharma-saffron focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dharma-saffron">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span lang="hi" className="font-devanagari">{clock.city}</span>
                <span className="sr-only">(change city on the Panchang page)</span>
              </Link>
            )}
            <span lang="hi" className="font-devanagari">समय अनुमानित · संपादकीय अभ्यास · मूल शास्त्र नहीं</span>
            <span>Approximate · Editorial Application · Not Scripture</span>
          </p>
        </div>
      </div>
    </section>
  );
}
