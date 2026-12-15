import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { CodePair } from "@/components/CodePair";
import { PageHeader } from "@/components/PageHeader";
import { install, javascriptPayment, pythonPayment, steps } from "@/data/quick-start";

export const metadata: Metadata = {
  title: "Quick Start",
  description: "Install xrpl.js or xrpl-py, fund a testnet wallet, and send a payment.",
};

export default function QuickStartPage() {
  return (
    <article>
      <PageHeader
        eyebrow="10-minute path"
        title="Quick Start"
        lede="Install the SDK, fund a wallet from the testnet faucet, and send a first payment. JavaScript and Python are the same three steps."
      />

      <ol className="grid gap-3 sm:grid-cols-3">
        {steps.map((step) => (
          <li key={step.n} className="rounded-xl border border-white/10 bg-ink-900/70 p-4">
            <p className="font-mono text-[11px] text-signal">{step.n}</p>
            <h2 className="mt-2 text-base font-medium text-mist-50">{step.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-mist-400">{step.body}</p>
          </li>
        ))}
      </ol>

      <section className="mt-10" aria-labelledby="install-heading">
        <h2 id="install-heading" className="text-lg font-medium text-mist-50">
          1. Install
        </h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <CodeBlock code={install.javascript} lang="bash" label="JavaScript · xrpl.js v5.3.0" />
          <CodeBlock code={install.python} lang="bash" label="Python · xrpl-py v5.2.0" />
        </div>
        <p className="mt-3 text-sm text-mist-400">
          Other languages, including Java and xrpl4j v3.3.0, are on the{" "}
          <Link href="/sdks/" className="text-mist-100 underline decoration-white/20 underline-offset-4">
            SDK table
          </Link>
          .
        </p>
      </section>

      <section className="mt-10" aria-labelledby="fund-heading">
        <h2 id="fund-heading" className="text-lg font-medium text-mist-50">
          2. Fund from the testnet faucet
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-mist-300">
          The snippets below call the faucet for you. To fund an existing address in the browser, use the{" "}
          <a
            href="https://xrpl.org/resources/dev-tools/xrp-faucets"
            className="text-mist-50 underline decoration-white/20 underline-offset-4"
          >
            testnet faucet
          </a>
          . Devnet is also available. These endpoints are testnet. Do not hardcode them in production.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="pay-heading">
        <h2 id="pay-heading" className="text-lg font-medium text-mist-50">
          3. Send 10 XRP
        </h2>
        <p className="mt-3 mb-4 max-w-3xl text-sm leading-relaxed text-mist-300">
          <code className="font-mono text-mist-100">autofill</code> fills the fee and sequence.{" "}
          <code className="font-mono text-mist-100">submitAndWait</code> /{" "}
          <code className="font-mono text-mist-100">submit_and_wait</code> signs with the funded wallet and
          waits until the transaction is in a validated ledger or has failed. Read{" "}
          <code className="font-mono text-mist-100">TransactionResult</code> before you treat it as sent.
        </p>
        <CodePair javascript={javascriptPayment} python={pythonPayment} />
      </section>

      <aside className="mt-10 rounded-xl border border-white/10 bg-ink-900/60 p-5 text-sm leading-relaxed text-mist-300">
        Next: the{" "}
        <Link href="/gotchas/" className="text-mist-50 underline decoration-white/20 underline-offset-4">
          partial-payment and drops-math gotchas
        </Link>
        , then the{" "}
        <Link href="/samples/" className="text-mist-50 underline decoration-white/20 underline-offset-4">
          connect, trustline, token, and NFT samples
        </Link>
        .
      </aside>
    </article>
  );
}
