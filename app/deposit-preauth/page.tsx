import type { Metadata } from "next";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { depositSteps } from "@/data/deposit-preauth";

export const metadata: Metadata = {
  title: "Deposit preauthorization",
  description: "asfDepositAuth, DepositPreauth authorize and unauthorize, and credential-based preauth.",
};

export default function DepositPreauthPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Live on mainnet"
        title="Deposit preauthorization"
        lede="asfDepositAuth rejects payments from accounts you have not approved. DepositPreauth adds or removes an address, or a credential that any holder of that credential can use. Both amendments are enabled. Samples use testnet."
      />
      <FlowList steps={depositSteps} />
    </article>
  );
}
