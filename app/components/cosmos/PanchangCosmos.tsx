'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from '@/app/components/SiteLink';
import { motion, useReducedMotion } from 'framer-motion';
import {
  PRESET_LOCATIONS,
  calculateEducationalPanchang,
  todayForLocation,
  type LocationConfig,
  type PanchangDayData,
} from '@/lib/panchang';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { SPRING } from '@/app/components/liquid/motion';
import { KalaChakra, type ChakraState } from './KalaChakra';
import { makeStars, type Star } from './starfield';

const FAR = makeStars(140, 7);
// Server HTML cannot know the reader's motion setting, so the starting pose is the same for every
// reader (a different `initial` broke hydration under Reduce Motion); with Reduce Motion it settles at once.
const NO_MOTION = { duration: 0 } as const;
const NEAR = makeStars(46, 29);

const TWINKLE_PHASES = [0, 1.5, 3] as const;

/** One drifting sheet of stars: the still stars in one SVG, the twinkling ones in three SVGs that pulse
 *  out of step, so the sky shimmers without repainting. */
function StarLayer({ stars, scale, fill, dim, drift }: { stars: Star[]; scale: number; fill: string; dim: number; drift: string }) {
  const still = stars.filter((s) => s.twinkle === undefined);
  const twinkling = stars.filter((s) => s.twinkle !== undefined);
  const dots = (list: Star[]) =>
    list.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r * scale} fill={fill} opacity={s.o * dim} />);
  return (
    <div className={`absolute inset-[-10%] h-[120%] w-[120%] ${drift}`}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        {dots(still)}
      </svg>
      {TWINKLE_PHASES.map((delay, k) => (
        <svg
          key={delay}
          className="cosmos-twinkle absolute inset-0 h-full w-full"
          style={{ animationDelay: `${delay}s` }}
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
        >
          {dots(twinkling.filter((_, i) => i % TWINKLE_PHASES.length === k))}
        </svg>
      ))}
    </div>
  );
}

function limbsOf(p: PanchangDayData | null) {
  return [
    { sa: 'तिथि', en: 'Tithi', gloss: 'the lunar day', value: p ? `${p.tithi.nameHi}` : null, sub: p ? `${p.tithi.pakshaHi} · ${p.tithi.transliteration}` : null },
    { sa: 'वार', en: 'Vāra', gloss: 'the weekday', value: p ? p.dayOfWeekHi : null, sub: p ? p.dayOfWeek : null },
    { sa: 'नक्षत्र', en: 'Nakṣatra', gloss: 'the moon’s lunar mansion', value: p ? p.nakshatra.nameHi : null, sub: p ? `${p.nakshatra.transliteration} · pada ${p.nakshatra.pada}` : null },
    { sa: 'योग', en: 'Yoga', gloss: 'sun and moon joined', value: p ? p.yoga.nameHi : null, sub: p ? p.yoga.transliteration : null },
    { sa: 'करण', en: 'Karaṇa', gloss: 'half of a tithi', value: p ? p.karana.nameHi : null, sub: p ? p.karana.transliteration : null },
  ];
}

/**
 * The Panchang opening: a turning night sky and the Kāla-chakra, with the
 * five limbs of time (pañca + aṅga) as the five points of a star. Always a
 * night sky, whatever the site theme. Values appear once the browser knows
 * today's date at the reader's place (the static HTML cannot); until then
 * the limbs show their names and meanings only.
 */
