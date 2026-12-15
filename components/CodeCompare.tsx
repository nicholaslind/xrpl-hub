import type { Snippet } from "@/data/types";
import { CodeBlock } from "./CodeBlock";

export async function CodeCompare({
  wrong,
  right,
}: {
  wrong?: Snippet[];
  right?: Snippet[];
}) {
  if (!wrong?.length && !right?.length) return null;

  const columns = (wrong?.length ? 1 : 0) + (right?.length ? 1 : 0);

  return (
    <div className={`mt-5 grid gap-4 ${columns > 1 ? "xl:grid-cols-2" : ""}`}>
      {wrong?.length ? (
        <div className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-danger">Wrong</p>
          {wrong.map((snippet) => (
            <CodeBlock
              key={`${snippet.lang}-${snippet.label}`}
              code={snippet.code}
              lang={snippet.lang}
              label={snippet.label}
              tone="wrong"
            />
          ))}
        </div>
      ) : null}
      {right?.length ? (
        <div className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">Right</p>
          {right.map((snippet) => (
            <CodeBlock
              key={`${snippet.lang}-${snippet.label}`}
              code={snippet.code}
              lang={snippet.lang}
              label={snippet.label}
              tone="right"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
