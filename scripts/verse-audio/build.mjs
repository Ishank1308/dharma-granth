#!/usr/bin/env node
/**
 * Records verse audio with ElevenLabs (docs/verse-audio.md).
 *
 * For every verse of the books and chapters in data/verse-audio/config.json it records two clips, the
 * shloka and its Hindi meaning, levels them with ffmpeg and writes
 *
 *   public/audio/clips/<hash>.mp3     one clip; the name is a hash of exactly what was asked for
 *   public/data/verse-audio/<book>.json   { v: 1, bed, clips: { "<chapter>:<verse>": { s, h } } }
 *
 * A clip whose file already exists is never recorded again, so a run only pays for what changed.
 * Verses that share one Hindi meaning (Gita Press translates some pairs together) share one clip.
 * The run stops before it would pass `maxCharsPerRun` characters, and before the account would run out.
 *
 *   node scripts/verse-audio/build.mjs            record what is missing (needs ELEVENLABS_API_KEY)
 *   node scripts/verse-audio/build.mjs --plan     list what would be recorded and its cost; no network
 *   node scripts/verse-audio/build.mjs --check    every index entry has its file, and no file is orphaned
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = new URL('../../', import.meta.url).pathname;
const CONFIG = JSON.parse(readFileSync(join(ROOT, 'data/verse-audio/config.json'), 'utf8'));
const OUT = join(ROOT, 'public/audio');
const CLIPS = join(OUT, 'clips');
const INDEX = join(ROOT, 'public/data/verse-audio');
const API = 'https://api.elevenlabs.io';
const mode = process.argv.includes('--check') ? 'check' : process.argv.includes('--plan') ? 'plan' : 'record';

const DEFAULT_DIRECTION = { sa: '[reverently] [slowly]', hi: '[warmly]' };

// ── Text as it is spoken. The printed text on the page is never changed. ─────────────────────────────

/** Shloka: verse number dropped, speaker line said first, a pause at each half-verse. */
export function spokenSanskrit(raw) {
  let t = String(raw || '')
    .replace(/[।|]{2}/g, '॥')
    .replace(/॥\s*[\d.\-–\s]*\s*॥/g, '॥')
    .replace(/\s+/g, ' ')
    .trim();
  let speaker = '';
  const m = t.slice(0, 32).match(/^(.{2,24}?(?:उवाच|ुवाच))/);
  if (m) {
    speaker = m[1].trim();
    t = t.slice(m[1].length).trim();
  }
  t = t
    .replace(/।\s*/g, '। [pause] ')
    .replace(/\[pause\]\s*$/, '')
    .trim();
  if (t && !/[।॥]$/.test(t)) t += '॥';
  return { speaker, text: t };
}

/**
 * Hindi meaning: whitespace collapsed and a few Gita Press joined postpositions spaced so they are read
 * as two words (करनेमें → करने में, कर्मोंके → कर्मों के). Only forms that cannot be part of one word are split.
 */
export function spokenHindi(raw) {
  return String(raw || '')
    .replace(/\s*--\s*/g, ' — ')
    .replace(/\s+/g, ' ')
    .replace(/([ाीूेैोौं])(में)(?=[\s,;।!?)—]|$)/g, '$1 $2')
    .replace(/(ों)(का|की|के|को|से|ने|पर)(?=[\s,;।!?)—]|$)/g, '$1 $2')
    .trim();
}

const sameMeaning = (s) => String(s || '').replace(/[\s\-–—,;()]/g, '');

// ── What to record ─────────────────────────────────────────────────────────────────────────────────

function readBook(id) {
  return JSON.parse(readFileSync(join(ROOT, 'public/data/scriptures-full', `${id}.json`), 'utf8'));
}

function readDirections(id) {
  const file = join(ROOT, 'data/verse-audio/directions', `${id}.json`);
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
}

const hash = (obj) => createHash('sha256').update(JSON.stringify(obj)).digest('hex').slice(0, 16);

function clipFor(kind, prompt) {
  const spec = {
    kind,
    prompt,
    model: CONFIG.model,
    voice: CONFIG.voice.id,
    languageCode: CONFIG.languageCode,
    stability: CONFIG.stability[kind],
    tempo: CONFIG.tempo,
    loudness: CONFIG.loudness.voice,
  };
  return { ...spec, name: `${hash(spec)}.mp3` };
}

function bedClip() {
  const spec = { kind: 'bed', ...CONFIG.bed, loudness: CONFIG.loudness.bed };
  return { ...spec, name: `bed-${hash(spec)}.mp3` };
}

