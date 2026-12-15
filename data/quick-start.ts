export const install = {
  javascript: "npm install xrpl",
  python: "pip install xrpl-py",
};

export const javascriptPayment = `import { Client, xrpToDrops } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();

// Funds a new account. Browser faucet: https://xrpl.org/resources/dev-tools/xrp-faucets
const { wallet } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "Payment",
  Account: wallet.address,
  Amount: xrpToDrops("10"),
  Destination: "rPT1Sjq2YGrBMTttX4GZHjKu9dyfzbpAYe",
});

const result = await client.submitAndWait(prepared, {
  wallet,
  autofill: false,
});

console.log(wallet.address);
console.log(result.result.hash);
const meta = result.result.meta;
if (typeof meta === "string" || meta == null) throw new Error("no metadata");
console.log(meta.TransactionResult);

await client.disconnect();
`;

export const pythonPayment = `from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import Payment
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import xrp_to_drops
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")

# Funds a new account. Browser faucet: https://xrpl.org/resources/dev-tools/xrp-faucets
wallet = generate_faucet_wallet(client)

payment = Payment(
    account=wallet.address,
    amount=xrp_to_drops(10),
    destination="rPT1Sjq2YGrBMTttX4GZHjKu9dyfzbpAYe",
)

prepared = autofill(payment, client)
response = submit_and_wait(prepared, client, wallet, autofill=False)

print(wallet.address)
print(response.result["hash"])
print(response.result["meta"]["TransactionResult"])
`;

export const steps = [
  {
    n: "01",
    title: "Install the SDK",
    body: "JavaScript uses xrpl.js v5.3.0. Python uses xrpl-py v5.2.0. Java (xrpl4j v3.3.0) and every other library are on the SDK table.",
  },
  {
    n: "02",
    title: "Fund a wallet from the testnet faucet",
    body: "xrpl.js Client.fundWallet and xrpl-py generate_faucet_wallet fund a new testnet account. To fund an existing address in the browser, use https://xrpl.org/resources/dev-tools/xrp-faucets (Testnet and Devnet).",
  },
  {
    n: "03",
    title: "Send the first payment",
    body: "Autofill fee, sequence, and last ledger sequence, then submit and wait for validation. Amounts are drops. xrpToDrops / xrp_to_drops convert whole XRP without floating-point multiplication.",
  },
] as const;
