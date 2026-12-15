import { codeToHtml } from "shiki";

const languageMap = {
  javascript: "javascript",
  python: "python",
  bash: "bash",
  c: "c",
} as const;

export async function highlight(code: string, lang: keyof typeof languageMap): Promise<string> {
  return codeToHtml(code.replace(/^\n/, "").replace(/\s+$/, ""), {
    lang: languageMap[lang],
    theme: "github-dark-default",
  });
}
