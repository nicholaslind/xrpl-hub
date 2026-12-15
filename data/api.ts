const ROOT = "https://xrpl.org/docs/references/http-websocket-apis/public-api-methods";

export const apiIndex = ROOT;

export type ApiMethod = {
  name: string;
  summary: string;
  docs: string;
  common?: boolean;
  note?: string;
};

export type ApiGroup = {
  id: string;
  title: string;
  intro: string;
  methods: ApiMethod[];
};

function method(
  folder: string,
  name: string,
  summary: string,
  common = false,
  note?: string,
  docs?: string,
): ApiMethod {
  return {
    name,
    summary,
    docs: docs ?? `${ROOT}/${folder}/${name}`,
    common,
    note,
  };
}

export const apiGroups: ApiGroup[] = [
  {
    id: "account",
    title: "Account",
    intro: "Look up an account, its trust lines, offers, NFTs, and transaction history.",
    methods: [
      method("account-methods", "account_info", "AccountRoot data for one account, including balance and sequence.", true),
      method("account-methods", "account_tx", "Transactions that affected an account.", true),
      method("account-methods", "account_lines", "Trust lines on an account.", true),
      method("account-methods", "account_objects", "Ledger objects owned by an account."),
      method("account-methods", "account_offers", "Offers the account has placed."),
      method("account-methods", "account_channels", "Payment channels where this account is the source."),
      method("account-methods", "account_currencies", "Currencies the account can send or receive."),
      method("account-methods", "account_nfts", "NFTs the account holds. They live on NFTokenPage objects.", true),
      method("account-methods", "gateway_balances", "Totals issued by an account."),
      method("account-methods", "noripple_check", "Suggested changes to Default Ripple and No Ripple settings."),
    ],
  },
  {
    id: "ledger",
    title: "Ledger",
    intro: "A ledger version has a header, a transaction tree, and a state tree. ledger_index in these requests chooses a version. It is not a ledger entry type.",
    methods: [
      method("ledger-methods", "ledger", "Header and, optionally, transactions for one ledger version.", true),
      method("ledger-methods", "ledger_closed", "The most recently closed ledger."),
      method("ledger-methods", "ledger_current", "The current in-progress ledger."),
      method("ledger-methods", "ledger_data", "Raw contents of a ledger version."),
      method("ledger-methods", "ledger_entry", "One ledger object, by index or by its identifying fields.", true),
    ],
  },
  {
    id: "transaction",
    title: "Transaction",
    intro: "Submit a signed transaction or look one up. sign and sign_for are admin-only unless the server enables public signing. Prefer signing locally with xrpl.js or xrpl-py.",
    methods: [
      method("transaction-methods", "submit", "Relay a signed transaction. Does not wait for a validated ledger.", true),
      method("transaction-methods", "submit_multisigned", "Relay a transaction that already carries multi-signatures.", true),
      method("transaction-methods", "tx", "Look up a transaction by hash across ledgers the server has.", true),
      method("transaction-methods", "transaction_entry", "Look up a transaction inside one ledger version."),
      method("transaction-methods", "sign", "Server-side signing. Admin-only by default.", false, "Admin-only unless public signing is enabled. The docs index lists it; there is no separate sign page.", ROOT),
      method("transaction-methods", "sign_for", "Server-side multi-sign contribution. Admin-only by default.", false, "Admin-only unless public signing is enabled. The docs index lists it; there is no separate sign_for page.", ROOT),
    ],
  },
  {
    id: "path",
    title: "Path and order book",
    intro: "Cross-currency payments and the books they walk. AMM data is in this group. There is no separate AMM swap method.",
    methods: [
      method("path-and-order-book-methods", "ripple_path_find", "One-shot path search between two accounts.", true),
      method("path-and-order-book-methods", "path_find", "Path search that keeps sending updates. WebSocket."),
      method("path-and-order-book-methods", "book_offers", "Offers on one currency pair.", true),
      method("path-and-order-book-methods", "amm_info", "One AMM pool, by its two assets or by its account.", true),
      method("path-and-order-book-methods", "deposit_authorized", "Whether deposit authorization allows a direct payment."),
      method("path-and-order-book-methods", "nft_buy_offers", "Buy offers for one NFToken."),
      method("path-and-order-book-methods", "nft_sell_offers", "Sell offers for one NFToken."),
    ],
  },
  {
    id: "channel",
    title: "Payment channel",
    intro: "channel_authorize asks the server to sign a claim and is admin-only by default. xrpl.js authorizeChannel signs locally instead.",
    methods: [
      method("payment-channel-methods", "channel_verify", "Check a claim signature against a channel and amount."),
      method("payment-channel-methods", "channel_authorize", "Ask the server to sign a claim.", false, "Admin-only unless public signing is enabled. Do not send it a seed from an app. The docs index lists it; there is no separate page.", ROOT),
    ],
  },
  {
    id: "subscription",
    title: "Subscription",
    intro: "WebSocket only. The server pushes ledger, transaction, and validation updates.",
    methods: [
      method("subscription-methods", "subscribe", "Start a stream.", true),
      method("subscription-methods", "unsubscribe", "Stop a stream."),
    ],
  },
  {
    id: "server",
    title: "Server",
    intro: "Status of the xrpld you are connected to. fee is the current transaction cost, which changes.",
    methods: [
      method("server-info-methods", "server_info", "Human-readable server status.", true),
      method("server-info-methods", "server_state", "Machine-readable server status."),
      method("server-info-methods", "fee", "Current base transaction cost and fee levels.", true),
      method("server-info-methods", "feature", "Amendments this server knows about."),
      method("server-info-methods", "server_definitions", "Canonical field and type definitions."),
      method("server-info-methods", "manifest", "A validator's latest ephemeral key."),
    ],
  },
  {
    id: "utility",
    title: "Utility",
    intro: "Connectivity checks. json is command-line only.",
    methods: [
      method("utility-methods", "ping", "Confirm the connection."),
      method("utility-methods", "random", "A random number from the server."),
      method("utility-methods", "json", "Proxy another command. Command line only."),
    ],
  },
  {
    id: "clio",
    title: "Clio",
    intro: "These are served by Clio, not by every xrpld. nft_info and the MPT holder lists are in this group.",
    methods: [
      method("clio-methods", "nft_info", "One NFT, including its URI and owner."),
      method("clio-methods", "nft_history", "Ownership and transfer history of one NFT."),
      method("clio-methods", "nfts_by_issuer", "NFTs issued by one account."),
      method("clio-methods", "account_mptokens", "MPTs held by one account."),
      method("clio-methods", "account_mptoken_issuances", "Issuances created by one account."),
      method("clio-methods", "mpt_holders", "Holders of one MPT issuance and their balances."),
    ],
  },
  {
    id: "vault",
    title: "Vault",
    intro: "SingleAssetVault and LendingProtocol were supported and not enabled on 2026-12-15. The method exists in the public API list.",
    methods: [
      method("vault-methods", "vault_info", "One vault. The lending amendments are not activated."),
    ],
  },
];

export const deprecatedMethods = [
  { name: "owner_info", instead: "account_objects. owner_info is admin-only." },
  { name: "tx_history", instead: "account_tx, or ledger with transactions set to true." },
];

export const requestExample = {
  javascript: `import { Client } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();

const info = await client.request({
  command: "account_info",
  account: "rPT1Sjq2YGrBMTttX4GZHjKu9dyfzbpAYe",
  ledger_index: "validated",
});

console.log(info.result.account_data.Balance);
await client.disconnect();
`,
  python: `from xrpl.clients import JsonRpcClient
from xrpl.models.requests import AccountInfo

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
info = client.request(
    AccountInfo(
        account="rPT1Sjq2YGrBMTttX4GZHjKu9dyfzbpAYe",
        ledger_index="validated",
    )
)
print(info.result["account_data"]["Balance"])
`,
};
