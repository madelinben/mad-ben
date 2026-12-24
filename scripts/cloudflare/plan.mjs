// Pure planning: current state + desired state -> list of changes. No network.
import { PREFIX } from "./rules.mjs";

const sameRule = (a, b) =>
  a.action === b.action && a.expression === b.expression && JSON.stringify(a.ratelimit ?? null) === JSON.stringify(b.ratelimit ?? null);

/** Setting changes: only those that differ. */
export function planSettings(current, desired) {
  const now = Object.fromEntries((current ?? []).map((s) => [s.id, s.value]));
  return Object.entries(desired)
    .filter(([id, value]) => now[id] !== value)
    .map(([id, value]) => ({ kind: "setting", id, from: now[id] ?? "unknown", to: value }));
}

/**
 * Ruleset for one phase: keep every rule we do not own, replace the ones we own.
 * Returns { rules, changed, error } where error is set when the plan would break the free-plan limit.
 */
export function planRuleset(currentRules, ours, limit) {
  const current = currentRules ?? [];
  const kept = current.filter((r) => !r.description?.startsWith(PREFIX));
  const oldOurs = current.filter((r) => r.description?.startsWith(PREFIX));
  const rules = [...kept, ...ours];
  const changed = oldOurs.length !== ours.length || ours.some((rule, i) => !oldOurs[i] || oldOurs[i].description !== rule.description || !sameRule(oldOurs[i], rule));
  if (rules.length > limit) return { rules, changed, error: `would have ${rules.length} rules, free plan allows ${limit}` };
  return { rules, changed };
}

/** Strip server-assigned fields from rules we send back. */
export const forWrite = (rule) => {
  const { id, version, last_updated, categories, logging, ...rest } = rule;
  return rest;
};
