import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { killed, offerFlags, offerSteps } from "@/data/offers";

export const metadata: Metadata = {
  title: "Offers and the DEX",
  description: "OfferCreate and OfferCancel, including partial fills, IOC, FOK, tecKILLED, and tecUNFUNDED_OFFER.",
};

export default function OffersPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Live on mainnet"
        title="Offers and the DEX"
        lede="The decentralized exchange is OfferCreate and OfferCancel. A pool trade is separate and lives on the AMM page. There is no swap transaction here either: an offer either matches existing offers or rests on the book."
      />

      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[680px] text-left text-sm">
          <caption className="sr-only">OfferCreate flags</caption>
          <thead className="bg-ink-800 text-mist-400">
            <tr>
              {["Flag", "Value", "For builders"].map((heading) => (
                <th key={heading} scope="col" className="px-4 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em]">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {offerFlags.map((flag) => (
              <tr key={flag.name} className="border-t border-white/10 align-top">
                <th scope="row" className="px-4 py-3 font-mono text-xs text-signal">{flag.name}</th>
                <td className="px-4 py-3 font-mono text-xs text-mist-300">{flag.value}</td>
                <td className="px-4 py-3 text-mist-300">{flag.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FlowList steps={offerSteps} />

      <section className="mt-12 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-white/10 p-5">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-danger">Wrong</h2>
          <p className="mt-2 text-sm text-mist-300">{killed.summary}</p>
          <div className="mt-4">
            <CodeBlock code={killed.wrong} lang="javascript" label="xrpl.js" tone="wrong" />
          </div>
        </div>
        <div className="rounded-xl border border-white/10 p-5">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal">Right</h2>
          <p className="mt-2 text-sm text-mist-300">
            tecUNFUNDED_OFFER is the other result to branch on: the account does not hold TakerGets, or that balance is frozen. tec means the fee was charged.
          </p>
          <div className="mt-4">
            <CodeBlock code={killed.right} lang="javascript" label="xrpl.js" tone="right" />
          </div>
        </div>
      </section>

      <p className="mt-8 text-sm text-mist-400">
        Pool trades are on the <Link href="/amm/" className="text-mist-100 underline decoration-white/20 underline-offset-4">AMM page</Link>.
        MPT amounts are not a DEX asset. MPTokensV2 is not supported and not enabled.
      </p>
    </article>
  );
}
