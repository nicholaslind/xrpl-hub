import type { Metadata } from "next";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { credentialSteps } from "@/data/credentials";

export const metadata: Metadata = {
  title: "Credentials",
  description: "CredentialCreate, CredentialAccept, and CredentialDelete. The Credentials amendment is enabled.",
};

export default function CredentialsPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Enabled on mainnet"
        title="Credentials"
        lede="An issuer creates a credential, the subject accepts it, and either party can delete it. The Credentials amendment is enabled. These samples still run against testnet."
      />
      <FlowList steps={credentialSteps} />
      <section className="mt-12 rounded-xl border border-white/10 bg-ink-900/50 p-5">
        <h2 className="text-base font-medium text-mist-50">Hex, and not valid until accepted</h2>
        <p className="mt-2 text-sm leading-relaxed text-mist-300">
          CredentialType and URI are hex. CredentialType is at most 128 characters. A CredentialCreate that the
          subject never accepts does not count as an accepted credential. Deposit authorization can later require
          CredentialIDs on a Payment, but that field is separate from these three transactions.
        </p>
      </section>
    </article>
  );
}
