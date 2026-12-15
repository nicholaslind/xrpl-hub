import type { Metadata } from "next";
import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { PageHeader } from "@/components/PageHeader";
import { about } from "@/data/about";
import { nav } from "@/data/nav";

export const metadata: Metadata = {
  title: "About",
  description: "xrpl-hub is an independent community resource, not affiliated with Ripple or the XRPL Foundation.",
};

export default function AboutPage() {
  return (
    <article>
      <PageHeader eyebrow="v1" title="About" lede={about.summary} />

      <div className="rounded-xl border border-warn/40 bg-warn/5 px-5 py-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-warn">Affiliation</p>
        <p className="mt-2 text-base text-mist-50">{about.notAffiliated}</p>
      </div>

      <section className="mt-8 max-w-3xl">
        <h2 className="text-lg font-medium text-mist-50">What is on the hub</h2>
        <ul className="mt-3 space-y-2 text-sm text-mist-300">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-mist-50 underline decoration-white/20 underline-offset-4">
                {item.label}
              </Link>
              <span className="text-mist-400"> — {item.description}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 max-w-3xl text-sm leading-relaxed text-mist-300">
        <h2 className="text-lg font-medium text-mist-50">Official sources</h2>
        <p className="mt-3">
          Protocol facts on this site are taken from the published docs, the developer portal, and the resource pages.
          Docs:{" "}
          <a href="https://xrpl.org/docs" className="text-mist-50 underline decoration-white/20 underline-offset-4">
            xrpl.org/docs
          </a>
          . Developer portal:{" "}
          <a href="https://xrpl.org/develop" className="text-mist-50 underline decoration-white/20 underline-offset-4">
            xrpl.org/develop
          </a>
          . Resources:{" "}
          <a href="https://xrpl.org/resources" className="text-mist-50 underline decoration-white/20 underline-offset-4">
            xrpl.org/resources
          </a>
          . Amendment numbers on the board are a snapshot. Change them in <code className="font-mono text-mist-100">data/amendments.ts</code> and
          the date in <code className="font-mono text-mist-100">data/snapshot.ts</code>.
        </p>
      </section>

      <section className="mt-8 max-w-3xl rounded-xl border border-white/10 p-5">
        <h2 className="text-lg font-medium text-mist-50">Donate</h2>
        <div className="mt-4 flex min-w-0 items-start gap-3">
          <p className="min-w-0 flex-1 break-all font-mono text-sm leading-relaxed text-mist-50">{about.donation.address}</p>
          <CopyButton text={about.donation.address} />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-mist-300">{about.donation.tagNote}</p>
        <p className="mt-2 text-sm leading-relaxed text-mist-300">{about.donation.reserveNote}</p>
      </section>
    </article>
  );
}
