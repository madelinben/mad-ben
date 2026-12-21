import { createFileRoute } from "@tanstack/react-router";
import { Portrait } from "~/components/Portrait";

const email = import.meta.env.VITE_SERVICE_EMAIL as string | undefined;

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact | mad-ben.dev" }] }),
  component: () => (
    <>
      <div className="flex flex-wrap items-center gap-6">
        <Portrait />
        <h1 className="font-display text-4xl font-bold">Contact</h1>
      </div>
      <ul className="mt-4 max-w-prose space-y-3">
        {email && (
          <li>
            <a className="underline" href={`mailto:${email}`}>
              Email
            </a>
          </li>
        )}
        <li>
          <a className="underline" href="https://www.linkedin.com/in/madelinben/">
            LinkedIn
          </a>
        </li>
        <li>
          <a className="underline" href="https://github.com/madelinben">
            GitHub
          </a>
        </li>
      </ul>
      <p className="mt-4 text-sm text-ink/70">There is no contact form on this site.</p>
    </>
  ),
});
