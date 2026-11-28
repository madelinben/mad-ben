import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About | mad-ben.dev" }] }),
  component: () => (
    <>
      <h1 className="font-display text-4xl font-bold">About</h1>
      <div className="mt-4 max-w-prose space-y-4">
        <p>
          I am a software developer who builds small, well-made tools. Everything here is free to
          use.
        </p>
        <p>
          Projects are listed on the{" "}
          <a className="underline" href="/projects">
            projects page
          </a>
          .
        </p>
      </div>
    </>
  ),
});
