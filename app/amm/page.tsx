import type { Metadata } from "next";
import Link from "next/link";
import { CodeCompare } from "@/components/CodeCompare";
import { CodePair } from "@/components/CodePair";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { ammInfo, ammSteps, lpNote, mptRestriction } from "@/data/amm";

export const metadata: Metadata = {
  title: "AMM",
  description: "AMMCreate, deposit, withdraw, swaps through Payment, and the MPT pool restriction.",
};

export default function AmmPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Trading"
        title="AMM"
        lede="Pools are created, funded, and exited with AMMCreate, AMMDeposit, and AMMWithdraw. A swap is a Payment or an OfferCreate that the pool fills. There is no AMMSwap transaction. Testnet only."
      />
      <FlowList steps={ammSteps} />

      <section id="lp-token" className="scroll-mt-24 mt-14">
        <h2 className="text-xl font-medium text-mist-50">LP tokens</h2>
        <p className="mt-2 mb-4 max-w-3xl text-sm leading-relaxed text-mist-300">{lpNote}</p>
        <CodePair javascript={ammInfo.javascript} python={ammInfo.python} />
      </section>

      <section className="mt-14 rounded-xl border border-warn/40 bg-warn/5 p-5">
        <h2 className="text-base font-medium text-mist-50">MPTs cannot trade in AMM pools yet</h2>
        <p className="mt-2 text-sm leading-relaxed text-mist-300">{mptRestriction.summary}</p>
        <CodeCompare wrong={mptRestriction.wrong} right={mptRestriction.right} />
        <p className="mt-4 text-sm text-mist-400">
          Issuance and transfers are on the <Link href="/mpt/" className="text-mist-100 underline decoration-white/20 underline-offset-4">MPT page</Link>.
          Vote counts are on the <Link href="/amendments/" className="text-mist-100 underline decoration-white/20 underline-offset-4">amendment board</Link>.
        </p>
      </section>
    </article>
  );
}
