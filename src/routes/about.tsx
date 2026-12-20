import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About | mad-ben.dev" }] }),
  component: () => (
    <>
      <h1 className="font-display text-4xl font-bold">About</h1>
      <div className="mt-4 max-w-prose space-y-4">
        <p>
          I am Ben, a full stack web developer and Software Engineering graduate. I started with a
          delivery route app for a florist, then spent three years at Eden Ecommerce building
          ecommerce, email, AI automation and digital content systems.
        </p>
        <p>
          Outside work I build small, free tools for hobbies: sport scoring, running, planning and
          music. They live on subdomains of this site and are open to use.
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
