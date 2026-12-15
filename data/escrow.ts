export const escrowSteps = [
  {
    id: "escrow-create-time",
    title: "EscrowCreate, time-based",
    description:
      "A time lock sets FinishAfter, CancelAfter, or both, as seconds since the Ripple epoch (2000-01-01 UTC), not Unix time. Use isoTimeToRippleTime / datetime_to_ripple_time. The escrow can be finished only after FinishAfter and cancelled only after CancelAfter. Amount is drops when the locked asset is XRP.",
    javascript: `import { Client, isoTimeToRippleTime, xrpToDrops } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();

const finishAfter = isoTimeToRippleTime(new Date(Date.now() + 60_000).toISOString());
const cancelAfter = isoTimeToRippleTime(new Date(Date.now() + 3600_000).toISOString());

const prepared = await client.autofill({
  TransactionType: "EscrowCreate",
  Account: wallet.address,
  Destination: destination,
  Amount: xrpToDrops("10"),
  FinishAfter: finishAfter,
  CancelAfter: cancelAfter,
});
const result = await client.submitAndWait(prepared, { wallet, autofill: false });
const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
await client.disconnect();
`,
    python: `from datetime import datetime, timedelta, timezone
from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import EscrowCreate
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import datetime_to_ripple_time, xrp_to_drops
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)
now = datetime.now(timezone.utc)

create = EscrowCreate(
    account=wallet.address,
    destination=destination,
    amount=xrp_to_drops(10),
    finish_after=datetime_to_ripple_time(now + timedelta(minutes=1)),
    cancel_after=datetime_to_ripple_time(now + timedelta(hours=1)),
)
response = submit_and_wait(autofill(create, client), client, wallet, autofill=False)
print(response.result["meta"]["TransactionResult"])
`,
  },
  {
    id: "escrow-condition",
    title: "EscrowCreate, crypto-condition",
    description:
      "Condition is the hex of a crypto-condition (PREIMAGE-SHA-256 is the usual type). FinishAfter is optional on a condition escrow. Do not paste a guessed condition: it has to match the fulfillment you will reveal in EscrowFinish. The fulfillment is not stored on the Escrow object.",
    javascript: `import { xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "EscrowCreate",
  Account: wallet.address,
  Destination: destination,
  Amount: xrpToDrops("10"),
  Condition: conditionHex,
  CancelAfter: cancelAfter,
};
`,
    python: `from xrpl.models.transactions import EscrowCreate
from xrpl.utils import xrp_to_drops

create = EscrowCreate(
    account=wallet.address,
    destination=destination,
    amount=xrp_to_drops(10),
    condition=condition_hex,
    cancel_after=cancel_after,
)
`,
  },
  {
    id: "escrow-finish",
    title: "EscrowFinish",
    description:
      "Owner is the account that created the escrow, not the destination. OfferSequence is the Sequence of that EscrowCreate. If the escrow has a Condition, both Condition and Fulfillment are required and must match. Anyone can finish an escrow that has no condition, once FinishAfter has passed.",
    javascript: `const tx = {
  TransactionType: "EscrowFinish",
  Account: finisher.address,
  Owner: escrowOwner,
  OfferSequence: escrowSequence,
  Condition: conditionHex,
  Fulfillment: fulfillmentHex,
};
`,
    python: `from xrpl.models.transactions import EscrowFinish

finish = EscrowFinish(
    account=finisher.address,
    owner=escrow_owner,
    offer_sequence=escrow_sequence,
    condition=condition_hex,
    fulfillment=fulfillment_hex,
)
`,
  },
  {
    id: "escrow-cancel",
    title: "EscrowCancel",
    description:
      "Cancel is allowed only after CancelAfter. It returns the locked XRP to the creator. Owner and OfferSequence identify the escrow the same way EscrowFinish does. A condition is not required to cancel.",
    javascript: `const tx = {
  TransactionType: "EscrowCancel",
  Account: wallet.address,
  Owner: escrowOwner,
  OfferSequence: escrowSequence,
};
`,
    python: `from xrpl.models.transactions import EscrowCancel

cancel = EscrowCancel(
    account=wallet.address,
    owner=escrow_owner,
    offer_sequence=escrow_sequence,
)
`,
  },
  {
    id: "channel-create",
    title: "PaymentChannelCreate",
    description:
      "Amount is the XRP, in drops, locked in the channel. SettleDelay is how many seconds the channel must stay open after the sender requests to close it. PublicKey is the key that will sign claims. It does not have to be the destination's master key. CancelAfter is optional and uses Ripple time.",
    javascript: `import { xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "PaymentChannelCreate",
  Account: sender.address,
  Destination: destination.address,
  Amount: xrpToDrops("20"),
  SettleDelay: 86400,
  PublicKey: destination.publicKey,
};
`,
    python: `from xrpl.models.transactions import PaymentChannelCreate
from xrpl.utils import xrp_to_drops

create = PaymentChannelCreate(
    account=sender.address,
    destination=destination.address,
    amount=xrp_to_drops(20),
    settle_delay=86400,
    public_key=destination.public_key,
)
`,
  },
  {
    id: "channel-fund",
    title: "PaymentChannelFund",
    description:
      "Only the channel source can add XRP. Channel is the PayChannel ledger index. Amount is drops to add. Expiration, if set, is Ripple time and can only move forward.",
    javascript: `import { xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "PaymentChannelFund",
  Account: sender.address,
  Channel: channelId,
  Amount: xrpToDrops("5"),
};
`,
    python: `from xrpl.models.transactions import PaymentChannelFund
from xrpl.utils import xrp_to_drops

fund = PaymentChannelFund(
    account=sender.address,
    channel=channel_id,
    amount=xrp_to_drops(5),
)
`,
  },
  {
    id: "channel-claim",
    title: "PaymentChannelClaim",
    description:
      "Balance is the cumulative drops the sender authorizes, not a new increment. Amount is what to pay out to the destination in this transaction. The signature covers the channel id and that balance. xrpl.js authorizeChannel signs locally and returns the signature string. Do not send a seed to the channel_authorize admin RPC. xrpl-py 5.2.0 has no local claim signer; produce the signature off the server and pass it in.",
    javascript: `import { authorizeChannel, xrpToDrops } from "xrpl";

const balance = xrpToDrops("8");
const signature = authorizeChannel(destination, channelId, balance);

const tx = {
  TransactionType: "PaymentChannelClaim",
  Account: destination.address,
  Channel: channelId,
  Balance: balance,
  Amount: xrpToDrops("8"),
  Signature: signature,
  PublicKey: destination.publicKey,
};
`,
    python: `from xrpl.models.transactions import PaymentChannelClaim
from xrpl.utils import xrp_to_drops

# claim_signature is produced locally for this channel and balance.
# Do not put the seed in a channel_authorize request.
claim = PaymentChannelClaim(
    account=destination.address,
    channel=channel_id,
    balance=xrp_to_drops(8),
    amount=xrp_to_drops(8),
    signature=claim_signature,
    public_key=destination.public_key,
)
`,
  },
  {
    id: "check-create",
    title: "CheckCreate",
    description:
      "A check is a promise the sender can cash later, up to SendMax. SendMax may be XRP drops or an issued amount. Expiration is Ripple time. DestinationTag is optional and is the same idea as on a Payment.",
    javascript: `import { xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "CheckCreate",
  Account: sender.address,
  Destination: destination,
  SendMax: xrpToDrops("15"),
};
`,
    python: `from xrpl.models.transactions import CheckCreate
from xrpl.utils import xrp_to_drops

check = CheckCreate(
    account=sender.address,
    destination=destination,
    send_max=xrp_to_drops(15),
)
`,
  },
  {
    id: "check-cash",
    title: "CheckCash",
    description:
      "The destination cashes the check. Set Amount for an exact value, or DeliverMin for a minimum. Do not set both. The amount cannot exceed SendMax. CheckID is the Check ledger entry's index.",
    javascript: `import { xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "CheckCash",
  Account: destination.address,
  CheckID: checkId,
  Amount: xrpToDrops("10"),
};
`,
    python: `from xrpl.models.transactions import CheckCash
from xrpl.utils import xrp_to_drops

cash = CheckCash(
    account=destination.address,
    check_id=check_id,
    amount=xrp_to_drops(10),
)
`,
  },
  {
    id: "check-cancel",
    title: "CheckCancel",
    description:
      "The sender can cancel a check they created. The destination can cancel it only after Expiration. CheckCancel needs only CheckID.",
    javascript: `const tx = {
  TransactionType: "CheckCancel",
  Account: sender.address,
  CheckID: checkId,
};
`,
    python: `from xrpl.models.transactions import CheckCancel

cancel = CheckCancel(
    account=sender.address,
    check_id=check_id,
)
`,
  },
];
