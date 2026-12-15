import type { Metadata } from "next";
import Link from "next/link";
import { CodeCompare } from "@/components/CodeCompare";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { nftFlags, nftGotchas, nftSteps } from "@/data/nfts";

export const metadata: Metadata = {
  title: "NFTs",
  description: "NFToken mint, offers, brokered sales, burn, and the URI and flag rules.",
};

export default function NftsPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Tokens"
        title="NFTs"
        lede="The NFT transactions are NFTokenMint, NFTokenCreateOffer, NFTokenCancelOffer, NFTokenAcceptOffer, NFTokenBurn, and NFTokenModify. Testnet only. There is no separate metadata transaction: the URI is a hex field on the token."
      />

      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">NFTokenMint flags</caption>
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
            {nftFlags.map((flag) => (
              <tr key={flag.name} className="border-t border-white/10 align-top">
                <th scope="row" className="px-4 py-3 font-mono text-xs text-signal">
                  {flag.name}
                </th>
                <td className="px-4 py-3 font-mono text-xs text-mist-300">{flag.value}</td>
                <td className="px-4 py-3 text-mist-300">{flag.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FlowList steps={nftSteps} />

      <section className="mt-14" aria-labelledby="nft-gotchas">
        <h2 id="nft-gotchas" className="text-lg font-medium text-mist-50">
          NFT gotchas
        </h2>
        <div className="mt-4 space-y-5">
          {nftGotchas.map((gotcha) => (
            <section key={gotcha.title} className="rounded-xl border border-white/10 bg-ink-900/50 p-5">
              <h3 className="text-base font-medium text-mist-50">{gotcha.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-300">{gotcha.summary}</p>
              <CodeCompare wrong={gotcha.wrong} right={gotcha.right} />
            </section>
          ))}
        </div>
      </section>

      <p className="mt-10 text-sm text-mist-400">
        Offer objects are <Link href="/ledger/" className="text-mist-100 underline decoration-white/20 underline-offset-4">NFTokenOffer</Link> ledger
        entries. The token itself sits in an NFTokenPage. Protocol reference:{" "}
        <a href="https://xrpl.org/docs" className="text-mist-100 underline decoration-white/20 underline-offset-4">
          xrpl.org/docs
        </a>
        .
      </p>
    </article>
  );
}
