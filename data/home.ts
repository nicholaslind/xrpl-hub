import { snapshot } from "./snapshot";

export const pitch = "everything a builder needs to ship on XRPL, in one place";

export const paths = [
  {
    id: "javascript",
    href: "/quick-start/#javascript",
    language: "JavaScript",
    library: "xrpl.js",
    version: "v5.3.0",
    command: "npm install xrpl",
    note: "10-minute path, side by side with Python.",
  },
  {
    id: "python",
    href: "/quick-start/#python",
    language: "Python",
    library: "xrpl-py",
    version: "v5.2.0",
    command: "pip install xrpl-py",
    note: "10-minute path, side by side with JavaScript.",
  },
  {
    id: "java",
    href: "/sdks/#java",
    language: "Java",
    library: "xrpl4j",
    version: "v3.3.0",
    command: "see repo",
    note: "Install and repo are on the SDK table.",
  },
  {
    id: "other",
    href: "/sdks/#other",
    language: "Other",
    library: "Go, PHP, Ruby, Rust, C++, Dart",
    version: "see repo",
    command: "see the SDK table",
    note: "Plus lighter JS libraries xrpl-client and xrpl-accountlib.",
  },
] as const;

export const heroSnippet = `import { Client } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();

// Browser faucet: https://xrpl.org/resources/dev-tools/xrp-faucets
const { wallet } = await client.fundWallet();
console.log(wallet.address);`;

export const officialResources = [
  {
    href: "https://xrpl.org/docs",
    label: "Docs",
    detail: "Fundamentals, transaction types, ledger entries, public API methods, result codes, metadata.",
  },
  {
    href: "https://xrpl.org/develop",
    label: "Developer portal",
    detail: "Known amendments, integration points, funding and grants, XRPL blog. Faucets: https://xrpl.org/resources/dev-tools/xrp-faucets.",
  },
  {
    href: "https://xrpl.org/resources",
    label: "Resources",
    detail: "Guided tutorials, client libraries, learning portal links.",
  },
  {
    href: "https://learn.xrpl.org",
    label: "Learning portal",
    detail: "https://learn.xrpl.org",
  },
] as const;

export const amendmentTeaser = {
  asOf: snapshot.asOf,
  summary:
    "SingleAssetVault and LendingProtocol are supported and not enabled. BatchV1_1 is enabled. ConfidentialTransfer is supported and not enabled. MPTokensV1 is enabled.",
};

