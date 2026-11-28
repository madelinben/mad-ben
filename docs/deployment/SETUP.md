# Setup (manual steps owned by you; Claude never runs Cloudflare commands)

1. Cloudflare: add `mad-ben.dev` zone to the account.
2. Create a NEW API token for this repo only: Account > Workers Scripts:Edit, Zone > Workers Routes:Edit (zone mad-ben.dev). No other scopes. Never reuse another repo's token.
3. DNS: proxied (orange) wildcard record `*` on mad-ben.dev, e.g. `AAAA * 100::`. Needed for `<project>.mad-ben.dev`. The apex custom domain is created by the deploy.
4. GitHub repo madelinben/mad-ben > Settings > Environments: create `production` (add yourself as required reviewer). Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`; optional `VITE_GTM_ID`, `VITE_SERVICE_EMAIL`.
5. Cloudflare dashboard: keep Workers Builds off for this Worker.
6. `music-studio.mad-ben.dev` is served by the music-studio Worker (its own token + workflow); the wildcard route here is lower priority than that exact custom domain.
7. Free tier: Workers 100k requests/day is shared across ALL Workers on the account. No DB is used here.
