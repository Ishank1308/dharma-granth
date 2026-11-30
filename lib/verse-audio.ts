/**
 * Recorded verse audio (docs/verse-audio.md): the shloka, then its Hindi meaning, in a recorded
 * voice over a very quiet bansuri bed. Loaded on demand when someone presses Listen, so it adds
 * nothing to a page's first load. A verse without a recording returns null and the caller falls
 * back to the browser's own voice.
 */

const ORIGIN = process.env.NEXT_PUBLIC_AUDIO_ORIGIN || '';
const GAP_MS = 1200;
const BED_FADE_MS = 1500;
/** The bed file is levelled 18 dB under the voice; while words are spoken it drops a little more. */
const BED_UNDER_VOICE = 0.6;

interface AudioIndex {
  v: 1;
  bed?: string;
  clips: Record<string, { s: string; h?: string }>;
}

export interface VerseRecording {
  urls: string[];
  bed?: string;
}

const indexes = new Map<string, Promise<AudioIndex | null>>();

function loadIndex(scriptureId: string): Promise<AudioIndex | null> {
  let p = indexes.get(scriptureId);
  if (!p) {
    p = fetch(`${ORIGIN}/data/verse-audio/${encodeURIComponent(scriptureId)}.json`, { cache: 'no-cache' })
      .then((r) => (r.ok ? (r.json() as Promise<AudioIndex>) : null))
      .catch(() => null);
    indexes.set(scriptureId, p);
  }
  return p;
}

const clipUrl = (name: string) => `${ORIGIN}/audio/clips/${name}`;

export async function findRecording(
  scriptureId: string,
  chapterId: number | string,
  verse: number | string,
  withMeaning = true,
): Promise<VerseRecording | null> {
  const index = await loadIndex(scriptureId);
  const entry = index?.clips?.[`${chapterId}:${verse}`];
  if (!entry?.s) return null;
  const urls = [clipUrl(entry.s)];
  if (withMeaning && entry.h) urls.push(clipUrl(entry.h));
  return { urls, bed: index?.bed ? clipUrl(index.bed) : undefined };
}

function fade(el: HTMLAudioElement, to: number, ms: number, done?: () => void): () => void {
  const from = el.volume;
  const start = performance.now();
  let raf = 0;
  const step = (now: number) => {
    const k = Math.min(1, (now - start) / ms);
    try {
      el.volume = from + (to - from) * k;
    } catch {
      /* iOS keeps volume at 1; the bed file is already quiet. */
    }
    if (k < 1) raf = requestAnimationFrame(step);
    else done?.();
  };
  raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
}

export interface PlayHandlers {
  onEnd(): void;
  onError(): void;
}

/**
 * Plays a recording. Returns a function that stops it at once. `elements` are audio elements the
 * caller created and started inside the click itself: Safari only lets an element play later, after
 * the index has loaded, if it was first played during the user's gesture.
 */
export function playRecording(
  rec: VerseRecording,
  { onEnd, onError }: PlayHandlers,
  elements: { voice?: HTMLAudioElement; bed?: HTMLAudioElement } = {},
): () => void {
  let stopped = false;
  let gapTimer: ReturnType<typeof setTimeout> | undefined;
  let cancelFade: (() => void) | undefined;
  const voice = elements.voice ?? new Audio();
  voice.preload = 'auto';
  const bed = rec.bed ? (elements.bed ?? new Audio()) : null;
  if (bed && rec.bed) {
    bed.src = rec.bed;
    bed.loop = true;
    bed.volume = 0;
    bed.play().catch(() => {});
    cancelFade = fade(bed, BED_UNDER_VOICE, BED_FADE_MS);
  }

  const setBed = (to: number) => {
    if (!bed) return;
    cancelFade?.();
    cancelFade = fade(bed, to, 500);
  };

  const finish = (ok: boolean) => {
    if (stopped) return;
    stopped = true;
    voice.pause();
    if (bed) {
      cancelFade?.();
      fade(bed, 0, ok ? 2500 : 300, () => bed.pause());
    }
    if (ok) onEnd();
    else onError();
  };

  const playAt = (i: number) => {
    if (stopped) return;
    if (i >= rec.urls.length) return finish(true);
    voice.src = rec.urls[i];
    setBed(BED_UNDER_VOICE);
    voice.onended = () => {
      if (stopped) return;
      setBed(1);
      gapTimer = setTimeout(() => playAt(i + 1), i + 1 < rec.urls.length ? GAP_MS : 0);
    };
    voice.onerror = () => finish(false);
    voice.play().catch(() => finish(false));
  };
  playAt(0);

  return () => {
    if (stopped) return;
    stopped = true;
    clearTimeout(gapTimer);
    cancelFade?.();
    voice.pause();
    bed?.pause();
  };
}
