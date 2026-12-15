export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="mb-10 max-w-3xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">{eyebrow}</p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight text-mist-50 sm:text-4xl">{title}</h1>
      <p className="mt-4 text-base leading-relaxed text-mist-300 sm:text-lg">{lede}</p>
    </header>
  );
}
