import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact | mad-ben.dev" }] }),
  component: () => (
    <>
      <h1 className="font-display text-4xl font-bold">Contact</h1>
      <div className="mt-4 max-w-prose space-y-4">
        <p>Email is the best way to reach me. There is no form on this site.</p>
        <p>
          <a
            className="underline"
            href={`mailto:${import.meta.env.VITE_SERVICE_EMAIL ?? "hello@mad-ben.dev"}`}
          >
            Send an email
          </a>
        </p>
      </div>
    </>
  ),
});
