# xrpl-hub

XRPL Developer Hub: everything a builder needs to ship on the XRP Ledger, in one place.

Independent community resource. Not affiliated with Ripple or the XRPL Foundation.

Static site (Next.js App Router, `output: 'export'`, Tailwind CSS, TypeScript). No server. Content lives in `data/` so the amendment board and SDK versions can change without touching layout.

## Local setup

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Dev server: http://localhost:3000

```bash
npm run build
```

The build writes a static site to `out/`.

```bash
npm start
```

Serves the exported `out/` directory.

## Deploy

No environment variables are required. The site does not call a backend.

### Vercel

Import the repository. Framework preset: Next.js. The config sets `output: 'export'`, so Vercel publishes the static export. Build command: `npm run build`.

### Netlify

- Build command: `npm run build`
- Publish directory: `out`

### GitHub Pages

`npm run build`, then publish the `out/` directory.

Routes use trailing slashes (`quick-start/index.html`), which GitHub Pages can host. If the site is served from a project subpath such as `/xrpl-hub/`, set `basePath` and `assetPrefix` in `next.config.ts` to that subpath and rebuild. Leave them unset for a domain root (Vercel, Netlify, or a user site at `/`).

## Update content

Edit the TypeScript files in `data/`. Do not paste facts into components.

| File | What it drives |
| --- | --- |
| `data/snapshot.ts` | The "as of" date on the amendment board and footer |
| `data/nav.ts` | Header and mobile navigation |
| `data/home.ts` | Home pitch, path selector, section cards, official links |
| `data/quick-start.ts` | 10-minute path copy and JS/Python snippets |
| `data/sdks.ts` | SDK table: language, library, install, version, docs, repo |
| `data/samples.ts` | Official sample list and the five embedded examples |
| `data/gotchas.ts` | The 15 gotchas, including wrong/right code |
| `data/amendments.ts` | Amendment status board |
| `data/tools.ts` | Faucets, explorers, starters, office hours |
| `data/community.ts` | Discord channels, GitHub orgs, academy, grants |
| `data/about.ts` | About copy and the sponsorship placeholder |

Where a library version was not provided, the table says `see repo`. Do not invent versions, vote counts, or URLs.

After editing, run `npm run build` and check the page that reads that file.

## Pages

1. `/` Home
2. `/quick-start/` Quick Start
3. `/sdks/` SDKs & Libraries
4. `/samples/` Code Samples
5. `/gotchas/` Gotchas & FAQ
6. `/amendments/` Amendment Status Board
7. `/tools/` Tools
8. `/community/` Community
9. `/about/` About
