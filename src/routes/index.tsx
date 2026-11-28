import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroArt } from "~/components/HeroArt";
import { ProjectCard } from "~/components/ProjectCard";
import { PROJECTS } from "~/data/projects";

export const Route = createFileRoute("/")({ component: Home });

const FEATURED = PROJECTS.filter((p) => p.category === "platform");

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
            Full stack developer. I build fast, accessible web apps and small tools for real
            hobbies: sport, running, music and getting people outside.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex min-h-11 items-center rounded bg-ink px-5 font-medium text-paper"
          >
            See all projects
          </Link>
        </div>
        <div className="flex justify-center text-ink">
          <HeroArt />
        </div>
      </section>
      <section aria-labelledby="featured">
        <h2 id="featured" className="font-display text-2xl font-bold">
          Featured
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {FEATURED.map((p) => (
            <ProjectCard key={p.sub} p={p} />
          ))}
        </ul>
      </section>
    </>
  );
}
