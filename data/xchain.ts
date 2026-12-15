export const xchainSteps = [
  {
    id: "bridge",
    title: "XChainCreateBridge",
    description:
      "Creates the Bridge ledger entry on the chain you submit to. The door accounts and assets are the XChainBridge object: LockingChainDoor, LockingChainIssue, IssuingChainDoor, IssuingChainIssue. SignatureReward is drops, split among witness signatures. MinAccountCreateAmount is only for an XRP-XRP bridge. On an XRP-XRP bridge the issuing door must be that chain's genesis account. For an issued currency, the issuing-chain issuer must be the issuing door.",
    javascript: `const bridge = {
  LockingChainDoor: lockingDoor,
  LockingChainIssue: { currency: "XRP" },
  IssuingChainDoor: issuingDoor,
  IssuingChainIssue: { currency: "XRP" },
};

const tx = {
  TransactionType: "XChainCreateBridge",
  Account: lockingDoor,
  XChainBridge: bridge,
  SignatureReward: "100",
  MinAccountCreateAmount: "1000000",
};
`,
    python: `from xrpl.models.currencies import XRP
from xrpl.models.transactions import XChainCreateBridge
from xrpl.models.xchain_bridge import XChainBridge

bridge = XChainBridge(
    locking_chain_door=locking_door,
    locking_chain_issue=XRP(),
    issuing_chain_door=issuing_door,
    issuing_chain_issue=XRP(),
)
create = XChainCreateBridge(
    account=locking_door,
    xchain_bridge=bridge,
    signature_reward="100",
    min_account_create_amount="1000000",
)
`,
  },
  {
    id: "claim-id",
    title: "XChainCreateClaimID",
    description:
      "Run this on the destination chain before any value moves. OtherChainSource is the account that must send the matching XChainCommit on the source chain. SignatureReward must match the bridge. A wrong claim id in the later commit loses the funds.",
    javascript: `const tx = {
  TransactionType: "XChainCreateClaimID",
  Account: destination,
  XChainBridge: bridge,
  SignatureReward: "100",
  OtherChainSource: source,
};
`,
    python: `from xrpl.models.transactions import XChainCreateClaimID

claim_id = XChainCreateClaimID(
    account=destination,
    xchain_bridge=bridge,
    signature_reward="100",
    other_chain_source=source,
)
`,
  },
  {
    id: "commit",
    title: "XChainCommit",
    description:
      "On the locking chain this locks the asset at the door so the issuing chain can mint a wrapped balance. On the issuing chain the same transaction burns the wrapped asset so the locking chain can unlock the original. Amount must be the issue of the chain you are on. OtherChainDestination is who should receive the funds. If you omit it, the account that created the claim id has to claim them.",
    javascript: `import { xrpToDrops } from "xrpl";

const tx = {
  TransactionType: "XChainCommit",
  Account: source,
  XChainBridge: bridge,
  XChainClaimID: claimId,
  Amount: xrpToDrops("1"),
  OtherChainDestination: destination,
};
`,
    python: `from xrpl.models.transactions import XChainCommit
from xrpl.utils import xrp_to_drops

commit = XChainCommit(
    account=source,
    xchain_bridge=bridge,
    xchain_claim_id=claim_id,
    amount=xrp_to_drops(1),
    other_chain_destination=destination,
)
`,
  },
  {
    id: "attest",
    title: "XChainAddClaimAttestation",
    description:
      "A witness on the door account's signer list attests to the commit. PublicKey, Signature, OtherChainSource, Amount, AttestationRewardAccount, AttestationSignerAccount, WasLockingChainSend (0 or 1), and XChainClaimID are required. This is the witness's transaction, not the user's.",
    javascript: `const tx = {
  TransactionType: "XChainAddClaimAttestation",
  Account: witness.address,
  XChainBridge: bridge,
  PublicKey: witness.publicKey,
  Signature: attestationSignature,
  OtherChainSource: source,
  Amount: "1000000",
  AttestationRewardAccount: witness.address,
  AttestationSignerAccount: witness.address,
  WasLockingChainSend: 1,
  XChainClaimID: claimId,
  Destination: destination,
};
`,
    python: `from xrpl.models.transactions import XChainAddClaimAttestation

attest = XChainAddClaimAttestation(
    account=witness.address,
    xchain_bridge=bridge,
    public_key=witness.public_key,
    signature=attestation_signature,
    other_chain_source=source,
    amount="1000000",
    attestation_reward_account=witness.address,
    attestation_signer_account=witness.address,
    was_locking_chain_send=1,
    xchain_claim_id=claim_id,
    destination=destination,
)
`,
  },
  {
    id: "claim",
    title: "XChainClaim",
    description:
      "Completes the transfer on the destination chain. Amount must match the attested amount and must be the locking issue or the issuing issue. Destination must already exist. If it does not, the claim id and the collected signatures stay, and the claim can be retried with another destination.",
    javascript: `const tx = {
  TransactionType: "XChainClaim",
  Account: destination,
  XChainBridge: bridge,
  XChainClaimID: claimId,
  Destination: destination,
  Amount: "1000000",
};
`,
    python: `from xrpl.models.transactions import XChainClaim

claim = XChainClaim(
    account=destination,
    xchain_bridge=bridge,
    xchain_claim_id=claim_id,
    destination=destination,
    amount="1000000",
)
`,
  },
];
