# Cloudflare audit and security baseline

Ported from get-out-there-website. Both run only in GitHub Actions.

| Workflow | Does | Secret |
|---|---|---|
| `cloudflare-audit.yml` | Weekly read-only check, fails on a paid subscription or blown free quota | `CLOUDFLARE_AUDIT_TOKEN` |
| `cloudflare-security.yml` | `plan` shows the diff, `apply` writes it after approval | audit token, `CLOUDFLARE_SECURITY_TOKEN` |

## Setup

1. Audit token, all **Read**. Account: Workers Scripts, Workers R2 Storage, Account Analytics, Billing.
   Zone `mad-ben.dev`: Zone, Zone Settings, DNS, Firewall Services, Bot Management, Analytics.
   Save as repository secret `CLOUDFLARE_AUDIT_TOKEN`.
2. GitHub > Settings > Environments: create `cloudflare-security`, add yourself as required reviewer, limit it to `main`.
3. Security token, zone `mad-ben.dev` only: Zone Settings Edit, Firewall Services Edit, Bot Management Edit, Zone Read.
   Save as a secret **in that environment only**.
4. Run **Cloudflare audit**, then **Cloudflare security** with apply off. Read the plan, then apply.

Zone settings, WAF rules and the rate limit also affect `*.mad-ben.dev`, including music-studio.

## By hand (mad-ben.dev sends no mail)

- TXT `@`: `v=spf1 -all`
- TXT `_dmarc`: `v=DMARC1; p=reject`
- DNS > Settings: enable DNSSEC.
