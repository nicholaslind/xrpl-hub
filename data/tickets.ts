export const ticketSteps = [
  {
    id: "create",
    title: "TicketCreate",
    description:
      "TicketCreate reserves sequence numbers so later transactions can be submitted out of order. TicketCount is how many to create, and the account cannot end up owning more than 250 tickets. Each ticket consumes owner reserve. TicketBatch is enabled on mainnet. The original Tickets amendment is no longer a separate open feature; TicketCreate is a normal transaction in xrpl.js 5.3.0 and xrpl-py 5.2.0.",
    javascript: `import { Client } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "TicketCreate",
  Account: wallet.address,
  TicketCount: 2,
});
const created = await client.submitAndWait(prepared, { wallet, autofill: false });
const meta = created.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import TicketCreate
from xrpl.transaction import autofill, submit_and_wait
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)
created = submit_and_wait(
    autofill(TicketCreate(account=wallet.address, ticket_count=2), client),
    client,
    wallet,
    autofill=False,
)
print(created.result["meta"]["TransactionResult"])
`,
  },
  {
    id: "use",
    title: "Spend a ticket",
    description:
      "Set TicketSequence to the ticket number and set Sequence to 0. The library rejects a ticket combined with a non-zero sequence or with AccountTxnID. Two payments can then be signed and submitted in either order, because neither is waiting on the account sequence.",
    javascript: `import { xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "Payment",
  Account: wallet.address,
  Destination: destination,
  Amount: xrpToDrops("1"),
  Sequence: 0,
  TicketSequence: ticketNumber,
};
`,
    python: `from xrpl.models.transactions import Payment
from xrpl.utils import xrp_to_drops

payment = Payment(
    account=wallet.address,
    destination=destination,
    amount=xrp_to_drops(1),
    sequence=0,
    ticket_sequence=ticket_number,
)
`,
  },
];
