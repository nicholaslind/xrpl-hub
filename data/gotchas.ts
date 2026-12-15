import type { Snippet } from "./types";

export type Gotcha = {
  number: number;
  title: string;
  category: string;
  badge?: string;
  summary: string;
  body: string[];
  wrong?: Snippet[];
  right?: Snippet[];
};

export const gotchas: Gotcha[] = [
  {
    number: 1,
    title: "Secret key algorithm trap",
    category: "Keys",
    summary:
      'A seed starting with "sEd" is ed25519. Any other "s…" seed is secp256k1. Mixing them up causes signature failures.',
    body: [
      "xrpl.js Wallet.fromSeed and xrpl-py Wallet.from_seed both take an explicit algorithm. Pass the one the seed prefix actually is. Forcing secp256k1 onto an sEd seed, or ed25519 onto any other family seed, produces a key that does not sign for that account.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { Wallet } from "xrpl";

// sEd… is ed25519. Forcing secp256k1 fails the signature.
const wallet = Wallet.fromSeed(seed, { algorithm: "secp256k1" });`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from xrpl.constants import CryptoAlgorithm
from xrpl.wallet import Wallet

# Same trap: the prefix and the algorithm disagree.
wallet = Wallet.from_seed(seed, algorithm=CryptoAlgorithm.SECP256K1)`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { Wallet } from "xrpl";

const algorithm = seed.startsWith("sEd") ? "ed25519" : "secp256k1";
const wallet = Wallet.fromSeed(seed, { algorithm });`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from xrpl.constants import CryptoAlgorithm
from xrpl.wallet import Wallet

algorithm = (
    CryptoAlgorithm.ED25519
    if seed.startswith("sEd")
    else CryptoAlgorithm.SECP256K1
)
wallet = Wallet.from_seed(seed, algorithm=algorithm)`,
      },
    ],
  },
  {
    number: 2,
    title: "Partial payment attack",
    category: "Payments",
    badge: "#1 integration vulnerability",
    summary:
      "A malicious sender sets tfPartialPayment and delivers less than Amount. If you credit Amount instead of meta.delivered_amount, you credit more than they sent.",
    body: [
      "Always read meta.delivered_amount. On xrpl.js v5 the transaction fields are on result.tx_json and the metadata is on result.meta. delivered_amount may be an XRP drops string, an issued-currency object, or the string \"unavailable\".",
      "If it is not a drops string, do not fall back to Amount. That fallback is how the attack pays out.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { dropsToXrp } from "xrpl";

const tx = result.result.tx_json;
// Amount is what they asked to send, not what arrived.
const credited = dropsToXrp(tx.Amount);`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from xrpl.utils import drops_to_xrp

tx = response.result.get("tx_json", response.result)
# Same bug: Amount ignores tfPartialPayment.
credited = drops_to_xrp(tx["Amount"])`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { dropsToXrp, PaymentFlags } from "xrpl";

const tx = result.result.tx_json;
const meta = result.result.meta;
if (!meta || typeof meta === "string") {
  throw new Error("Expected JSON metadata");
}

const partial = ((tx.Flags ?? 0) & PaymentFlags.tfPartialPayment) !== 0;
const delivered = meta.delivered_amount;

if (typeof delivered !== "string" || delivered === "unavailable") {
  throw new Error(
    partial
      ? "Partial payment with no delivered_amount; do not credit"
      : "delivered_amount is not XRP; do not credit Amount",
  );
}

const credited = dropsToXrp(delivered);`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from xrpl.models.transactions import PaymentFlag
from xrpl.utils import drops_to_xrp

tx = response.result.get("tx_json", response.result)
meta = response.result["meta"]
partial = tx.get("Flags", 0) & PaymentFlag.TF_PARTIAL_PAYMENT
delivered = meta["delivered_amount"]

if not isinstance(delivered, str) or delivered == "unavailable":
    raise RuntimeError(
        "Partial payment with no delivered_amount; do not credit"
        if partial
        else "delivered_amount is not XRP; do not credit Amount"
    )

credited = drops_to_xrp(delivered)`,
      },
    ],
  },
  {
    number: 3,
    title: "Never use floating point for financial math",
    category: "Amounts",
    summary:
      "10.5 * 1000000 can give 10499999.999999998. Always use xrpToDrops / dropsToXrp (and the Python helpers).",
    body: [
      "xrpl.js xrpToDrops accepts a string, which avoids the binary float. xrpl-py xrp_to_drops rejects strings on purpose and accepts int, float, or Decimal. Pass a Decimal, not a float, for fractional XRP. drops_to_xrp requires the drops value as a string.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `const drops = 10.5 * 1_000_000;
// May be 10499999.999999998, which is not an integer drops amount.`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `drops = 10.5 * 1_000_000
# Same binary-float product. Do not send it as Amount.`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { dropsToXrp, xrpToDrops } from "xrpl";

const drops = xrpToDrops("10.5");
const xrp = dropsToXrp(drops);`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from decimal import Decimal
from xrpl.utils import drops_to_xrp, xrp_to_drops

drops = xrp_to_drops(Decimal("10.5"))
xrp = drops_to_xrp(drops)`,
      },
    ],
  },
  {
    number: 4,
    title: "Never develop against mainnet",
    category: "Networks",
    summary: "Use testnet for everything. Only connect to mainnet in production.",
    body: [
      "Fund wallets from the testnet faucet (https://faucet.altnet.rippletest.net/). Devnet is also available. The Quick Start endpoints are testnet on purpose.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { Client } from "xrpl";

// Development pointed at production.
const client = new Client(process.env.XRPL_MAINNET_WSS);
await client.connect();
const { wallet } = await client.fundWallet();`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { Client } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from xrpl.clients import JsonRpcClient
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)`,
      },
    ],
  },
  {
    number: 5,
    title: "Connection management",
    category: "Connections",
    badge: "Critical in production",
    summary:
      "WebSockets drop, servers go down, and the network gets congested. Use fallback endpoints, health checks, and connection state. Hardcoding testnet URLs in production is a critical error.",
    body: [
      "Keep endpoint URLs in the environment. Try the next one when connect fails or isConnected() is false. Listen for the socket to drop and select an endpoint again. Do not ship the testnet URL from Quick Start in a production config.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { Client } from "xrpl";

// Testnet URL compiled into production.
const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { Client } from "xrpl";

const endpoints = [process.env.XRPL_WSS_PRIMARY, process.env.XRPL_WSS_FALLBACK]
  .filter((url): url is string => Boolean(url));

export async function connectWithFallback() {
  if (endpoints.length === 0) {
    throw new Error("Set XRPL_WSS_PRIMARY");
  }

  let lastError: unknown;
  for (const url of endpoints) {
    const client = new Client(url);
    try {
      await client.connect();
      if (!client.isConnected()) {
        throw new Error("Health check failed");
      }
      client.on("disconnected", () => {
        // Socket dropped. Run fallback selection again.
      });
      return client;
    } catch (error) {
      lastError = error;
      if (client.isConnected()) await client.disconnect();
    }
  }
  throw lastError;
}`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `import os
from xrpl.clients import WebsocketClient
from xrpl.models.requests import ServerInfo

url = os.environ["XRPL_WSS_URL"]

with WebsocketClient(url) as client:
    # server_info is the health check. Do not hardcode a testnet URL here.
    client.request(ServerInfo())`,
      },
    ],
  },
  {
    number: 6,
    title: "Account reserve",
    category: "Reserves",
    summary:
      "1 XRP base reserve, plus 0.2 XRP for each owned object. tecUNFUNDED_PAYMENT when the balance cannot cover the payment and still leave the reserve.",
    body: [
      "Read Balance and OwnerCount from account_info. Both the base and the per-object reserve are exact drop integers: xrpToDrops(\"1\") and xrpToDrops(\"0.2\"). Subtract the reserve from the balance before you decide the payment will fit. Spendable XRP below that line fails with tecUNFUNDED_PAYMENT.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `// Treats the whole balance as spendable.
const prepared = await client.autofill({
  TransactionType: "Payment",
  Account: wallet.address,
  Amount: accountInfo.result.account_data.Balance,
  Destination: destination,
});`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { xrpToDrops } from "xrpl";

const info = await client.request({
  command: "account_info",
  account: wallet.address,
  ledger_index: "validated",
});

const balance = BigInt(info.result.account_data.Balance);
const ownerCount = BigInt(info.result.account_data.OwnerCount);
const reserve =
  BigInt(xrpToDrops("1")) + ownerCount * BigInt(xrpToDrops("0.2"));
const spendable = balance - reserve;

if (spendable < BigInt(xrpToDrops("10"))) {
  throw new Error("tecUNFUNDED_PAYMENT: balance would break the reserve");
}`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from decimal import Decimal
from xrpl.models.requests import AccountInfo
from xrpl.utils import xrp_to_drops

info = client.request(
    AccountInfo(account=wallet.address, ledger_index="validated")
)
data = info.result["account_data"]
balance = int(data["Balance"])
reserve = int(xrp_to_drops(Decimal("1"))) + data["OwnerCount"] * int(
    xrp_to_drops(Decimal("0.2"))
)
spendable = balance - reserve

if spendable < int(xrp_to_drops(Decimal("10"))):
    raise RuntimeError("tecUNFUNDED_PAYMENT: balance would break the reserve")`,
      },
    ],
  },
  {
    number: 7,
    title: "Destination tags required for exchanges",
    category: "Payments",
    summary: "Sending to an exchange that requires a destination tag, without one, returns tecDST_TAG_NEEDED.",
    body: [
      "The exchange gives you the tag. Put it on DestinationTag. Omitting it when the destination has required tags fails with tecDST_TAG_NEEDED, after the transaction is in the ledger.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `const prepared = await client.autofill({
  TransactionType: "Payment",
  Account: wallet.address,
  Amount: xrpToDrops("20"),
  Destination: exchangeAddress,
  // Missing DestinationTag → tecDST_TAG_NEEDED
});`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { xrpToDrops } from "xrpl";

const prepared = await client.autofill({
  TransactionType: "Payment",
  Account: wallet.address,
  Amount: xrpToDrops("20"),
  Destination: exchangeAddress,
  DestinationTag: destinationTag,
});

const result = await client.submitAndWait(prepared, {
  wallet,
  autofill: false,
});`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from xrpl.models.transactions import Payment
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import xrp_to_drops

payment = Payment(
    account=wallet.address,
    amount=xrp_to_drops(20),
    destination=exchange_address,
    destination_tag=destination_tag,
)
prepared = autofill(payment, client)
response = submit_and_wait(prepared, client, wallet, autofill=False)`,
      },
    ],
  },
  {
    number: 8,
    title: "tecPATH_DRY",
    category: "Paths",
    summary:
      "No path had liquidity. Often the receiver has no trust line for the currency. Check the trust line, call ripple_path_find, and raise SendMax.",
    body: [
      "tec codes are in the ledger and the fee is spent. An empty ripple_path_find alternatives list means you still have no path. A trust line for that currency and issuer has to exist on the receiver before a cross-currency payment can deliver.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `// No trustline check, no path, no SendMax.
const prepared = await client.autofill({
  TransactionType: "Payment",
  Account: wallet.address,
  Destination: destination,
  Amount: { currency: "USD", issuer: destination, value: "10" },
});`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { xrpToDrops } from "xrpl";

const lines = await client.request({
  command: "account_lines",
  account: destination,
  ledger_index: "validated",
});
const hasTrustline = lines.result.lines.some(
  (line) => line.currency === "USD" && line.account === usdIssuer,
);
if (!hasTrustline) {
  throw new Error("tecPATH_DRY: receiver has no USD trust line");
}

const paths = await client.request({
  command: "ripple_path_find",
  source_account: wallet.address,
  destination_account: destination,
  destination_amount: { currency: "USD", issuer: destination, value: "10" },
});
const alternative = paths.result.alternatives[0];
if (!alternative) {
  throw new Error("tecPATH_DRY: ripple_path_find returned no path");
}

const prepared = await client.autofill({
  TransactionType: "Payment",
  Account: wallet.address,
  Destination: destination,
  Amount: { currency: "USD", issuer: destination, value: "10" },
  SendMax: xrpToDrops("25"),
  Paths: alternative.paths_computed,
});`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from decimal import Decimal
from xrpl.models.amounts import IssuedCurrencyAmount
from xrpl.models.requests import AccountLines, RipplePathFind
from xrpl.models.transactions import Payment
from xrpl.utils import xrp_to_drops

lines = client.request(AccountLines(account=destination, ledger_index="validated"))
has_trustline = any(
    line["currency"] == "USD" and line["account"] == usd_issuer
    for line in lines.result["lines"]
)
if not has_trustline:
    raise RuntimeError("tecPATH_DRY: receiver has no USD trust line")

found = client.request(
    RipplePathFind(
        source_account=wallet.address,
        destination_account=destination,
        destination_amount=IssuedCurrencyAmount(
            currency="USD",
            issuer=destination,
            value="10",
        ),
    )
)
alternatives = found.result["alternatives"]
if not alternatives:
    raise RuntimeError("tecPATH_DRY: ripple_path_find returned no path")

payment = Payment(
    account=wallet.address,
    destination=destination,
    amount=IssuedCurrencyAmount(currency="USD", issuer=destination, value="10"),
    send_max=xrp_to_drops(Decimal("25")),
    paths=alternatives[0]["paths_computed"],
)`,
      },
    ],
  },
  {
    number: 9,
    title: "tecUNFUNDED_OFFER",
    category: "Offers",
    summary: "The account holds none of the asset it is offering, or that balance is frozen.",
    body: [
      "account_lines shows the trust-line balance and the freeze flags. Do not submit OfferCreate for a currency that is missing, zero, or frozen. The transaction still enters the ledger and the fee is charged.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `const prepared = await client.autofill({
  TransactionType: "OfferCreate",
  Account: wallet.address,
  TakerPays: xrpToDrops("10"),
  TakerGets: { currency: "USD", issuer: usdIssuer, value: "50" },
});
// tecUNFUNDED_OFFER when this account holds no USD, or the line is frozen.`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `const lines = await client.request({
  command: "account_lines",
  account: wallet.address,
  ledger_index: "validated",
});

