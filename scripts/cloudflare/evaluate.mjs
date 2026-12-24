// Pure audit rules: snapshot of Cloudflare state in, findings out. No network, so it is unit tested.
// Free-tier limits used here: Workers 100,000 requests/day, R2 10 GB storage.

export const WORKERS_FREE_DAILY_REQUESTS = 100_000;
export const R2_FREE_STORAGE_BYTES = 10 * 1024 ** 3;
const WARN_AT = 0.8;

const pass = (id, title, detail = "") => ({ id, level: "pass", title, detail });
const warn = (id, title, detail = "") => ({ id, level: "warn", title, detail });
const fail = (id, title, detail = "") => ({ id, level: "fail", title, detail });

/** Settings come back as [{id, value}]. */
const settingsMap = (list = []) => Object.fromEntries(list.map((s) => [s.id, s.value]));

function billing(snap) {
  if (!snap.subscriptions) return [];
  const paid = snap.subscriptions.filter((s) => Number(s.price) > 0);
  if (paid.length === 0) {
    return [pass("billing.free", "No paid subscriptions on the account", `${snap.subscriptions.length} subscription(s), all $0`)];
  }
  return paid.map((s) =>
    fail(
      "billing.paid",
      `Paid subscription: ${s.rate_plan?.public_name ?? s.id}`,
      `${s.price} ${s.currency}/${s.frequency}. Cancel it in Billing if you did not mean to pay.`
    )
  );
}

function workerRequests(snap) {
  const days = snap.workerRequestsPerDay;
  if (!days) return [];
  const peak = Math.max(0, ...days.map((d) => d.requests));
  const detail = `Peak ${peak.toLocaleString("en-GB")} of ${WORKERS_FREE_DAILY_REQUESTS.toLocaleString("en-GB")} free requests/day over ${days.length} day(s).`;
  if (peak >= WORKERS_FREE_DAILY_REQUESTS) return [fail("workers.quota", "Worker hit the free daily request cap", `${detail} Past the cap requests error until 00:00 UTC.`)];
  if (peak >= WORKERS_FREE_DAILY_REQUESTS * WARN_AT) return [warn("workers.quota", "Worker near the free daily request cap", detail)];
  return [pass("workers.quota", "Worker requests are well inside the free cap", detail)];
}

function r2(snap) {
  if (!snap.r2Buckets) return [];
  const total = snap.r2Buckets.reduce((sum, b) => sum + (b.payloadSize ?? 0) + (b.metadataSize ?? 0), 0);
  const gb = (total / 1024 ** 3).toFixed(2);
  const detail = `${snap.r2Buckets.length} bucket(s), ${gb} GB stored of 10 GB free. R2 bills overage and needs a card on file.`;
  if (total >= R2_FREE_STORAGE_BYTES) return [fail("r2.storage", "R2 storage is over the free tier", detail)];
  if (total >= R2_FREE_STORAGE_BYTES * WARN_AT) return [warn("r2.storage", "R2 storage is close to the free tier", detail)];
  return [pass("r2.storage", "R2 storage is inside the free tier", detail)];
}

function workersDev(snap) {
  if (snap.workersDevEnabled === undefined) return [];
  return snap.workersDevEnabled
    ? [warn("workers.dev", "workers.dev address is enabled", "A second hostname that skips your zone WAF and rate limits. Disable it in Workers > Settings > Domains once the custom domain works.")]
    : [pass("workers.dev", "workers.dev address is disabled")];
}

function tls(settings) {
  const out = [];
  const ssl = settings.ssl;
  if (ssl === "strict") out.push(pass("tls.mode", "SSL mode is Full (strict)"));
  else if (ssl === "full") out.push(warn("tls.mode", "SSL mode is Full, not strict", "Strict also checks the origin certificate."));
  else if (ssl !== undefined) out.push(fail("tls.mode", `SSL mode is ${ssl}`, "Use Full (strict). Flexible or Off sends traffic to the origin unencrypted."));
  const min = settings.min_tls_version;
  if (min !== undefined) {
    out.push(Number(min) >= 1.2 ? pass("tls.min", `Minimum TLS ${min}`) : warn("tls.min", `Minimum TLS is ${min}`, "Raise to 1.2."));
  }
  if (settings.always_use_https !== undefined) {
    out.push(settings.always_use_https === "on" ? pass("tls.https", "Always Use HTTPS is on") : warn("tls.https", "Always Use HTTPS is off"));
  }
  if (settings.tls_1_3 !== undefined) {
    out.push(settings.tls_1_3 === "off" ? warn("tls.13", "TLS 1.3 is off") : pass("tls.13", "TLS 1.3 is on"));
  }
  return out;
}

