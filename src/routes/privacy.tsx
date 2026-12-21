import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy | mad-ben.dev" }] }),
  component: () => (
    <>
      <h1 className="font-display text-4xl font-bold">Privacy</h1>
      <div className="mt-4 max-w-prose space-y-4">
        <p>This site stores nothing about you unless you accept optional analytics cookies.</p>
        <p>
          If you accept, Google Analytics records anonymised page views, clicks on project links
          and which design version you were shown. You can change your choice by clearing site
          data.
        </p>
        <p>No accounts, forms or personal data are collected here.</p>
      </div>
    </>
  ),
});
