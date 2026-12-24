import { useNavigate } from "@tanstack/react-router";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { INTERESTS, ROLES, STRENGTHS } from "~/data/experience";
import { PROJECTS } from "~/data/projects";

type Line = { id: number; kind: "in" | "out"; text: string };
let nextId = 0;
const line = (kind: Line["kind"], text: string): Line => ({ id: nextId++, kind, text });

const PAGES = {
  projects: "/projects",
  experience: "/experience",
  about: "/about",
  contact: "/contact",
} as const;
type Page = keyof typeof PAGES;
const isPage = (v: string): v is Page => Object.hasOwn(PAGES, v);

const HELP = [
  "help          this list",
  "ls            list the tools",
  "open <name>   open a tool, e.g. open strava-stats",
  "whoami        a short intro",
  "cd <page>     projects, experience, about or contact",
  "clear         clear the screen",
].join("\n");

const QUICK = ["help", "ls", "whoami", "open strava-stats"] as const;

/** Pretend shell for the "Command line" design. Opens only known projects and pages. */
export function HeroPrompt() {
  const navigate = useNavigate();
  const [lines, setLines] = useState<Line[]>(() => [
    line("out", "Type help, or tap a command below."),
  ]);
  const [value, setValue] = useState("");
  const screen = useRef<HTMLDivElement>(null);
  // Keep the newest output in view.
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll whenever lines change
  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) => {
    const input = raw.trim().toLowerCase();
    if (!input) return;
    const [cmd, arg = ""] = input.split(/\s+/, 2);
    const say = (text: string) => setLines((l) => [...l, line("in", input), line("out", text)]);
    if (cmd === "clear") return setLines([]);
    if (cmd === "help") return say(HELP);
    if (cmd === "ls") {
      return say(PROJECTS.map((p) => `${`${p.sub} `.padEnd(29)}${p.title}`).join("\n"));
    }
    if (cmd === "whoami") {
      const now = ROLES[0];
      const strengths = STRENGTHS.map((s) => s.title).join(", ");
      const hobbies = INTERESTS.slice(0, 4)
        .map((i) => i.title)
        .join(", ");
      return say(
        `Ben. ${now.title} at ${now.org}.\nStrengths: ${strengths}.\nOff the clock: ${hobbies}.`,
      );
    }
    if (cmd === "cd" && isPage(arg)) {
      say(`Opening ${PAGES[arg]}`);
      return navigate({ to: PAGES[arg] });
    }
    if (cmd === "open") {
      const p = PROJECTS.find((x) => x.sub === arg);
      const href = p && (p.view ?? p.target);
      if (!href) return say(`No live tool called "${arg}". Try ls.`);
      say(`Opening ${p.title}`);
      window.location.assign(href);
      return;
    }
    say(`Command not found: ${cmd}. Try help.`);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(value);
    setValue("");
  };

  return (
    <div className="hero-cli mt-6">
      <div
        ref={screen}
        className="cli-screen"
        role="log"
        aria-live="polite"
        aria-label="Command output"
      >
        {lines.map((l) => (
          <pre key={l.id} className={l.kind === "in" ? "cli-in" : "cli-out"}>
            {l.kind === "in" ? `$ ${l.text}` : l.text}
          </pre>
        ))}
      </div>
      <form onSubmit={submit} className="cli-form">
        <label htmlFor="cli-input" className="cli-label">
          $
        </label>
        <input
          id="cli-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Type a command"
          placeholder="help"
          maxLength={60}
        />
        <button type="submit">Run</button>
      </form>
      <fieldset className="cli-quick">
        <legend className="sr-only">Quick commands</legend>
        {QUICK.map((q) => (
          <button key={q} type="button" onClick={() => run(q)}>
            {q}
          </button>
        ))}
      </fieldset>
    </div>
  );
}
