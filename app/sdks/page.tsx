import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { namedRepos, sdks } from "@/data/sdks";

export const metadata: Metadata = {
  title: "SDKs & Libraries",
  description: "XRPL client libraries, install commands, versions, docs, and repositories.",
};

export default function SdksPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Client libraries"
        title="SDKs & Libraries"
        lede="Language, library, install command, version, docs, and repo. Client-library docs are collected at xrpl.org/resources. A version or repo that was not published for this hub is marked see repo."
      />

      <h2 id="other" className="scroll-mt-24 mb-4 text-lg font-medium text-mist-50">
        All libraries
      </h2>
      <p className="mb-4 max-w-3xl text-sm leading-relaxed text-mist-400">
        Java is the xrpl4j row. Go, PHP, Ruby, Rust, C++, Flutter/Dart, xrpl-client, and xrpl-accountlib follow it.
        Scroll the table sideways on a narrow screen.
      </p>
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
          <caption className="sr-only">XRPL client libraries</caption>
          <thead className="bg-ink-800 text-mist-400">
            <tr>
              {["Language", "Library", "Install", "Version", "Docs", "Repo"].map((heading) => (
                <th key={heading} scope="col" className="px-4 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em]">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sdks.map((row) => (
              <tr key={row.id} id={row.id} className="scroll-mt-24 border-t border-white/10">
                <td className="px-4 py-3 text-mist-300">{row.language}</td>
                <td className="px-4 py-3 font-medium text-mist-50">{row.library}</td>
                <td className="px-4 py-3 font-mono text-xs text-signal">{row.install}</td>
                <td className="px-4 py-3 font-mono text-xs text-mist-100">{row.version}</td>
                <td className="px-4 py-3">
                  <a href={row.docs} className="text-info underline decoration-white/20 underline-offset-4">
                    resources
                  </a>
                </td>
                <td className="px-4 py-3">
                  {row.repo ? (
                    <a href={row.repo} className="text-info underline decoration-white/20 underline-offset-4">
                      {row.repoLabel}
                    </a>
                  ) : (
                    <span className="text-mist-400">{row.repoLabel}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-medium text-mist-50">Lighter JavaScript libraries</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist-300">
          xrpl-client and xrpl-accountlib sit alongside xrpl.js. Versions were not specified, so both rows say see
          repo. The 10-minute path uses xrpl.js and xrpl-py only.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-medium text-mist-50">Starter</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist-300">
          <code className="font-mono text-mist-50">npx create-xrp</code> scaffolds a Turborepo monorepo with Next.js
          or Nuxt, pre-configured with xrpl-connect wallet connection, network switching, Tailwind, and a transaction
          UI. Scaffold-XRP is that Next.js/Nuxt starter with wallet connection. Details are on the{" "}
          <Link href="/tools/" className="text-mist-50 underline decoration-white/20 underline-offset-4">
            Tools
          </Link>{" "}
          page.
        </p>
      </section>

      <section className="mt-10 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-white/10 p-5">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-500">GitHub · XRPLF</h2>
          <ul className="mt-3 space-y-2">
            {namedRepos.xrplf.map((repo) => (
              <li key={repo.href}>
                <a href={repo.href} className="text-sm text-info underline decoration-white/20 underline-offset-4">
                  {repo.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-white/10 p-5">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-500">GitHub · ripple</h2>
          <ul className="mt-3 space-y-2">
            {namedRepos.ripple.map((repo) => (
              <li key={repo.href}>
                <a href={repo.href} className="text-sm text-info underline decoration-white/20 underline-offset-4">
                  {repo.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
