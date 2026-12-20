import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About | mad-ben.dev" }] }),
  component: () => (
    <>
      <h1 className="font-display text-4xl font-bold">About</h1>
      <div className="mt-4 max-w-prose space-y-4">
        <p>
          I am Ben, a full stack web developer and Software Engineering graduate of Liverpool John
          Moores University. I started with a delivery route app for a florist, then spent three
          years at Eden Ecommerce building ecommerce, email, AI automation and digital content
          systems.
        </p>
        <p>
          I like owning a feature from idea to production: a TypeScript, React and Node stack, with
          integrations such as Shopify, Google Ads and Spotify, and a habit of keeping things fast
          and accessible. I am detail-oriented, self-managed and happy working inside a team.
        </p>
        <p>
          Outside work I build small, free tools for hobbies: sport scoring, running, planning and
          music. I also like creative code (p5.js and Three.js), small games and embedded projects
          in C++ and C#. The tools are open to use from the projects page.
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
