export const offerFlags = [
  { name: "tfPassive", value: "0x00010000", meaning: "Do not take offers at the same exchange rate. The remainder still rests on the book." },
  { name: "tfImmediateOrCancel", value: "0x00020000", meaning: "Trade what you can right now and never create an Offer object. If nothing trades, the result is tecKILLED. ImmediateOfferKilled is enabled." },
  { name: "tfFillOrKill", value: "0x00040000", meaning: "Fill the entire TakerPays amount or kill the offer. A kill is tecKILLED, not tesSUCCESS." },
  { name: "tfSell", value: "0x00080000", meaning: "Spend the entire TakerGets amount, even if that returns more than TakerPays." },
  { name: "tfHybrid", value: "0x00100000", meaning: "Hybrid offer. It cannot be set unless DomainID is also set." },
];

export const offerSteps = [
  {
    id: "sell",
    title: "Limit sell",
    description:
      "TakerGets is what you give. TakerPays is what you want for the whole amount. Selling 10 XRP for 5 USD means TakerGets is 10 XRP in drops and TakerPays is 5 USD. If the book cannot fill it, the rest becomes an Offer. You must already hold the issued currency you put in TakerGets, or the result is tecUNFUNDED_OFFER.",
    javascript: `import { Client, xrpToDrops } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "OfferCreate",
  Account: wallet.address,
  TakerGets: xrpToDrops("10"),
  TakerPays: { currency: "USD", issuer: usdIssuer, value: "5" },
});
const placed = await client.submitAndWait(prepared, { wallet, autofill: false });
const meta = placed.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.amounts import IssuedCurrencyAmount
from xrpl.models.transactions import OfferCreate
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import xrp_to_drops
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)
offer = OfferCreate(
    account=wallet.address,
    taker_gets=xrp_to_drops(10),
    taker_pays=IssuedCurrencyAmount(currency="USD", issuer=usd_issuer, value="5"),
)
placed = submit_and_wait(autofill(offer, client), client, wallet, autofill=False)
print(placed.result["meta"]["TransactionResult"])
`,
  },
  {
    id: "buy",
    title: "Limit buy",
    description:
      "The other side of the book is the same transaction with the assets swapped. To buy XRP with USD you already hold, TakerGets is the USD and TakerPays is the XRP. That still requires a trust line and a balance of that USD.",
    javascript: `import { xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "OfferCreate",
  Account: wallet.address,
  TakerGets: { currency: "USD", issuer: usdIssuer, value: "5" },
  TakerPays: xrpToDrops("10"),
};
`,
    python: `from xrpl.models.amounts import IssuedCurrencyAmount
from xrpl.models.transactions import OfferCreate
from xrpl.utils import xrp_to_drops

offer = OfferCreate(
    account=wallet.address,
    taker_gets=IssuedCurrencyAmount(currency="USD", issuer=usd_issuer, value="5"),
    taker_pays=xrp_to_drops(10),
)
`,
  },
  {
    id: "status",
    title: "Check the offer",
    description:
      "account_offers lists the offers still open for the account. Each one has seq, the sequence of the OfferCreate that made it. book_offers lists one side of the book. taker_gets and taker_pays there are currencies, not amounts. A partial fill leaves a smaller Offer. An immediate-or-cancel or fill-or-kill that does not rest on the book will be absent.",
    javascript: `const mine = await client.request({
  command: "account_offers",
  account: wallet.address,
  ledger_index: "validated",
});
console.log(mine.result.offers);

const book = await client.request({
  command: "book_offers",
  taker_gets: { currency: "XRP" },
  taker_pays: { currency: "USD", issuer: usdIssuer },
  ledger_index: "validated",
});
console.log(book.result.offers);
`,
    python: `from xrpl.models.currencies import IssuedCurrency, XRP
from xrpl.models.requests import AccountOffers, BookOffers

mine = client.request(
    AccountOffers(account=wallet.address, ledger_index="validated")
)
print(mine.result["offers"])
book = client.request(
    BookOffers(
        taker_gets=XRP(),
        taker_pays=IssuedCurrency(currency="USD", issuer=usd_issuer),
        ledger_index="validated",
    )
)
print(book.result["offers"])
`,
  },
  {
    id: "cancel",
    title: "OfferCancel",
    description:
      "OfferSequence is the seq from account_offers, which is the sequence of the OfferCreate (or the ticket number, if it was placed with a ticket). Canceling an offer that is already gone is not an error.",
    javascript: `const tx = {
  TransactionType: "OfferCancel",
  Account: wallet.address,
  OfferSequence: offerSeq,
};
`,
    python: `from xrpl.models.transactions import OfferCancel

cancel = OfferCancel(account=wallet.address, offer_sequence=offer_seq)
`,
  },
];

export const killed = {
  summary:
    "tfImmediateOrCancel never leaves an Offer in the ledger. tfFillOrKill does nothing unless the whole TakerPays amount is available. ImmediateOfferKilled is enabled, so either flag failing to trade returns tecKILLED. Do not treat that as tesSUCCESS.",
  wrong: `const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
const code = meta.TransactionResult;
if (code === "tesSUCCESS") {
  // An IOC or FOK that trades nothing is tecKILLED, not this.
}`,
  right: `const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
const code = meta.TransactionResult;
if (code === "tecKILLED") {
  // In the ledger, fee charged, no offer left behind.
}`,
};
