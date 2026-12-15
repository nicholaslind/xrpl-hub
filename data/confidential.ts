export const confidentialStatus = {
  name: "Confidential Transfers",
  since: "Open for voting since Aug 6, 2026",
  effect: "Keeps MPT balances private.",
  live: "Not enabled on mainnet as of Dec 15, 2026. This page does not include a proof or ciphertext. Those values are not something to invent.",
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
      "fixBatchV1_2 has been enabled since Oct 9, 2026. A Batch holds at least two inner transactions in RawTransactions. Exactly one mode flag: tfAllOrNothing, tfOnlyOne, tfUntilFailure, or tfIndependent. Each inner transaction must set tfInnerBatchTxn (0x40000000). xrpl-py sets that flag when you construct Batch. The outer transaction pays the fees, so inner fees are zero. Testnet or mainnet: the amendment is enabled.",
    javascript: `import { BatchFlags, Client, GlobalFlags, xrpToDrops } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();

const inner = (destination: string, xrp: string) => ({
  RawTransaction: {
    TransactionType: "Payment",
    Account: wallet.address,
    Destination: destination,
    Amount: xrpToDrops(xrp),
    Flags: GlobalFlags.tfInnerBatchTxn,
    Fee: "0",
  },
});

const tx = {
  TransactionType: "Batch",
  Account: wallet.address,
  Flags: BatchFlags.tfAllOrNothing,
  RawTransactions: [inner(destinationA, "1"), inner(destinationB, "2")],
};

const prepared = await client.autofill(tx);
const result = await client.submitAndWait(prepared, { wallet, autofill: false });
console.log(result.result.meta.TransactionResult);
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
