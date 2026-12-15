import type { Metadata } from "next";
import Link from "next/link";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { mptNotLive, mptSteps } from "@/data/mpt";

export const metadata: Metadata = {
  title: "MPT walkthrough",
  description: "MPTokenIssuanceCreate, MPTokenAuthorize, and issuing with Payment. There is no MPTokenMint.",
};

export default function MptPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Tokens"
        title="MPT walkthrough"
        lede="Multi-purpose tokens are created with MPTokenIssuanceCreate, opted into with MPTokenAuthorize, and issued with a Payment from the issuer. There is no MPTokenMint transaction. Testnet only for the live transactions. The items in the status list are not live on mainnet."
      />

      <ul className="grid gap-3 md:grid-cols-3">
        {mptNotLive.map((item) => (
          <li key={item.name} className="rounded-xl border border-warn/30 bg-warn/5 p-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-warn">{item.status}</p>
            <h2 className="mt-2 text-base text-mist-50">{item.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-mist-300">{item.detail}</p>
          </li>
        ))}
      </ul>

      <FlowList steps={mptSteps} />

      <p className="mt-10 text-sm text-mist-400">
        Pool trading is on the <Link href="/amm/" className="text-mist-100 underline decoration-white/20 underline-offset-4">AMM page</Link>.
        Amendment votes are on the <Link href="/amendments/" className="text-mist-100 underline decoration-white/20 underline-offset-4">board</Link>.
      </p>
    </article>
  );
}