function planBook(id, { chapters, hindi }) {
  const book = readBook(id);
  const directions = readDirections(id);
  const entries = {};
  for (const ch of book.chapters || []) {
    const chapter = ch.number ?? ch.id;
    if (!chapters.includes(Number(chapter))) continue;
    const verses = ch.verses || [];
    for (let i = 0; i < verses.length; i++) {
      const v = verses[i];
      const key = `${chapter}:${v.number}`;
      const dir = { ...DEFAULT_DIRECTION, ...(directions[key] || {}) };
      const { speaker, text } = spokenSanskrit(v.sanskrit);
      if (!text) continue;
      const saPrompt = speaker
        ? `[clear, precise enunciation] ${speaker}। [pause] ${dir.sa} ${text}`
        : `${dir.sa} [clear, precise enunciation] ${text}`;
      const entry = { s: clipFor('sa', saPrompt) };
      if (hindi && v.hindi) {
        // A meaning printed once for two verses is recorded once, under the same direction.
        const prev = verses[i - 1];
        const shared = prev && sameMeaning(prev.hindi) === sameMeaning(v.hindi) ? entries[`${chapter}:${prev.number}`]?.h : null;
        entry.h = shared || clipFor('hi', `${dir.hi} ${spokenHindi(v.hindi)}`);
      }
      entries[key] = entry;
    }
  }
  return entries;
}

// ── ElevenLabs ─────────────────────────────────────────────────────────────────────────────────────

const KEY = process.env.ELEVENLABS_API_KEY || '';

async function api(path, init = {}) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { 'xi-api-key': KEY, 'content-type': 'application/json', ...(init.headers || {}) },
  });
  return res;
}

async function failText(res) {
  const body = await res.text().catch(() => '');
  return `${res.status} ${body.slice(0, 400)}`;
}

async function remainingCredits() {
  const res = await api('/v1/user/subscription');
  if (!res.ok) throw new Error(`Could not read the ElevenLabs subscription: ${await failText(res)}`);
  const s = await res.json();
  return { used: s.character_count, limit: s.character_limit, left: s.character_limit - s.character_count };
}

/** A Voice Library voice must be in the account's own voices before the API speaks with it. */
async function ensureVoice() {
  const { id, name, search } = CONFIG.voice;
  const own = await api(`/v1/voices/${id}`);
  if (own.ok) return;
  console.log(`The voice ${name} is not in the account yet; adding it from the Voice Library.`);
  const found = await api(`/v1/shared-voices?page_size=100&search=${encodeURIComponent(search)}`);
  if (!found.ok) throw new Error(`Could not search the Voice Library: ${await failText(found)}`);
  const match = ((await found.json()).voices || []).find((v) => v.voice_id === id);
  if (!match) throw new Error(`Voice ${id} was not found in the Voice Library. Add it to "My Voices" on elevenlabs.io and run again.`);
  const added = await api(`/v1/voices/add/${match.public_owner_id}/${id}`, {
    method: 'POST',
    body: JSON.stringify({ new_name: name }),
  });
  if (!added.ok) throw new Error(`Could not add voice ${id} to the account: ${await failText(added)}`);
}

function ffmpeg(args) {
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
}

