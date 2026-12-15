import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { CopyButton } from "@/components/CopyButton";
import { donationAddress } from "@/data/about";
import { amendmentTeaser, heroSnippet, officialResources, paths, sections } from "@/data/home";

export default function HomePage() {
  return (
    <div>
      <section className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">XRPL Developer Hub</p>
          <h1 className="mt-4 max-w-xl text-4xl font-medium leading-[1.1] tracking-tight text-mist-50 sm:text-5xl">
            Everything a builder needs to ship on XRPL, in one place.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mist-300">
            A 10-minute path in JavaScript and Python, the SDK table, code samples, 15 gotchas, tools,
            community links, and an amendment board as of {amendmentTeaser.asOf}.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/quick-start/"
              className="rounded-md bg-signal px-4 py-2.5 text-sm font-medium text-ink-950"
            >
              Start the 10-minute path
            </Link>
            <Link
              href="/amendments/"
              className="rounded-md border border-white/15 px-4 py-2.5 text-sm text-mist-50 hover:border-white/30"
            >
              Amendment board
            </Link>
            <a
              href="https://xrpl.org/resources/dev-tools/xrp-faucets"
              className="rounded-md border border-white/15 px-4 py-2.5 text-sm text-mist-50 hover:border-white/30"
            >
              Testnet faucet
            </a>
          </div>
        </div>
        <p className="flex min-w-0 flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center font-mono text-sm text-mist-400 lg:col-span-2 lg:row-start-2 lg:flex-nowrap">
          <span className="shrink-0">Donation —</span>
          <span className="min-w-0 break-all text-mist-200">{donationAddress}</span>
          <CopyButton text={donationAddress} />
        </p>
        <div className="min-w-0 lg:col-start-2 lg:row-start-1">
          <CodeBlock code={heroSnippet} lang="javascript" label="testnet · fundWallet" />
        </div>
      </section>

      <section className="mt-14" aria-labelledby="paths-heading">
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 id="paths-heading" className="text-lg font-medium text-mist-50">
            Quick-start path
          </h2>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-mist-500 sm:block">
            JS and Python stay on the 10-minute page
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {paths.map((path) => (
            <Link
              key={path.id}
              href={path.href}
              className="group rounded-xl border border-white/10 bg-ink-900/80 p-4 transition hover:border-signal/40"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-500">{path.language}</p>
              <p className="mt-2 text-base text-mist-50">{path.library}</p>
              <p className="mt-1 font-mono text-xs text-signal">{path.version}</p>
              <p className="mt-3 font-mono text-xs text-mist-300">{path.command}</p>
              <p className="mt-3 text-sm leading-relaxed text-mist-400">{path.note}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-xl border border-warn/30 bg-warn/5 px-4 py-4 sm:px-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-warn">
          Amendment board · as of {amendmentTeaser.asOf}
        </p>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist-100">{amendmentTeaser.summary}</p>
        <Link href="/amendments/" className="mt-3 inline-block text-sm text-warn hover:text-mist-50">
          Open the full board
        </Link>
      </section>

      <section className="mt-14" aria-labelledby="sections-heading">
        <h2 id="sections-heading" className="text-lg font-medium text-mist-50">
          Sections
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="rounded-xl border border-white/10 bg-ink-900/60 p-5 hover:border-white/25"
            >
              <p className="font-mono text-[11px] text-mist-500">{section.index}</p>
              <h3 className="mt-2 text-base font-medium text-mist-50">{section.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-400">{section.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="official-heading">
        <h2 id="official-heading" className="text-lg font-medium text-mist-50">
          Official resources
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {officialResources.map((resource) => (
            <li key={resource.href}>
              <a
                href={resource.href}
                className="block h-full rounded-xl border border-white/10 p-4 hover:border-white/25"
              >
                <span className="text-sm text-mist-50">{resource.label}</span>
                <span className="mt-1 block font-mono text-xs text-mist-500">{resource.href}</span>
                <span className="mt-2 block text-sm leading-relaxed text-mist-400">{resource.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
