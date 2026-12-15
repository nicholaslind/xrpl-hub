import { snapshot } from "./snapshot";

export type AmendmentStatus = "Delayed" | "Voting" | "Enabled" | "In development" | "Launched";

export type Amendment = {
  id: string;
  name: string;
  status: AmendmentStatus;
  votes: string;
  meaning: string;
  notes: string[];
};

export const board = {
  asOf: snapshot.asOf,
  asOfISO: snapshot.asOfISO,
  amendments: [
    {
      id: "lending",
      name: "Lending protocol",
      status: "Delayed",
      votes: "SingleAssetVault 10/35 · LendingProtocol 9/35",
      meaning:
        "There is no new activation date. Support has to reach 80% for two consecutive weeks, and these vote counts are short of that. The late-fee double-charge bug was patched on Dec 9 (PR 8867, merged). A second fix, for broker-owner authorization, was opened Dec 11 (PR 8912) and is unmerged.",
      notes: [
        "Late-fee double-charge bug found, patched Dec 9 (PR 8867 merged).",
        "Broker-owner authorization fix opened Dec 11 (PR 8912, unmerged).",
        "Needs 80% for two consecutive weeks.",
        "No new activation date.",
      ],
    },
    {
      id: "fixcleanup",
      name: "fixCleanup3_5_0",
      status: "Voting",
      votes: "8/35 as of Dec 12 · needs 28",
      meaning:
        "Security package for xrpld 3.5.0 and a mandatory upgrade for server operators. It bundles Ed25519 key verification fixes, numeric overflow detection in XRP/MPT amounts, payment debit caps, and stricter batch transaction sequence rules. It is not enabled at 8 of 35 votes.",
      notes: [
        "Vote count is as of Dec 12, inside this Dec 15 snapshot.",
        "Mandatory upgrade for server operators.",
      ],
    },
    {
      id: "fixbatch",
      name: "fixBatchV1_2",
      status: "Enabled",
      votes: "Enabled Oct 9, 2026",
      meaning:
        "Already enabled on Oct 9, 2026. Batch transactions from the official code samples run against an enabled amendment. No separate vote count was published in this snapshot.",
      notes: ["Enabled Oct 9, 2026."],
    },
    {
      id: "confidential",
      name: "Confidential Transfers",
      status: "Voting",
      votes: "Open for voting since Aug 6, 2026",
      meaning:
        "Open for voting since Aug 6, 2026. It keeps MPT balances private. This snapshot does not include a validator count, and it is not listed as enabled. The confidential-transfers sample is the integration reference while voting is open.",
      notes: ["Keeps MPT balances private.", "No vote fraction was included in this snapshot."],
    },
    {
      id: "mpt-v2",
      name: "MPTokensV2",
      status: "In development",
      votes: "Not voting on mainnet",
      meaning:
        "Still in development, so there is nothing to integrate against on mainnet. A native TrustlineConvert transaction was proposed in Oct 2025 and has zero implementation.",
      notes: ["TrustlineConvert proposed Oct 2025, zero implementation."],
    },
    {
      id: "mpt",
      name: "MPT standard",
      status: "Launched",
      votes: "Launched Oct 2025",
      meaning:
        "The MPT standard launched in Oct 2025. MPTs still cannot trade in AMM pools. Issued-currency trust lines, shown in the code samples, are a different object and are not this restriction.",
      notes: ["Cannot trade in AMM pools yet."],
    },
  ] satisfies Amendment[],
};
