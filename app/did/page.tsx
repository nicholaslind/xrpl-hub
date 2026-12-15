import type { Metadata } from "next";
import { CodeCompare } from "@/components/CodeCompare";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { didGotcha, didSteps } from "@/data/did";

export const metadata: Metadata = {
  title: "DID",
  description: "DIDSet and DIDDelete. The DID amendment is enabled on XRPL mainnet.",
};

export default function DidPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Enabled on mainnet"
        title="DID"
        lede="DIDSet creates or updates the DID ledger entry on your account. DIDDelete removes it. The DID and fixEmptyDID amendments are enabled. Samples fund wallets with fundWallet and generate_faucet_wallet."
      />
      <FlowList steps={didSteps} />
      <section className="mt-12 rounded-xl border border-white/10 bg-ink-900/50 p-5">
        <h2 className="text-base font-medium text-mist-50">{didGotcha.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-mist-300">{didGotcha.summary}</p>
        <CodeCompare
          wrong={[
            { lang: "javascript", label: "xrpl.js", code: `URI: "https://example.com/did.json",` },
            { lang: "python", label: "xrpl-py", code: `uri="https://example.com/did.json",` },
          ]}
          right={[
            {
              lang: "javascript",
              label: "xrpl.js",
              code: `import { convertStringToHex } from "xrpl";\n\nURI: convertStringToHex("xrpl-hub-did"),`,
            },
            {
              lang: "python",
              label: "xrpl-py",
              code: `from xrpl.utils import str_to_hex\n\nuri=str_to_hex("xrpl-hub-did"),`,
            },
          ]}
        />
      </section>
    </article>
  );
}
