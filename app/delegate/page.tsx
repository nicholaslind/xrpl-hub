import type { Metadata } from "next";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { delegateSteps } from "@/data/delegate";

export const metadata: Metadata = {
  title: "Delegate",
  description: "DelegateSet and a delegated Payment. PermissionDelegationV1_1 is enabled on mainnet.",
};

export default function DelegatePage() {
  return (
    <article>
      <PageHeader
        eyebrow="Enabled on mainnet"
        title="Delegate"
        lede="DelegateSet lets another account send specific transactions for you. The replacement amendment, PermissionDelegationV1_1, is enabled. The original PermissionDelegation amendment is not. Samples use testnet."
      />
      <FlowList steps={delegateSteps} />
    </article>
  );
}
