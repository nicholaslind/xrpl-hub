import { CodeBlock } from "./CodeBlock";

export async function CodePair({
  javascript,
  python,
  jsLabel = "xrpl.js",
  pyLabel = "xrpl-py",
}: {
  javascript: string;
  python: string;
  jsLabel?: string;
  pyLabel?: string;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div id="javascript" className="scroll-mt-24">
        <CodeBlock code={javascript} lang="javascript" label={jsLabel} />
      </div>
      <div id="python" className="scroll-mt-24">
        <CodeBlock code={python} lang="python" label={pyLabel} />
      </div>
    </div>
  );
}
