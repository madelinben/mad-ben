import assert from "node:assert/strict";
import test from "node:test";
import { evaluate, toMarkdown } from "./evaluate.mjs";

const level = (findings, id) => findings.find((f) => f.id === id)?.level;

test("a paid subscription fails the audit", () => {
  const f = evaluate({ subscriptions: [{ id: "a", price: 5, currency: "USD", frequency: "monthly", rate_plan: { public_name: "Workers Paid" } }] });
  assert.equal(level(f, "billing.paid"), "fail");
});

test("only $0 subscriptions pass", () => {
  assert.equal(level(evaluate({ subscriptions: [{ id: "a", price: 0 }] }), "billing.free"), "pass");
});

test("worker requests: pass, warn at 80%, fail at the cap", () => {
  const at = (requests) => level(evaluate({ workerRequestsPerDay: [{ date: "d", requests }] }), "workers.quota");
  assert.equal(at(10_000), "pass");
  assert.equal(at(80_000), "warn");
  assert.equal(at(100_000), "fail");
});

test("R2 storage: pass, warn at 80%, fail at 10 GB", () => {
  const gb = (n) => level(evaluate({ r2Buckets: [{ name: "a", payloadSize: n * 1024 ** 3 }] }), "r2.storage");
  assert.equal(gb(1), "pass");
  assert.equal(gb(8.5), "warn");
  assert.equal(gb(10), "fail");
});

test("flexible SSL fails, strict passes", () => {
  const ssl = (value) => level(evaluate({ zoneSettings: [{ id: "ssl", value }] }), "tls.mode");
  assert.equal(ssl("flexible"), "fail");
  assert.equal(ssl("strict"), "pass");
});

test("old minimum TLS warns", () => {
  assert.equal(level(evaluate({ zoneSettings: [{ id: "min_tls_version", value: "1.0" }] }), "tls.min"), "warn");
});

test("missing WAF, rate limit and bot fight mode warn", () => {
  const f = evaluate({ customRules: [], rateLimitRules: [], botFightMode: false });
  for (const id of ["waf.custom", "waf.ratelimit", "bots.fight"]) assert.equal(level(f, id), "warn");
});

test("DNS-only web records, missing SPF and DMARC warn", () => {
  const f = evaluate({ dnsRecords: [{ type: "A", name: "api.example.com", content: "1.2.3.4", proxied: false }] });
  for (const id of ["dns.proxied", "mail.spf", "mail.dmarc"]) assert.equal(level(f, id), "warn");
});

test("workers.dev enabled warns", () => {
  assert.equal(level(evaluate({ workersDevEnabled: true }), "workers.dev"), "warn");
});

test("unreadable endpoints are reported, never silently passed", () => {
  const f = evaluate({ errors: { "zone settings": "403 forbidden" } });
  assert.equal(level(f, "unreadable.zone settings"), "warn");
});

test("markdown lists failures first and escapes pipes", () => {
  const md = toMarkdown([
    { id: "a", level: "pass", title: "ok", detail: "" },
    { id: "b", level: "fail", title: "bad", detail: "x|y" },
  ]);
  assert.ok(md.indexOf("FAIL") < md.indexOf("PASS"));
  assert.ok(md.includes("x/y"));
});
