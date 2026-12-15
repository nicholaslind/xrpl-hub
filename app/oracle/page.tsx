import type { Metadata } from "next";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { oracleSteps } from "@/data/oracle";

export const metadata: Metadata = {
  title: "Price oracle",
  description: "OracleSet, OracleDelete, and get_aggregate_price. PriceOracle is enabled on mainnet.",
};

export default function OraclePage() {
  return (
    <article>
      <PageHeader
        eyebrow="Live on mainnet"
        title="Price oracle"
        lede="An Oracle ledger entry is a price series owned by one account. Only that account can OracleSet or OracleDelete it. Anyone can read an aggregate with get_aggregate_price. PriceOracle is enabled. Samples use testnet."
      />
      <FlowList steps={oracleSteps} />
    </article>
  );
}
