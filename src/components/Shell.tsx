import { Link, useRouterState } from "@tanstack/react-router";
import { type ReactNode, useEffect } from "react";
import { ThemeToggle } from "~/components/ThemeToggle";
import { track } from "~/lib/analytics";

const NAV = [
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => track("design_view", { path }), [path]);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-paper focus:p-3"
      >
        Skip to content
      </a>
      <header className="site-header mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-5">
        <Link to="/" className="site-logo font-display text-xl font-bold tracking-tight">
          mad-ben<span className="text-accent">.dev</span>
        </Link>
        <nav aria-label="Main" className="flex flex-wrap items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="flex min-h-11 items-center rounded px-3 hover:underline [&.active]:underline"
            >
              {n.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </header>
      <main id="main" className="mx-auto max-w-5xl px-4 pb-24">
        {children}
      </main>
      <footer className="site-footer mx-auto flex max-w-5xl flex-wrap gap-x-5 gap-y-2 border-t border-ink/20 px-4 py-8 text-sm">
        <Link to="/privacy">Privacy</Link>
        <Link to="/cookies">Cookies</Link>
        <Link to="/accessibility">Accessibility</Link>
        <a href="https://github.com/madelinben">GitHub</a>
      </footer>
    </>
  );
}
