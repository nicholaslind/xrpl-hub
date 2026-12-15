export const depositSteps = [
  {
    id: "flag",
    title: "Turn on deposit authorization",
    description:
      "AccountSet with asfDepositAuth (SetFlag 9) makes the account reject payments from strangers. DepositAuth is enabled on mainnet. Preauthorization, below, is what lets a chosen sender through.",
    javascript: `import { AccountSetAsfFlags, Client } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "AccountSet",
  Account: wallet.address,
  SetFlag: AccountSetAsfFlags.asfDepositAuth,
});
await client.submitAndWait(prepared, { wallet, autofill: false });
await client.disconnect();
`,
    python: `from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import AccountSet, AccountSetAsfFlag
from xrpl.transaction import autofill, submit_and_wait
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
wallet = generate_faucet_wallet(client)
submit_and_wait(
    autofill(
        AccountSet(account=wallet.address, set_flag=AccountSetAsfFlag.ASF_DEPOSIT_AUTH),
        client,
    ),
    client,
    wallet,
    autofill=False,
)
`,
  },
  {
    id: "authorize",
    title: "Authorize one account",
    description:
      "DepositPreauth with Authorize adds that address. Unauthorize removes it. Set exactly one of Authorize, Unauthorize, AuthorizeCredentials, or UnauthorizeCredentials. DepositPreauth is enabled on mainnet.",
    javascript: `const authorize = {
  TransactionType: "DepositPreauth",
  Account: wallet.address,
  Authorize: sender.address,
};

const unauthorize = {
  TransactionType: "DepositPreauth",
  Account: wallet.address,
  Unauthorize: sender.address,
};
`,
    python: `from xrpl.models.transactions import DepositPreauth

authorize = DepositPreauth(account=wallet.address, authorize=sender.address)
unauthorize = DepositPreauth(account=wallet.address, unauthorize=sender.address)
`,
  },
  {
    id: "credential",
    title: "Authorize a credential",
    description:
      "The Credentials amendment is enabled, and DepositPreauth can name credentials instead of one address. Any account that holds those accepted credentials can pay you. CredentialType is hex. The list cannot be empty, and it cannot be combined with Authorize or Unauthorize.",
    javascript: `import { convertStringToHex } from "xrpl";

const tx = {
  TransactionType: "DepositPreauth",
  Account: wallet.address,
  AuthorizeCredentials: [
    {
      Credential: {
        Issuer: issuer.address,
        CredentialType: convertStringToHex("kyc"),
      },
    },
  ],
};
`,
    python: `from xrpl.models.transactions.deposit_preauth import Credential, DepositPreauth
from xrpl.utils import str_to_hex

preauth = DepositPreauth(
    account=wallet.address,
    authorize_credentials=[
        Credential(issuer=issuer.address, credential_type=str_to_hex("kyc")),
    ],
)
`,
  },
];
