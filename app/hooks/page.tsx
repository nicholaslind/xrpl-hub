import type { Metadata } from "next";
import { CodeBlock } from "@/components/CodeBlock";
import { PageHeader } from "@/components/PageHeader";
import { apiFns, hookGotchas, hookSource, hooksStatus, setHookJs, setHookPy } from "@/data/hooks";

export const metadata: Metadata = {
  title: "Hooks on Xahau",
  description: "Hooks are a Xahau feature, written in C and compiled to WebAssembly. They are not on XRPL mainnet.",
};

export default function HooksPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Separate network"
        title="Hooks on Xahau"
        lede="Hooks are small pieces of C, compiled to one WebAssembly module, installed on a Xahau account with SetHook. They run before or after transactions on that account. They are not an XRPL mainnet feature, and they are not the EVM."
      />

      <aside className="rounded-xl border border-warn/40 bg-warn/5 p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-warn">Not XRPL mainnet</p>
        <p className="mt-2 text-sm leading-relaxed text-mist-100">{hooksStatus.xrpl}</p>
        <p className="mt-2 text-sm leading-relaxed text-mist-300">{hooksStatus.xahau}</p>
      </aside>

      <section className="mt-10 max-w-3xl space-y-3 text-sm leading-relaxed text-mist-300">
        <h2 className="text-lg font-medium text-mist-50">What they are</h2>
        <p>
          A hook is account-level code. The module exports <code className="font-mono text-mist-100">hook</code> and
          may export <code className="font-mono text-mist-100">cbak</code>. <code className="font-mono text-mist-100">hook</code> runs
          when a transaction comes into or leaves the account. <code className="font-mono text-mist-100">cbak</code> runs
          when an emitted transaction is accepted or cannot be accepted. Other functions are not allowed. Memory is
          stack only.
        </p>
        <p>
          Docs:{" "}
          <a href="https://xahau.network/docs/hooks/concepts/introduction/" className="text-info underline decoration-white/20 underline-offset-4">
            introduction
          </a>
          ,{" "}
          <a href="https://xahau.network/docs/hooks/concepts/compiling-hooks/" className="text-info underline decoration-white/20 underline-offset-4">
            compiling
          </a>
          ,{" "}
          <a href="https://xahau.network/docs/hooks/concepts/sethook-transaction/" className="text-info underline decoration-white/20 underline-offset-4">
            SetHook
          </a>
          . Libraries named by Xahau:{" "}
          <a href="https://github.com/Xahau/xahau.js" className="text-info underline decoration-white/20 underline-offset-4">
            xahau.js
          </a>{" "}
          and{" "}
          <a href="https://github.com/Xahau/xahau-py" className="text-info underline decoration-white/20 underline-offset-4">
            xahau-py
          </a>
          .
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-medium text-mist-50">Hook API</h2>
        <ul className="mt-4 space-y-3">
          {apiFns.map((fn) => (
            <li key={fn.name} className="rounded-xl border border-white/10 p-4">
              <a href={fn.href} className="font-mono text-sm text-info underline decoration-white/20 underline-offset-4">
                {fn.name}
              </a>
              <p className="mt-2 text-sm leading-relaxed text-mist-300">{fn.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-medium text-mist-50">Hello, hook</h2>
        <p className="mt-2 mb-4 max-w-3xl text-sm leading-relaxed text-mist-300">
          This is the C example from the compiling page: trace 0, 1, and 2, then accept. Compile it to one wasm
          module, strip unwanted exports with the Hook Cleaner the docs warn about, and put the hex of that wasm in
          CreateCode. HookOn and HookNamespace are 32-byte hex values. HookApiVersion is 0 in the SetHook create
          example. The fee is not fixed: creation is 500 drops per byte of new wasm, and execution is 1 drop per
          instruction on the worst-case path. Ask the fee command with an unsigned blob before you sign.
        </p>
        <div className="grid gap-4">
          <CodeBlock code={hookSource} lang="c" label="C · from the compiling docs" />
          <div className="grid gap-4 lg:grid-cols-2">
            <CodeBlock code={setHookJs} lang="javascript" label="SetHook fields" />
            <CodeBlock code={setHookPy} lang="python" label="SetHook fields" />
          </div>
        </div>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-lg font-medium text-mist-50">Gotchas</h2>
        {hookGotchas.map((gotcha) => (
          <section key={gotcha.title} className="rounded-xl border border-white/10 bg-ink-900/50 p-5">
            <h3 className="text-base font-medium text-mist-50">{gotcha.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist-300">{gotcha.summary}</p>
          </section>
        ))}
      </section>
    </article>
  );
}
