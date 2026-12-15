export const mptSteps = [
  {
    id: "create",
    title: "MPTokenIssuanceCreate",
    description:
      "This creates the issuance definition (an MPTokenIssuance ledger entry). It does not send tokens to anyone. There is no MPTokenMint transaction. Flags such as tfMPTCanTransfer and tfMPTRequireAuth are set here. TransferFee is 0–50000 and is rejected by the model unless tfMPTCanTransfer is set. MPTokenMetadata is hex; xrpl-py's encode_mptoken_metadata targets the XLS-89d shape, which the library says is optional. The new id is meta.mpt_issuance_id: 48 hex characters, 24 bytes.",
    javascript: `import { Client, MPTokenIssuanceCreateFlags } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet: issuer } = await client.fundWallet();

const tx = {
  TransactionType: "MPTokenIssuanceCreate",
  Account: issuer.address,
  Flags: MPTokenIssuanceCreateFlags.tfMPTCanTransfer | MPTokenIssuanceCreateFlags.tfMPTCanTrade,
  MaximumAmount: "1000000",
  AssetScale: 0,
};

const prepared = await client.autofill(tx);
const result = await client.submitAndWait(prepared, { wallet: issuer, autofill: false });
const issuanceId = result.result.meta.mpt_issuance_id;
console.log(issuanceId);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import MPTokenIssuanceCreate, MPTokenIssuanceCreateFlag
from xrpl.transaction import autofill, submit_and_wait
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
issuer = generate_faucet_wallet(client)

create = MPTokenIssuanceCreate(
    account=issuer.address,
    flags=(
        MPTokenIssuanceCreateFlag.TF_MPT_CAN_TRANSFER
        | MPTokenIssuanceCreateFlag.TF_MPT_CAN_TRADE
    ),
    maximum_amount="1000000",
    asset_scale=0,
)
response = submit_and_wait(autofill(create, client), client, issuer, autofill=False)
print(response.result["meta"]["mpt_issuance_id"])
`,
  },
  {
    id: "authorize",
    title: "MPTokenAuthorize",
    description:
      "The holder submits MPTokenAuthorize with the issuance id and no flag to opt in. That creates their MPToken balance object. If the issuance has tfMPTRequireAuth, the issuer also submits MPTokenAuthorize with Holder set to that address; that sets lsfMPTAuthorized. tfMPTUnauthorize from the holder deletes the MPToken only when its balance is zero. The same flag from the issuer removes the allow-list bit. Locking is a different transaction, MPTokenIssuanceSet with tfMPTLock, not this one.",
    javascript: `const holderOptIn = {
  TransactionType: "MPTokenAuthorize",
  Account: holder.address,
  MPTokenIssuanceID: issuanceId,
};

const issuerAllowList = {
  TransactionType: "MPTokenAuthorize",
  Account: issuer.address,
  MPTokenIssuanceID: issuanceId,
  Holder: holder.address,
};
`,
    python: `from xrpl.models.transactions import MPTokenAuthorize

holder_opt_in = MPTokenAuthorize(
    account=holder.address,
    mptoken_issuance_id=issuance_id,
)
issuer_allow_list = MPTokenAuthorize(
    account=issuer.address,
    mptoken_issuance_id=issuance_id,
    holder=holder.address,
)
`,
  },
  {
    id: "issue",
    title: "Issue to a holder with Payment",
    description:
      "Supply is a Payment from the issuer. Amount is an MPT amount: mpt_issuance_id and value, both strings. value is an integer string in the token's smallest unit, not a floating-point XRP amount. The holder must already be authorized.",
    javascript: `const tx = {
  TransactionType: "Payment",
  Account: issuer.address,
  Destination: holder.address,
  Amount: {
    mpt_issuance_id: issuanceId,
    value: "100",
  },
};
`,
    python: `from xrpl.models.amounts import MPTAmount
from xrpl.models.transactions import Payment

issue = Payment(
    account=issuer.address,
    destination=holder.address,
    amount=MPTAmount(mpt_issuance_id=issuance_id, value="100"),
)
`,
  },
  {
    id: "transfer",
    title: "Transfer between holders",
    description:
      "A later transfer is the same Payment shape, from one holder to another. It requires tfMPTCanTransfer on the issuance. The receiver must also have authorized the issuance. This is still not an AMM trade. As of Dec 15, 2026, MPTs cannot trade in AMM pools. TrustlineConvert was proposed in Oct 2025 and has zero implementation. MPTokensV2 is in development and is not voting on mainnet. The MPT standard itself launched in Oct 2025.",
    javascript: `const tx = {
  TransactionType: "Payment",
  Account: holder.address,
  Destination: otherHolder.address,
  Amount: {
    mpt_issuance_id: issuanceId,
    value: "25",
  },
};
`,
    python: `from xrpl.models.amounts import MPTAmount
from xrpl.models.transactions import Payment

transfer = Payment(
    account=holder.address,
    destination=other_holder.address,
    amount=MPTAmount(mpt_issuance_id=issuance_id, value="25"),
)
`,
  },
];

export const mptNotLive = [
  {
    name: "AMM trading",
    status: "Not available",
    detail: "The MPT standard launched in Oct 2025. MPTs still cannot trade in AMM pools. Use a trust-line currency for AMMCreate.",
  },
  {
    name: "TrustlineConvert",
    status: "Proposed, zero implementation",
    detail: "A native TrustlineConvert transaction was proposed in Oct 2025. There is no transaction schema to call.",
  },
  {
    name: "MPTokensV2",
    status: "In development",
    detail: "Not voting on mainnet. Do not build against an activation date.",
  },
];
