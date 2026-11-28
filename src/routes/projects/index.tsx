import { createFileRoute } from "@tanstack/react-router";
import { ProjectCard } from "~/components/ProjectCard";
import { ARCHIVE } from "~/data/archive";
import { PROJECTS, type ProjectCategory } from "~/data/projects";

export const Route = createFileRoute("/projects/")({
  head: () => ({ meta: [{ title: "Projects | mad-ben.dev" }] }),
  component: Projects,
});

const LABELS: Record<ProjectCategory, string> = {
  platform: "Platforms",
  games: "Games and scoring",
  running: "Running and fitness",
  organise: "Organise",
  hobbies: "Hobbies",
  social: "Social",
};

function Projects() {
  const groups = (Object.keys(LABELS) as ProjectCategory[])
    .map((c) => ({ c, items: PROJECTS.filter((p) => p.category === c) }))
    .filter((g) => g.items.length > 0);
  return (
    <>
      <h1 className="font-display text-4xl font-bold">Projects</h1>
      <p className="mt-2 text-ink/80">Each lives on its own subdomain of mad-ben.dev.</p>
      {groups.map((g) => (
        <section key={g.c} aria-labelledby={g.c} className="mt-10">
          <h2 id={g.c} className="font-display text-2xl font-bold">
            {LABELS[g.c]}
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((p) => (
              <ProjectCard key={p.sub} p={p} />
            ))}
          </ul>
        </section>
      ))}
      <section aria-labelledby="archive" className="mt-14">
        <h2 id="archive" className="font-display text-2xl font-bold">
          Earlier work
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {ARCHIVE.map((a) => (
            <li key={a.title} className="rounded-lg border border-ink/20 p-4">
              <h3 className="font-display text-lg font-semibold">{a.title}</h3>
              <p className="mt-1 text-sm text-ink/80">{a.blurb}</p>
              {a.repo && (
                <a
                  className="mt-2 inline-flex min-h-11 items-center underline"
                  href={`https://github.com/${a.repo}`}
                >
                  Source
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
