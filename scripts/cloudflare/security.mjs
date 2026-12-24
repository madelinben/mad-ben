// Cloudflare security baseline. `plan` (default) only reads and prints a diff. `apply` writes it.
//   node scripts/cloudflare/security.mjs plan
//   node scripts/cloudflare/security.mjs apply
// Run through .github/workflows/cloudflare-security.yml, never with a token on a laptop.
import { appendFileSync } from "node:fs";
import { createClient, requireEnv } from "./client.mjs";
import { forWrite, planRuleset, planSettings } from "./plan.mjs";
import { BOT_FIGHT_MODE, CUSTOM_RULES, LIMITS, RATE_LIMIT_RULES, SETTINGS } from "./rules.mjs";

const mode = process.argv[2] ?? "plan";
if (!["plan", "apply"].includes(mode)) {
  console.error("Usage: security.mjs plan|apply");
  process.exit(2);
}
const apply = mode === "apply";
const tokenName = apply ? "CLOUDFLARE_SECURITY_TOKEN" : "CLOUDFLARE_AUDIT_TOKEN";
const env = requireEnv(tokenName);
const domain = process.env.ZONE_NAME ?? "mad-ben.dev";
const cf = createClient(env[tokenName], { allowWrites: apply });

const lines = [`# Cloudflare security ${apply ? "apply" : "plan"} for ${domain}`, ""];
let failed = false;
const note = (text) => lines.push(text);
const stop = (text) => {
  failed = true;
  note(`- ERROR ${text}`);
};

const zones = await cf.get(`/zones?name=${encodeURIComponent(domain)}`);
const zone = zones.result?.[0];
if (!zone) {
  stop(`zone ${domain} not found (${zones.message || "empty result"})`);
} else {
  const z = `/zones/${zone.id}`;

  const settings = await cf.get(`${z}/settings`);
  if (!settings.ok) stop(`read settings: ${settings.message}`);
  else {
    const changes = planSettings(settings.result, SETTINGS);
    note(changes.length ? "## Settings" : "## Settings\n- already as desired");
    for (const c of changes) {
      note(`- ${c.id}: ${c.from} -> ${c.to}`);
      if (apply) {
        const res = await cf.patch(`${z}/settings/${c.id}`, { value: c.to });
        if (!res.ok) stop(`set ${c.id}: ${res.message}`);
      }
    }
  }

  const bots = await cf.get(`${z}/bot_management`);
  if (!bots.ok) stop(`read bot management: ${bots.message}`);
  else if (Boolean(bots.result?.fight_mode) !== BOT_FIGHT_MODE) {
    note(`## Bot Fight Mode\n- ${Boolean(bots.result?.fight_mode)} -> ${BOT_FIGHT_MODE}`);
    if (apply) {
      const res = await cf.put(`${z}/bot_management`, { fight_mode: BOT_FIGHT_MODE });
      if (!res.ok) stop(`set bot fight mode: ${res.message}`);
    }
  } else note("## Bot Fight Mode\n- already as desired");

  for (const [phase, ours] of [
    ["http_request_firewall_custom", CUSTOM_RULES],
    ["http_ratelimit", RATE_LIMIT_RULES],
  ]) {
    const path = `${z}/rulesets/phases/${phase}/entrypoint`;
    const current = await cf.get(path);
    if (!current.ok && current.status !== 404) {
      stop(`read ${phase}: ${current.message}`);
      continue;
    }
    const plan = planRuleset(current.result?.rules, ours, LIMITS[phase]);
    note(`## ${phase}`);
    if (plan.error) {
      stop(`${phase}: ${plan.error}`);
      continue;
    }
    if (!plan.changed) {
      note("- already as desired");
      continue;
    }
    for (const r of ours) note(`- ${r.action}: ${r.description}\n  \`${r.expression}\``);
    if (apply) {
      const res = await cf.put(path, { rules: plan.rules.map(forWrite) });
      if (!res.ok) stop(`write ${phase}: ${res.message}`);
    }
  }
}

if (!apply) note("\nPlan only. Nothing was changed. Run the workflow again with apply = true and approve the environment to apply.");
const out = lines.join("\n");
console.log(out);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${out}\n`);
process.exit(failed ? 1 : 0);
