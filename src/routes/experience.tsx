import { createFileRoute } from "@tanstack/react-router";
import { ROLES, SKILLS } from "~/data/experience";

export const Route = createFileRoute("/experience")({
  head: () => ({ meta: [{ title: "Experience | mad-ben.dev" }] }),
  component: Experience,
});

function Experience() {
  return (
    <>
      <h1 className="font-display text-4xl font-bold">Experience</h1>
      <ol className="mt-8 space-y-10">
        {ROLES.map((r) => (
          <li key={r.title + r.org}>
            <h2 className="font-display text-2xl font-bold">{r.title}</h2>
            <p className="text-sm text-ink/70">
              {r.org} · {r.period}
            </p>
            <p className="mt-2 max-w-prose">{r.summary}</p>
            {r.highlights.length > 0 && (
              <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5">
                {r.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      <h2 className="font-display mt-14 text-2xl font-bold">Skills</h2>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        {SKILLS.map((s) => (
          <div key={s.group}>
            <dt className="font-semibold">{s.group}</dt>
            <dd className="text-ink/80">{s.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
