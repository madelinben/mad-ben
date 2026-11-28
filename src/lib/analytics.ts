import { readConsent } from "~/lib/consent";

type EventMap = {
  project_open: { sub: string };
  outbound_click: { sub: string; kind: "live" | "repo" };
};

/** Typed events. No PII, no free text. Sent only after analytics consent. */
export function track<K extends keyof EventMap>(name: K, params: EventMap[K]) {
  if (readConsent() !== "granted") return;
  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  gtag?.("event", name, params);
}
