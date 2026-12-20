import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroArt } from "~/components/HeroArt";
import { ProjectCard } from "~/components/ProjectCard";
import { INTERESTS, ROLES, STRENGTHS } from "~/data/experience";
import { PROJECTS } from "~/data/projects";

export const Route = createFileRoute("/")({ component: Home });

const PLATFORMS = PROJECTS.filter((p) => p.category === "platform");
const TRY_NOW = PROJECTS.filter((p) => p.featured);
const NOW = ROLES[0];
const STACK = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PHP",
  "React Native",
  "Cloudflare Workers",
  "Shopify API",
  "AI SDK",
  "AWS SES",
] as const;

const BUTTON = "inline-flex min-h-11 items-center rounded px-5 font-medium";

function Home() {
  return (
    <>
      <section className="grid items-center gap-8 py-12 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-widest text-accent">Software developer</p>
          <h1 className="font-display mt-3 text-5xl font-bold leading-tight">
            Useful things, carefully made.
          </h1>
          <p className="mt-4 max-w-prose text-lg text-ink/80">
            I am Ben, a full stack developer. This is my portfolio and the front door to the free
            tools I build for sport, running, planning and music. They are all live, so go and play
            with them.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/projects" className={`${BUTTON} bg-ink text-paper`}>
              Try the tools
            </Link>
            <Link to="/experience" className={`${BUTTON} border border-ink`}>
              See my experience
            </Link>
          </div>
        </div>
        <div className="flex justify-center text-ink">
          <HeroArt />
        </div>
      </section>

      <section aria-labelledby="platforms">
        <h2 id="platforms" className="font-display text-2xl font-bold">
          Start here
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {PLATFORMS.map((p) => (
            <ProjectCard key={p.sub} p={p} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="try" className="mt-14">
        <h2 id="try" className="font-display text-2xl font-bold">
          Try one now
        </h2>
        <p className="mt-1 text-ink/80">Quick to open, no sign-up needed to have a look.</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRY_NOW.map((p) => (
            <ProjectCard key={p.sub} p={p} />
          ))}
        </ul>
        <p className="mt-4">
          <Link to="/projects" className="inline-flex min-h-11 items-center underline">
            All {PROJECTS.length} projects
          </Link>
        </p>
      </section>

      <section aria-labelledby="work" className="mt-14 rounded-lg border border-ink/20 p-6">
        <h2 id="work" className="font-display text-2xl font-bold">
          The day job
        </h2>
        <p className="mt-1 text-sm text-ink/70">
          {NOW.title} · {NOW.org} · {NOW.period}
        </p>
        <p className="mt-3 max-w-prose">
          I build and run ecommerce, email, AI automation and digital content systems, from the
          Shopify sync and warehouse backend to the customer-facing sites and apps.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Main technologies">
          {STACK.map((t) => (
            <li key={t} className="rounded-full border border-ink/30 px-3 py-1 text-sm">
              {t}
            </li>
          ))}
        </ul>
        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          {STRENGTHS.map((s) => (
            <div key={s.title}>
              <dt className="font-semibold">{s.title}</dt>
              <dd className="text-sm text-ink/80">{s.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">
          <Link to="/experience" className="inline-flex min-h-11 items-center underline">
            Full experience, skills and strengths
          </Link>
        </p>
      </section>

      <section aria-labelledby="beyond" className="mt-14">
        <h2 id="beyond" className="font-display text-2xl font-bold">
          Beyond the code
        </h2>
        <p className="mt-1 max-w-prose text-ink/80">
          The tools come from the things I do for fun, so they get tested by real use.
        </p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {INTERESTS.slice(0, 3).map((i) => (
            <li key={i.title}>
              <p className="font-semibold">{i.title}</p>
              <p className="text-sm text-ink/80">{i.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <Link to="/about" className="inline-flex min-h-11 items-center underline">
            More about me
          </Link>
        </p>
      </section>

      <section aria-labelledby="talk" className="mt-14 border-t border-ink/20 pt-10">
        <h2 id="talk" className="font-display text-2xl font-bold">
          Say hello
        </h2>
        <p className="mt-2 max-w-prose text-ink/80">
          Hiring, collaborating or just curious about something here? Find me on LinkedIn or
          GitHub.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="https://www.linkedin.com/in/madelinben/" className={`${BUTTON} bg-ink text-paper`}>
            LinkedIn
          </a>
          <a href="https://github.com/madelinben" className={`${BUTTON} border border-ink`}>
            GitHub
          </a>
          <Link to="/contact" className={`${BUTTON} border border-ink`}>
            Contact
          </Link>
        </div>
      </section>
    </>
  );
}
