import type { Metadata } from "next";
import { CodePair } from "@/components/CodePair";
import { PageHeader } from "@/components/PageHeader";
import { apiGroups, apiIndex, deprecatedMethods, requestExample } from "@/data/api";

export const metadata: Metadata = {
  title: "API methods",
  description: "Public XRPL API methods grouped by account, ledger, transaction, path, subscription, and server.",
};

export default function ApiPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Reference"
        title="API methods"
        lede="Public WebSocket and JSON-RPC commands, in the groups published on xrpl.org. Highlighted rows are the ones most integrations call first. Testnet URLs below are for trying a request, not for production."
      />

      <p className="mb-8 text-sm text-mist-400">
        Full reference:{" "}
        <a href={apiIndex} className="text-info underline decoration-white/20 underline-offset-4">
          {apiIndex}
        </a>
      </p>

      <section className="mb-12">
        <h2 className="text-lg font-medium text-mist-50">account_info</h2>
        <p className="mt-2 mb-4 max-w-3xl text-sm leading-relaxed text-mist-300">
          Balance on account_data is a drops string. ledger_index here chooses which ledger version to read. It is not a ledger entry.
        </p>
        <CodePair javascript={requestExample.javascript} python={requestExample.python} />
      </section>

      <div className="space-y-10">
        {apiGroups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-24">
            <h2 className="text-lg font-medium text-mist-50">{group.title}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist-400">{group.intro}</p>
            <div className="mt-3 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-ink-800 text-mist-400">
                  <tr>
                    {["Method", "What it returns", "Docs"].map((heading) => (
                      <th key={heading} scope="col" className="px-4 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em]">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {group.methods.map((item) => (
                    <tr key={item.name} id={item.name} className="scroll-mt-24 border-t border-white/10 align-top">
                      <th scope="row" className="px-4 py-3 font-mono text-xs text-mist-50">
                        {item.name}
                        {item.common ? (
                          <span className="ml-2 font-sans text-[10px] uppercase tracking-[0.14em] text-signal">common</span>
                        ) : null}
                      </th>
                      <td className="px-4 py-3 text-mist-300">
                        {item.summary}
                        {item.note ? <span className="mt-1 block text-warn">{item.note}</span> : null}
                      </td>
                      <td className="px-4 py-3">
                        <a href={item.docs} className="text-info underline decoration-white/20 underline-offset-4">
                          docs
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-medium text-mist-50">Deprecated</h2>
        <ul className="mt-3 space-y-2 text-sm text-mist-300">
          {deprecatedMethods.map((item) => (
            <li key={item.name}>
              <span className="font-mono text-mist-100">{item.name}</span> — {item.instead}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