function protection(snap, settings) {
  const out = [];
  if (settings.security_level !== undefined) {
    const ok = ["medium", "high", "under_attack"].includes(settings.security_level);
    out.push(ok ? pass("sec.level", `Security level ${settings.security_level}`) : warn("sec.level", `Security level is ${settings.security_level}`, "Use Medium or higher."));
  }
  if (settings.browser_check !== undefined) {
    out.push(settings.browser_check === "on" ? pass("sec.bic", "Browser Integrity Check is on") : warn("sec.bic", "Browser Integrity Check is off"));
  }
  if (snap.botFightMode !== undefined) {
    out.push(snap.botFightMode ? pass("bots.fight", "Bot Fight Mode is on") : warn("bots.fight", "Bot Fight Mode is off", "Free and challenges known bad bots."));
  }
  if (snap.dnssec !== undefined) {
    out.push(snap.dnssec === "active" ? pass("dns.dnssec", "DNSSEC is active") : warn("dns.dnssec", `DNSSEC is ${snap.dnssec}`, "Enable it and add the DS record at your registrar."));
  }
  if (snap.customRules) {
    out.push(
      snap.customRules.length > 0
        ? pass("waf.custom", `${snap.customRules.length} custom WAF rule(s)`, "Free plan allows 5.")
        : warn("waf.custom", "No custom WAF rules", "Add rules to block scanner paths (run the Cloudflare security workflow in plan mode).")
    );
  }
  if (snap.rateLimitRules) {
    out.push(
      snap.rateLimitRules.length > 0
        ? pass("waf.ratelimit", `${snap.rateLimitRules.length} rate limiting rule(s)`, "Free plan allows 1.")
        : warn("waf.ratelimit", "No rate limiting rule", "Add one for POSTs and /auth to slow credential stuffing and scraping.")
    );
  }
  return out;
}

const hasRecord = (records, test) => records.some(test);

function dns(snap) {
  if (!snap.dnsRecords) return [];
  const out = [];
  const web = snap.dnsRecords.filter((r) => ["A", "AAAA", "CNAME"].includes(r.type));
  const exposed = web.filter((r) => !r.proxied && !r.name.startsWith("_"));
  out.push(
    exposed.length === 0
      ? pass("dns.proxied", "All web DNS records are proxied")
      : warn("dns.proxied", `${exposed.length} web record(s) are DNS-only`, `${exposed.map((r) => r.name).join(", ")}: these reveal the origin IP and skip WAF and DDoS protection.`)
  );
  const spf = hasRecord(snap.dnsRecords, (r) => r.type === "TXT" && r.content.includes("v=spf1"));
  const dmarc = hasRecord(snap.dnsRecords, (r) => r.type === "TXT" && r.name.startsWith("_dmarc") && r.content.includes("v=DMARC1"));
  out.push(spf ? pass("mail.spf", "SPF record present") : warn("mail.spf", "No SPF record", "Anyone can spoof mail from your domain."));
  out.push(dmarc ? pass("mail.dmarc", "DMARC record present") : warn("mail.dmarc", "No DMARC record", "Add a _dmarc TXT record, start with p=none."));
  return out;
}

/** snapshot -> findings. `snap.errors` lists endpoints that could not be read. */
export function evaluate(snap) {
  const settings = settingsMap(snap.zoneSettings);
  const findings = [
    ...billing(snap),
    ...workerRequests(snap),
    ...r2(snap),
    ...workersDev(snap),
    ...tls(settings),
    ...protection(snap, settings),
    ...dns(snap),
  ];
  for (const [check, message] of Object.entries(snap.errors ?? {})) {
    findings.push(warn(`unreadable.${check}`, `Could not check ${check}`, `${message}. Add the permission to the audit token or check it by hand.`));
  }
  return findings;
}

const ICON = { pass: "PASS", warn: "WARN", fail: "FAIL" };

export function toMarkdown(findings) {
  const count = (level) => findings.filter((f) => f.level === level).length;
  const order = { fail: 0, warn: 1, pass: 2 };
  const rows = [...findings]
    .sort((a, b) => order[a.level] - order[b.level])
    .map((f) => `| ${ICON[f.level]} | ${f.title} | ${f.detail.replaceAll("|", "/")} |`);
  return [
    "# Cloudflare audit",
    "",
    `${count("fail")} fail, ${count("warn")} warn, ${count("pass")} pass.`,
    "",
    "| Result | Check | Detail |",
    "|---|---|---|",
    ...rows,
    "",
  ].join("\n");
}
