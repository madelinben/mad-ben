# Platform rules (ALWAYS APPLY — strict)

Shared across get-out-there, mad-ben, music-studio. Keep the three copies identical.
Owner site: mad-ben.dev. get-out-there.app and music-studio are projects of mad-ben.dev.

## Infrastructure (hard stop: GitHub Actions only)
- ALL infrastructure checks, changes and deploys go through GitHub Actions: Cloudflare (Workers, DNS, routes, aliases, R2, KV, secrets), Neon (projects, branches, roles, migrations, seeds), and any other cloud/hosting/DB/DNS/CDN/email service. Claude edits workflow files and config in the repo, then the user merges and the Action runs.
- You MUST NEVER run, or write a script/alias/npm script to run locally: `wrangler`, `cloudflared`, `neonctl`, `neon`, remote `psql`, `drizzle-kit migrate|push|drop` against a remote DB, `pnpm db:migrate|db:seed` against a remote DB, deploy/preview/alias scripts (`pnpm deploy`, `pnpm preview`, `deploy.sh`, `run.sh`, domain-alias scripts), or any Cloudflare/Neon API call via curl or MCP. Reading remote state counts as a check: also forbidden. Local Docker Postgres for development is allowed.
- Do NOT touch or run existing Cloudflare alias/deploy scripts in any repo (including Eden Ecommerce subdomain-site templates). Leave them as they are.
- Need to know remote state (is a DNS record set, did a migration run)? Add a read-only check step to an Actions workflow, or ask the user to read the Actions log. Never check from here.
- Migrations: generated locally against local Docker DB only; applied to Neon by a dedicated `migrate` Actions job (environment `production`, required reviewer) using the direct URL secret. Never paste a connection string into a command, file, chat or log.
- Each repo has its own new dedicated tokens/keys for Actions (Cloudflare, Neon). Never reuse a token across repos or from a local machine.

## Scope: madelinben repos only
- Only read, edit, branch, commit, push or open PRs in repos owned by GitHub account `madelinben`. Before any git/gh write, confirm `git remote -v` / the `--repo` owner is `madelinben`.
- Never touch employer or third-party repos, orgs, hosts or accounts (Eden Ecommerce, Booker, LJMU, etc.), even if present on this machine. Never copy employer code, secrets, customer data or internal docs into these repos. Describing public-facing work at a high level on the portfolio is fine; no internals.
- Sub-agents and tools follow the same scope.

## Cloudflare (hard stop)
- Cloudflare commands of any kind are forbidden here (see Infrastructure above): not for deploy, DNS, secrets, KV, R2, D1, tail, nothing.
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
