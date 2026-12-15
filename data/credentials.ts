export const credentialSteps = [
  {
    id: "issue",
    title: "CredentialCreate",
    description:
      "The issuer sends CredentialCreate. Subject is the account the credential is about. CredentialType is hex, at most 128 characters. URI, if set, is also hex and at most 256 characters. Expiration is Ripple time. The credential is not valid until the subject accepts it. The Credentials amendment is enabled on mainnet.",
    javascript: `import { Client, convertStringToHex, isoTimeToRippleTime } from "xrpl";

const client = new Client("wss://s.altnet.rippletest.net:51233");
await client.connect();
const { wallet: issuer } = await client.fundWallet();
const { wallet: subject } = await client.fundWallet();

const prepared = await client.autofill({
  TransactionType: "CredentialCreate",
  Account: issuer.address,
  Subject: subject.address,
  CredentialType: convertStringToHex("kyc"),
  Expiration: isoTimeToRippleTime(new Date(Date.now() + 86_400_000).toISOString()),
  URI: convertStringToHex("xrpl-hub-credential"),
});
await client.submitAndWait(prepared, { wallet: issuer, autofill: false });
await client.disconnect();
`,
    python: `from datetime import datetime, timedelta, timezone
from xrpl.clients import JsonRpcClient
from xrpl.models.transactions import CredentialCreate
from xrpl.transaction import autofill, submit_and_wait
from xrpl.utils import datetime_to_ripple_time, str_to_hex
from xrpl.wallet import generate_faucet_wallet

client = JsonRpcClient("https://s.altnet.rippletest.net:51234")
issuer = generate_faucet_wallet(client)
subject = generate_faucet_wallet(client)
created = CredentialCreate(
    account=issuer.address,
    subject=subject.address,
    credential_type=str_to_hex("kyc"),
    expiration=datetime_to_ripple_time(datetime.now(timezone.utc) + timedelta(days=1)),
    uri=str_to_hex("xrpl-hub-credential"),
)
submit_and_wait(autofill(created, client), client, issuer, autofill=False)
`,
  },
  {
    id: "accept",
    title: "CredentialAccept",
    description:
      "The subject accepts. Account is the subject. Issuer and CredentialType must match the credential that was created. Until this transaction validates, the credential is not treated as accepted.",
    javascript: `import { convertStringToHex } from "xrpl";

const tx = {
  TransactionType: "CredentialAccept",
  Account: subject.address,
  Issuer: issuer.address,
  CredentialType: convertStringToHex("kyc"),
};
`,
    python: `from xrpl.models.transactions import CredentialAccept
from xrpl.utils import str_to_hex

accept = CredentialAccept(
    account=subject.address,
    issuer=issuer.address,
    credential_type=str_to_hex("kyc"),
)
`,
  },
  {
    id: "delete",
    title: "CredentialDelete",
    description:
      "Either the subject or the issuer can delete it. If Account is the subject, set Issuer. If Account is the issuer, set Subject. The model rejects a delete that names neither. CredentialType is the same hex value.",
    javascript: `import { convertStringToHex } from "xrpl";

const tx = {
  TransactionType: "CredentialDelete",
  Account: subject.address,
  Issuer: issuer.address,
  CredentialType: convertStringToHex("kyc"),
};
`,
    python: `from xrpl.models.transactions import CredentialDelete
from xrpl.utils import str_to_hex

delete_credential = CredentialDelete(
    account=subject.address,
    issuer=issuer.address,
    credential_type=str_to_hex("kyc"),
)
`,
  },
];
