import { PROJECTS } from "~/data/projects";

export const APEX = "mad-ben.dev";

export type HostDecision =
  | { kind: "pass" }
  | { kind: "redirect"; location: string }
  | { kind: "not-found" };

/** Decide what to do with a request URL. Pure so it is unit testable. */
export function decideHost(requestUrl: string): HostDecision {
  const url = new URL(requestUrl);
  const host = url.hostname.toLowerCase();
  if (host === APEX || host === `www.${APEX}`) {
    return host === `www.${APEX}`
      ? { kind: "redirect", location: `https://${APEX}${url.pathname}${url.search}` }
      : { kind: "pass" };
  }
  if (!host.endsWith(`.${APEX}`)) return { kind: "pass" }; // localhost, workers.dev previews
  const sub = host.slice(0, -(APEX.length + 1));
  const project = PROJECTS.find((p) => p.sub === sub);
  if (!project?.target) return { kind: "not-found" };
  return { kind: "redirect", location: project.target };
}
