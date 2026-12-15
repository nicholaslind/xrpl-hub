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
        description: "Official batch-transaction sample. BatchV1_1 is enabled. fixBatchV1_2 was not in the feature list.",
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
          "Official confidential-transfer sample. ConfidentialTransfer is supported and not enabled. It keeps MPT balances private.",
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
      "Same flow as Quick Start: fundWallet or generate_faucet_wallet, then autofill and submit. Browser faucet: https://xrpl.org/resources/dev-tools/xrp-faucets. 10 XRP is an integer, so xrp_to_drops takes an int. Fractional XRP in Python should be a Decimal. See Gotchas.",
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

const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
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

const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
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

const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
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

const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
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
  {
    id: "amm-create",
    title: "AMMCreate",
    description:
      "Creates a pool for two assets and pays the creator LP tokens. TradingFee is in units of 1/100,000, so 500 is 0.5% and 1000 is the 1% maximum. Fund both sides with similar value. There is no AMMSwap transaction.",
    javascript: `import { Client, xrpToDrops } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "AMMCreate",
  Account: wallet.address,
  Amount: xrpToDrops("50"),
  Amount2: { currency: "USD", issuer: issuer.address, value: "50" },
  TradingFee: 500,
});
const result = await client.submitAndWait(prepared, { wallet, autofill: false });
const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.amounts import IssuedCurrencyAmount
from xrpl.models.transactions import AMMCreate
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import xrp_to_drops
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)
create = AMMCreate(
    account=wallet.address,
    amount=xrp_to_drops(50),
    amount2=IssuedCurrencyAmount(currency="USD", issuer=issuer.address, value="50"),
    trading_fee=500,
)
response = submit_and_wait(autofill(create, client), client, wallet, autofill=False)
print(response.result["meta"]["TransactionResult"])
`,
  },
  {
    id: "amm-deposit",
    title: "AMMDeposit and AMMWithdraw",
    description:
      "Deposit and withdraw name the pool with Asset and Asset2, not with amounts. tfTwoAsset adds both sides. Withdraw returns LP tokens in LPTokenIn. Read the LP token currency and issuer from amm_info before you withdraw. Both assets must be XRP or a trust-line currency. MPTs are not pool assets.",
    javascript: `import { AMMDepositFlags, AMMWithdrawFlags, xrpToDrops } from "xrpl";

const deposit = {
  TransactionType: "AMMDeposit",
  Account: wallet.address,
  Asset: { currency: "XRP" },
  Asset2: { currency: "USD", issuer: issuer.address },
  Amount: xrpToDrops("10"),
  Amount2: { currency: "USD", issuer: issuer.address, value: "10" },
  Flags: AMMDepositFlags.tfTwoAsset,
};

const withdraw = {
  TransactionType: "AMMWithdraw",
  Account: wallet.address,
  Asset: { currency: "XRP" },
  Asset2: { currency: "USD", issuer: issuer.address },
  LPTokenIn: { currency: lp.currency, issuer: lp.issuer, value: "5" },
  Flags: AMMWithdrawFlags.tfLPToken,
};
`,
    python: `from xrpl.models.amounts import IssuedCurrencyAmount
from xrpl.models.currencies import IssuedCurrency, XRP
from xrpl.models.transactions import (
    AMMDeposit,
    AMMDepositFlag,
    AMMWithdraw,
    AMMWithdrawFlag,
)
from xrpl.utils import xrp_to_drops

deposit = AMMDeposit(
    account=wallet.address,
    asset=XRP(),
    asset2=IssuedCurrency(currency="USD", issuer=issuer.address),
    amount=xrp_to_drops(10),
    amount2=IssuedCurrencyAmount(currency="USD", issuer=issuer.address, value="10"),
    flags=AMMDepositFlag.TF_TWO_ASSET,
)
withdraw = AMMWithdraw(
    account=wallet.address,
    asset=XRP(),
    asset2=IssuedCurrency(currency="USD", issuer=issuer.address),
    lp_token_in=IssuedCurrencyAmount(currency=lp_currency, issuer=lp_issuer, value="5"),
    flags=AMMWithdrawFlag.TF_LP_TOKEN,
)
`,
  },
  {
    id: "amm-swap",
    title: "Swap through a Payment",
    description:
      "The pool fills a cross-currency Payment or an OfferCreate. This sample is the Payment path: find a path, set SendMax, and deliver the other asset. Check the receiver's trust line first or the result is tecPATH_DRY.",
    javascript: `import { xrpToDrops } from "xrpl";

const paths = await client.request({
  command: "ripple_path_find",
  source_account: wallet.address,
  destination_account: destination,
  destination_amount: { currency: "USD", issuer: issuer.address, value: "5" },
});
const alternative = paths.result.alternatives[0];

const prepared = await client.autofill({
  TransactionType: "Payment",
  Account: wallet.address,
  Destination: destination,
  Amount: { currency: "USD", issuer: issuer.address, value: "5" },
  SendMax: xrpToDrops("20"),
  Paths: alternative.paths_computed,
});
await client.submitAndWait(prepared, { wallet, autofill: false });
`,
    python: `from decimal import Decimal
from xrpl.models.amounts import IssuedCurrencyAmount
from xrpl.models.requests import RipplePathFind
from xrpl.models.transactions import Payment
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import xrp_to_drops

found = client.request(
    RipplePathFind(
        source_account=wallet.address,
        destination_account=destination,
        destination_amount=IssuedCurrencyAmount(
            currency="USD", issuer=issuer.address, value="5"
        ),
    )
)
payment = Payment(
    account=wallet.address,
    destination=destination,
    amount=IssuedCurrencyAmount(currency="USD", issuer=issuer.address, value="5"),
    send_max=xrp_to_drops(Decimal("20")),
    paths=found.result["alternatives"][0]["paths_computed"],
)
submit_and_wait(autofill(payment, client), client, wallet, autofill=False)
`,
  },
  {
    id: "escrow-samples",
    title: "EscrowCreate, EscrowFinish, EscrowCancel",
    description:
      "FinishAfter and CancelAfter are seconds since 2000-01-01 UTC. Finish pays the destination after FinishAfter. Cancel returns the XRP to the creator after CancelAfter. Owner is the creator. OfferSequence is the Sequence of the EscrowCreate.",
    javascript: `import { isoTimeToRippleTime, xrpToDrops } from "xrpl";

const finishAfter = isoTimeToRippleTime(new Date(Date.now() + 60_000).toISOString());
const cancelAfter = isoTimeToRippleTime(new Date(Date.now() + 3600_000).toISOString());

const create = {
  TransactionType: "EscrowCreate",
  Account: wallet.address,
  Destination: destination,
  Amount: xrpToDrops("10"),
  FinishAfter: finishAfter,
  CancelAfter: cancelAfter,
};
const finish = {
  TransactionType: "EscrowFinish",
  Account: wallet.address,
  Owner: wallet.address,
  OfferSequence: createSequence,
};
const cancel = {
  TransactionType: "EscrowCancel",
  Account: wallet.address,
  Owner: wallet.address,
  OfferSequence: createSequence,
};
`,
    python: `from datetime import datetime, timedelta, timezone
from xrpl.models.transactions import EscrowCancel, EscrowCreate, EscrowFinish
from xrpl.utils import datetime_to_ripple_time, xrp_to_drops

now = datetime.now(timezone.utc)
create = EscrowCreate(
    account=wallet.address,
    destination=destination,
    amount=xrp_to_drops(10),
    finish_after=datetime_to_ripple_time(now + timedelta(minutes=1)),
    cancel_after=datetime_to_ripple_time(now + timedelta(hours=1)),
)
finish = EscrowFinish(
    account=wallet.address,
    owner=wallet.address,
    offer_sequence=create_sequence,
)
cancel = EscrowCancel(
    account=wallet.address,
    owner=wallet.address,
    offer_sequence=create_sequence,
)
`,
  },
  {
    id: "multisig-sample",
    title: "SignerListSet, then a quorum Payment",
    description:
      "Installs a list that needs weight 2, then two signers each sign the same Payment. The account itself is not a signer. autofill is given the signer count so the fee covers both signatures. The combined blob is what gets submitted.",
    javascript: `import { multisign, xrpToDrops } from "xrpl";

await client.submitAndWait(await client.autofill({
  TransactionType: "SignerListSet",
  Account: wallet.address,
  SignerQuorum: 2,
  SignerEntries: [
    { SignerEntry: { Account: signerA.address, SignerWeight: 1 } },
    { SignerEntry: { Account: signerB.address, SignerWeight: 1 } },
  ],
}), { wallet, autofill: false });

const payment = await client.autofill(
  {
    TransactionType: "Payment",
    Account: wallet.address,
    Destination: destination,
    Amount: xrpToDrops("1"),
  },
  2,
);
const blob = multisign([
  signerA.sign(payment, true).tx_blob,
  signerB.sign(payment, true).tx_blob,
]);
await client.submitAndWait(blob);
`,
    python: `from xrpl.models.transactions import Payment, SignerEntry, SignerListSet
from xrpl.transaction import autofill, multisign, sign, submit, submit_and_wait
from xrpl.utils import xrp_to_drops

submit_and_wait(
    autofill(
        SignerListSet(
            account=wallet.address,
            signer_quorum=2,
            signer_entries=[
                SignerEntry(account=signer_a.address, signer_weight=1),
                SignerEntry(account=signer_b.address, signer_weight=1),
            ],
        ),
        client,
    ),
    client,
    wallet,
    autofill=False,
)
prepared = autofill(
    Payment(account=wallet.address, destination=destination, amount=xrp_to_drops(1)),
    client,
    2,
)
combined = multisign(
    prepared,
    [sign(prepared, signer_a, multisign=True), sign(prepared, signer_b, multisign=True)],
)
submit(combined, client)
`,
  },
  {
    id: "mpt-sample",
    title: "MPT issuance and a Payment",
    description:
      "MPTokenIssuanceCreate defines the token. MPTokenAuthorize is the holder opt-in. The issuer then sends a Payment with an MPT amount. That Payment is how supply is issued. There is no MPTokenMint. DEX and AMM trading need MPTokensV2, which is not enabled, so this sample stops at the transfer.",
    javascript: `import { Client, MPTokenIssuanceCreateFlags } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet: issuer } = await client.fundWallet();
const { wallet: holder } = await client.fundWallet();

const created = await client.submitAndWait(
  await client.autofill({
    TransactionType: "MPTokenIssuanceCreate",
    Account: issuer.address,
    Flags: MPTokenIssuanceCreateFlags.tfMPTCanTransfer,
    MaximumAmount: "1000000",
  }),
  { wallet: issuer, autofill: false },
);
const meta = created.result.meta;
if (typeof meta === "string" || meta == null || !("mpt_issuance_id" in meta) || !meta.mpt_issuance_id) {
  throw new Error("no issuance id");
}
const issuanceId = meta.mpt_issuance_id;

await client.submitAndWait(
  await client.autofill({
    TransactionType: "MPTokenAuthorize",
    Account: holder.address,
    MPTokenIssuanceID: issuanceId,
  }),
  { wallet: holder, autofill: false },
);

await client.submitAndWait(
  await client.autofill({
    TransactionType: "Payment",
    Account: issuer.address,
    Destination: holder.address,
    Amount: { mpt_issuance_id: issuanceId, value: "100" },
  }),
  { wallet: issuer, autofill: false },
);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.amounts import MPTAmount
from xrpl.models.transactions import (
    MPTokenAuthorize,
    MPTokenIssuanceCreate,
    MPTokenIssuanceCreateFlag,
    Payment,
)
from xrpl.transaction import autofill, submit_and_wait
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
issuer = generate_faucet_wallet(client)
holder = generate_faucet_wallet(client)

created = submit_and_wait(
    autofill(
        MPTokenIssuanceCreate(
            account=issuer.address,
            flags=MPTokenIssuanceCreateFlag.TF_MPT_CAN_TRANSFER,
            maximum_amount="1000000",
        ),
        client,
    ),
    client,
    issuer,
    autofill=False,
)
issuance_id = created.result["meta"]["mpt_issuance_id"]
submit_and_wait(
    autofill(
        MPTokenAuthorize(account=holder.address, mptoken_issuance_id=issuance_id),
        client,
    ),
    client,
    holder,
    autofill=False,
)
submit_and_wait(
    autofill(
        Payment(
            account=issuer.address,
            destination=holder.address,
            amount=MPTAmount(mpt_issuance_id=issuance_id, value="100"),
        ),
        client,
    ),
    client,
    issuer,
    autofill=False,
)
`,
  },
] as const;
