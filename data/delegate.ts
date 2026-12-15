export const delegateSteps = [
  {
    id: "set",
    title: "DelegateSet",
    description:
      "The account grants another account permission to send specific transaction types for it. Authorize is that other account, and it cannot be the same address. Permissions is a list of at most 10 values. AccountSet, SetRegularKey, SignerListSet, DelegateSet, AccountDelete, Batch, and SponsorshipTransfer cannot be delegated. PermissionDelegation was disabled and replaced by PermissionDelegationV1_1, which is enabled on mainnet. fixDelegateV1_1 is not enabled.",
    javascript: `import { Client } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();
const { wallet: delegate } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "DelegateSet",
  Account: wallet.address,
  Authorize: delegate.address,
  Permissions: [{ Permission: { PermissionValue: "Payment" } }],
});
await client.submitAndWait(prepared, { wallet, autofill: false });
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.transactions.delegate_set import DelegateSet, Permission
from xrpl.models.transactions.types import TransactionType
from xrpl.transaction import autofill, submit_and_wait
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)
delegate = generate_faucet_wallet(client)
grant = DelegateSet(
    account=wallet.address,
    authorize=delegate.address,
    permissions=[Permission(permission_value=TransactionType.PAYMENT)],
)
submit_and_wait(autofill(grant, client), client, wallet, autofill=False)
`,
  },
  {
    id: "act",
    title: "The delegate sends a Payment",
    description:
      "Account is the account that granted permission. Delegate is the granted account, and that account's key signs. The delegate wallet is not rebuilt with masterAddress. masterAddress is for a regular key. Here the signer is a different account, named in the Delegate field.",
    javascript: `import { xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "Payment",
  Account: wallet.address,
  Delegate: delegate.address,
  Destination: destination,
  Amount: xrpToDrops("1"),
};

const prepared = await client.autofill(tx);
await client.submitAndWait(prepared, { wallet: delegate, autofill: false });
`,
    python: `from xrpl.models.transactions import Payment
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import xrp_to_drops

payment = Payment(
    account=wallet.address,
    delegate=delegate.address,
    destination=destination,
    amount=xrp_to_drops(1),
)
submit_and_wait(autofill(payment, client), client, delegate, autofill=False)
`,
  },
];
