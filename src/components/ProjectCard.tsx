import { ExternalLink } from "lucide-react";
import type { Project } from "~/data/projects";
import { track } from "~/lib/analytics";

export function ProjectCard({ p }: { p: Project }) {
  const href = p.view ?? p.target ?? `https://${p.sub}.mad-ben.dev`;
  return (
    <li className="card flex flex-col gap-2 rounded-lg border border-ink/20 p-4 transition-colors hover:border-accent">
      <h3 className="font-display text-lg font-semibold">{p.title}</h3>
      <p className="flex-1 text-sm text-ink/80">{p.blurb}</p>
      <div className="flex flex-wrap gap-3 text-sm">
        <a
          href={href}
          onClick={() => track("outbound_click", { sub: p.sub, kind: "live" })}
          className="flex min-h-11 items-center gap-1 underline"
        >
          View <span className="sr-only">{p.title}</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
        {p.repo && (
          <a href={`https://github.com/${p.repo}`} className="flex min-h-11 items-center underline">
            Source <span className="sr-only">for {p.title}</span>
          </a>
        )}
      </div>
    </li>
  );
}
