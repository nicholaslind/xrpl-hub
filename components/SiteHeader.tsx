"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navGroups } from "@/data/nav";

function normalize(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

export function SiteHeader() {
  const pathname = normalize(usePathname() || "/");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  function closeAll() {
    setMenuOpen(false);
    setOpenGroup(null);
  }

  useEffect(() => {
    setMenuOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const body = document.body;
    const root = document.documentElement;
    const scrollY = window.scrollY;
    const previous = {
      bodyOverflow: body.style.overflow,
      rootOverflow: root.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
    };

    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    // iOS Safari still pans the page when only overflow is hidden. Pin the body.
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    function onResize() {
      if (window.matchMedia("(min-width: 1024px)").matches) setMenuOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      body.style.overflow = previous.bodyOverflow;
      root.style.overflow = previous.rootOverflow;
      body.style.position = previous.bodyPosition;
      body.style.top = previous.bodyTop;
      body.style.left = previous.bodyLeft;
      body.style.right = previous.bodyRight;
      body.style.width = previous.bodyWidth;
      window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink-950/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-5">
          <Link href="/" className="shrink-0 font-mono text-sm tracking-tight text-mist-50" onClick={closeAll}>
            xrpl-hub
          </Link>
          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navGroups.map((group) => {
              const active = group.items.some((item) => pathname === normalize(item.href));
              const expanded = openGroup === group.id;
              return (
                <div key={group.id} className="relative">
                  <button
                    type="button"
                    className={`rounded-md px-2.5 py-1.5 text-[13px] ${
                      active || expanded ? "bg-white/5 text-mist-50" : "text-mist-400 hover:text-mist-50"
                    }`}
                    aria-expanded={expanded}
                    aria-controls={`nav-${group.id}`}
                    onClick={() => setOpenGroup(expanded ? null : group.id)}
                  >
                    {group.label}
                  </button>
                  {expanded ? (
                    <div
                      id={`nav-${group.id}`}
                      className="absolute right-0 top-full z-50 mt-2 w-72 rounded-xl border border-white/10 bg-ink-900 p-2 shadow-frame"
                    >
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block rounded-md px-3 py-2 hover:bg-white/5"
                          aria-current={pathname === normalize(item.href) ? "page" : undefined}
                          onClick={closeAll}
                        >
                          <span className="block text-sm text-mist-50">{item.label}</span>
                          <span className="mt-0.5 block text-xs leading-snug text-mist-500">{item.description}</span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>
          <button
            type="button"
            className="ml-auto rounded-md border border-white/10 px-3 py-1.5 font-mono text-xs text-mist-100 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      {menuOpen ? (
        <div className="fixed inset-x-0 top-14 z-30 h-[calc(100dvh-3.5rem)] lg:hidden">
          <button type="button" className="absolute inset-0 bg-black/50" aria-label="Close menu" onClick={closeAll} />
          <nav
            id="mobile-nav"
            className="relative z-10 max-h-[calc(100dvh-3.5rem-3rem)] overflow-y-auto overscroll-contain border-b border-white/10 bg-ink-950"
            aria-label="Mobile"
          >
            <div className="mx-auto max-w-6xl px-3 py-3">
              <Link href="/" className="block rounded-md px-3 py-2 text-sm text-mist-100 hover:bg-white/5" onClick={closeAll}>
                Home
              </Link>
              {navGroups.map((group) => (
                <section key={group.id} className="mt-3">
                  <h2 className="px-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mist-500">{group.label}</h2>
                  <ul className="mt-1">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className="block rounded-md px-3 py-2 hover:bg-white/5" onClick={closeAll}>
                          <span className="block text-sm text-mist-50">{item.label}</span>
                          <span className="mt-0.5 block text-xs text-mist-500">{item.description}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
