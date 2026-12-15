export const confidentialStatus = {
  name: "ConfidentialTransfer",
  since: "Supported, not enabled",
  effect: "Keeps MPT balances private.",
  live: "A feature request to https://s1.ripple.com:51234 on 2026-12-15T11:22:53Z (validated ledger 109004067) reported ConfidentialTransfer as supported and not enabled. This page does not include a proof or ciphertext.",
};

export const confidentialTransactions = [
  {
    name: "ConfidentialMPTSend",
    fields:
      "Destination, MPTokenIssuanceID, SenderEncryptedAmount, DestinationEncryptedAmount, IssuerEncryptedAmount, ZKProof, AmountCommitment, BalanceCommitment. Optional: DestinationTag, AuditorEncryptedAmount, CredentialIDs.",
  },
  {
    name: "ConfidentialMPTConvert",
    fields:
      "MPTokenIssuanceID, MPTAmount, HolderEncryptedAmount, IssuerEncryptedAmount, BlindingFactor. Optional: HolderEncryptionKey, AuditorEncryptedAmount, ZKProof.",
  },
  {
    name: "ConfidentialMPTConvertBack",
    fields: "Present in xrpl-py 5.2.0 and xrpl.js 5.3.0. Use the library model rather than a reconstructed field list.",
  },
  {
    name: "ConfidentialMPTMergeInbox",
    fields: "Present in the same libraries. Use the library model.",
  },
  {
    name: "ConfidentialMPTClawback",
    fields: "Present in the same libraries. Use the library model.",
  },
];

export const proofLengths = [
  { name: "ConfidentialMPTSend ZK proof", bytes: "946" },
  { name: "ConfidentialMPTConvert ZK proof", bytes: "64" },
  { name: "ConfidentialMPTConvertBack ZK proof", bytes: "816" },
  { name: "ConfidentialMPTClawback ZK proof", bytes: "64" },
  { name: "ElGamal ciphertext", bytes: "66" },
  { name: "Blinding factor", bytes: "32" },
];

export const batchSteps = [
  {
    id: "batch",
    title: "Batch",
    description:
      "BatchV1_1 is enabled. fixBatchV1_2 was not in the feature list from s1.ripple.com on 2026-12-15T11:22:53Z. The original Batch amendment is not supported. A Batch holds at least two inner transactions in RawTransactions. Exactly one mode flag: tfAllOrNothing, tfOnlyOne, tfUntilFailure, or tfIndependent. Each inner transaction must set tfInnerBatchTxn (0x40000000). xrpl-py sets that flag when you construct Batch. The outer transaction pays the fees, so inner fees are zero.",
    javascript: `import { BatchFlags, Client, GlobalFlags, xrpToDrops } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();
const destinationA = (await client.fundWallet()).wallet.address;
const destinationB = (await client.fundWallet()).wallet.address;

const prepared = await client.autofill({
  TransactionType: "Batch",
  Account: wallet.address,
  Flags: BatchFlags.tfAllOrNothing,
  RawTransactions: [
    {
      RawTransaction: {
        TransactionType: "Payment",
        Account: wallet.address,
        Destination: destinationA,
        Amount: xrpToDrops("1"),
        Flags: GlobalFlags.tfInnerBatchTxn,
        Fee: "0",
      },
    },
    {
      RawTransaction: {
        TransactionType: "Payment",
        Account: wallet.address,
        Destination: destinationB,
        Amount: xrpToDrops("2"),
        Flags: GlobalFlags.tfInnerBatchTxn,
        Fee: "0",
      },
    },
  ],
});
const result = await client.submitAndWait(prepared, { wallet, autofill: false });
const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import Batch, BatchFlag, Payment
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import xrp_to_drops
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)

batch = Batch(
    account=wallet.address,
    flags=BatchFlag.TF_ALL_OR_NOTHING,
    raw_transactions=[
        Payment(
            account=wallet.address,
            destination=destination_a,
            amount=xrp_to_drops(1),
            fee="0",
        ),
        Payment(
            account=wallet.address,
            destination=destination_b,
            amount=xrp_to_drops(2),
            fee="0",
        ),
    ],
)
response = submit_and_wait(autofill(batch, client), client, wallet, autofill=False)
print(response.result["meta"]["TransactionResult"])
`,
  },
];
