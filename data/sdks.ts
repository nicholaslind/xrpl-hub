export type SdkRow = {
  id: string;
  language: string;
  library: string;
  install: string;
  version: string;
  docs: string;
  repo: string | null;
  repoLabel: string;
};

/**
 * Versions and the xrpl.js install command come from the hub content list.
 * Repo URLs are only filled when the GitHub org and repo name were both given.
 * Anything else stays "see repo" with no guessed URL.
 */
export const sdks: SdkRow[] = [
  {
    id: "javascript",
    language: "JavaScript / TypeScript",
    library: "xrpl.js",
    install: "npm install xrpl",
    version: "v5.3.0",
    docs: "https://xrpl.org/resources",
    repo: "https://github.com/XRPLF/xrpl.js",
    repoLabel: "XRPLF/xrpl.js",
  },
  {
    id: "python",
    language: "Python",
    library: "xrpl-py",
    install: "pip install xrpl-py",
    version: "v5.2.0",
    docs: "https://xrpl.org/resources",
    repo: "https://github.com/XRPLF/xrpl-py",
    repoLabel: "XRPLF/xrpl-py",
  },
  {
    id: "java",
    language: "Java",
    library: "xrpl4j",
    install: "see repo",
    version: "v3.3.0",
    docs: "https://xrpl.org/resources",
    repo: "https://github.com/XRPLF/xrpl4j",
    repoLabel: "XRPLF/xrpl4j",
  },
  {
    id: "go",
    language: "Go",
    library: "xrpl-go",
    install: "see repo",
    version: "see repo",
    docs: "https://xrpl.org/resources",
    repo: null,
    repoLabel: "see repo",
  },
  {
    id: "php",
    language: "PHP",
    library: "XRPL_PHP",
    install: "see repo",
    version: "see repo",
    docs: "https://xrpl.org/resources",
    repo: null,
    repoLabel: "see repo",
  },
  {
    id: "ruby",
    language: "Ruby",
    library: "XRPB",
    install: "see repo",
    version: "see repo",
    docs: "https://xrpl.org/resources",
    repo: null,
    repoLabel: "see repo",
  },
  {
    id: "rust",
    language: "Rust",
    library: "xrpl-rust",
    install: "see repo",
    version: "v1.3.0",
    docs: "https://xrpl.org/resources",
    repo: null,
    repoLabel: "see repo",
  },
  {
    id: "cpp",
    language: "C++",
    library: "libxrpl",
    install: "see repo",
    version: "see repo",
    docs: "https://xrpl.org/resources",
    repo: null,
    repoLabel: "see repo",
  },
  {
    id: "xrpl-client",
    language: "JavaScript",
    library: "xrpl-client",
    install: "see repo",
    version: "see repo",
    docs: "https://xrpl.org/resources",
    repo: null,
    repoLabel: "see repo",
  },
  {
    id: "xrpl-accountlib",
    language: "JavaScript",
    library: "xrpl-accountlib",
    install: "see repo",
    version: "see repo",
    docs: "https://xrpl.org/resources",
    repo: null,
    repoLabel: "see repo",
  },
  {
    id: "flutter",
    language: "Flutter / Dart",
    library: "xrpl_flutter_sdk",
    install: "see repo",
    version: "v0.5.0",
    docs: "https://xrpl.org/resources",
    repo: null,
    repoLabel: "see repo",
  },
];

export const namedRepos = {
  xrplf: [
    { name: "xrpld", href: "https://github.com/XRPLF/xrpld" },
    { name: "xrpl.js", href: "https://github.com/XRPLF/xrpl.js" },
    { name: "xrpl-py", href: "https://github.com/XRPLF/xrpl-py" },
    { name: "xrpl4j", href: "https://github.com/XRPLF/xrpl4j" },
    { name: "XRPL-Standards", href: "https://github.com/XRPLF/XRPL-Standards" },
  ],
  ripple: [
    { name: "simpleXRPL", href: "https://github.com/ripple/simpleXRPL" },
    { name: "explorer", href: "https://github.com/ripple/explorer" },
    { name: "xrpl-up", href: "https://github.com/ripple/xrpl-up" },
    { name: "xrpl-mpp-sdk", href: "https://github.com/ripple/xrpl-mpp-sdk" },
  ],
};
