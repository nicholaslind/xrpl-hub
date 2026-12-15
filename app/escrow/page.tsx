import type { Metadata } from "next";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { escrowSteps } from "@/data/escrow";

export const metadata: Metadata = {
  title: "Escrow, payment channels, and checks",
  description: "EscrowCreate, Finish, and Cancel, payment channels, and checks on testnet.",
};

export default function EscrowPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Payments"
        title="Escrow, payment channels, and checks"
        lede="Three delayed-payment tools. Escrow locks XRP until a time or a crypto-condition. A payment channel locks XRP and pays out against a signed cumulative balance. A check lets the destination pull up to SendMax. All samples are testnet transactions."
      />
      <FlowList steps={escrowSteps} />
    </article>
  );
}
