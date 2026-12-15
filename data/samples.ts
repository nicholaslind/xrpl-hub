export type SampleLink = {
  name: string;
  description: string;
  href: string;
};

export type SampleCategory = {
  title: string;
  items: SampleLink[];
};

const codeSamples = "https://xrpl.org/resources/code-samples";

export const sampleCategories: SampleCategory[] = [
  {
    title: "Getting started",
    items: [
      {
        name: "Quickstart harnesses",
        description: "Official quickstart harnesses on the code-samples page.",
        href: codeSamples,
      },
    ],
  },
  {
    title: "Accounts",
    items: [
      {
        name: "Account configurator",
        description: "Official account configurator sample.",
        href: codeSamples,
      },
      {
        name: "Address encoding",
        description: "Official address-encoding sample.",
        href: codeSamples,
      },
      {
        name: "Disable master key pair",
        description:
          "Official sample for disabling the master key pair. Doing this with no working regular key or signer list blackholes the account. See Gotchas.",
        href: codeSamples,
      },
    ],
  },
  {
    title: "Payments",
    items: [
      {
        name: "Partial payments",
        description:
          "Official partial-payment sample. Credit meta.delivered_amount, not Amount. See Gotchas.",
        href: codeSamples,
      },
      {
        name: "Batch transactions",
        description: "Official batch-transaction sample. fixBatchV1_2 has been enabled since Oct 9, 2026.",
        href: codeSamples,
      },
    ],
  },
  {
    title: "Privacy",
    items: [
      {
        name: "Confidential transfers",
        description:
          "Official confidential-transfer sample. The amendment has been open for voting since Aug 6, 2026 and keeps MPT balances private.",
        href: codeSamples,
      },
    ],
  },
];

