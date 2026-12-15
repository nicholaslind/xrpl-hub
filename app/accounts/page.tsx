import type { Metadata } from "next";
import Link from "next/link";
import { CodeCompare } from "@/components/CodeCompare";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { accountFlags, accountSteps, blackhole } from "@/data/accounts";

export const metadata: Metadata = {
  title: "Multi-sig and account settings",
  description: "SignerListSet, multi-signing, SetRegularKey, and AccountSet flags including asfDisableMaster.",
};

export default function AccountsPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Accounts"
        title="Multi-sig and account settings"
        lede="SignerListSet installs the list. Multi-signing collects signatures and submits one transaction. SetRegularKey adds a second key. AccountSet changes flags. Disabling the master key is permanent."
      />

      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[680px] text-left text-sm">
          <caption className="sr-only">AccountSet asf flags</caption>
          <thead className="bg-ink-800 text-mist-400">
            <tr>
              {["SetFlag", "Value", "For builders"].map((heading) => (
                <th key={heading} scope="col" className="px-4 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em]">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {accountFlags.map((flag) => (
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

      <FlowList steps={accountSteps} />

      <section className="mt-14 rounded-xl border border-danger/40 bg-[#2a1214] p-5">
        <h2 className="text-base font-medium text-mist-50">asfDisableMaster blackhole</h2>
        <p className="mt-2 text-sm leading-relaxed text-mist-200">{blackhole.summary}</p>
        <CodeCompare wrong={blackhole.wrong} right={blackhole.right} />
        <p className="mt-4 text-sm text-mist-400">
          The short version is also gotcha 11 on{" "}
          <Link href="/gotchas/#gotcha-11" className="text-mist-100 underline decoration-white/20 underline-offset-4">
            Gotchas
          </Link>
          . The official sample is on{" "}
          <a href="https://xrpl.org/resources/code-samples" className="text-mist-100 underline decoration-white/20 underline-offset-4">
            xrpl.org/resources/code-samples
          </a>
          .
        </p>
      </section>
    </article>
  );
}
