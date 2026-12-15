export const oracleSteps = [
  {
    id: "set",
    title: "OracleSet",
    description:
      "The sender must be the owner. OracleDocumentID identifies this oracle on that account. Provider, URI, and AssetClass are hex. Provider and AssetClass are required when the Oracle ledger entry is created and optional on later updates. LastUpdateTime is Unix time, and it must be at least 946684800 (2000-01-01 UTC). PriceDataSeries holds 1 to 10 pairs. AssetPrice and Scale are both set or both omitted. Scale is 0 through 10. A price of 0.5 at scale 6 is the integer 500000. More than five price objects costs a second owner reserve. PriceOracle and fixPriceOracleOrder are enabled on mainnet.",
    javascript: `import { Client, convertStringToHex } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "OracleSet",
  Account: wallet.address,
  OracleDocumentID: 1,
  Provider: convertStringToHex("hub"),
  AssetClass: convertStringToHex("currency"),
  LastUpdateTime: Math.floor(Date.now() / 1000),
  PriceDataSeries: [
    {
      PriceData: {
        BaseAsset: "XRP",
        QuoteAsset: "USD",
        AssetPrice: 500000,
        Scale: 6,
      },
    },
  ],
});
await client.submitAndWait(prepared, { wallet, autofill: false });
await client.disconnect();
`,
    python: `import time
from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import OracleSet
from xrpl.models.transactions.oracle_set import PriceData
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import str_to_hex
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)
oracle = OracleSet(
    account=wallet.address,
    oracle_document_id=1,
    provider=str_to_hex("hub"),
    asset_class=str_to_hex("currency"),
    last_update_time=int(time.time()),
    price_data_series=[
        PriceData(base_asset="XRP", quote_asset="USD", asset_price=500000, scale=6),
    ],
)
submit_and_wait(autofill(oracle, client), client, wallet, autofill=False)
`,
  },
  {
    id: "read",
    title: "get_aggregate_price",
    description:
      "The command is get_aggregate_price. base_asset and quote_asset match the PriceData strings, not hex. oracles is a list of account plus oracle_document_id. trim, from 1 to 25, asks for a trimmed mean as well as the mean, median, and standard deviation. Anyone can read. Only the owner can write.",
    javascript: `const price = await client.request({
  command: "get_aggregate_price",
  base_asset: "XRP",
  quote_asset: "USD",
  oracles: [{ account: wallet.address, oracle_document_id: 1 }],
  trim: 10,
});
console.log(price.result.median);
`,
    python: `from xrpl.models.requests import GetAggregatePrice
from xrpl.models.requests.ledger_entry import Oracle

price = client.request(
    GetAggregatePrice(
        base_asset="XRP",
        quote_asset="USD",
        oracles=[Oracle(account=wallet.address, oracle_document_id=1)],
        trim=10,
    )
)
print(price.result["median"])
`,
  },
  {
    id: "delete",
    title: "OracleDelete",
    description:
      "The same account deletes the entry by OracleDocumentID. There are no other fields. Another account cannot delete it.",
    javascript: `const tx = {
  TransactionType: "OracleDelete",
  Account: wallet.address,
  OracleDocumentID: 1,
};
`,
    python: `from xrpl.models.transactions import OracleDelete

delete_oracle = OracleDelete(account=wallet.address, oracle_document_id=1)
`,
  },
];
