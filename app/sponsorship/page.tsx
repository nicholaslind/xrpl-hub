import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { sponsorshipFields } from "@/data/sponsorship";

export const metadata: Metadata = {
  title: "Sponsorship",
  description: "The Sponsor amendment is not enabled. SponsorshipSet is in the libraries and is not live on mainnet.",
};

export default function SponsorshipPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Not enabled"
        title="Sponsorship"
        lede="SponsorshipSet is how a sponsor would cover another account's fees and owner reserve. The Sponsor amendment is not enabled on mainnet, so this page does not include a transaction you can submit."
      />

      <aside className="rounded-xl border border-warn/40 bg-warn/5 p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-warn">Sponsor amendment: not enabled</p>
        <p className="mt-2 text-sm leading-relaxed text-mist-200">
          A feature request to s1.ripple.com on Dec 15, 2026 reported Sponsor as supported and not enabled. xrpl-py
          5.2.0 and xrpl.js 5.3.0 already contain the transaction model. Known amendments describe it as XLS-68,
          sponsored fees and reserves, and note that fixCleanup3_4_0 fixes a reserve-accounting bug in it. The
          amendment is still off, so the fields below are the library schema, not a testnet script.
        </p>
        <p className="mt-2 text-sm text-mist-400">
          Reference:{" "}
          <a href="https://xrpl.org/resources/known-amendments" className="text-info underline decoration-white/20 underline-offset-4">
            known amendments
          </a>
          .
        </p>
      </aside>

      <section className="mt-8">
        <h2 className="text-lg font-medium text-mist-50">What the model describes</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist-300">
          A sponsor would create a Sponsorship ledger entry for a sponsee and fund a fee budget and an owner-reserve
          budget. The sponsee keeps their own keys. Either party can delete the object. Creating or changing it is
          the sponsor's transaction.
        </p>
        <ul className="mt-4 space-y-3">
          {sponsorshipFields.map((field) => (
            <li key={field.name} className="rounded-xl border border-white/10 p-4">
              <p className="font-mono text-sm text-signal">{field.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist-300">{field.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
