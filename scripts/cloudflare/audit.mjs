// Read-only Cloudflare audit. Run by .github/workflows/cloudflare-audit.yml with the repo secret
// CLOUDFLARE_AUDIT_TOKEN (a read-only token). Exits 1 if anything FAILs (e.g. a paid plan appears).
import { appendFileSync } from "node:fs";
import { createClient, requireEnv } from "./client.mjs";
import { evaluate, toMarkdown } from "./evaluate.mjs";

const { CLOUDFLARE_AUDIT_TOKEN: token, CLOUDFLARE_ACCOUNT_ID: account } = requireEnv("CLOUDFLARE_AUDIT_TOKEN", "CLOUDFLARE_ACCOUNT_ID");
const domain = process.env.ZONE_NAME ?? "mad-ben.dev";
const worker = process.env.WORKER_NAME ?? "mad-ben";
const cf = createClient(token);

const snapshot = { errors: {} };
const take = (label, res) => {
  if (!res.ok) snapshot.errors[label] = res.message;
  return res.ok ? res.result : undefined;
};

const verify = take("token", await cf.get("/user/tokens/verify"));
if (verify && verify.status !== "active") snapshot.errors.token = `token status is ${verify.status}`;

snapshot.subscriptions = take("billing subscriptions", await cf.get(`/accounts/${account}/subscriptions`));

const dev = take("workers.dev subdomain", await cf.get(`/accounts/${account}/workers/scripts/${worker}/subdomain`));
if (dev) snapshot.workersDevEnabled = Boolean(dev.enabled);

const until = new Date();
const since = new Date(until.getTime() - 7 * 24 * 3600 * 1000);
const analytics = take(
  "worker request analytics",
  await cf.graphql(
    `query ($account: String!, $since: Time!, $until: Time!) {
       viewer { accounts(filter: { accountTag: $account }) {
         workersInvocationsAdaptive(limit: 1000, filter: { datetime_geq: $since, datetime_leq: $until }) {
           sum { requests }
           dimensions { datetimeHour }
         }
       } }
     }`,
    { account, since: since.toISOString(), until: until.toISOString() }
  )
);
const rows = analytics?.viewer?.accounts?.[0]?.workersInvocationsAdaptive;
if (rows) {
  const perDay = new Map();
  for (const row of rows) {
    const day = row.dimensions.datetimeHour.slice(0, 10);
    perDay.set(day, (perDay.get(day) ?? 0) + row.sum.requests);
  }
  snapshot.workerRequestsPerDay = [...perDay].map(([date, requests]) => ({ date, requests }));
}

const buckets = take("R2 buckets", await cf.get(`/accounts/${account}/r2/buckets`));
if (buckets) {
  snapshot.r2Buckets = [];
  for (const { name } of buckets.buckets ?? []) {
    const usage = take(`R2 usage (${name})`, await cf.get(`/accounts/${account}/r2/buckets/${name}/usage`));
    snapshot.r2Buckets.push({ name, payloadSize: Number(usage?.payloadSize ?? 0), metadataSize: Number(usage?.metadataSize ?? 0) });
  }
}

const zones = take("zone lookup", await cf.get(`/zones?name=${encodeURIComponent(domain)}`));
const zone = zones?.[0];
if (zones && !zone) snapshot.errors["zone lookup"] = `no zone named ${domain} visible to this token`;
if (zone) {
  const z = `/zones/${zone.id}`;
  snapshot.zoneSettings = take("zone settings", await cf.get(`${z}/settings`));
  snapshot.dnssec = take("DNSSEC", await cf.get(`${z}/dnssec`))?.status;
  const bots = take("bot management", await cf.get(`${z}/bot_management`));
  if (bots) snapshot.botFightMode = Boolean(bots.fight_mode);
  // 404 on an entrypoint just means no rules have been created for that phase yet
  for (const [key, phase, label] of [
    ["customRules", "http_request_firewall_custom", "custom WAF rules"],
    ["rateLimitRules", "http_ratelimit", "rate limiting rules"],
  ]) {
    const res = await cf.get(`${z}/rulesets/phases/${phase}/entrypoint`);
    if (res.ok) snapshot[key] = res.result?.rules ?? [];
    else if (res.status === 404) snapshot[key] = [];
    else snapshot.errors[label] = res.message;
  }
  snapshot.dnsRecords = take("DNS records", await cf.get(`${z}/dns_records?per_page=100`));
}

const findings = evaluate(snapshot);
const markdown = toMarkdown(findings);
console.log(markdown);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown);
process.exit(findings.some((f) => f.level === "fail") ? 1 : 0);
