# xrpldev

XRPL Developer Hub: everything a builder needs to ship on the XRP Ledger, in one place.

Independent community resource. Not affiliated with Ripple or the XRPL Foundation.

Live at https://xrpldev.app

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
| `data/nfts.ts` | NFT lifecycle, flags, and gotchas |
| `data/amm.ts` | AMM create, deposit, withdraw, swaps, LP tokens |
| `data/escrow.ts` | Escrow, payment channels, and checks |
| `data/accounts.ts` | Signer lists, multi-sign, regular keys, AccountSet |
| `data/mpt.ts` | MPT issuance, authorize, and Payment |
| `data/confidential.ts` | Confidential-transfer status and Batch |
| `data/ledger.ts` | Ledger entry types |
| `data/api.ts` | Public API method index |
| `data/hooks.ts` | Xahau Hooks page |
| `data/did.ts` | DIDSet and DIDDelete |
| `data/credentials.ts` | Credential create, accept, delete |
| `data/delegate.ts` | DelegateSet and a delegated payment |
| `data/sponsorship.ts` | SponsorshipSet fields; amendment not enabled |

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
10. `/nfts/` NFTs
11. `/amm/` AMM
12. `/escrow/` Escrow, payment channels, and checks
13. `/accounts/` Multi-sig and account settings
14. `/mpt/` MPT walkthrough
15. `/confidential/` Confidential transfers and batch
16. `/ledger/` Ledger objects
17. `/api/` API methods
18. `/hooks/` Hooks on Xahau
19. `/did/` DID
20. `/credentials/` Credentials
21. `/delegate/` Delegate
22. `/sponsorship/` Sponsorship
23. `/offers/` Offers and the DEX
24. `/tickets/` Tickets
25. `/deposit-preauth/` Deposit preauthorization
26. `/oracle/` Price oracle
27. `/xchain/` XChain bridge
