import { createFileRoute, Link } from "@tanstack/react-router";
import { Portrait } from "~/components/Portrait";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About | mad-ben.dev" }] }),
  component: () => (
    <>
      <div className="flex flex-wrap items-center gap-6">
        <Portrait />
        <h1 className="font-display text-4xl font-bold">About</h1>
      </div>
      <div className="mt-4 max-w-prose space-y-4">
        <p>
          I am Ben, a full stack web developer and Software Engineering graduate of Liverpool John
          Moores University. I started with a delivery route app for a florist, and since late 2023
          I have been a developer at Eden Ecommerce, building ecommerce, email, AI automation and
          digital content systems on Next.js, React Native and PHP.
        </p>
        <p>
          I like owning a feature from idea to production: a TypeScript, React and Node stack, with
          integrations such as Shopify, Google Ads and Spotify, and a habit of keeping things fast,
          reliable and accessible. I am detail-oriented, self-managed and happy working inside a
          team, which comes from years of retail and hospitality work, supervising new staff and
          volunteering as a youth leader. My CliftonStrengths lead with Positivity, Restorative,
          Developer, Learner and Input.
        </p>
        <p>
          Away from the keyboard I run weekly with CHSTR, a Chester run club, try football and
          padel, hike, play guitar and hold a karate black belt. Moving to Chester for work, the
          club gave me a great group of friends and plenty of new hobbies. It is also where the
          small, free tools on this site come from: sport scoring, running, planning and music, all
          open to use from the projects page.
        </p>
        <p>
          Find me on{" "}
          <a className="underline" href="https://github.com/madelinben">
            GitHub
          </a>{" "}
          and{" "}
          <a className="underline" href="https://www.linkedin.com/in/madelinben/">
            LinkedIn
          </a>
          .
        </p>
        <p>
          See my{" "}
          <Link className="underline" to="/experience">
            experience
          </Link>{" "}
          and{" "}
          <Link className="underline" to="/projects">
            projects
          </Link>
          .
        </p>
      </div>
    </>
  ),
});
