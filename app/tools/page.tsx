import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { toolGroups } from "@/data/tools";

export const metadata: Metadata = {
  title: "Tools",
  description: "Faucets, testnet sandbox, transaction sender, explorers, Scaffold-XRP, and office hours.",
};

export default function ToolsPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Workbench"
        title="Tools"
        lede="Faucets, a testnet sandbox, senders, explorers, the create-xrp starter, AI tools, and office hours. Links are only the ones published for this hub."
      />

      <div className="space-y-10">
        {toolGroups.map((group) => (
          <section key={group.title}>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-500">{group.title}</h2>
            <ul className="mt-3 grid gap-3 md:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.name} className="rounded-xl border border-white/10 bg-ink-900/50 p-5">
                  {item.href ? (
                    <a href={item.href} className="text-base text-info underline decoration-white/20 underline-offset-4">
                      {item.name}
                    </a>
                  ) : (
                    <p className="text-base text-mist-50">{item.name}</p>
                  )}
                  {item.meta ? <p className="mt-2 font-mono text-xs text-signal">{item.meta}</p> : null}
                  <p className="mt-2 text-sm leading-relaxed text-mist-400">{item.detail}</p>
                  {item.href ? <p className="mt-3 break-all font-mono text-[11px] text-mist-500">{item.href}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
