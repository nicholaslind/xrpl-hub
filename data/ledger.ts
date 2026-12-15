export type LedgerEntry = {
  type: string;
  fields: string;
  meaning: string;
  note?: string;
};

export type LedgerGroup = {
  title: string;
  entries: LedgerEntry[];
};

export const ledgerGroups: LedgerGroup[] = [
  {
    title: "Accounts and trust",
    entries: [
      {
        type: "AccountRoot",
        fields: "Account, Balance, Sequence, OwnerCount, Flags, RegularKey",
        meaning: "One per funded account. Balance is drops. OwnerCount drives the owner reserve. Flags include lsfDisableMaster and lsfRequireDestTag.",
      },
      {
        type: "RippleState",
        fields: "Balance, LowLimit, HighLimit, Flags",
        meaning: "A trust line. The two accounts are the low and high limit issuers, not a single Account field. This is the object behind an issued currency, which is what an AMM can trade.",
      },
      {
        type: "SignerList",
        fields: "SignerEntries, SignerQuorum, SignerListID",
        meaning: "The account's one multi-sig list. An account does not appear in its own entries.",
      },
      {
        type: "DepositPreauth",
        fields: "Account, Authorize, AuthorizeCredentials",
        meaning: "An account allowed to pay this account when deposit authorization is on.",
      },
      {
        type: "Delegate",
        fields: "Account, Authorize, Permissions",
        meaning: "A delegated permission grant. The delegate can submit only the listed permissions.",
      },
      {
        type: "Credential",
        fields: "Subject, Issuer, CredentialType, Expiration, URI",
        meaning: "A credential issued to a subject. Expiration and URI are optional.",
      },
      {
        type: "DID",
        fields: "Account, DIDDocument, Data, URI",
        meaning: "Decentralized-identifier document stored for the account.",
      },
      {
        type: "Ticket",
        fields: "Account, TicketSequence",
        meaning: "A reserved sequence number so transactions can be prepared out of order.",
      },
      {
        type: "Sponsorship",
        fields: "Owner, Sponsee, FeeAmount, MaxFee, RemainingOwnerCount",
        meaning: "A sponsor covering fee or reserve for a sponsee.",
      },
      {
        type: "PermissionedDomain",
        fields: "Owner, Sequence, AcceptedCredentials",
        meaning: "A domain whose accepted credentials gate permissioned trading. Exported by xrpl.js 5.3.0 and listed in LEDGER_ENTRY_TYPES.",
      },
    ],
  },
  {
    title: "Trading",
    entries: [
      {
        type: "Offer",
        fields: "Account, Sequence, TakerPays, TakerGets, BookDirectory, Expiration",
        meaning: "A standing order. TakerPays is what the taker delivers. Expiration is optional. An AMM fill is not a separate entry type.",
      },
      {
        type: "AMM",
        fields: "Account, Asset, Asset2, LPTokenBalance, TradingFee, AuctionSlot",
        meaning: "The pool. Account is the AMM's address and the issuer of its LP token. LPTokenBalance is how you identify that currency. TradingFee uses the same 1/100,000 units as AMMCreate.",
      },
      {
        type: "Oracle",
        fields: "Owner, Provider, AssetClass, PriceDataSeries, LastUpdateTime",
        meaning: "A price oracle's latest series. LastUpdateTime is when the provider last wrote it.",
      },
    ],
  },
  {
    title: "Payments",
    entries: [
      {
        type: "Escrow",
        fields: "Account, Destination, Amount, FinishAfter, CancelAfter, Condition",
        meaning: "Locked XRP. Amount is drops. Condition is present only for a crypto-condition escrow. The fulfillment is not stored here.",
      },
      {
        type: "PayChannel",
        fields: "Account, Destination, Amount, Balance, PublicKey, SettleDelay, CancelAfter",
        meaning: "A payment channel. Amount is the funded total. Balance is how much has been paid out, not the remaining claim.",
      },
      {
        type: "Check",
        fields: "Account, Destination, SendMax, Sequence, Expiration, InvoiceID",
        meaning: "A check the destination can cash up to SendMax. Sequence is the sequence of the CheckCreate that made it.",
      },
    ],
  },
  {
    title: "NFTs",
    entries: [
      {
        type: "NFTokenPage",
        fields: "NFTokens, PreviousPageMin, NextPageMin",
        meaning: "A page of NFTs owned by one account. There is no NFToken ledger entry type. Each element is an NFToken object with NFTokenID, Issuer, NFTokenTaxon, Flags, and an optional URI.",
      },
      {
        type: "NFTokenOffer",
        fields: "Owner, NFTokenID, Amount, Flags, Destination, Expiration",
        meaning: "A buy or sell offer. NFTokenID is the token. The ledger index of this object is what NFTokenAcceptOffer and NFTokenCancelOffer take, not the NFTokenID.",
      },
    ],
  },
  {
    title: "MPT",
    entries: [
      {
        type: "MPTokenIssuance",
        fields: "Issuer, Sequence, OutstandingAmount, MaximumAmount, AssetScale, TransferFee, Flags",
        meaning: "The token definition created by MPTokenIssuanceCreate. OutstandingAmount is how much has been issued. This is not a holder's balance.",
      },
      {
        type: "MPToken",
        fields: "MPTokenIssuanceID, MPTAmount, Flags, LockedAmount",
        meaning: "One holder's balance. Created when they authorize the issuance. MPTAmount is an integer string. Sending tokens is a Payment, not a change you write on this object directly.",
      },
    ],
  },
  {
    title: "Lending objects, not activated",
    entries: [
      {
        type: "Vault",
        fields: "Owner, Account, Asset, ShareMPTID, WithdrawalPolicy, AssetsTotal, AssetsAvailable",
        meaning: "Defined in xrpl.js 5.3.0. SingleAssetVault and LendingProtocol were supported and not enabled on 2026-12-15. Vault.LedgerIndex is a field on this object, not a ledger entry type.",
        note: "Not live",
      },
      {
        type: "LoanBroker",
        fields: "Account, VaultID, Owner, DebtTotal, ManagementFeeRate",
        meaning: "Broker object for the same delayed lending protocol.",
        note: "Not live",
      },
      {
        type: "Loan",
        fields: "Borrower, LoanBrokerID, InterestRate, LoanSequence, LoanOriginationFee",
        meaning: "A loan under that broker. Do not integrate against an activation date.",
        note: "Not live",
      },
    ],
  },
  {
    title: "Cross-chain",
    entries: [
      {
        type: "Bridge",
        fields: "Account, XChainBridge, XChainClaimID, XChainAccountCreateCount, XChainAccountClaimCount, SignatureReward, MinAccountCreateAmount",
        meaning: "The door account's bridge definition. In xrpl.js 5.3.0. Absent from LEDGER_ENTRY_TYPES in the xrpl.js main definitions.json fetched 2026-12-15. XChainBridge is not enabled.",
        note: "Not on current main codec",
      },
      {
        type: "XChainOwnedClaimID",
        fields: "Account, XChainBridge, XChainClaimID, OtherChainSource, XChainClaimAttestations, SignatureReward",
        meaning: "A claim id the door account owns. Amount and Destination sit inside each XChainClaimAttestation, not on this object. Same codec note as Bridge.",
        note: "Not on current main codec",
      },
      {
        type: "XChainOwnedCreateAccountClaimID",
        fields: "Account, XChainBridge, XChainAccountCreateCount, XChainCreateAccountAttestations",
        meaning: "A create-account claim id. Amount and Destination sit inside each attestation, not on this object. Same codec note as Bridge.",
        note: "Not on current main codec",
      },
    ],
  },
  {
    title: "Directories and network singletons",
    entries: [
      {
        type: "DirectoryNode",
        fields: "RootIndex, Indexes, Owner, IndexNext, IndexPrevious",
        meaning: "A page of ledger indexes. Owner directories list what an account owns. Book directories list offers. You rarely build one; you read them when paging account_objects or book_offers.",
      },
      {
        type: "Amendments",
        fields: "Amendments, Majorities, Flags",
        meaning: "Singleton. Which amendments are enabled, and which currently have a majority.",
      },
      {
        type: "FeeSettings",
        fields: "BaseFeeDrops, ReserveBaseDrops, ReserveIncrementDrops, Flags",
        meaning: "Singleton fee schedule. The current shape uses the drops fields. The codec also still lists the legacy BaseFee, ReferenceFeeUnits, ReserveBase, and ReserveIncrement. Read it with server_state rather than assuming 1 XRP and 0.2 XRP forever.",
      },
      {
        type: "LedgerHashes",
        fields: "Hashes, FirstLedgerSequence, LastLedgerSequence, Flags",
        meaning: "A skip list of prior ledger hashes. FirstLedgerSequence is deprecated on mainnet for new entries; the field is still on the object.",
      },
      {
        type: "NegativeUNL",
        fields: "DisabledValidators, ValidatorToDisable, ValidatorToReEnable, Flags",
        meaning: "Validators on the negative UNL. PublicKey and FirstLedgerSequence are nested inside each DisabledValidator, not fields of NegativeUNL itself.",
      },
    ],
  },
];

export const notEntryTypes = [
  {
    name: "LedgerIndex",
    why: "Not a ledger entry type. In API requests it selects a ledger version (a number, or validated, closed, or current). On a Vault object, LedgerIndex is a field of that entry.",
  },
  {
    name: "NFToken",
    why: "Not its own entry. The ledger entry is NFTokenPage. Each page holds an NFTokens array of NFToken objects.",
  },
  {
    name: "MPTokenMint",
    why: "Not a transaction and not a ledger entry. Issuing MPT supply is a Payment. The entries involved are MPTokenIssuance and MPToken.",
  },
];
