import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ledgerGroups, notEntryTypes } from "@/data/ledger";

export const metadata: Metadata = {
  title: "Ledger objects",
  description: "XRPL ledger entry types from xrpl.js 5.3.0, with the fields builders read.",
};

export default function LedgerPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Reference"
        title="Ledger objects"
        lede="Every ledger entry type in xrpl.js 5.3.0, including PermissionedDomain. Fields are ones that belong to that object in the 5.3.0 codec and on xrpl.org. The xrpl.js main definitions.json fetched 2026-12-15 drops Bridge and the two XChain claim-id types, and adds TransactionProposal, which 5.3.0 does not export. LedgerIndex, NFToken, and MPTokenMint are not entry types."
      />

      <ul className="grid gap-3 md:grid-cols-3">
        {notEntryTypes.map((item) => (
          <li key={item.name} className="rounded-xl border border-warn/30 bg-warn/5 p-4">
            <p className="font-mono text-sm text-warn">{item.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-mist-300">{item.why}</p>
          </li>
        ))}
      </ul>

      <div className="mt-10 space-y-10">
        {ledgerGroups.map((group) => (
          <section key={group.title}>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-500">{group.title}</h2>
            <div className="mt-3 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-ink-800 text-mist-400">
                  <tr>
                    {["Entry", "Key fields", "What it means"].map((heading) => (
                      <th key={heading} scope="col" className="px-4 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em]">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {group.entries.map((entry) => (
                    <tr key={entry.type} id={entry.type} className="scroll-mt-24 border-t border-white/10 align-top">
                      <th scope="row" className="px-4 py-3 font-mono text-xs text-signal">
                        {entry.type}
                        {entry.note ? (
                          <span className="mt-1 block font-sans text-[10px] uppercase tracking-[0.14em] text-warn">{entry.note}</span>
                        ) : null}
                      </th>
                      <td className="px-4 py-3 font-mono text-xs leading-relaxed text-mist-300">{entry.fields}</td>
                      <td className="px-4 py-3 leading-relaxed text-mist-300">{entry.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      <p className="mt-8 text-sm text-mist-400">
        The canonical descriptions are in{" "}
        <a href="https://xrpl.org/docs" className="text-mist-100 underline decoration-white/20 underline-offset-4">
          xrpl.org/docs
        </a>
        . How to fetch one object is <Link href="/api/#ledger_entry" className="text-mist-100 underline decoration-white/20 underline-offset-4">ledger_entry</Link>.
      </p>
    </article>
  );
}
