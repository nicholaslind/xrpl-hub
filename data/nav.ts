export type NavItem = {
  href: string;
  label: string;
  description: string;
};

export type NavGroup = {
  id: string;
  label: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    id: "start",
    label: "Start",
    items: [
      {
        href: "/quick-start/",
        label: "Quick Start",
        description: "Install an SDK, fund a testnet wallet, send a payment.",
      },
      {
        href: "/sdks/",
        label: "SDKs",
        description: "Client libraries, install commands, versions, and repos.",
      },
      {
        href: "/samples/",
        label: "Samples",
        description: "Official samples plus embedded examples for the first five flows.",
      },
      {
        href: "/gotchas/",
        label: "Gotchas",
        description: "Fifteen integration traps, with wrong code and right code.",
      },
    ],
  },
  {
    id: "build",
    label: "Build",
    items: [
      {
        href: "/nfts/",
        label: "NFTs",
        description: "Mint, offer, accept, broker, burn, and the URI and flag gotchas.",
      },
      {
        href: "/offers/",
        label: "Offers & DEX",
        description: "OfferCreate and OfferCancel. Partial fills, IOC, FOK, tecKILLED.",
      },
      {
        href: "/tickets/",
        label: "Tickets",
        description: "TicketCreate and TicketSequence with Sequence 0.",
      },
      {
        href: "/deposit-preauth/",
        label: "Deposit auth",
        description: "asfDepositAuth and DepositPreauth, including credentials.",
      },
      {
        href: "/oracle/",
        label: "Oracle",
        description: "OracleSet, OracleDelete, and get_aggregate_price. PriceOracle is enabled.",
      },
      {
        href: "/xchain/",
        label: "XChain",
        description: "Bridge, commit, attest, and claim. The amendment is not enabled.",
      },
      {
        href: "/amm/",
        label: "AMM",
        description: "Create a pool, deposit, withdraw, and swap without an AMMSwap transaction.",
      },
      {
        href: "/escrow/",
        label: "Escrow & channels",
        description: "Escrow, payment channels, and checks.",
      },
      {
        href: "/accounts/",
        label: "Accounts",
        description: "Signer lists, multi-signing, regular keys, and AccountSet.",
      },
      {
        href: "/mpt/",
        label: "MPT",
        description: "Issuance, authorize, and Payment. There is no MPTokenMint.",
      },
      {
        href: "/confidential/",
        label: "Confidential & batch",
        description: "Confidential transfers are not live. Batch has been enabled since Oct 9, 2026.",
      },
      {
        href: "/hooks/",
        label: "Hooks",
        description: "Xahau only. C compiled to WebAssembly. Not on XRPL mainnet.",
      },
      {
        href: "/did/",
        label: "DID",
        description: "DIDSet and DIDDelete. The DID amendment is enabled.",
      },
      {
        href: "/credentials/",
        label: "Credentials",
        description: "Create, accept, and delete a credential. The amendment is enabled.",
      },
      {
        href: "/delegate/",
        label: "Delegate",
        description: "DelegateSet and a delegated Payment. PermissionDelegationV1_1 is enabled.",
      },
      {
        href: "/sponsorship/",
        label: "Sponsorship",
        description: "Sponsor amendment is not enabled. No transaction to submit.",
      },
    ],
  },
  {
    id: "reference",
    label: "Reference",
    items: [
      {
        href: "/ledger/",
        label: "Ledger objects",
        description: "Ledger entry types and the fields builders actually read.",
      },
      {
        href: "/api/",
        label: "API methods",
        description: "Public WebSocket and JSON-RPC methods, grouped.",
      },
      {
        href: "/amendments/",
        label: "Amendments",
        description: "Validator votes and what each amendment means for builders.",
      },
    ],
  },
  {
    id: "hub",
    label: "Hub",
    items: [
      {
        href: "/tools/",
        label: "Tools",
        description: "Faucets, explorers, senders, starters, and office hours.",
      },
      {
        href: "/community/",
        label: "Community",
        description: "Discord channels, GitHub orgs, academy, and grants.",
      },
      {
        href: "/about/",
        label: "About",
        description: "What this hub is, and what it is not.",
      },
    ],
  },
];

export const nav: NavItem[] = navGroups.flatMap((group) => group.items);
