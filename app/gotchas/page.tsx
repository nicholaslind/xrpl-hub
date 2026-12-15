import type { Metadata } from "next";
import Link from "next/link";
import { CodeCompare } from "@/components/CodeCompare";
import { PageHeader } from "@/components/PageHeader";
import { gotchas } from "@/data/gotchas";

export const metadata: Metadata = {
  title: "Gotchas & FAQ",
  description: "Fifteen XRPL integration gotchas, with the wrong pattern and the right pattern.",
};

export default function GotchasPage() {
  return (
    <article>
      <PageHeader
        eyebrow="15 gotchas"
        title="Gotchas & FAQ"
        lede="The mistakes that show up after a payment looks successful. Each card is one trap. Where the bug is in code, the wrong pattern sits next to the fix for xrpl.js v5.3.0 and xrpl-py v5.2.0."
      />

      <aside className="mb-8 rounded-xl border border-danger/40 bg-[#2a1214] px-5 py-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-danger">Read this first</p>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist-100">
          Partial payments are the #1 integration vulnerability. tfPartialPayment can deliver less than Amount. Always
          credit meta.delivered_amount. That is card 02.
        </p>
        <a href="#gotcha-2" className="mt-3 inline-block text-sm text-danger">
          Jump to card 02
        </a>
      </aside>

      <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start lg:gap-10">
        <nav className="mb-6 flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-20 lg:mb-0 lg:max-h-[calc(100vh-6rem)] lg:flex-col lg:overflow-y-auto lg:pb-0" aria-label="Gotchas">
          {gotchas.map((gotcha) => (
            <a
              key={gotcha.number}
              href={`#gotcha-${gotcha.number}`}
              className="shrink-0 rounded-md border border-white/10 px-2.5 py-1.5 font-mono text-[11px] text-mist-300 hover:border-white/25 hover:text-mist-50 lg:shrink lg:border-0 lg:px-0 lg:py-1"
            >
              {String(gotcha.number).padStart(2, "0")}
              <span className="ml-2 hidden lg:inline">{gotcha.title}</span>
            </a>
          ))}
        </nav>

        <div className="space-y-5">
          {gotchas.map((gotcha) => (
            <section
              key={gotcha.number}
              id={`gotcha-${gotcha.number}`}
              className="scroll-mt-24 rounded-xl border border-white/10 bg-ink-900/50 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-md bg-ink-800 px-2 font-mono text-xs text-signal">
                  {String(gotcha.number).padStart(2, "0")}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist-500">{gotcha.category}</span>
                {gotcha.badge ? (
                  <span className="rounded-full border border-danger/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-danger">
                    {gotcha.badge}
                  </span>
                ) : null}
              </div>
              <h2 className="mt-3 text-xl font-medium tracking-tight text-mist-50">{gotcha.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist-100">{gotcha.summary}</p>
              {gotcha.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-relaxed text-mist-400">
                  {paragraph}
                </p>
              ))}
              <CodeCompare wrong={gotcha.wrong} right={gotcha.right} />
            </section>
          ))}
        </div>
      </div>

      <p className="mt-10 text-sm text-mist-400">
        Result codes and metadata are documented at{" "}
        <a href="https://xrpl.org/docs" className="text-mist-100 underline decoration-white/20 underline-offset-4">
          xrpl.org/docs
        </a>
        . The official partial-payment and disable-master samples are on{" "}
        <a
          href="https://xrpl.org/resources/code-samples"
          className="text-mist-100 underline decoration-white/20 underline-offset-4"
        >
          the code-samples page
        </a>
        . Network status for the amendments those samples depend on is on the{" "}
        <Link href="/amendments/" className="text-mist-100 underline decoration-white/20 underline-offset-4">
          amendment board
        </Link>
        .
      </p>
    </article>
  );
}