export const sections = [
  {
    index: "01",
    href: "/quick-start/",
    title: "Quick Start",
    text: "The 10-minute path: install the SDK, fund a wallet with fundWallet or generate_faucet_wallet, send a first payment in JavaScript and Python.",
  },
  {
    index: "02",
    href: "/sdks/",
    title: "SDKs & Libraries",
    text: "xrpl.js, xrpl-py, xrpl4j, xrpl-go, XRPL_PHP, XRPB, xrpl-rust, libxrpl, Flutter, and the lighter JS libraries.",
  },
  {
    index: "03",
    href: "/samples/",
    title: "Code Samples",
    text: "Official samples, plus embedded examples: connect and query, payment, trustline, issue a token, mint an NFT.",
  },
  {
    index: "04",
    href: "/gotchas/",
    title: "Gotchas & FAQ",
    text: "Fifteen traps. Partial payments, drops math, reserves, result-code families, and the master-key blackhole.",
  },
  {
    index: "05",
    href: "/amendments/",
    title: "Amendment board",
    text: `Feature status as of ${snapshot.asOf}: lending supported but not enabled, BatchV1_1 enabled, ConfidentialTransfer not enabled, MPTokensV1 enabled.`,
  },
  {
    index: "06",
    href: "/tools/",
    title: "Tools",
    text: "Official faucet page, browser sandbox, transaction sender, WebSocket explorer, livenet explorer, create-xrp, office hours.",
  },
  {
    index: "07",
    href: "/community/",
    title: "Community",
    text: "Which Discord channel to use, XRPLF and ripple GitHub orgs, XRPL Commons, XRPL Academy, grants.",
  },
  {
    index: "08",
    href: "/about/",
    title: "About",
    text: "An independent community resource. Not affiliated with Ripple or the XRPL Foundation.",
  },
  {
    index: "09",
    href: "/nfts/",
    title: "NFTs",
    text: "NFTokenMint through burn, brokered sales, transfer fees, and the hex-URI gotcha. Tokens live on NFTokenPage, not their own ledger entry.",
  },
  {
    index: "22",
    href: "/offers/",
    title: "Offers & DEX",
    text: "OfferCreate and OfferCancel. Limit orders, partial fills, IOC and FOK, tecKILLED and tecUNFUNDED_OFFER.",
  },
  {
    index: "23",
    href: "/tickets/",
    title: "Tickets",
    text: "TicketCreate reserves sequence numbers. Later transactions set TicketSequence and Sequence 0 so they can land out of order.",
  },
  {
    index: "24",
    href: "/deposit-preauth/",
    title: "Deposit preauth",
    text: "asfDepositAuth plus DepositPreauth for one address or for a credential. Both amendments are enabled.",
  },
  {
    index: "25",
    href: "/oracle/",
    title: "Oracle",
    text: "The owner writes OracleSet and OracleDelete. Anyone reads get_aggregate_price. PriceOracle is enabled.",
  },
  {
    index: "26",
    href: "/xchain/",
    title: "XChain",
    text: "Create a bridge, claim id, commit, attest, and claim. XChainBridge is not enabled on mainnet.",
  },
  {
    index: "10",
    href: "/amm/",
    title: "AMM",
    text: "AMMCreate, AMMDeposit, AMMWithdraw, and swaps via Payment or OfferCreate. MPTs still cannot trade in AMM pools.",
  },
  {
    index: "11",
    href: "/escrow/",
    title: "Escrow, channels, checks",
    text: "Time-based and condition-based escrow, payment channel create/fund/claim, and CheckCreate, CheckCash, CheckCancel.",
  },
  {
    index: "12",
    href: "/accounts/",
    title: "Multi-sig & accounts",
    text: "SignerListSet, multi-signed submit, SetRegularKey, and the permanent asfDisableMaster blackhole.",
  },
  {
    index: "13",
    href: "/mpt/",
    title: "MPT",
    text: "MPTokenIssuanceCreate, MPTokenAuthorize, and Payment from the issuer. No MPTokenMint. Not tradable in AMM pools.",
  },
  {
    index: "14",
    href: "/confidential/",
    title: "Confidential & batch",
    text: "ConfidentialTransfer is supported and not enabled. BatchV1_1 is enabled. fixBatchV1_2 was not in the feature list.",
  },
  {
    index: "15",
    href: "/ledger/",
    title: "Ledger objects",
    text: "AccountRoot, RippleState, Offer, AMM, escrow, checks, NFTokenPage, MPT entries, and the network singletons.",
  },
  {
    index: "16",
    href: "/api/",
    title: "API methods",
    text: "Account, ledger, transaction, path, subscription, and server commands, with the common ones marked.",
  },
  {
    index: "17",
    href: "/hooks/",
    title: "Hooks",
    text: "Xahau, not XRPL mainnet. C compiled to one wasm module, installed with SetHook. xrpl.js has no SetHook.",
  },
  {
    index: "18",
    href: "/did/",
    title: "DID",
    text: "DIDSet and DIDDelete. Enabled on mainnet. Document, data, and URI are hex.",
  },
  {
    index: "19",
    href: "/credentials/",
    title: "Credentials",
    text: "CredentialCreate, CredentialAccept, and CredentialDelete. Enabled on mainnet. Not valid until the subject accepts.",
  },
  {
    index: "20",
    href: "/delegate/",
    title: "Delegate",
    text: "DelegateSet grants Payment permission. The delegate signs with Account set to the granting account.",
  },
  {
    index: "21",
    href: "/sponsorship/",
    title: "Sponsorship",
    text: "The Sponsor amendment is not enabled. The page describes SponsorshipSet and does not include a transaction to submit.",
  },
] as const;
