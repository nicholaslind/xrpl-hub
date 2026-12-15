import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { board, type AmendmentStatus } from "@/data/amendments";

export const metadata: Metadata = {
  title: "Amendment Status Board",
  description: `XRPL amendment status as of ${board.asOf}.`,
};

const statusClass: Record<AmendmentStatus, string> = {
  Enabled: "border-signal/50 text-signal",
  Launched: "border-signal/50 text-signal",
  "Supported, not enabled": "border-warn/50 text-warn",
  "Not supported": "border-white/20 text-mist-300",
  "Not reported": "border-white/20 text-mist-300",
};

function Status({ status }: { status: AmendmentStatus }) {
  return (
    <span className={`inline-flex rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${statusClass[status]}`}>
      {status}
    </span>
  );
}

export default function AmendmentsPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Network"
        title="Amendment Status Board"
        lede={`Enabled, supported, and vetoed flags from a feature request to ${board.server} at ${board.asOfISO}, validated ledger ${board.ledgerIndex}. Figures below are that response, not a live feed.`}
      />

      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-signal/30 bg-signal-dim px-4 py-3">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-signal">As of {board.asOf}</p>
        <time dateTime={board.asOfISO} className="font-mono text-xs text-mist-300">
          {board.asOfISO}
        </time>
      </div>

      <ul className="space-y-3 md:hidden">
        {board.amendments.map((item) => (
          <li key={item.id} className="rounded-xl border border-white/10 bg-ink-900/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-medium text-mist-50">{item.name}</h2>
              <Status status={item.status} />
            </div>
            <p className="mt-3 font-mono text-xs text-mist-100">{item.votes}</p>
            <p className="mt-3 text-sm leading-relaxed text-mist-300">{item.meaning}</p>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto rounded-xl border border-white/10 md:block">
        <table className="w-full min-w-[920px] border-collapse text-left text-sm">
          <caption className="sr-only">Amendment status as of {board.asOf}</caption>
          <thead className="bg-ink-800 text-mist-400">
            <tr>
              {["Amendment", "Status", "Validator votes", "What it means for builders"].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="px-4 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {board.amendments.map((item) => (
              <tr key={item.id} className="border-t border-white/10 align-top">
                <th scope="row" className="px-4 py-4 font-medium text-mist-50">
                  {item.name}
                </th>
                <td className="px-4 py-4">
                  <Status status={item.status} />
                </td>
                <td className="px-4 py-4 font-mono text-xs leading-relaxed text-mist-100">{item.votes}</td>
                <td className="px-4 py-4 leading-relaxed text-mist-300">{item.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-8 rounded-xl border border-white/10 p-5">
        <h2 className="text-base font-medium text-mist-50">How to read a vote</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-mist-300">
          <li>The feature method returns enabled, supported, and vetoed. It does not return a vote fraction, so this snapshot does not show one.</li>
          <li>An amendment becomes enabled only after it has majority support for two consecutive weeks. This page does not invent the current tally.</li>
          <li>A name that was absent from the response is marked not reported.</li>
        </ul>
        <p className="mt-4 text-sm text-mist-400">
          Known amendments are also listed on the{" "}
          <a href="https://xrpl.org/develop" className="text-mist-100 underline decoration-white/20 underline-offset-4">
            developer portal
          </a>
          . Batch and confidential-transfer samples are on{" "}
          <Link href="/samples/" className="text-mist-100 underline decoration-white/20 underline-offset-4">
            Code Samples
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
