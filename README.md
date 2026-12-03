# Dharma Granth

A calm, ad-free, bilingual library of Hindu scriptures at [dharmagranth.dev](https://dharmagranth.dev). Each verse is shown in Sanskrit, Hindi and English where the published text includes them, with word meanings and Hindi व्याख्या (explanations).

The library covers the Bhagavad Gita, the Vedas, the principal Upanishads, the Ramayana, Ramcharitmanas, the Mahabharata, the Puranas and more. There are no accounts: reading progress, bookmarks and practice state stay in the browser's `localStorage` and can be exported as JSON.

## Main sections

| Route | What it is |
| --- | --- |
| `/` | Home, with today's verse |
| `/scriptures/` | The library: every scripture, chapter and verse |
| `/bhagavad-gita/` | The Bhagavad Gita hub |
| `/practice/` | Daily practice and study plans (stored on the device) |
| `/panchang/` | Panchang, festivals and Ekadashi dates |

Verse pages live at `/scripture/<id>/chapter/<chapter>/verse/<verse>/`, for example [`/scripture/bhagavadgita/chapter/2/verse/47/`](https://dharmagranth.dev/scripture/bhagavadgita/chapter/2/verse/47/).

## Tech stack

- Next.js (App Router) with `output: 'export'`: the whole site is a static export in `dist/`
- React 19, TypeScript (strict) and Tailwind CSS with the design tokens in `app/styles/tokens.css`
- Deployed to Cloudflare Pages from GitHub Actions
- An Expo (React Native) Android app in `mobile/`, which has its own `package.json` and [README](mobile/README.md)

## Run it locally

You need Node.js 22 and [Git LFS](https://git-lfs.com) (`data/scriptures/mahabharata.ts` is stored in LFS).

```bash
git lfs install
git clone https://github.com/Ishank1308/dharma-granth.git
cd dharma-granth
npm install        # also unpacks the gzipped scripture JSON (scripts/unpack-data.mjs)
npm run dev        # http://localhost:3000
```

A full `npm run build` runs the data pipeline (`prebuild`), the static export and the export checks (`postbuild`). It needs plenty of memory and takes a while, so for most UI work `npm run dev` is enough.

## Checks

```bash
npm run lint
npm run typecheck   # uses about 6 GB of memory
npm test            # unit tests (scripts/run-unit-tests.mjs)
npm run check       # content and data checks (scripts/check-all.mjs)
npm run test:e2e    # Playwright browser tests
```

CI (`.github/workflows/ci.yml`) runs these on every pull request and deploys a preview at `pr-<number>.dharma-granth.pages.dev`. Merges to `master` deploy the live site through `.github/workflows/deploy-cloudflare.yml`.

## Project layout

| Path | Contents |
| --- | --- |
| `app/` | Routes, components and styles |
| `lib/` | Shared logic: search, panchang, the scripture registry, sitemaps |
| `data/` | Source data: scripture text, meanings, commentary, festivals, concepts |
| `public/data/` | Published JSON that the site reads at runtime (`scriptures-full/`, `hi-commentary/`) |
| `scripts/` | Data pipeline, seeding, build guards and tests |
| `tests/` | Playwright and unit tests |
| `mobile/` | The Android app |
| `docs/` | Design system, editorial guides, deployment and audits |

## Contributing content

- Verse explanations follow [`docs/vyakhya-guide.md`](docs/vyakhya-guide.md). Never rewrite the printed translations.
- Commentary storage and publishing are described in [`docs/commentary-storage.md`](docs/commentary-storage.md).
- UI work uses the design system in [`docs/design-system.md`](docs/design-system.md).
- Project rules for people and AI tools working on the code are in [`CLAUDE.md`](CLAUDE.md).

## Security

See [SECURITY.md](SECURITY.md) to report a vulnerability.
