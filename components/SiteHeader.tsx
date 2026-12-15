"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/data/nav";

function normalize(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

export function SiteHeader() {
  const pathname = normalize(usePathname() || "/");
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-5">
        <Link href="/" className="shrink-0 font-mono text-sm tracking-tight text-mist-50" onClick={() => setOpen(false)}>
          xrpl-hub
        </Link>
        <nav className="ml-auto hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === normalize(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-2 py-1.5 text-[13px] ${
                  active ? "bg-white/5 text-mist-50" : "text-mist-400 hover:text-mist-50"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          className="ml-auto rounded-md border border-white/10 px-3 py-1.5 font-mono text-xs text-mist-100 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-white/10 bg-ink-950 xl:hidden" aria-label="Mobile">
          <ul className="mx-auto grid max-w-6xl gap-1 px-3 py-3">
            <li>
              <Link
                href="/"
                className="block rounded-md px-3 py-2 text-sm text-mist-100 hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                Home
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-md px-3 py-2 hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  <span className="block text-sm text-mist-50">{item.label}</span>
                  <span className="mt-0.5 block text-xs text-mist-500">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
