import { snapshot } from "./snapshot";

export type AmendmentStatus =
  | "Enabled"
  | "Supported, not enabled"
  | "Not supported"
  | "Not reported"
  | "Launched";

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
  server: snapshot.server,
  ledgerIndex: snapshot.ledgerIndex,
  amendments: [
    {
      id: "lending",
      name: "Lending protocol",
      status: "Supported, not enabled",
      votes: "SingleAssetVault and LendingProtocol: supported, not enabled",
      meaning:
        "The feature response reported SingleAssetVault and LendingProtocol as supported and not enabled, and not vetoed. LendingProtocolV1_1 was not supported and not enabled. The response has no vote count, so this board does not show one.",
      notes: ["No vote fraction in the feature response."],
    },
    {
      id: "fixcleanup",
      name: "fixCleanup3_5_0",
      status: "Not reported",
      votes: "Absent from the feature list",
      meaning:
        "The feature response did not include fixCleanup3_5_0. fixCleanup3_1_3, fixCleanup3_2_0, and fixCleanup3_3_0 were enabled. This board does not keep a vote count the server did not return.",
      notes: ["Older cleanup amendments are enabled. This name was not in the response."],
    },
    {
      id: "batch",
      name: "BatchV1_1",
      status: "Enabled",
      votes: "Enabled, supported, not vetoed",
      meaning:
        "BatchV1_1 is enabled. The original Batch amendment is not supported and not enabled. fixBatchV1_2 was not in the feature list. Batch samples on this hub target BatchV1_1.",
      notes: ["fixBatchV1_2 was not returned by the feature method."],
    },
    {
      id: "confidential",
      name: "ConfidentialTransfer",
      status: "Supported, not enabled",
      votes: "Supported, not enabled, not vetoed",
      meaning:
        "The live amendment name is ConfidentialTransfer. It is supported and not enabled. The feature response does not include a vote count. The page does not include a proof or ciphertext.",
      notes: ["Keeps MPT balances private.", "Not enabled."],
    },
    {
      id: "mpt-v2",
      name: "MPTokensV2",
      status: "Not supported",
      votes: "Not supported, not enabled",
      meaning:
        "The feature response reported MPTokensV2 as not supported and not enabled. There is nothing to integrate against on mainnet. A native TrustlineConvert transaction was proposed in Oct 2025 and has zero implementation.",
      notes: ["TrustlineConvert proposed Oct 2025, zero implementation."],
    },
    {
      id: "mpt",
      name: "MPTokensV1",
      status: "Enabled",
      votes: "Enabled, supported, not vetoed",
      meaning:
        "MPTokensV1 is enabled. MPTs still cannot trade in AMM pools, because MPTokensV2 is not supported. Issued-currency trust lines, shown in the code samples, are a different object.",
      notes: ["Cannot trade in AMM pools."],
    },
  ] satisfies Amendment[],
};
