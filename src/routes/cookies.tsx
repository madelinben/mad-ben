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
          If you pick Light or Dark, that choice is kept in your browser (<code>theme-pref</code>).
          System, the default, stores nothing.
        </p>
        <p>
          The site is testing a few designs. If you choose one, or accept analytics and are shown
          one at random, its name is kept in your browser (<code>design-variant</code>) so it stays
          the same between pages. It holds no personal data and is never sent anywhere on its own;
          with analytics accepted, events note which design was shown.
        </p>
        <p>
          Analytics cookies (Google Analytics) are only set if you press Accept. Reject is the
          default.
        </p>
      </div>
    </>
  ),
});
