import type { Metadata } from "next";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { batchSteps, confidentialStatus, confidentialTransactions, proofLengths } from "@/data/confidential";

export const metadata: Metadata = {
  title: "Confidential transfers and batch",
  description: "Confidential MPT transfers are not enabled. Batch has been enabled since Oct 9, 2026.",
};

export default function ConfidentialPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Not the same status"
        title="Confidential transfers and batch"
        lede="Confidential transfers have been open for voting since Aug 6, 2026 and are not enabled on mainnet. Batch is enabled: fixBatchV1_2 went live on Oct 9, 2026."
      />

      <section className="rounded-xl border border-warn/40 bg-warn/5 p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-warn">Not live on mainnet</p>
        <h2 className="mt-2 text-xl font-medium text-mist-50">{confidentialStatus.name}</h2>
        <p className="mt-2 text-sm text-mist-100">{confidentialStatus.since}. {confidentialStatus.effect}</p>
        <p className="mt-2 text-sm leading-relaxed text-mist-300">{confidentialStatus.live}</p>
        <p className="mt-3 text-sm text-mist-400">
          The official sample list, including confidential transfers and batch, is at{" "}
          <a href="https://xrpl.org/resources/code-samples" className="text-mist-100 underline decoration-white/20 underline-offset-4">
            xrpl.org/resources/code-samples
          </a>
          . Issuance must set tfMPTCanHoldConfidentialBalance before any of these transactions apply. That flag is on{" "}
          <a href="/mpt/" className="text-mist-100 underline decoration-white/20 underline-offset-4">
            MPTokenIssuanceCreate
          </a>
          .
        </p>
      </section>

      <div className="mt-8 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">Confidential MPT transactions in xrpl.js 5.3.0 and xrpl-py 5.2.0</caption>
          <thead className="bg-ink-800 text-mist-400">
            <tr>
              <th scope="col" className="px-4 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em]">Transaction</th>
              <th scope="col" className="px-4 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em]">Verified fields</th>
            </tr>
          </thead>
          <tbody>
            {confidentialTransactions.map((row) => (
              <tr key={row.name} className="border-t border-white/10 align-top">
                <th scope="row" className="px-4 py-3 font-mono text-xs text-signal">{row.name}</th>
                <td className="px-4 py-3 text-mist-300">{row.fields}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-medium text-mist-50">Proof sizes in xrpl.js 5.3.0</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist-400">
          These are the byte lengths the library validates. They are not example proofs.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {proofLengths.map((row) => (
            <li key={row.name} className="flex items-baseline justify-between gap-4 rounded-lg border border-white/10 px-4 py-3">
              <span className="text-sm text-mist-200">{row.name}</span>
              <span className="font-mono text-xs text-signal">{row.bytes} bytes</span>
            </li>
          ))}
        </ul>
      </section>

      <FlowList steps={batchSteps} />
    </article>
  );
}
