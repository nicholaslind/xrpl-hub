import type { Metadata } from "next";
import Link from "next/link";
import { CodePair } from "@/components/CodePair";
import { PageHeader } from "@/components/PageHeader";
import { embedded, sampleCategories } from "@/data/samples";

export const metadata: Metadata = {
  title: "Code Samples",
  description: "Official XRPL code samples and embedded examples for the first five flows.",
};

export default function SamplesPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Examples"
        title="Code Samples"
        lede="Official samples live on xrpl.org/resources/code-samples. The embedded flows below are xrpl.js v5.3.0 and xrpl-py v5.2.0, against testnet. MPT trading on the DEX and in AMM pools is not included: MPTokensV2 is not supported and not enabled."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {sampleCategories.map((category) => (
          <section key={category.title} className="rounded-xl border border-white/10 bg-ink-900/50 p-5">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-500">{category.title}</h2>
            <ul className="mt-4 space-y-4">
              {category.items.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm font-medium text-info underline decoration-white/20 underline-offset-4"
                  >
                    {item.name}
                  </a>
                  <p className="mt-1 text-sm leading-relaxed text-mist-400">{item.description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-6 text-sm text-mist-400">
        MPTokensV1 is enabled. MPTs still cannot trade in AMM pools because MPTokensV2 is not supported and not
        enabled. The issue-token example below is an issued currency on a trust line, which is separate from MPT.
      </p>

      <div className="mt-12 space-y-12">
        {embedded.map((example, index) => (
          <section key={example.id} id={example.id} className="scroll-mt-24">
            <p className="font-mono text-[11px] text-signal">{String(index + 1).padStart(2, "0")}</p>
            <h2 className="mt-2 text-xl font-medium text-mist-50">{example.title}</h2>
            <p className="mt-2 mb-4 max-w-3xl text-sm leading-relaxed text-mist-300">{example.description}</p>
            <CodePair javascript={example.javascript} python={example.python} />
          </section>
        ))}
      </div>

      <p className="mt-10 text-sm text-mist-400">
        Before you ship any of these, read{" "}
        <Link href="/gotchas/" className="text-mist-50 underline decoration-white/20 underline-offset-4">
          Gotchas
        </Link>
        . Partial payments and floating-point drops are the two that silently credit the wrong amount.
      </p>
    </article>
  );
}
