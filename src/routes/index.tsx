import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroPrompt } from "~/components/HeroPrompt";
import { ProjectCard } from "~/components/ProjectCard";
import { SitePreview } from "~/components/SitePreview";
import { INTERESTS, ROLES, STRENGTHS } from "~/data/experience";
import { PROJECTS } from "~/data/projects";

export const Route = createFileRoute("/")({ component: Home });

const PLATFORMS = PROJECTS.filter((p) => p.category === "platform");
const TRY_NOW = PROJECTS.filter((p) => p.featured);
const CLIENT = PROJECTS.filter((p) => p.category === "client");
const CLIENT_LIVE = CLIENT.filter((p) => !p.comingSoon);
const CLIENT_SOON = CLIENT.filter((p) => p.comingSoon);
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

const BUTTON = "btn inline-flex min-h-11 items-center gap-2 rounded px-5 font-medium";
const PRIMARY = `${BUTTON} btn-primary bg-ink text-paper`;
const SECONDARY = `${BUTTON} border border-ink`;

// Layout, tiles and motion per design variant: styles/variants.css (.home, .tile-*).
function Home() {
  return (
    <div className="home">
      <section aria-labelledby="hello" className="tile tile-hero" data-label="~/hello.sh">
        <p className="eyebrow text-sm uppercase tracking-widest text-accent">Software developer</p>
        <h1 id="hello" className="hero-title font-display mt-3 text-5xl font-bold leading-tight">
          Hi, I am Ben.
        </h1>
        <p className="mt-4 max-w-prose text-lg text-ink/80">
          A full stack developer who likes building fast, accessible things that people actually
          use. By day I build ecommerce, email and AI systems. In my own time I build free tools for
          the things I love doing.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/experience" className={PRIMARY}>
            My experience
          </Link>
          <Link to="/about" className={SECONDARY}>
            About me
          </Link>
          <a href="#tools" className={SECONDARY}>
            Jump to the tools
          </a>
        </div>
        <HeroPrompt />
      </section>

      <aside aria-labelledby="glance" className="tile tile-glance" data-label="whoami">
        <h2 id="glance" className="font-display text-lg font-bold">
          At a glance
        </h2>
        <dl className="mt-3 space-y-3 text-sm">
          <div>
            <dt className="font-semibold">Now</dt>
            <dd className="text-ink/80">
              {NOW.title}, {NOW.org}
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Strengths</dt>
            <dd className="text-ink/80">{STRENGTHS.map((s) => s.title).join(", ")}</dd>
          </div>
          <div>
            <dt className="font-semibold">Outside work</dt>
            <dd className="text-ink/80">
              {INTERESTS.slice(0, 5)
                .map((i) => i.title)
                .join(", ")}
            </dd>
          </div>
        </dl>
      </aside>

      {/* Decorative ticker, shown only by variants that use it. */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {["first", "second"].flatMap((copy) =>
            STACK.map((t) => <span key={`${copy}-${t}`}>{t}</span>),
          )}
        </div>
      </div>

      <section
        id="tools"
        aria-labelledby="tools-title"
        className="tile tile-tools scroll-mt-4"
        data-label="~/tools"
      >
        <p className="eyebrow text-sm uppercase tracking-widest text-accent">
          Live and free to use
        </p>
        <h2 id="tools-title" className="font-display mt-2 text-3xl font-bold">
          Tools and projects
        </h2>
        <p className="mt-2 max-w-prose text-ink/80">
          Everything here is a real, working site. Open one and have a play.
        </p>

        <h3 className="font-display mt-8 text-xl font-bold">Platforms</h3>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          {PLATFORMS.map((p) => (
            <ProjectCard key={p.sub} p={p} />
          ))}
        </ul>

        <h3 className="font-display mt-8 text-xl font-bold">
          Built for clubs and local businesses
        </h3>
        <p className="mt-1 max-w-prose text-sm text-ink/80">
          Sites for my run club, a Chester coffee trailer and the florist where I did my internship.
          Each one has its own look. The previews below are the live sites, so scroll and click
          around.
        </p>
        <ul className="mt-3 grid gap-6 lg:grid-cols-2">
          {CLIENT_LIVE.map((p) => (
            <SitePreview key={p.sub} p={p} />
          ))}
        </ul>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLIENT_SOON.map((p) => (
            <ProjectCard key={p.sub} p={p} />
          ))}
        </ul>

        <h3 className="font-display mt-8 text-xl font-bold">Try one now</h3>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRY_NOW.map((p) => (
            <ProjectCard key={p.sub} p={p} />
          ))}
        </ul>
        <p className="mt-4">
          <Link to="/projects" className="inline-flex min-h-11 items-center underline">
            Browse all {PROJECTS.length} projects
          </Link>
        </p>
      </section>

      <section aria-labelledby="work" className="tile tile-work" data-label="~/work.md">
        <h2 id="work" className="font-display text-2xl font-bold">
          What I do professionally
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
            <li key={t} className="chip rounded-full border border-ink/30 px-3 py-1 text-sm">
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

      <section aria-labelledby="beyond" className="tile tile-beyond" data-label="~/life.md">
        <h2 id="beyond" className="font-display text-2xl font-bold">
          Beyond the code
        </h2>
        <p className="mt-1 max-w-prose text-ink/80">
          The tools come from what I do for fun, so they get tested by real use.
        </p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {INTERESTS.slice(0, 4).map((i) => (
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

      <section aria-labelledby="talk" className="tile tile-talk" data-label="~/contact">
        <h2 id="talk" className="font-display text-2xl font-bold">
          Say hello
        </h2>
        <p className="mt-2 max-w-prose text-ink/80">
          Hiring, collaborating or just curious about something here? Find me on LinkedIn or
          GitHub.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="https://www.linkedin.com/in/madelinben/" className={PRIMARY}>
            LinkedIn
          </a>
          <a href="https://github.com/madelinben" className={SECONDARY}>
            GitHub
          </a>
          <Link to="/contact" className={SECONDARY}>
            Contact
          </Link>
        </div>
      </section>
    </div>
  );
}
