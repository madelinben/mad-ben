import { readConsent } from "~/lib/consent";
import { currentVariant, type VariantId } from "~/lib/variants";

type EventMap = {
  project_open: { sub: string };
  outbound_click: { sub: string; kind: "live" | "repo" };
  design_view: { path: string };
  design_switch: { to: VariantId };
};

/**
 * Typed events. No PII, no free text. Sent only after analytics consent.
 * Every event carries the design variant so each arm of the split test can be compared.
 */
export function track<K extends keyof EventMap>(name: K, params: EventMap[K]) {
  if (readConsent() !== "granted") return;
  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  gtag?.("event", name, { ...params, design_variant: currentVariant() });
}
