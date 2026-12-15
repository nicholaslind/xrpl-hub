import type { Metadata } from "next";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { xchainSteps } from "@/data/xchain";

export const metadata: Metadata = {
  title: "XChain bridge",
  description: "XChain bridge transactions. The XChainBridge amendment is not enabled on mainnet.",
};

export default function XChainPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Not enabled on mainnet"
        title="XChain bridge"
        lede="These are the library transactions for a cross-chain bridge: create the bridge, create a claim id, commit, attest, and claim. The XChainBridge amendment is not enabled, so do not expect them to apply on current mainnet."
      />
      <aside className="mb-8 rounded-xl border border-warn/40 bg-warn/5 p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-warn">XChainBridge: not enabled</p>
        <p className="mt-2 text-sm leading-relaxed text-mist-200">
          A feature request to s1.ripple.com on Dec 15, 2026 reported XChainBridge as not enabled.
          fixXChainRewardRounding is also not enabled. xrpl.js 5.3.0 and xrpl-py 5.2.0 contain the models.
          The snippets below are that schema. They are not a mainnet recipe.
        </p>
      </aside>
      <section className="mb-8 max-w-3xl text-sm leading-relaxed text-mist-300">
        <h2 className="text-lg font-medium text-mist-50">Lock and mint, then burn and unlock</h2>
        <p className="mt-2">
          On the locking chain, XChainCommit locks the asset at the door. On the issuing chain, XChainClaim
          mints the wrapped balance. The return trip is the same two transactions in the other direction:
          XChainCommit on the issuing chain burns the wrapped asset, and XChainClaim on the locking chain
          unlocks the original.
        </p>
      </section>
      <FlowList steps={xchainSteps} />
    </article>
  );
}
