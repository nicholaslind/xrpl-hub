import type { Snippet } from "./types";

export const ammSteps = [
  {
    id: "create",
    title: "AMMCreate",
    description:
      "There is no AMMSwap transaction. AMMCreate takes Amount and Amount2, both positive, and TradingFee. TradingFee is in units of 1/100,000: 1 is 0.001%, and 1000 is the maximum, 1%. Fund the two sides with roughly equal value or the first trader can arbitrage the pool. The transaction also creates an AccountRoot for the AMM and pays the creator LP tokens.",
    javascript: `import { Client, xrpToDrops } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "AMMCreate",
  Account: wallet.address,
  Amount: xrpToDrops("50"),
  Amount2: {
    currency: "USD",
    issuer: issuer.address,
    value: "50",
  },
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
    amount2=IssuedCurrencyAmount(
        currency="USD",
        issuer=issuer.address,
        value="50",
    ),
    trading_fee=500,
)
response = submit_and_wait(autofill(create, client), client, wallet, autofill=False)
print(response.result["meta"]["TransactionResult"])
`,
  },
  {
    id: "deposit",
    title: "AMMDeposit",
    description:
      "Deposit identifies the pool by Asset and Asset2 (currencies, no values). XRP as an asset is { currency: \"XRP\" } with no issuer. Amount and Amount2 are what you are adding. tfTwoAsset deposits both sides. Other flags are tfSingleAsset, tfLPToken, tfOneAssetLPToken, tfLimitLPToken, and tfTwoAssetIfEmpty. The sender must already hold both assets, which for an issued currency means a trust line.",
    javascript: `import { AMMDepositFlags, xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "AMMDeposit",
  Account: wallet.address,
  Asset: { currency: "XRP" },
  Asset2: { currency: "USD", issuer: issuer.address },
  Amount: xrpToDrops("10"),
  Amount2: { currency: "USD", issuer: issuer.address, value: "10" },
  Flags: AMMDepositFlags.tfTwoAsset,
};
`,
    python: `from xrpl.models.amounts import IssuedCurrencyAmount
from xrpl.models.currencies import IssuedCurrency, XRP
from xrpl.models.transactions import AMMDeposit, AMMDepositFlag
from xrpl.utils import xrp_to_drops

deposit = AMMDeposit(
    account=wallet.address,
    asset=XRP(),
    asset2=IssuedCurrency(currency="USD", issuer=issuer.address),
    amount=xrp_to_drops(10),
    amount2=IssuedCurrencyAmount(
        currency="USD",
        issuer=issuer.address,
        value="10",
    ),
    flags=AMMDepositFlag.TF_TWO_ASSET,
)
`,
  },
  {
    id: "withdraw",
    title: "AMMWithdraw",
    description:
      "Withdraw uses the same Asset and Asset2 pair. LPTokenIn is how many LP tokens you return. tfLPToken withdraws both assets in proportion to the LP tokens you hand in. tfWithdrawAll exits the pool. tfSingleAsset and tfOneAssetLPToken take one side only.",
    javascript: `import { AMMWithdrawFlags } from "xrpl";

const tx = {
  TransactionType: "AMMWithdraw",
  Account: wallet.address,
  Asset: { currency: "XRP" },
  Asset2: { currency: "USD", issuer: issuer.address },
  LPTokenIn: {
    currency: lpToken.currency,
    issuer: lpToken.issuer,
    value: "5",
  },
  Flags: AMMWithdrawFlags.tfLPToken,
};
`,
    python: `from xrpl.models.amounts import IssuedCurrencyAmount
from xrpl.models.currencies import IssuedCurrency, XRP
from xrpl.models.transactions import AMMWithdraw, AMMWithdrawFlag

withdraw = AMMWithdraw(
    account=wallet.address,
    asset=XRP(),
    asset2=IssuedCurrency(currency="USD", issuer=issuer.address),
    lp_token_in=IssuedCurrencyAmount(
        currency=lp_token.currency,
        issuer=lp_token.issuer,
        value="5",
    ),
    flags=AMMWithdrawFlag.TF_LP_TOKEN,
)
`,
  },
  {
    id: "swap",
    title: "Swap with Payment or OfferCreate",
    description:
      "Swaps are not their own transaction. A cross-currency Payment with SendMax, or an OfferCreate that the AMM fills, trades against the pool. Use ripple_path_find for a path, and check the receiver's trust line first or the payment ends tecPATH_DRY. Do not put an MPT amount in Amount or Amount2.",
    javascript: `import { xrpToDrops } from "xrpl";

const paths = await client.request({
  command: "ripple_path_find",
  source_account: wallet.address,
  destination_account: destination,
  destination_amount: {
    currency: "USD",
    issuer: issuer.address,
    value: "5",
  },
});
const alternative = paths.result.alternatives[0];
if (!alternative) throw new Error("No path, including through the AMM");

const tx = {
  TransactionType: "Payment",
  Account: wallet.address,
  Destination: destination,
  Amount: { currency: "USD", issuer: issuer.address, value: "5" },
  SendMax: xrpToDrops("20"),
  Paths: alternative.paths_computed,
};
`,
    python: `from decimal import Decimal
from xrpl.models.amounts import IssuedCurrencyAmount
from xrpl.models.requests import RipplePathFind
from xrpl.models.transactions import Payment
from xrpl.utils import xrp_to_drops

found = client.request(
    RipplePathFind(
        source_account=wallet.address,
        destination_account=destination,
        destination_amount=IssuedCurrencyAmount(
            currency="USD",
            issuer=issuer.address,
            value="5",
        ),
    )
)
alternative = found.result["alternatives"][0]
payment = Payment(
    account=wallet.address,
    destination=destination,
    amount=IssuedCurrencyAmount(currency="USD", issuer=issuer.address, value="5"),
    send_max=xrp_to_drops(Decimal("20")),
    paths=alternative["paths_computed"],
)
`,
  },
];