export const embedded = [
  {
    id: "connect",
    title: "Connect and query an account",
    description:
      "Open a testnet client and read account_info. Balance is a string of drops. Convert with dropsToXrp / drops_to_xrp, not floating-point math.",
    javascript: `import { Client, dropsToXrp } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();

const response = await client.request({
  command: "account_info",
  account: "rPT1Sjq2YGrBMTttX4GZHjKu9dyfzbpAYe",
  ledger_index: "validated",
});

const drops = response.result.account_data.Balance;
console.log(drops);
console.log(dropsToXrp(drops));

await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.requests import AccountInfo
from xrpl.utils import drops_to_xrp

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")

response = client.request(
    AccountInfo(
        account="rPT1Sjq2YGrBMTttX4GZHjKu9dyfzbpAYe",
        ledger_index="validated",
    )
)

drops = response.result["account_data"]["Balance"]
print(drops)
print(drops_to_xrp(drops))
`,
  },
  {
    id: "payment",
    title: "Send a payment",
    description:
      "Same flow as Quick Start: fund from the testnet faucet, autofill, submit and wait. 10 XRP is an integer, so xrp_to_drops takes an int. Fractional XRP in Python should be a Decimal. See Gotchas.",
    javascript: `import { Client, xrpToDrops } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();

const { wallet } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "Payment",
  Account: wallet.address,
  Amount: xrpToDrops("10"),
  Destination: "rPT1Sjq2YGrBMTttX4GZHjKu9dyfzbpAYe",
});

const result = await client.submitAndWait(prepared, {
  wallet,
  autofill: false,
});

console.log(result.result.meta.TransactionResult);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import Payment
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import xrp_to_drops
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)

payment = Payment(
    account=wallet.address,
    amount=xrp_to_drops(10),
    destination="rPT1Sjq2YGrBMTttX4GZHjKu9dyfzbpAYe",
)

prepared = autofill(payment, client)
response = submit_and_wait(prepared, client, wallet, autofill=False)
print(response.result["meta"]["TransactionResult"])
`,
  },
  {
    id: "trustline",
    title: "Create a trustline",
    description:
      "TrustSet creates or updates a trust line. The holder sets LimitAmount to the most of the issuer's currency they will accept. The destination needs this line before it can hold an issued token.",
    javascript: `import { Client } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();

const { wallet: holder } = await client.fundWallet();
const issuerAddress = "rPT1Sjq2YGrBMTttX4GZHjKu9dyfzbpAYe";

const prepared = await client.autofill({
  TransactionType: "TrustSet",
  Account: holder.address,
  LimitAmount: {
    currency: "USD",
    issuer: issuerAddress,
    value: "1000000",
  },
});

const result = await client.submitAndWait(prepared, {
  wallet: holder,
  autofill: false,
});

console.log(result.result.meta.TransactionResult);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.amounts import IssuedCurrencyAmount
from xrpl.models.transactions import TrustSet
from xrpl.transaction import autofill, submit_and_wait
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
holder = generate_faucet_wallet(client)
issuer_address = "rPT1Sjq2YGrBMTttX4GZHjKu9dyfzbpAYe"

trust = TrustSet(
    account=holder.address,
    limit_amount=IssuedCurrencyAmount(
        currency="USD",
        issuer=issuer_address,
        value="1000000",
    ),
)

prepared = autofill(trust, client)
response = submit_and_wait(prepared, client, holder, autofill=False)
print(response.result["meta"]["TransactionResult"])
`,
  },
  {
    id: "issue",
    title: "Issue a token",
    description:
      "The issuer sends a Payment whose Amount is an issued currency, not a drops string. This fails with tecPATH_DRY when the receiver has no trust line for that currency. Create the trustline first.",
    javascript: `import { Client } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();

const { wallet: issuer } = await client.fundWallet();
const { wallet: holder } = await client.fundWallet();

const trust = await client.autofill({
  TransactionType: "TrustSet",
  Account: holder.address,
  LimitAmount: {
    currency: "USD",
    issuer: issuer.address,
    value: "1000000",
  },
});
await client.submitAndWait(trust, { wallet: holder, autofill: false });

const issue = await client.autofill({
  TransactionType: "Payment",
  Account: issuer.address,
  Destination: holder.address,
  Amount: {
    currency: "USD",
    value: "100",
    issuer: issuer.address,
  },
});

const result = await client.submitAndWait(issue, {
  wallet: issuer,
  autofill: false,
});

console.log(result.result.meta.TransactionResult);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.amounts import IssuedCurrencyAmount
from xrpl.models.transactions import Payment, TrustSet
from xrpl.transaction import autofill, submit_and_wait
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
issuer = generate_faucet_wallet(client)
holder = generate_faucet_wallet(client)

trust = TrustSet(
    account=holder.address,
    limit_amount=IssuedCurrencyAmount(
        currency="USD",
        issuer=issuer.address,
        value="1000000",
    ),
)
submit_and_wait(autofill(trust, client), client, holder, autofill=False)

issue = Payment(
    account=issuer.address,
    destination=holder.address,
    amount=IssuedCurrencyAmount(
        currency="USD",
        issuer=issuer.address,
        value="100",
    ),
)
response = submit_and_wait(autofill(issue, client), client, issuer, autofill=False)
print(response.result["meta"]["TransactionResult"])
`,
  },
  {
    id: "nft",
    title: "Mint an NFT",
    description:
      "NFTokenMint with tfTransferable. URI is hex, not a raw string. convertStringToHex / str_to_hex encode it. The value here is opaque sample data, not a hosted URL. Taxon 0 is the stand-in when you have no taxon scheme.",
    javascript: `import { Client, NFTokenMintFlags, convertStringToHex } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();

const { wallet } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "NFTokenMint",
  Account: wallet.address,
  NFTokenTaxon: 0,
  Flags: NFTokenMintFlags.tfTransferable,
  URI: convertStringToHex("xrpl-hub-sample"),
});

const result = await client.submitAndWait(prepared, {
  wallet,
  autofill: false,
});

console.log(result.result.meta.TransactionResult);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import NFTokenMint, NFTokenMintFlag
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import str_to_hex
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)

mint = NFTokenMint(
    account=wallet.address,
    nftoken_taxon=0,
    flags=NFTokenMintFlag.TF_TRANSFERABLE,
    uri=str_to_hex("xrpl-hub-sample"),
)

prepared = autofill(mint, client)
response = submit_and_wait(prepared, client, wallet, autofill=False)
print(response.result["meta"]["TransactionResult"])
`,
  },
] as const;