async function recordVoice(clip, tmp) {
  const res = await api(`/v1/text-to-speech/${CONFIG.voice.id}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { accept: 'audio/mpeg' },
    body: JSON.stringify({
      text: clip.prompt,
      model_id: clip.model,
      language_code: clip.languageCode,
      voice_settings: { stability: clip.stability },
    }),
  });
  if (!res.ok) throw new Error(`Recording failed (${clip.name}): ${await failText(res)}`);
  const raw = join(tmp, `raw-${clip.name}`);
  writeFileSync(raw, Buffer.from(await res.arrayBuffer()));
  // Trim the silence at both ends, speed up without changing pitch, level, and encode small.
  const trim = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05';
  ffmpeg([
    '-i', raw,
    '-af', `${trim},areverse,${trim},areverse,atempo=${clip.tempo},loudnorm=I=${clip.loudness}:TP=-1.5:LRA=11,apad=pad_dur=0.12`,
    '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '64k',
    join(CLIPS, clip.name),
  ]);
}

async function recordBed(clip, tmp) {
  const body = { text: clip.prompt, duration_seconds: clip.seconds, prompt_influence: 0.5 };
  let res = await api('/v1/sound-generation', { method: 'POST', body: JSON.stringify({ ...body, loop: true }) });
  // An option the API refuses is a validation error, which is not charged; try once without it.
  if (res.status === 400 || res.status === 422) {
    console.log(`The sound API refused "loop" (${await failText(res)}); recording without it.`);
    res = await api('/v1/sound-generation', { method: 'POST', body: JSON.stringify(body) });
  }
  if (!res.ok) throw new Error(`Background recording failed: ${await failText(res)}`);
  const raw = join(tmp, 'raw-bed.mp3');
  writeFileSync(raw, Buffer.from(await res.arrayBuffer()));
  // Even out the louder phrases so the flute stays a quiet bed, then level it well under the voice.
  ffmpeg([
    '-i', raw,
    '-af', `acompressor=threshold=-30dB:ratio=6:attack=200:release=1500,loudnorm=I=${clip.loudness}:TP=-12:LRA=3`,
    '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '64k',
    join(CLIPS, clip.name),
  ]);
}

// ── Run ────────────────────────────────────────────────────────────────────────────────────────────

const chars = (clip) => (clip.kind === 'bed' ? 100 : [...clip.prompt].length);

function writeIndex(id, entries, bed) {
  const clips = {};
  for (const [key, e] of Object.entries(entries)) {
    const have = {};
    if (e.s && existsSync(join(CLIPS, e.s.name))) have.s = e.s.name;
    if (e.h && existsSync(join(CLIPS, e.h.name))) have.h = e.h.name;
    if (have.s) clips[key] = have;
  }
  const index = { v: 1, bed: existsSync(join(CLIPS, bed.name)) ? bed.name : undefined, clips };
  writeFileSync(join(INDEX, `${id}.json`), `${JSON.stringify(index, null, 1)}\n`);
  return Object.keys(clips).length;
}

function check() {
  const used = new Set();
  let bad = 0;
  if (!existsSync(INDEX)) return console.log('No recorded audio yet.');
  for (const f of readdirSync(INDEX)) {
    const index = JSON.parse(readFileSync(join(INDEX, f), 'utf8'));
    if (index.bed) used.add(index.bed);
    for (const [key, e] of Object.entries(index.clips || {})) {
      for (const name of [e.s, e.h].filter(Boolean)) {
        used.add(name);
        if (!existsSync(join(CLIPS, name))) {
          console.error(`✗ ${f} ${key}: ${name} is missing`);
          bad++;
        }
      }
    }
  }
  for (const name of existsSync(CLIPS) ? readdirSync(CLIPS) : []) {
    if (!used.has(name)) {
      console.error(`✗ ${name} is not used by any index`);
      bad++;
    }
  }
  if (bad) process.exit(1);
  console.log(`✓ Recorded audio: ${used.size} clips, every one indexed.`);
}

async function main() {
  if (mode === 'check') return check();
  if (mode === 'record') {
    mkdirSync(CLIPS, { recursive: true });
    mkdirSync(INDEX, { recursive: true });
  }

  const bed = bedClip();
  const books = Object.entries(CONFIG.books).map(([id, opts]) => ({ id, entries: planBook(id, opts) }));
  const todo = [];
  const seen = new Set();
  const need = (clip) => {
    if (!clip || seen.has(clip.name) || existsSync(join(CLIPS, clip.name))) return;
    seen.add(clip.name);
    todo.push(clip);
  };
  need(bed);
  for (const { entries } of books) for (const e of Object.values(entries)) need(e.s), need(e.h);
  const total = todo.reduce((n, c) => n + chars(c), 0);
  console.log(`To record: ${todo.length} clips, about ${total.toLocaleString()} credits. Cap per run: ${CONFIG.maxCharsPerRun.toLocaleString()}.`);

  if (mode === 'plan') {
    for (const c of todo) console.log(`  ${c.name}  ${String(chars(c)).padStart(4)}  ${c.kind === 'bed' ? 'flute bed' : c.prompt.slice(0, 90)}`);
    return;
  }
  if (!todo.length) {
    for (const { id, entries } of books) writeIndex(id, entries, bed);
    return console.log('Nothing new to record.');
  }
  if (!KEY) {
    console.error('::error::ELEVENLABS_API_KEY is not set. Add it as a repository secret (Settings → Secrets and variables → Actions).');
    process.exit(1);
  }

  const credits = await remainingCredits();
  console.log(`ElevenLabs credits: ${credits.used.toLocaleString()} of ${credits.limit.toLocaleString()} used, ${credits.left.toLocaleString()} left.`);
  const budget = Math.min(CONFIG.maxCharsPerRun, credits.left - 500);
  await ensureVoice();

  const tmp = mkdtempSync(join(tmpdir(), 'verse-audio-'));
  let spent = 0;
  let done = 0;
  try {
    for (const clip of todo) {
      if (spent + chars(clip) > budget) {
        console.log(`Stopping: the next clip would pass this run's budget of ${budget.toLocaleString()} credits.`);
        break;
      }
      if (clip.kind === 'bed') await recordBed(clip, tmp);
      else await recordVoice(clip, tmp);
      spent += chars(clip);
      done++;
      console.log(`  ✓ ${clip.name} (${chars(clip)})`);
    }
  } finally {
    // Whatever was recorded is kept and indexed, even if a later clip failed.
    rmSync(tmp, { recursive: true, force: true });
    for (const { id, entries } of books) console.log(`${id}: ${writeIndex(id, entries, bed)} verses have a recording.`);
    console.log(`Recorded ${done} of ${todo.length} clips for about ${spent.toLocaleString()} credits.`);
    if (process.env.GITHUB_STEP_SUMMARY) {
      writeFileSync(process.env.GITHUB_STEP_SUMMARY, `Recorded ${done} of ${todo.length} clips for about ${spent.toLocaleString()} credits.\n`, { flag: 'a' });
    }
  }
}

main().catch((err) => {
  console.error(`::error::${err.message}`);
  process.exit(1);
});
