# shupp.dev

Erikk Shupp's personal site, built with [Astro](https://astro.build) and
deployed on Netlify. The front door is **The Scattered Atlas**, a small sprite
JRPG drawn by a Bevy (Rust → WebAssembly) game. Everything the game links to is
a plain, fast reading page with a JSON twin for agents and tools.

## What's on the site

| Area | Path | What it is |
| --- | --- | --- |
| The Scattered Atlas | `/` | Full-screen canvas game. Walk the ship Atlier (Bridge, Dockyard, Engine Room, Captain's Quarters), talk to the crew, open terminals that list the site's pages, travel by star map, and open the JRPG menu (Status, Items, Quests, Map) in a stone, blue or orange theme. Falls back to a plain list of destinations if WebGL2 is missing. `/atlas` and `/home` redirect here. |
| Reading pages | `/galaxy/`, `/press/`, `/portfolio/`, `/about/`, `/resume/`, `/thoughtful-app-co/`, `/brain-gate/`, `/legal-notice/` | Game-styled content pages: one piece per page, no JavaScript needed, styled with the game's palette, fonts and pixel sprites. Each has a JSON twin at the same path with `.json` (for example `/galaxy.json`, `/galaxy/<slug>.json`). |
| Dino Letters | `/dino-world` | A keyboard game for children aged three and up. A dinosaur hides at each letter on an alphabet trail and its key glows on a big on-screen keyboard. Nothing can be failed. |
| Design studies | `/design/spec`, `/design/acrylics`, `/design/prismatic`, `/design/void`, `/design/ephemeral`, `/design/saas-game-ui` | Standalone design-system showcases, each owning its own document and tokens. |
| 404 | any missing path | The Atlier drifts off the chart, with links back to the main destinations. |
| Feeds | `/rss.xml`, `/sitemap-index.xml` | RSS of Galaxy notes, and the sitemap. |

## Project structure

```text
/
├── atlas/                 # The Scattered Atlas: Bevy crate compiled to WASM (see atlas/README.md)
│   ├── src/               #   scenes, dialogue, terminals, menu, page bridge
│   ├── masks/             #   walk masks, compiled in
│   └── roadmap/           #   planned worlds (dino-world.md)
├── design-spec/           # Design system as JSON (shupp.spec.json, template.spec.json)
├── docs/                  # Feature docs: reading pages, Dino World, design studies
├── public/
│   ├── atlas/             #   game art (assets/) and the committed WASM build (pkg/)
│   ├── og/                #   X / Open Graph share cards
│   └── ...                #   fonts, favicons, design-study assets
├── scripts/               # Build helpers, share-card renderers, tests
├── src/
│   ├── components/        # Reading/, SEO/, acrylics/, design/
│   ├── config/            # site.ts, features.ts (feature flags)
│   ├── content/           # Content collections (Markdown)
│   ├── content.config.ts  # Collection schemas (Zod)
│   ├── data/              # Static data for design studies
│   ├── layouts/           # ReadingLayout.astro, GameStudy.astro
│   ├── lib/
│   │   ├── atlas/         #   registry.ts builds the game's content JSON from the collections
│   │   ├── dino-world/    #   Dino Letters game, art and audio
│   │   ├── reading/       #   data shaping for reading pages and their JSON twins
│   │   ├── design-spec/   #   renders the design spec page
│   │   └── markdown/      #   remark plugins
│   ├── pages/             # Routes
│   └── styles/
├── astro.config.mjs
└── netlify.toml           # Build, redirects and cache headers
```

There is no shared site-wide layout. The homepage, Dino Letters and the design
studies are standalone documents, and the content pages use
`ReadingLayout.astro`.

## Commands

Run from the project root.

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Sync podcast episodes, then build to `./dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` / `npm run lint:fix` | ESLint over `.ts`, `.tsx` and `.astro` |
| `npm run typecheck` | `astro check` and `tsc --noEmit` |
| `npm run sync:podcast` | Pull new episodes from the Spotify RSS feed into `src/content/press/` |
| `npm run dino:lists` | Regenerate the Dino World sound and sprite briefs in `docs/dino-world/` |
| `npm run test:saas-game-ui` | Run the SaaS Game UI study's pathfinding tests |
| `./scripts/build-atlas.sh` | Rebuild the game WASM into `public/atlas/pkg/` (needs Rust, `wasm-bindgen-cli` and `wasm-opt`; see `atlas/README.md`) |
| `node scripts/og/render.mjs` | Re-render the share cards in `public/og/` and `public/og-default.png` (needs Playwright's Chromium) |

The game's WASM build and the share cards are committed, so the Netlify build
needs neither Rust nor a browser.

## Content

Content lives in Astro content collections under `src/content/`, with schemas
in `src/content.config.ts`:

| Collection | Used for |
| --- | --- |
| `galaxy` | Writing (Scribe Galaxy notes and articles), also the RSS feed |
| `press` | Talks, shows, interviews and podcast episodes |
| `projects` | Portfolio projects |
| `thoughtful-apps` | Thoughtful App Co. apps |
| `authors` | Author profile and bio |
| `resume`, `experience`, `education`, `credentials`, `skills` | Resume, plus the game's quest log, items and stats |
| `principles` | Guiding principles |

`src/content/_archive/` holds retired content that is not built.

To add a piece, drop a Markdown file into the right folder with the frontmatter
its schema requires. The game picks up changes on the next build, because
`src/lib/atlas/registry.ts` builds the game's destinations, dialogue and player
stats from these collections.

## Docs

- [atlas/README.md](atlas/README.md): how the game is built, page ↔ game messages, controls
- [atlas/ROADMAP.md](atlas/ROADMAP.md): what's next for the game
- [docs/reading-pages.md](docs/reading-pages.md): reading-page design and the `shupp-page@0.1` JSON format
- [docs/dino-world/README.md](docs/dino-world/README.md): Dino Letters design rules and modes
- [design-spec/README.md](design-spec/README.md): the design spec's layers
- [docs/](docs/): design-study notes (acrylics, SaaS Game UI, design references)

## Environment

Copy `.env.example` to `.env` for local overrides. All are optional.

| Variable | Default | Effect |
| --- | --- | --- |
| `ENABLE_SAAS_GAME_UI` | `true` | Set `false` at build time to withdraw the SaaS Game UI study |
| `ENABLE_TLDRAW` | `false` | Show TLDraw mockup embeds on Thoughtful App Co. pages |
| `SPOTIFY_RSS_URL` | unset | Podcast feed for `npm run sync:podcast` |

## Deployment

Netlify builds with `npm run build` on Node 22 and publishes `dist/`.
`netlify.toml` also holds the redirects (`/atlas` and `/home` to `/`) and
the cache headers: the game files under `/atlas/pkg/` are cached for good
because the page always requests them with a build hash, and the art under
`/atlas/assets/` is cached for an hour.

## License

MIT
