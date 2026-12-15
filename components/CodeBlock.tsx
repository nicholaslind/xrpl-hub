import { highlight } from "@/lib/highlight";
import type { Lang } from "@/data/types";
import { CopyButton } from "./CopyButton";

export async function CodeBlock({
  code,
  lang,
  label,
  tone,
}: {
  code: string;
  lang: Lang;
  label?: string;
  tone?: "wrong" | "right";
}) {
  const html = await highlight(code, lang);
  const toneClass = tone === "wrong" ? "tone-wrong" : tone === "right" ? "tone-right" : "";

  return (
    <figure className={`code-frame ${toneClass}`}>
      <figcaption>
        <span>{label ?? lang}</span>
        <CopyButton text={code.replace(/^\n/, "").replace(/\s+$/, "")} />
      </figcaption>
      <div className="code-scroll" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
