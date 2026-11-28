import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cookies")({
  head: () => ({ meta: [{ title: "Cookies | mad-ben.dev" }] }),
  component: () => (
    <>
      <h1 className="font-display text-4xl font-bold">Cookies</h1>
      <div className="mt-4 max-w-prose space-y-4">
        <p>
          One preference is stored in your browser (<code>consent-v1</code>) to remember your
          choice.
        </p>
        <p>
          Analytics cookies (Google Analytics) are only set if you press Accept. Reject is the
          default.
        </p>
      </div>
    </>
  ),
});
