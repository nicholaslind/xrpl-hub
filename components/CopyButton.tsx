"use client";

import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("error");
    }
    window.setTimeout(() => setState("idle"), 1600);
  }

  const label = state === "copied" ? "Copied" : state === "error" ? "Copy failed" : "Copy";

  return (
    <button type="button" className="copy-btn" onClick={onCopy} aria-live="polite">
      {label}
    </button>
  );
}
