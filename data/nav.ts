export type NavItem = {
  href: string;
  label: string;
  description: string;
};

export const nav: NavItem[] = [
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
  {
    href: "/amendments/",
    label: "Amendments",
    description: "Validator votes and what each amendment means for builders.",
  },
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
];
