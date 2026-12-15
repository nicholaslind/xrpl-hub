export type Tool = {
  name: string;
  href?: string;
  detail: string;
  meta?: string;
};

export const toolGroups: { title: string; items: Tool[] }[] = [
  {
    title: "Faucets and networks",
    items: [
      {
        name: "Testnet and Devnet faucets",
        href: "https://xrpl.org/resources/dev-tools/xrp-faucets",
        detail:
          "Official faucet page. Testnet is the mainnet-like network. Devnet previews upcoming amendments. The old host faucet.altnet.rippletest.net returns 404.",
        meta: "Testnet and Devnet",
      },
    ],
  },
  {
    title: "Try a transaction",
    items: [
      {
        name: "Browser testnet sandbox",
        href: "https://xrpl.to/testnet",
        detail: "Ready-made transactions for every type.",
      },
      {
        name: "Transaction sender",
        href: "https://xrpl.org/resources/dev-tools/tx-sender",
        detail: "Submit a transaction from the browser tools on xrpl.org.",
      },
      {
        name: "WebSocket API explorer",
        href: "https://xrpl.org/resources/dev-tools/websocket-api-tool",
        detail: "Call public WebSocket API methods from the browser.",
      },
    ],
  },
  {
    title: "Explorers",
    items: [
      {
        name: "livenet.xrpl.org",
        href: "https://livenet.xrpl.org",
        detail: "Explorer for the production ledger.",
      },
    ],
  },
  {
    title: "Wallets",
    items: [
      {
        name: "Xaman, Crossmark, GemWallet",
        detail:
          "Wallets a frontend can delegate to through xrpl-connect. No wallet URLs were published for this hub. create-xrp is pre-configured for that connection, so the page does not hold a seed.",
      },
    ],
  },
  {
    title: "Starters",
    items: [
      {
        name: "Scaffold-XRP / create-xrp",
        detail:
          "npx create-xrp scaffolds a Turborepo monorepo with Next.js or Nuxt, pre-configured with xrpl-connect wallet connection, network switching, Tailwind, and a transaction UI. Scaffold-XRP is that Next.js/Nuxt starter with wallet connection.",
        meta: "npx create-xrp",
      },
    ],
  },
  {
    title: "AI tools and office hours",
    items: [
      {
        name: "xrpl.org AI tools",
        detail:
          "AI tools for XRPL development are a section on xrpl.org. A specific URL for that section was not part of this hub's source, so this card does not invent one.",
      },
      {
        name: "XRPL Commons build page",
        href: "https://xrpl-commons.org/build",
        detail: "AI-ready tutorial prompts, the Scaffold-XRP starter, office hours, and the developer FAQ.",
      },
    ],
  },
  {
    title: "Sidechain",
    items: [
      {
        name: "XRPL EVM sidechain docs",
        href: "https://docs.xrplevm.org",
        detail: "Documentation for the XRPL EVM sidechain.",
      },
    ],
  },
];
