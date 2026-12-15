import Link from "next/link";
import { snapshot } from "@/data/snapshot";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-mist-400 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-mist-500">xrpl-hub</p>
          <p className="mt-2 leading-relaxed">
            Independent community resource. Not affiliated with Ripple or the XRPL Foundation.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <p className="font-mono text-xs text-mist-500">Amendment figures as of {snapshot.asOf}</p>
          <div className="flex gap-4">
            <Link href="/about/" className="hover:text-mist-50">
              About
            </Link>
            <a href="https://xrpl.org/docs" className="hover:text-mist-50">
              xrpl.org/docs
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
