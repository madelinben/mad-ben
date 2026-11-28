import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/accessibility")({
  head: () => ({ meta: [{ title: "Accessibility | mad-ben.dev" }] }),
  component: () => (
    <>
      <h1 className="font-display text-4xl font-bold">Accessibility</h1>
      <div className="mt-4 max-w-prose space-y-4">
        <p>
          This site aims to meet WCAG 2.2 AA. Motion is turned off if your device asks for reduced
          motion.
        </p>
        <p>If something does not work for you, email me and I will fix it.</p>
      </div>
    </>
  ),
});
