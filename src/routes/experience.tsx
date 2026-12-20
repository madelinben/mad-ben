import { createFileRoute } from "@tanstack/react-router";
import { AWARDS, CLIFTON, INTERESTS, ROLES, SKILLS, STRENGTHS } from "~/data/experience";

const KIND_LABEL = { work: "Work", education: "Education", volunteering: "Volunteering" } as const;

export const Route = createFileRoute("/experience")({
  head: () => ({ meta: [{ title: "Experience | mad-ben.dev" }] }),
  component: Experience,
});

function Experience() {
  return (
    <>
      <h1 className="font-display text-4xl font-bold">Experience</h1>
      <p className="mt-2 max-w-prose text-ink/80">
        The journey so far, newest first: from volunteering and a degree to a florist's delivery app and
        full stack work on ecommerce, email and AI.
      </p>
      <ol className="mt-10 border-l-2 border-ink/20 pl-6 sm:pl-10">
        {ROLES.map((r, i) => (
          <li
            key={r.title + r.org}
            className="timeline-item relative pb-12 last:pb-0"
            style={{ animationDelay: `${i * 120}ms` }}
          >
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-[calc(1.5rem+7px)] size-3 rounded-full border-2 border-accent sm:-left-[calc(2.5rem+7px)] ${
                i === 0 ? "bg-accent" : "bg-paper"
              }`}
            />
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              {r.period}
              <span className="sr-only">, </span>
              <span className="ml-2 font-normal normal-case tracking-normal text-ink/70">
                {KIND_LABEL[r.kind]}
              </span>
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold">{r.title}</h2>
            <p className="text-sm text-ink/70">{r.org}</p>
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
      <h2 className="font-display mt-14 text-2xl font-bold">Strengths</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-3">
        {STRENGTHS.map((t) => (
          <li key={t.title}>
            <p className="font-semibold">{t.title}</p>
            <p className="text-ink/80">{t.detail}</p>
          </li>
        ))}
      </ul>
      <h2 className="font-display mt-14 text-2xl font-bold">CliftonStrengths</h2>
      <p className="mt-2 max-w-prose text-ink/80">
        I took Gallup's CliftonStrengths assessment through work in {CLIFTON.date}. My profile leads
        with {CLIFTON.lead} themes. My top five:
      </p>
      <ol className="mt-4 grid max-w-prose gap-3">
        {CLIFTON.top5.map((t, i) => (
          <li key={t.name} className="flex gap-3">
            <span aria-hidden="true" className="font-display text-xl font-bold text-accent">
              {i + 1}
            </span>
            <p>
              <span className="font-semibold">{t.name}.</span> {t.how}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-4 max-w-prose">
        <span className="font-semibold">Next five:</span> {CLIFTON.next5.join(", ")}.
      </p>
      <p className="mt-2 max-w-prose text-sm text-ink/70">
        Descriptions are in my own words. CliftonStrengths® is a trademark of Gallup, Inc.{" "}
        <a className="underline" href="https://www.gallup.com/cliftonstrengths/en/252137/home.aspx">
          About the assessment
        </a>
        .
      </p>
      <h2 className="font-display mt-14 text-2xl font-bold">Away from the keyboard</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {INTERESTS.map((i) => (
          <li key={i.title}>
            <p className="font-semibold">{i.title}</p>
            <p className="text-ink/80">{i.detail}</p>
          </li>
        ))}
      </ul>
      <h2 className="font-display mt-14 text-2xl font-bold">Awards</h2>
      <ul className="mt-4 space-y-2">
        {AWARDS.map((a) => (
          <li key={a.title}>
            <span className="font-semibold">{a.title}</span>
            <span className="text-ink/70">
              {" "}
              · {a.org} · {a.date}
            </span>
            <span className="block text-ink/80">{a.detail}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
