import type { Snippet } from "./types";

export type NftGotcha = {
  title: string;
  summary: string;
  wrong?: Snippet[];
  right?: Snippet[];
};

export const nftSteps = [
  {
    id: "mint",
    title: "NFTokenMint",
    description:
      "Mint sets NFTokenTaxon (0 if you have no grouping). URI is hex, not a raw string. TransferFee is only valid with tfTransferable and is an integer from 0 to 50000, where 1000 means 1%. The token is stored on an NFTokenPage, not as its own ledger entry. Read the new id from mint metadata with getNFTokenID / get_nftoken_id.",
    javascript: `import { Client, NFTokenMintFlags, convertStringToHex, getNFTokenID } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "NFTokenMint",
  Account: wallet.address,
  NFTokenTaxon: 0,
  Flags: NFTokenMintFlags.tfTransferable | NFTokenMintFlags.tfBurnable,
  TransferFee: 1000,
  URI: convertStringToHex("xrpl-hub-sample"),
});
const result = await client.submitAndWait(prepared, { wallet, autofill: false });
const nftokenID = getNFTokenID(result.result.meta);
console.log(nftokenID);
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import NFTokenMint, NFTokenMintFlag
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import get_nftoken_id, str_to_hex
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)

mint = NFTokenMint(
    account=wallet.address,
    nftoken_taxon=0,
    flags=NFTokenMintFlag.TF_TRANSFERABLE | NFTokenMintFlag.TF_BURNABLE,
    transfer_fee=1000,
    uri=str_to_hex("xrpl-hub-sample"),
)
response = submit_and_wait(autofill(mint, client), client, wallet, autofill=False)
print(get_nftoken_id(response.result["meta"]))
`,
  },
  {
    id: "sell",
    title: "NFTokenCreateOffer (sell)",
    description:
      "A sell offer sets tfSellNFToken and must omit Owner. The signer is the owner. Amount is what the seller wants. Amount can be \"0\" drops only on a sell offer, which gives the token away. Destination limits who may accept.",
    javascript: `import { NFTokenCreateOfferFlags, xrpToDrops } from "xrpl";

const prepared = await client.autofill({
  TransactionType: "NFTokenCreateOffer",
  Account: wallet.address,
  NFTokenID: nftokenID,
  Amount: xrpToDrops("10"),
  Flags: NFTokenCreateOfferFlags.tfSellNFToken,
});
const result = await client.submitAndWait(prepared, { wallet, autofill: false });
const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);
`,
    python: `from xrpl.models.transactions import NFTokenCreateOffer, NFTokenCreateOfferFlag
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import xrp_to_drops

offer = NFTokenCreateOffer(
    account=wallet.address,
    nftoken_id=nftoken_id,
    amount=xrp_to_drops(10),
    flags=NFTokenCreateOfferFlag.TF_SELL_NFTOKEN,
)
response = submit_and_wait(autofill(offer, client), client, wallet, autofill=False)
`,
  },
  {
    id: "buy",
    title: "NFTokenCreateOffer (buy)",
    description:
      "A buy offer omits tfSellNFToken. Owner is required and must be the current holder, not the buyer. Amount is what the buyer will pay.",
    javascript: `import { xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "NFTokenCreateOffer",
  Account: buyer.address,
  NFTokenID: nftokenID,
  Owner: ownerAddress,
  Amount: xrpToDrops("12"),
};
`,
    python: `from xrpl.models.transactions import NFTokenCreateOffer
from xrpl.utils import xrp_to_drops

offer = NFTokenCreateOffer(
    account=buyer.address,
    nftoken_id=nftoken_id,
    owner=owner_address,
    amount=xrp_to_drops(12),
)
`,
  },
  {
    id: "cancel",
    title: "NFTokenCancelOffer",
    description: "Cancel takes NFTokenOffers, an array of offer ledger indexes. One transaction can cancel several of the sender's offers.",
    javascript: `const tx = {
  TransactionType: "NFTokenCancelOffer",
  Account: wallet.address,
  NFTokenOffers: [sellOfferIndex, buyOfferIndex],
};
`,
    python: `from xrpl.models.transactions import NFTokenCancelOffer

cancel = NFTokenCancelOffer(
    account=wallet.address,
    nftoken_offers=[sell_offer_index, buy_offer_index],
)
`,
  },
  {
    id: "accept",
    title: "NFTokenAcceptOffer",
    description:
      "Direct mode sets either NFTokenSellOffer or NFTokenBuyOffer, not both. The offer index is the NFTokenOffer ledger entry's index, not the NFTokenID.",
    javascript: `const tx = {
  TransactionType: "NFTokenAcceptOffer",
  Account: buyer.address,
  NFTokenSellOffer: sellOfferIndex,
};
`,
    python: `from xrpl.models.transactions import NFTokenAcceptOffer

accept = NFTokenAcceptOffer(
    account=buyer.address,
    nftoken_sell_offer=sell_offer_index,
)
`,
  },
  {
    id: "broker",
    title: "Brokered sale",
    description:
      "Brokered mode sets both NFTokenSellOffer and NFTokenBuyOffer. They must be for the same token. NFTokenBrokerFee is what the broker keeps; the seller must still receive at least the sell offer's amount before the issuer's transfer fee. The broker does not have to hold the token or the funds.",
    javascript: `import { xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "NFTokenAcceptOffer",
  Account: broker.address,
  NFTokenSellOffer: sellOfferIndex,
  NFTokenBuyOffer: buyOfferIndex,
  NFTokenBrokerFee: xrpToDrops("1"),
};
`,
    python: `from xrpl.models.transactions import NFTokenAcceptOffer
from xrpl.utils import xrp_to_drops

accept = NFTokenAcceptOffer(
    account=broker.address,
    nftoken_sell_offer=sell_offer_index,
    nftoken_buy_offer=buy_offer_index,
    nftoken_broker_fee=xrp_to_drops(1),
)
`,
  },
  {
    id: "burn",
    title: "NFTokenBurn",
    description:
      "The holder can always burn their token. The issuer, or an account the issuer has authorized as minter, can burn someone else's token only when tfBurnable was set at mint. In that case Owner is the current holder. Burning the last token on a page can delete the NFTokenPage and lower the owner's reserve.",
    javascript: `const tx = {
  TransactionType: "NFTokenBurn",
  Account: issuer.address,
  NFTokenID: nftokenID,
  Owner: holderAddress,
};
`,
    python: `from xrpl.models.transactions import NFTokenBurn

burn = NFTokenBurn(
    account=issuer.address,
    nftoken_id=nftoken_id,
    owner=holder_address,
)
`,
  },
  {
    id: "modify",
    title: "NFTokenModify",
    description:
      "There is no separate metadata transaction. Changing the URI later requires tfMutable on the mint (NFTokenMintFlags.tfMutable / TF_MUTABLE) and then NFTokenModify. The new URI is hex, same as mint. Omit URI to clear it.",
    javascript: `import { convertStringToHex } from "xrpl";

const tx = {
  TransactionType: "NFTokenModify",
  Account: wallet.address,
  NFTokenID: nftokenID,
  URI: convertStringToHex("xrpl-hub-sample-v2"),
};
`,
    python: `from xrpl.models.transactions import NFTokenModify
from xrpl.utils import str_to_hex

modify = NFTokenModify(
    account=wallet.address,
    nftoken_id=nftoken_id,
    uri=str_to_hex("xrpl-hub-sample-v2"),
)
`,
  },
];

