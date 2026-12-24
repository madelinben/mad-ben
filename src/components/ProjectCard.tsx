import { ExternalLink } from "lucide-react";
import type { Project } from "~/data/projects";
import { track } from "~/lib/analytics";

export function ProjectCard({ p }: { p: Project }) {
  const alias = p.comingSoon ? null : `https://${p.sub}.mad-ben.dev`;
  const href = p.view ?? p.target ?? alias;
  return (
    <li className="card flex flex-col gap-2 rounded-lg border border-ink/20 p-4 transition-colors hover:border-accent">
      <h3 className="font-display text-lg font-semibold">{p.title}</h3>
      <p className="flex-1 text-sm text-ink/80">{p.blurb}</p>
      <div className="flex flex-wrap gap-3 text-sm">
        {href ? (
          <a
            href={href}
            onClick={() => track("outbound_click", { sub: p.sub, kind: "live" })}
            className="flex min-h-11 items-center gap-1 underline"
          >
            View <span className="sr-only">{p.title}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : (
          <span className="flex min-h-11 items-center text-ink/70">Live demo coming soon</span>
        )}
        {p.repo && (
          <a href={`https://github.com/${p.repo}`} className="flex min-h-11 items-center underline">
            Source <span className="sr-only">for {p.title}</span>
          </a>
        )}
      </div>
    </li>
  );
}
