export const didSteps = [
  {
    id: "create",
    title: "Create a DID",
    description:
      "DIDSet creates the DID ledger entry for the sending account. At least one of DIDDocument, Data, or URI must be present, and each value is hex of at most 256 characters. An empty string deletes that field on a later update. The DID amendment is enabled on mainnet. fixEmptyDID is also enabled, so a transaction that would store an empty DID returns tecEMPTY_DID.",
    javascript: `import { Client, convertStringToHex } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "DIDSet",
  Account: wallet.address,
  URI: convertStringToHex("xrpl-hub-did"),
  Data: convertStringToHex("public-attestation"),
});
const result = await client.submitAndWait(prepared, { wallet, autofill: false });
const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import DIDSet
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import str_to_hex
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)
did = DIDSet(
    account=wallet.address,
    uri=str_to_hex("xrpl-hub-did"),
    data=str_to_hex("public-attestation"),
)
response = submit_and_wait(autofill(did, client), client, wallet, autofill=False)
print(response.result["meta"]["TransactionResult"])
`,
  },
  {
    id: "update",
    title: "Update one field",
    description:
      "Send DIDSet again. Fields you include are replaced. A field set to an empty string is removed. You still have to leave at least one of the three fields non-empty, or the transaction is rejected.",
    javascript: `import { convertStringToHex } from "xrpl";

const tx = {
  TransactionType: "DIDSet",
  Account: wallet.address,
  URI: convertStringToHex("xrpl-hub-did-v2"),
  Data: "",
};
`,
    python: `from xrpl.models.transactions import DIDSet
from xrpl.utils import str_to_hex

did = DIDSet(
    account=wallet.address,
    uri=str_to_hex("xrpl-hub-did-v2"),
    data="",
)
`,
  },
  {
    id: "delete",
    title: "DIDDelete",
    description:
      "DIDDelete removes the DID entry. It has no extra fields. The account must already have a DID. After this, another DIDSet can create a new one.",
    javascript: `const tx = {
  TransactionType: "DIDDelete",
  Account: wallet.address,
};
`,
    python: `from xrpl.models.transactions import DIDDelete

delete_did = DIDDelete(account=wallet.address)
`,
  },
];

export const didGotcha = {
  title: "Raw strings are not accepted",
  summary:
    "DIDDocument, Data, and URI are hex. A plain URL fails the model check. Each value is also capped at 256 characters of that hex, not 256 bytes of the original text.",
};
