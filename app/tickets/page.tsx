import type { Metadata } from "next";
import { FlowList } from "@/components/FlowList";
import { PageHeader } from "@/components/PageHeader";
import { ticketSteps } from "@/data/tickets";

export const metadata: Metadata = {
  title: "Tickets",
  description: "TicketCreate and TicketSequence with Sequence 0, for out-of-order transactions.",
};

export default function TicketsPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Live on mainnet"
        title="Tickets"
        lede="A ticket is a reserved sequence number. TicketCreate sets them aside. A later transaction spends one by setting TicketSequence and Sequence 0, so it does not have to wait its turn in the account sequence."
      />
      <FlowList steps={ticketSteps} />
      <section className="mt-12 rounded-xl border border-white/10 bg-ink-900/50 p-5">
        <h2 className="text-base font-medium text-mist-50">Why the sequence has to be 0</h2>
        <p className="mt-2 text-sm leading-relaxed text-mist-300">
          A normal transaction consumes AccountRoot.Sequence. A ticket transaction consumes a Ticket object instead.
          If Sequence is anything other than 0, or if AccountTxnID is also set, xrpl-py rejects the model and the
          ledger rejects the transaction. After the ticket is used it is deleted, which frees that part of the owner
          reserve.
        </p>
      </section>
    </article>
  );
}
