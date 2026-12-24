import assert from "node:assert/strict";
import test from "node:test";
import { forWrite, planRuleset, planSettings } from "./plan.mjs";
import { CUSTOM_RULES, PREFIX, RATE_LIMIT_RULES } from "./rules.mjs";

test("settings: only differing values are planned", () => {
  const plan = planSettings([{ id: "ssl", value: "flexible" }, { id: "tls_1_3", value: "on" }], { ssl: "strict", tls_1_3: "on" });
  assert.deepEqual(plan, [{ kind: "setting", id: "ssl", from: "flexible", to: "strict" }]);
});

test("ruleset: first run adds our rules and keeps foreign ones", () => {
  const foreign = { id: "x", description: "mine", action: "block", expression: "true" };
  const { rules, changed } = planRuleset([foreign], CUSTOM_RULES, 5);
  assert.equal(changed, true);
  assert.equal(rules[0], foreign);
  assert.equal(rules.length, 1 + CUSTOM_RULES.length);
});

test("ruleset: rerun with identical rules is a no-op", () => {
  const live = CUSTOM_RULES.map((r, i) => ({ ...r, id: `id${i}`, version: "1" }));
  assert.equal(planRuleset(live, CUSTOM_RULES, 5).changed, false);
});

test("ruleset: an edited expression is detected", () => {
  const live = CUSTOM_RULES.map((r) => ({ ...r, expression: "false" }));
  assert.equal(planRuleset(live, CUSTOM_RULES, 5).changed, true);
});

test("ruleset: exceeding the free-plan limit is an error, not a silent truncate", () => {
  const foreign = Array.from({ length: 4 }, (_, i) => ({ description: `f${i}`, action: "block", expression: "true" }));
  assert.ok(planRuleset(foreign, CUSTOM_RULES, 5).error);
});

test("all our rules carry the ownership prefix and stay inside free limits", () => {
  for (const r of [...CUSTOM_RULES, ...RATE_LIMIT_RULES]) assert.ok(r.description.startsWith(PREFIX));
  assert.ok(CUSTOM_RULES.length <= 5);
  assert.ok(RATE_LIMIT_RULES.length <= 1);
  assert.equal(RATE_LIMIT_RULES[0].ratelimit.period, 10);
});

test("forWrite drops server fields", () => {
  assert.deepEqual(forWrite({ id: "a", version: "2", last_updated: "t", action: "block", expression: "e" }), { action: "block", expression: "e" });
});
