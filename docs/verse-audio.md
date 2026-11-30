# Recorded verse audio

The Listen (`सुनें`) button on a verse page plays a recorded voice when the verse has one: the shloka,
a short pause, then its Hindi meaning, over a very quiet bansuri. Any other verse keeps the browser's own
voice. Written 2026-11-30; Bhagavad Gita chapter 12 is the first recorded chapter.

## How it sounds

| Setting | Value | Where |
|---|---|---|
| Voice | Arun (ElevenLabs Voice Library, devotional and expressive) | `data/verse-audio/config.json` |
| Model | `eleven_v4`, which reads audio tags such as `[tenderly]` | same |
| Feeling per verse | tags before the shloka (`sa`) and before the meaning (`hi`) | `data/verse-audio/directions/<book>.json` |
| Pace | recorded with `[slowly]`, then played 18% faster without changing pitch (`tempo: 1.18`) | config |
| Loudness | voice −18 LUFS; flute bed −36 LUFS, a little lower again while words are spoken | config, `lib/verse-audio.ts` |
| Gap | 1.2 s between shloka and meaning | `lib/verse-audio.ts` |

The spoken text is made from the printed text without changing it on the page: the verse number is
dropped, a speaker line (`श्री भगवानुवाच`) is said first, each half-verse ends in a pause, and a few joined
Gita Press postpositions are spaced (`करनेमें` → `करने में`). Verses that the edition translates together
(for example 12.13–14) share one recording of that meaning.

## Files

```
public/audio/clips/<hash>.mp3          one clip, 64 kbps mono; the name is a hash of exactly what was recorded
public/data/verse-audio/<book>.json    { v: 1, bed, clips: { "<chapter>:<verse>": { s, h } } }
```

Clips never change name, so they are cached for a year (`public/_headers`); the per-book lists revalidate
like HTML. The older Android pilot files (`public/audio/<book>/<chapter>/<verse>.mp3`, voice Kuber J,
shloka only) are separate and untouched.

## Recording

The cloud editing sessions cannot download from ElevenLabs, so recording runs on GitHub:
`.github/workflows/verse-audio.yml` runs on any pull request that changes `data/verse-audio/` or
`scripts/verse-audio/`, records the missing clips with the repository secret `ELEVENLABS_API_KEY`, and
commits them onto the pull request's branch. Pull that commit before pushing again.

- A clip whose file exists is never recorded again, so re-running costs nothing.
- Changing the voice, model, a setting or a verse's tags changes the hash, and those clips are recorded again.
- Each run stops before `maxCharsPerRun` credits (1 credit per character, tags included) and 500 short of
  the account's remaining credits. Whatever was recorded before a stop is kept.
- `node scripts/verse-audio/build.mjs --plan` lists what a run would record and its cost, with no network.
- `node scripts/verse-audio/build.mjs --check` checks every listed clip exists and no clip is orphaned.

To record more, add chapters under `books` in the config (and, ideally, a direction for each verse).

## Cost

The Creator plan has 123,686 credits a month. Gita chapter 12 is about 6,100. All 701 Gita shlokas are
about 80,000 and their Hindi meanings about 135,000 more. The whole library (about 22 million characters
of Sanskrit) and the व्याख्या (1.37 million characters for the Gita alone) are far beyond the plan.

## Before recording much more

Every clip is one file in the site's Cloudflare Pages deployment (20,000 files at most, the site is near
17,500). Two clips per verse means the whole Gita adds about 1,400 files. Before that, move `public/audio/clips`
to its own deployment, the way published commentary went to the `commentary` branch
(`docs/commentary-storage.md`), and set `NEXT_PUBLIC_AUDIO_ORIGIN`, which `lib/verse-audio.ts` already reads.
