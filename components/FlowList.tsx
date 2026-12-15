import { CodePair } from "./CodePair";

export type FlowStep = {
  id: string;
  title: string;
  description: string;
  javascript: string;
  python: string;
};

export async function FlowList({ steps }: { steps: FlowStep[] }) {
  return (
    <div className="mt-10 space-y-12">
      {steps.map((step, index) => (
        <section key={step.id} id={step.id} className="scroll-mt-24">
          <p className="font-mono text-[11px] text-signal">{String(index + 1).padStart(2, "0")}</p>
          <h2 className="mt-2 text-xl font-medium text-mist-50">{step.title}</h2>
          <p className="mt-2 mb-4 max-w-3xl text-sm leading-relaxed text-mist-300">{step.description}</p>
          <CodePair javascript={step.javascript} python={step.python} />
        </section>
      ))}
    </div>
  );
}
