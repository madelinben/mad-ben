# Platform rules (ALWAYS APPLY — strict)

Shared across get-out-there, mad-ben, music-studio. Keep the three copies identical.
Owner site: mad-ben.dev. get-out-there.app and music-studio are projects of mad-ben.dev.

## Scope (hard stop)
- Work ONLY in repositories owned by the `madelinben` GitHub account (this repo, mad-ben, music-studio and the `madelinben/*` tool repos). Never clone, push to, open PRs/issues on, comment on, fork, star or change settings of any repo outside `madelinben`. Third-party repos are read-only reference (docs/package source), never a place to write.
- Only use accounts, tokens and services that belong to the owner for these projects. Never use another account's credentials.

## Infrastructure goes through GitHub Actions only (hard stop)
- Every infrastructure check, audit, change, migration, secret rotation or deploy for Cloudflare, Neon, R2, DNS, Railway, Stripe or any other hosted service runs in a GitHub Actions workflow in the owning `madelinben` repo. Never run it from this machine, a Claude session, a local script, MCP tool or curl.
- Forbidden locally, read AND write: `wrangler`, `cloudflared`, `neonctl`, `neon` CLI, `psql`/`drizzle-kit migrate|push` against a hosted database, `curl`/`fetch` to `api.cloudflare.com`, `console.neon.tech`/`neon.tech` API, `api.stripe.com` or any provider management API, and any Cloudflare/Neon MCP tool. Local code may only talk to the local docker dev database.
- Need a check or change? Add or edit a workflow (`workflow_dispatch` for on-demand, `schedule` only if essential) that uses a token created for that workflow only, scoped to least privilege and stored as a GitHub Actions secret. Changes that mutate infrastructure run behind a protected GitHub Environment with required approval and a dry-run/plan job first. Read the result from the workflow run logs/summary (`gh run view`), never by touching the service directly.
- Never read, print, export or reuse credentials from the shell profile, `.bash_aliases`, `.env*`, `~/.config` or the clipboard. If a secret is needed, tell the owner which GitHub secret to create.
- Anything the Actions route cannot do (a dashboard-only toggle): write the exact manual steps for the owner and stop. Do not work around it.

## Cloudflare (hard stop)
- You MUST NEVER run `wrangler`, `npx wrangler`, `pnpm wrangler`, `cloudflared`, or any Cloudflare API/CLI/MCP command that reads secrets or changes anything. Not for deploy, DNS, secrets, KV, R2, D1, tail, nothing.
- All Cloudflare changes happen in GitHub Actions only (`.github/workflows/deploy.yml`), with a dedicated token created for that repo. If a task needs a Cloudflare change, edit the workflow/`wrangler.toml` and tell the user which manual step is theirs.
- Token rules: one new token per repo, least scope (Workers Scripts:Edit on the one account; Zone DNS/Workers Routes:Edit only on the zone that needs it). Stored as GitHub Actions secrets only. Never in the repo, logs, `.env*` committed, docs or chat. Never reuse an old/global key.
- Workers Builds stays OFF (Actions deploys). Pin third-party actions by commit SHA. Workflow `permissions: contents: read` by default.

## Free tier (hard stop, £0)
- Nothing may incur cost. Before adding any service, binding, dependency or feature check it against the limits below. If unsure it is free, do not add it; ask.
- Cloudflare Workers free: 100k requests/day shared by ALL Workers on the account, 10 ms CPU/request, 3 MiB compressed Worker size. No Durable Objects/Queues/paid add-ons, no Workers Paid, no Images/Stream/Argo.
- Neon free: one project per app, each within its storage and compute-hour allowance (re-check current limits before creating one). Use the pooled URL at runtime, direct URL only for migrations. No paid add-ons.
- R2/KV/D1 only inside current free quota; default to browser-local storage when in doubt.
- GitHub Actions: keep workflows cheap (cache pnpm, cancel superseded runs, no cron unless needed).
- No always-on servers (Railway/Fly/VMs), no GPU/ML hosting, no paid APIs. ML runs on-device.
- Every request path must stay cheap: no N+1 queries, no polling loops, cache static responses.

## Security
- Every server function/handler: auth check first, Zod-validate all input, ownership checks return NOT_FOUND, no `sql.raw` with user input, redirects through the safe-redirect helper, URL fields protocol-refined to http/https.
- Security headers (CSP, HSTS, nosniff, frame DENY, Referrer-Policy, Permissions-Policy) in `public/_headers` AND the SSR middleware. Tighten CSP when adding any third-party origin; never add `unsafe-eval`.
- Secrets: never log, never commit, never echo. `.env*` git-ignored except `.env.example`. Cookies `Secure; HttpOnly; SameSite=Lax`.
- Dependencies: do not add a package published < 7 days ago without review; `.npmrc` keeps `ignore-scripts=true` and `audit=true`; CI runs `pnpm audit --audit-level=high`.
- Contact/forms are abuse surface: avoid them unless required; if required, rate limit + Turnstile (free).
- Run `/deploy-review` (OWASP pass) before any push to main.

## Usage limits
- Per-IP rate limit on every server function and `/api` route (429 + Retry-After). Stricter on auth, writes and anything touching the DB.
- Usage kill-switch: a Neon `usage_flags` row (cached in-Worker ~60 s) puts the site in "paused" mode: static page for non-essential routes, writes refused. Never let a quota breach cause a paid overage or a crash loop.
- Neon/DB unavailable or quota exhausted: degrade gracefully (notice + static content), do not retry-storm, skip error-log writes for 60 s.
- Document any approximation with a `shortcut:` comment naming the ceiling and the upgrade path.

## Analytics
- GTM/GA4 with Consent Mode v2, default DENIED. No analytics, ads or third-party scripts load before consent. Banner must allow reject as easily as accept.
- Typed event helpers in one module (`lib/analytics.ts`); no PII or free-text user input in events; first-party usage events only after consent.
- Clarity/AdSense load only if their `VITE_*` id is set. No paid analytics. Errors: lightweight first-party logging, rate-limited, not Sentry paid tiers.
- Any change touching personal data updates the privacy/cookie pages and `docs/legal` in the same change.

## Process
- Never add "Co-Authored-By: Claude" or "Generated with Claude Code" to commits or PRs.
- Plain `git push` can fail here; push with the gh credential helper per command.