export const lpNote =
  "LP tokens are an issued currency whose issuer is the AMM account (the Account field on the AMM ledger entry). The balance and the currency code are on that entry as LPTokenBalance. Read them back with amm_info instead of recomputing the currency code. AMMDeposit and AMMWithdraw then pass that currency as LPTokenOut or LPTokenIn.";

export const ammInfo = {
  javascript: `const info = await client.request({
  command: "amm_info",
  asset: { currency: "XRP" },
  asset2: { currency: "USD", issuer: issuer.address },
});

const lp = info.result.amm.lp_token;
// lp.currency and lp.issuer identify the LP token.
`,
  python: `from xrpl.models.currencies import IssuedCurrency, XRP
from xrpl.models.requests import AMMInfo

info = client.request(
    AMMInfo(
        asset=XRP(),
        asset2=IssuedCurrency(currency="USD", issuer=issuer.address),
    )
)
lp = info.result["amm"]["lp_token"]
`,
};

export const mptRestriction: { summary: string; wrong: Snippet[]; right: Snippet[] } = {
  summary:
    "A feature request on 2026-12-15 reported MPTokensV2 as not supported and not enabled, so MPTs cannot trade in AMM pools. AMMCreate, AMMDeposit, and AMMWithdraw take XRP or trust-line (issued) currencies. An MPT amount uses mpt_issuance_id, which these transactions do not accept. tfMPTCanTrade on an issuance is not an AMM listing. TrustlineConvert, proposed in Oct 2025, has zero implementation.",
  wrong: [
    {
      lang: "javascript",
      label: "xrpl.js",
      code: `// Not an AMM asset. MPTs are not tradable in pools yet.
const pool = {
  Amount2: { mpt_issuance_id: issuanceId, value: "50" },
};`,
    },
  ],
  right: [
    {
      lang: "javascript",
      label: "xrpl.js",
      code: `const pool = {
  Amount: xrpToDrops("50"),
  Amount2: { currency: "USD", issuer: issuer.address, value: "50" },
};`,
    },
    {
      lang: "python",
      label: "xrpl-py",
      code: `amount=xrp_to_drops(50),
amount2=IssuedCurrencyAmount(
    currency="USD",
    issuer=issuer.address,
    value="50",
),`,
    },
  ],
};