const line = lines.result.lines.find(
  (row) => row.currency === "USD" && row.account === usdIssuer,
);

if (!line || line.balance === "0" || line.freeze || line.freeze_peer) {
  throw new Error("tecUNFUNDED_OFFER: no spendable USD on this trust line");
}`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from xrpl.models.requests import AccountLines

lines = client.request(
    AccountLines(account=wallet.address, ledger_index="validated")
)
line = next(
    (
        row
        for row in lines.result["lines"]
        if row["currency"] == "USD" and row["account"] == usd_issuer
    ),
    None,
)
if line is None or line["balance"] == "0" or line.get("freeze") or line.get("freeze_peer"):
    raise RuntimeError("tecUNFUNDED_OFFER: no spendable USD on this trust line")`,
      },
    ],
  },
  {
    number: 10,
    title: "Result code families",
    category: "Result codes",
    summary:
      "tec means the transaction went into the ledger, the fee was charged, and nothing useful happened. tef, tel, tem, and ter never reached the ledger, so no fee was charged.",
    body: [
      "10.31% of transactions from Dec 3–9, 2026 ended in tec codes. Four codes made up 97.44% of those. Read TransactionResult off the metadata and branch on the three-letter family before you retry. Retrying a tec blindly spends another fee. Docs for the codes: https://xrpl.org/docs.",
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `const code = result.result.meta.TransactionResult ?? "";
const family = code.slice(0, 3);

if (code === "tesSUCCESS") {
  // Applied.
} else if (family === "tec") {
  // In the ledger. Fee charged. No useful effect.
} else if (
  family === "tef" ||
  family === "tel" ||
  family === "tem" ||
  family === "ter"
) {
  // Never entered the ledger. No fee.
}`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `code = response.result["meta"]["TransactionResult"]
family = code[:3]

if code == "tesSUCCESS":
    pass  # Applied.
elif family == "tec":
    pass  # In the ledger. Fee charged. No useful effect.
elif family in {"tef", "tel", "tem", "ter"}:
    pass  # Never entered the ledger. No fee.`,
      },
    ],
  },
  {
    number: 11,
    title: "Disabling the master key can blackhole an account",
    category: "Accounts",
    badge: "Permanent",
    summary:
      "asfDisableMaster with no working regular key or signer list makes the funds inaccessible forever.",
    body: [
      "There is no undo. Set a regular key first, then sign the AccountSet with that regular key so you know it works. In xrpl.js and xrpl-py the regular-key signer has to carry the original account as masterAddress / master_address. If you skip that, you sign for a different account and can still disable the real one with nothing that can sign for it.",
      "The official sample is on the code-samples page: https://xrpl.org/resources/code-samples.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { AccountSetAsfFlags } from "xrpl";

// No regular key. This account can never sign again.
const prepared = await client.autofill({
  TransactionType: "AccountSet",
  Account: wallet.address,
  SetFlag: AccountSetAsfFlags.asfDisableMaster,
});
await client.submitAndWait(prepared, { wallet, autofill: false });`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from xrpl.models.transactions import AccountSet, AccountSetAsfFlag
from xrpl.transaction import autofill, submit_and_wait

# No regular key. Funds are inaccessible forever if this validates.
prepared = autofill(
    AccountSet(
        account=wallet.address,
        set_flag=AccountSetAsfFlag.ASF_DISABLE_MASTER,
    ),
    client,
)
submit_and_wait(prepared, client, wallet, autofill=False)`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { AccountSetAsfFlags, Wallet } from "xrpl";

const regular = Wallet.generate();
const signer = new Wallet(regular.publicKey, regular.privateKey, {
  masterAddress: wallet.address,
});

const setKey = await client.autofill({
  TransactionType: "SetRegularKey",
  Account: wallet.address,
  RegularKey: regular.address,
});
await client.submitAndWait(setKey, { wallet, autofill: false });

const disable = await client.autofill({
  TransactionType: "AccountSet",
  Account: wallet.address,
  SetFlag: AccountSetAsfFlags.asfDisableMaster,
});
// Signed by the regular key, for the original account.
await client.submitAndWait(disable, { wallet: signer, autofill: false });`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from xrpl.models.transactions import (
    AccountSet,
    AccountSetAsfFlag,
    SetRegularKey,
)
from xrpl.transaction import autofill, submit_and_wait
from xrpl.wallet import Wallet

regular = Wallet.create()
signer = Wallet(
    regular.public_key,
    regular.private_key,
    master_address=wallet.address,
    seed=regular.seed,
)

submit_and_wait(
    autofill(
        SetRegularKey(account=wallet.address, regular_key=regular.address),
        client,
    ),
    client,
    wallet,
    autofill=False,
)
submit_and_wait(
    autofill(
        AccountSet(
            account=wallet.address,
            set_flag=AccountSetAsfFlag.ASF_DISABLE_MASTER,
        ),
        client,
    ),
    client,
    signer,
    autofill=False,
)`,
      },
    ],
  },
  {
    number: 12,
    title: "Never handle seeds in the clear",
    category: "Secrets",
    summary:
      "Do not log, store, or transmit seeds in plaintext. Do not commit secrets to version control. A frontend should never handle private keys. Delegate signing to a wallet through xrpl-connect.",
    body: [
      "Wallets named for this: Xaman, Crossmark, and GemWallet. npx create-xrp scaffolds a Next.js or Nuxt app already wired to xrpl-connect, so the page does not hold a seed. NEXT_PUBLIC_ variables are shipped to the browser. A seed in one of them is public.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { Wallet } from "xrpl";

const wallet = Wallet.fromSeed(process.env.NEXT_PUBLIC_XRPL_SEED);
console.log(wallet.seed);
// Logged, bundled into the client, and one commit away from git.`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "browser",
        code: `// The page never sees a private key.
// npx create-xrp wires xrpl-connect so Xaman, Crossmark,
// or GemWallet signs. The seed stays in the wallet.`,
      },
      {
        lang: "bash",
        label: "git",
        code: `# .gitignore
.env
.env.*
!.env.example`,
      },
    ],
  },
  {
    number: 13,
    title: "Use the standard libraries for keys",
    category: "Cryptography",
    summary:
      "Weak randomness, non-canonical signatures, key reuse, and timing attacks come from hand-rolled crypto. Use the standard libraries only.",
    body: [
      "xrpl.js Wallet.generate defaults to ed25519. xrpl-py Wallet.create does too. Do not build seeds from Math.random or invent a signer.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `const seed = "s" + Math.random().toString(36).slice(2);
// Not a family seed, not a CSPRNG, not a canonical signature.`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { Wallet } from "xrpl";

const wallet = Wallet.generate();
console.log(wallet.address);
// Keep wallet.seed out of logs, storage, and the repo.`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from xrpl.wallet import Wallet

wallet = Wallet.create()
print(wallet.address)
# wallet.seed stays in this process. Do not print it.`,
      },
    ],
  },
  {
    number: 14,
    title: "xrp-ledger.toml edge cases",
    category: "Domain files",
    summary: "xrp-ledger.toml edge cases trip up builders more than the actual product code.",
    body: [
      "Treat the file as a spec you look up, not a format you reconstruct from memory. The product transaction can be right and the domain file can still be what blocks discovery. The spec lives with the rest of the docs at https://xrpl.org/docs.",
    ],
  },
  {
    number: 15,
    title: "Amount precision and flag rules fail before submission",
    category: "Validation",
    summary:
      "Issued-currency precision and illegal flag combinations fail preflight validation. The transaction never gets as far as the ledger.",
    body: [
      "xrpl-py caps issued-currency precision at 16 significant digits. A binary float string such as (1 / 3).toString() is both imprecise and likely over that cap. Send a decimal string. Separately, NFTokenMint.transfer_fee / TransferFee is rejected unless tfTransferable is set. xrpl.js runs validate when the wallet signs. xrpl-py raises from the model before submit_and_wait sends anything.",
    ],
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js · amount",
        code: `Amount: {
  currency: "USD",
  issuer: issuer.address,
  value: (1 / 3).toString(),
}`,
      },
      {
        lang: "javascript",
        label: "xrpl.js · flags",
        code: `const prepared = await client.autofill({
  TransactionType: "NFTokenMint",
  Account: wallet.address,
  NFTokenTaxon: 0,
  TransferFee: 1000,
  // TransferFee without tfTransferable fails preflight.
});`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js · amount",
        code: `Amount: {
  currency: "USD",
  issuer: issuer.address,
  value: "0.3333333333333333",
}`,
      },
      {
        lang: "javascript",
        label: "xrpl.js · flags",
        code: `import { NFTokenMintFlags } from "xrpl";

const prepared = await client.autofill({
  TransactionType: "NFTokenMint",
  Account: wallet.address,
  NFTokenTaxon: 0,
  Flags: NFTokenMintFlags.tfTransferable,
  TransferFee: 1000,
});`,
      },
      {
        lang: "python",
        label: "xrpl-py · flags",
        code: `from xrpl.models.transactions import NFTokenMint, NFTokenMintFlag

mint = NFTokenMint(
    account=wallet.address,
    nftoken_taxon=0,
    flags=NFTokenMintFlag.TF_TRANSFERABLE,
    transfer_fee=1000,
)`,
      },
    ],
  },
];
