import type { Snippet } from "./types";

export const accountFlags = [
  { name: "asfRequireDest", value: 1, meaning: "Incoming payments must include a destination tag. Missing tag is tecDST_TAG_NEEDED." },
  { name: "asfRequireAuth", value: 2, meaning: "Holders need authorization before they can hold this account's issued currencies. Can be enabled only when the account has no trust lines." },
  { name: "asfDisallowXRP", value: 3, meaning: "Advisory flag telling clients not to send XRP here. The ledger does not enforce it." },
  { name: "asfDisableMaster", value: 4, meaning: "Master key can never sign again. Irreversible. Requires a regular key or a signer list first." },
  { name: "asfAccountTxnID", value: 5, meaning: "Require AccountTxnID, binding each transaction to the previous one." },
  { name: "asfNoFreeze", value: 6, meaning: "Permanently give up the ability to freeze trust lines or set a global freeze." },
  { name: "asfGlobalFreeze", value: 7, meaning: "Freeze all issued currencies of this account." },
  { name: "asfDefaultRipple", value: 8, meaning: "New trust lines allow rippling by default." },
  { name: "asfDepositAuth", value: 9, meaning: "Reject payments from accounts that are not preauthorized." },
  { name: "asfAuthorizedNFTokenMinter", value: 10, meaning: "Allow NFTokenMinter to mint and burn on this account's behalf. The minter field must be set in the same AccountSet." },
];

export const accountSteps = [
  {
    id: "signer-list",
    title: "SignerListSet",
    description:
      "An account has at most one SignerList. SignerQuorum is the weight required to approve a transaction. Each SignerEntry has Account and SignerWeight. The submitting account cannot be one of its own entries. One to 32 entries. Quorum cannot exceed the sum of the weights. To delete the list, set SignerQuorum to 0 and omit SignerEntries.",
    javascript: `import { Client } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();
const { wallet: signerA } = await client.fundWallet();
const { wallet: signerB } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "SignerListSet",
  Account: wallet.address,
  SignerQuorum: 2,
  SignerEntries: [
    { SignerEntry: { Account: signerA.address, SignerWeight: 1 } },
    { SignerEntry: { Account: signerB.address, SignerWeight: 1 } },
  ],
});
await client.submitAndWait(prepared, { wallet, autofill: false });
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import SignerEntry, SignerListSet
from xrpl.transaction import autofill, submit_and_wait
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)
signer_a = generate_faucet_wallet(client)
signer_b = generate_faucet_wallet(client)

signer_list = SignerListSet(
    account=wallet.address,
    signer_quorum=2,
    signer_entries=[
        SignerEntry(account=signer_a.address, signer_weight=1),
        SignerEntry(account=signer_b.address, signer_weight=1),
    ],
)
submit_and_wait(autofill(signer_list, client), client, wallet, autofill=False)
`,
  },
  {
    id: "multisign",
    title: "Multi-signed submission",
    description:
      "The transaction Account is the multisig account. Each signer signs with their own key and multisign set. They do not put the multisig address in masterAddress. Pass the signer count to autofill so the fee covers every signature. xrpl.js multisign() takes the signed blobs and returns one signed blob. xrpl-py multisign() takes the prepared transaction plus the signed copies, then submit() sends the combined transaction. submit_multisigned is the RPC name.",
    javascript: `import { multisign, xrpToDrops } from "xrpl";

const prepared = await client.autofill({
  TransactionType: "Payment",
  Account: wallet.address,
  Destination: destination,
  Amount: xrpToDrops("1"),
}, 2);
const signedA = signerA.sign(prepared, true);
const signedB = signerB.sign(prepared, true);
const blob = multisign([signedA.tx_blob, signedB.tx_blob]);
const result = await client.submitAndWait(blob);
const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
`,
    python: `from xrpl.models.transactions import Payment
from xrpl.transaction import autofill, multisign, sign, submit
from xrpl.utils import xrp_to_drops

payment = Payment(
    account=wallet.address,
    destination=destination,
    amount=xrp_to_drops(1),
)
prepared = autofill(payment, client, 2)
signed = [
    sign(prepared, signer_a, multisign=True),
    sign(prepared, signer_b, multisign=True),
]
combined = multisign(prepared, signed)
submit(combined, client)
`,
  },
  {
    id: "regular-key",
    title: "SetRegularKey",
    description:
      "RegularKey is the classic address of a second key pair. Omit it to remove the regular key. The master key still works until asfDisableMaster. To sign for the original account with the regular key, construct the wallet with masterAddress / master_address set to that account. Without that, you sign for a different account.",
    javascript: `import { Wallet } from "xrpl";

const regular = Wallet.generate();
const signer = new Wallet(regular.publicKey, regular.privateKey, {
  masterAddress: wallet.address,
});

const prepared = await client.autofill({
  TransactionType: "SetRegularKey",
  Account: wallet.address,
  RegularKey: regular.address,
});
await client.submitAndWait(prepared, { wallet, autofill: false });
`,
    python: `from xrpl.models.transactions import SetRegularKey
from xrpl.transaction import autofill, submit_and_wait
from xrpl.wallet import Wallet

regular = Wallet.create()
submit_and_wait(
    autofill(
        SetRegularKey(account=wallet.address, regular_key=regular.address),
        client,
    ),
    client,
    wallet,
    autofill=False,
)
signer = Wallet(
    regular.public_key,
    regular.private_key,
    master_address=wallet.address,
    seed=regular.seed,
)
`,
  },
];

export const blackhole: { summary: string; wrong: Snippet[]; right: Snippet[] } = {
  summary:
    "asfDisableMaster is permanent. If the account has no signer list and no regular key that you can still use, the funds are inaccessible forever. Set and prove the replacement first. Then sign the AccountSet with that replacement. The master key can sign the disable too, which is how people lock themselves out: the disable succeeds and the regular key was never tested.",
  wrong: [
    {
      lang: "javascript",
      label: "xrpl.js",
      code: `import { AccountSetAsfFlags } from "xrpl";

await client.submitAndWait(await client.autofill({
  TransactionType: "AccountSet",
  Account: wallet.address,
  SetFlag: AccountSetAsfFlags.asfDisableMaster,
}), { wallet, autofill: false });`,
    },
    {
      lang: "python",
      label: "xrpl-py",
      code: `from xrpl.models.transactions import AccountSet, AccountSetAsfFlag

submit_and_wait(
    autofill(
        AccountSet(
            account=wallet.address,
            set_flag=AccountSetAsfFlag.ASF_DISABLE_MASTER,
        ),
        client,
    ),
    client,
    wallet,
    autofill=False,
)`,
    },
  ],
  right: [
    {
      lang: "javascript",
      label: "xrpl.js",
      code: `import { AccountSetAsfFlags } from "xrpl";

// signer was built with masterAddress: wallet.address, after SetRegularKey.

const prepared = await client.autofill({
  TransactionType: "AccountSet",
  Account: wallet.address,
  SetFlag: AccountSetAsfFlags.asfDisableMaster,
});
await client.submitAndWait(prepared, { wallet: signer, autofill: false });`,
    },
    {
      lang: "python",
      label: "xrpl-py",
      code: `from xrpl.models.transactions import AccountSet, AccountSetAsfFlag

submit_and_wait(
    autofill(
        AccountSet(
            account=wallet.address,
            set_flag=AccountSetAsfFlag.ASF_DISABLE_MASTER,
        ),
        client,
    ),
    client,
    signer,  # master_address is the original account
    autofill=False,
)`,
    },
  ],
};
