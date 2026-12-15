import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { discord, learning } from "@/data/community";
import { namedRepos } from "@/data/sdks";

export const metadata: Metadata = {
  title: "Community",
  description: "XRPL Discord channels, GitHub orgs, XRPL Commons, XRPL Academy, and grants.",
};

export default function CommunityPage() {
  return (
    <article>
      <PageHeader
        eyebrow="People"
        title="Community"
        lede="Where to ask, which GitHub orgs hold the code, and where funding is listed. Channel guidance follows the channel names."
      />

      <section>
        <h2 className="text-lg font-medium text-mist-50">Discord</h2>
        <p className="mt-2 text-sm text-mist-300">
          <a href={discord.href} className="text-info underline decoration-white/20 underline-offset-4">
            discord.gg/xrpl
          </a>
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {discord.channels.map((channel) => (
            <li key={channel.name} className="rounded-xl border border-white/10 bg-ink-900/50 p-4">
              <p className="font-mono text-sm text-signal">{channel.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist-300">{channel.use}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-white/10 p-5">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-500">GitHub · XRPLF</h2>
          <ul className="mt-3 space-y-2">
            {namedRepos.xrplf.map((repo) => (
              <li key={repo.href}>
                <a href={repo.href} className="text-sm text-info underline decoration-white/20 underline-offset-4">
                  {repo.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-white/10 p-5">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-500">GitHub · ripple</h2>
          <ul className="mt-3 space-y-2">
            {namedRepos.ripple.map((repo) => (
              <li key={repo.href}>
                <a href={repo.href} className="text-sm text-info underline decoration-white/20 underline-offset-4">
                  {repo.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-medium text-mist-50">Learn and funding</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {learning.map((item) => (
            <li key={item.name} className="rounded-xl border border-white/10 p-5">
              {item.href ? (
                <a href={item.href} className="text-base text-info underline decoration-white/20 underline-offset-4">
                  {item.name}
                </a>
              ) : (
                <p className="text-base text-mist-50">{item.name}</p>
              )}
              <p className="mt-2 text-sm leading-relaxed text-mist-400">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
