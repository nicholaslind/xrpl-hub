export type Lang = "javascript" | "python" | "bash";

export type Snippet = {
  lang: Lang;
  label: string;
  code: string;
};