export const nftFlags = [
  { name: "tfBurnable", value: "0x00000001", meaning: "Issuer (or authorized minter) can burn the token even when they do not hold it. Pass Owner on that burn." },
  { name: "tfOnlyXRP", value: "0x00000002", meaning: "The token may only be offered or sold for XRP." },
  { name: "tfTrustLine", value: "0x00000004", meaning: "Mint flag for an automatic trust line. It is not a substitute for a TrustSet when you are paying an issued currency." },
  { name: "tfTransferable", value: "0x00000008", meaning: "The token can be transferred. Required if TransferFee is set. TransferFee is 0–50000, in increments of 0.001% up to 50%." },
  { name: "tfMutable", value: "0x00000010", meaning: "URI can be changed later with NFTokenModify." },
];

export const nftGotchas: NftGotcha[] = [
  {
    title: "URI is hex",
    summary:
      "NFTokenMint, NFTokenModify, and the NFToken object store URI as hex. A raw URL string fails encoding. The ledger does not check that the decoded text is a URL. convertStringToHex / str_to_hex are the library helpers.",
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `const fields = {
  URI: "https://example.com/nft.json",
};`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `uri="https://example.com/nft.json",`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `import { convertStringToHex } from "xrpl";

const fields = {
  URI: convertStringToHex("xrpl-hub-sample"),
};`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `from xrpl.utils import str_to_hex

uri=str_to_hex("xrpl-hub-sample"),`,
      },
    ],
  },
  {
    title: "Sell offers omit Owner. Buy offers require it.",
    summary:
      "On a sell offer the owner is the Account, so Owner must be absent and tfSellNFToken must be set. On a buy offer Owner must be the current holder and the sell flag must be absent. An offer to buy a token you already hold is rejected.",
    wrong: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `// Sell offer that also sets Owner.
const offer = {
  TransactionType: "NFTokenCreateOffer",
  Account: wallet.address,
  NFTokenID: nftokenID,
  Owner: wallet.address,
  Amount: xrpToDrops("10"),
  Flags: NFTokenCreateOfferFlags.tfSellNFToken,
};`,
      },
    ],
    right: [
      {
        lang: "javascript",
        label: "xrpl.js · sell",
        code: `const offer = {
  TransactionType: "NFTokenCreateOffer",
  Account: wallet.address,
  NFTokenID: nftokenID,
  Amount: xrpToDrops("10"),
  Flags: NFTokenCreateOfferFlags.tfSellNFToken,
};`,
      },
      {
        lang: "javascript",
        label: "xrpl.js · buy",
        code: `const offer = {
  TransactionType: "NFTokenCreateOffer",
  Account: buyer.address,
  NFTokenID: nftokenID,
  Owner: ownerAddress,
  Amount: xrpToDrops("12"),
};`,
      },
    ],
  },
  {
    title: "Transfer fee and burnable are mint-time flags",
    summary:
      "TransferFee without tfTransferable does not match the mint rules: the fee field must not be present unless the token is transferable. tfBurnable is what lets the issuer burn a token they do not hold, and that burn must name Owner. Neither flag can be added later. tfMutable is what allows NFTokenModify.",
    right: [
      {
        lang: "javascript",
        label: "xrpl.js",
        code: `const mint = {
  Flags: NFTokenMintFlags.tfTransferable | NFTokenMintFlags.tfBurnable,
  TransferFee: 1000,
};`,
      },
      {
        lang: "python",
        label: "xrpl-py",
        code: `flags=NFTokenMintFlag.TF_TRANSFERABLE | NFTokenMintFlag.TF_BURNABLE,
transfer_fee=1000,`,
      },
    ],
  },
];
