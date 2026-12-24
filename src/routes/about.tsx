import { createFileRoute, Link } from "@tanstack/react-router";
import { Portrait } from "~/components/Portrait";
import { CLIFTON, INTERESTS, SKILLS, STRENGTHS } from "~/data/experience";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About | mad-ben.dev" }] }),
  component: About,
});

const GALLUP = "https://www.gallup.com/cliftonstrengths/en/252137/home.aspx";

function About() {
  return (
    <div className="grid gap-6">
      <section aria-labelledby="about" className="tile tile-hero" data-label="~/about.md">
        <div className="flex flex-wrap items-center gap-6">
          <Portrait />
          <div className="min-w-0 flex-1">
            <p className="eyebrow text-sm uppercase tracking-widest text-accent">About</p>
            <h1 id="about" className="font-display mt-2 text-4xl font-bold">
              Ben Madelin
            </h1>
            <p className="mt-2 text-lg">Full stack developer, Chester.</p>
          </div>
        </div>
        <div className="mt-6 max-w-prose space-y-4">
          <p>
            Software Engineering graduate of Liverpool John Moores University. Since late 2023 I
            have been a developer at Eden Ecommerce, building ecommerce, email, AI automation and
            digital content systems on Next.js, React Native and PHP.
          </p>
          <p>
            I like owning a feature from idea to production, keeping things fast, reliable and
            accessible, and working closely with the people who use it. Years of retail,
            hospitality and youth leadership taught me to communicate clearly and pull a team
            together.
          </p>
        </div>
      </section>

      <section aria-labelledby="skills" className="tile tile-tools" data-label="~/skills.json">
        <h2 id="skills" className="font-display text-2xl font-bold">
          Technical skills
        </h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((s) => (
            <div key={s.group} className="card p-4">
              <dt className="font-bold uppercase">{s.group}</dt>
              <dd>
                <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={s.group}>
                  {s.items.map((item) => (
                    <li key={item} className="chip px-2 py-0.5 text-xs">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="clifton" className="tile tile-glance" data-label="~/strengths.md">
        <h2 id="clifton" className="font-display text-2xl font-bold">
          CliftonStrengths
        </h2>
        <p className="mt-2 max-w-prose">
          I took Gallup's CliftonStrengths assessment through work in {CLIFTON.date}. My profile
          leads with {CLIFTON.lead} themes.
        </p>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CLIFTON.top5.map((t, i) => (
            <li key={t.name} className="card p-4">
              <span className="font-display block text-4xl font-extrabold leading-none text-accent">
                {i + 1}
              </span>
              <p className="mt-2 font-bold uppercase">{t.name}</p>
              <p className="mt-1 text-sm">{t.how}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-bold">Next five</span>
          <ul className="flex flex-wrap gap-1.5" aria-label="Next five themes">
            {CLIFTON.next5.map((n, i) => (
              <li key={n} className="chip px-2 py-0.5 text-sm">
                {i + 6}. {n}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-sm">
          Descriptions are in my own words. CliftonStrengths® is a trademark of Gallup, Inc.{" "}
          <a className="underline" href={GALLUP}>
            About the assessment
          </a>
          .
        </p>
      </section>

      <section aria-labelledby="work-style" className="tile tile-work" data-label="~/how-i-work.md">
        <h2 id="work-style" className="font-display text-2xl font-bold">
          How I work
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {STRENGTHS.map((t) => (
            <li key={t.title} className="card p-4">
              <p className="font-bold uppercase">{t.title}</p>
              <p className="mt-1 text-sm">{t.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="life" className="tile" data-label="~/life.md">
        <h2 id="life" className="font-display text-2xl font-bold">
          Away from the keyboard
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INTERESTS.map((i) => (
            <li key={i.title}>
              <p className="font-bold">{i.title}</p>
              <p className="text-sm">{i.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more" className="tile tile-talk" data-label="~/links">
        <h2 id="more" className="font-display text-2xl font-bold">
          More
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/experience" className="btn btn-primary inline-flex min-h-11 items-center px-5">
            Experience timeline
          </Link>
          <Link to="/projects" className="btn inline-flex min-h-11 items-center px-5">
            Projects
          </Link>
          <a
            href="https://github.com/madelinben"
            className="btn inline-flex min-h-11 items-center px-5"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/madelinben/"
            className="btn inline-flex min-h-11 items-center px-5"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}
