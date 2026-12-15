import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">404</p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight">This page is not on the hub.</h1>
      <p className="mt-4 text-mist-300">The route does not match one of the nine sections.</p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-md bg-signal px-4 py-2 text-sm font-medium text-ink-950"
      >
        Back to home
      </Link>
    </div>
  );
}