export function PanchangCosmos() {
  const reduce = useReducedMotion();
  const [location] = useLocalStorage<LocationConfig>('dharma.panchang.location', PRESET_LOCATIONS[0]);
  const [day, setDay] = useState<Date | null>(null);

  useEffect(() => {
    setDay(todayForLocation(location));
  }, [location]);

  const panchang = useMemo(() => {
    if (!day) return null;
    try {
      return calculateEducationalPanchang(day, location);
    } catch {
      return null;
    }
  }, [day, location]);

  const chakra: ChakraState | null = panchang
    ? {
        nakshatraIndex: panchang.nakshatra.index,
        pada: panchang.nakshatra.pada,
        tithiOfMonth: panchang.tithi.paksha === 'Shukla' ? panchang.tithi.number : 15 + panchang.tithi.number,
        tithiProgress: panchang.tithi.progressPercent,
        illumination: panchang.paksha.illuminationPercent,
        waxing: panchang.paksha.isWaxing,
      }
    : null;

  const limbs = limbsOf(panchang);
  // Sunrise and sunset are shown only where the calculation says they are dependable (not near the poles).
  const sun = panchang?.solarTimes.isReliable ? panchang.solarTimes : null;

  return (
    <section className="cosmos relative isolate overflow-hidden text-[#ece8f5]" aria-labelledby="panchang-title">
      {/* Night sky. Its loops are stilled in CSS under reduced motion, so the markup is the same
          for every reader and the page hydrates cleanly. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="cosmos-sky absolute inset-0" />
        <div className="cosmos-milkyway absolute inset-0" />
        {/* Each layer drifts and twinkles as a whole (transform and opacity on its own layer), never star by
            star: an animated circle inside an SVG repaints the whole sky on every frame. */}
        <StarLayer stars={FAR} scale={0.09} fill="#fff" dim={0.7} drift="cosmos-drift-far" />
        <StarLayer stars={NEAR} scale={0.14} fill="#fdf6e3" dim={1} drift="cosmos-drift-near" />
        <span className="cosmos-meteor" />
        {/* Into the page: in Light it passes through a dawn glow rather than a grey dusk (globals.css). */}
        <div className="cosmos-fade absolute inset-x-0 bottom-0 h-56" />
      </div>

      <div className="mx-auto grid max-w-content items-center gap-10 px-gutter pb-20 pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-28 lg:pt-20">
        <div>
          <p className="text-[13px] font-semibold text-[#f3e3b3]"><span>Panchang</span> <span aria-hidden="true">·</span> <span lang="hi">काल दर्शन</span></p>
          <h1 id="panchang-title" className="mt-3 text-[44px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-7xl">
            <span lang="sa" className="block !leading-[1.25] text-[#f3e3b3]">पञ्चाङ्ग</span>{' '}
            <span className="mt-1 block text-[28px] text-[#ece8f5] sm:text-[40px]">The five limbs of time</span>
          </h1>
          <p className="mt-5 max-w-md text-body leading-relaxed text-[#c9c3e0]">
            <span lang="sa" className="font-sanskrit">पञ्च</span> five + <span lang="sa" className="font-sanskrit">अङ्ग</span> limbs: the
            five measures by which the old astronomers read a day, from the moon’s place among the stars and its distance from the sun.
          </p>
          {/* The date line needs today's date, so it fills in after load; its two lines are kept free meanwhile. */}
          <div className="mt-6 min-h-[2.5rem] text-sm text-[#b9b2d6]">
            {panchang && (
              <motion.p initial={reduce ? false : { y: 8 }} animate={{ y: 0 }} transition={SPRING}>
                <span lang="hi">{panchang.fullDateHindi}</span> · {panchang.location.name}
                <span className="mx-2 text-[#6f6890]">·</span>
                <span>Moon {Math.round(panchang.paksha.illuminationPercent)}% lit, {panchang.paksha.isWaxing ? 'waxing' : 'waning'}</span>
              </motion.p>
            )}
          </div>

          {/* The day at a glance: the five limbs in two columns with the sun's times in the sixth place, so a
              phone shows the whole day on its first screen. Layout only: the values come from the same
              calculation as before. */}
          <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:gap-2.5">
            <ol className="contents">
              {limbs.map((l, i) => (
                <motion.li
                  key={l.en}
                  initial={{ y: 14 }}
                  animate={{ y: 0 }}
                  transition={reduce ? NO_MOTION : { ...SPRING, delay: 0.15 + i * 0.08 }}
                  className="cosmos-limb min-w-0 rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3"
                >
                  <p className="flex flex-wrap items-baseline gap-x-1.5 text-[13px] text-[#9d96bd] sm:gap-x-2">
                    <span className="tabular-nums text-[#f3e3b3]">{i + 1}</span>
                    <span lang="sa" className="text-[15px] text-[#ece8f5]">{l.sa}</span>
                    <span>{l.en}</span>
                    {/* Two columns on a phone leave no room for the gloss; screen readers still get it. */}
                    <span className="text-[#8f88b0] max-sm:sr-only">· {l.gloss}</span>
                  </p>
                  <p className="mt-1 min-h-[1.75rem] text-lg text-[#fdf6e3]">
                    {l.value ? (
                      <span lang="hi" className="font-devanagari">{l.value}</span>
                    ) : (
                      <span className="text-sm text-[#7c759c]">…</span>
                    )}
                  </p>
                  {/* Its own reserved line, so the card does not grow when the values arrive. */}
                  <p className="min-h-[1.25rem] text-sm text-[#b9b2d6]">{l.value ? l.sub : null}</p>
                </motion.li>
              ))}
            </ol>
            <motion.div
              initial={{ y: 14 }}
              animate={{ y: 0 }}
              transition={reduce ? NO_MOTION : { ...SPRING, delay: 0.15 + limbs.length * 0.08 }}
              className="cosmos-limb min-w-0 rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3"
            >
              <p className="flex flex-wrap items-baseline gap-x-1.5 text-[13px] text-[#9d96bd] sm:gap-x-2">
                <span aria-hidden="true" className="text-[#f3e3b3]">☼</span>
                <span lang="hi" className="font-devanagari text-[15px] text-[#ece8f5]">सूर्योदय</span>
                <span>Sunrise</span>
              </p>
              <p className="mt-1 min-h-[1.75rem] text-lg tabular-nums text-[#fdf6e3]">
                {panchang ? (sun ? sun.sunrise : '—') : <span className="text-sm text-[#7c759c]">…</span>}
              </p>
              <p className="min-h-[1.25rem] text-sm text-[#b9b2d6]">
                {panchang &&
                  (sun ? (
                    <>
                      <span lang="hi" className="font-devanagari">सूर्यास्त</span> <span className="tabular-nums">{sun.sunset}</span>
                    </>
                  ) : (
                    'Not available at this place'
                  ))}
              </p>
            </motion.div>
          </div>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#c9c3e0]">
            <a href="#panchang-day" className="focus-ring inline-flex min-h-11 items-center gap-1 rounded-lg underline decoration-[#6f6890] underline-offset-4 hover:text-[#fdf6e3]">
              <span lang="hi" className="font-devanagari">दूसरा दिन देखें</span> <span aria-hidden="true">·</span> <span>Another day</span> <span aria-hidden="true">↓</span>
            </a>
            <Link href="/panchang/muhurta/" className="focus-ring inline-flex min-h-11 items-center gap-1 rounded-lg underline decoration-[#6f6890] underline-offset-4 hover:text-[#fdf6e3]">
              <span lang="hi" className="font-devanagari">राहुकाल, अभिजीत</span> <span aria-hidden="true">·</span> <span>Day windows</span> <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>

        <motion.div
          className="relative mx-auto aspect-square w-full max-w-[272px] sm:max-w-[460px] lg:max-w-[560px]"
          initial={{ scale: 0.92 }}
          animate={{ scale: 1 }}
          transition={reduce ? NO_MOTION : { ...SPRING, stiffness: 120 }}
        >
          <div aria-hidden="true" className="cosmos-halo absolute inset-[8%] rounded-full" />
          <KalaChakra state={chakra} />
        </motion.div>
      </div>
    </section>
  );
}
