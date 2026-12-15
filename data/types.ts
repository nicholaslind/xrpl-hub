export type Lang = "javascript" | "python" | "bash" | "c";

export type Snippet = {
  lang: Lang;
  label: string;
  code: string;
};
