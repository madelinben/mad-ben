Strict always-apply rules (Cloudflare, free tier, security, usage limits, analytics): @.claude/rules/platform-rules.md - MUST be followed on every task.

# mad-ben.dev
Owner/portfolio site of madelinben. Parent of get-out-there.app, music-studio.mad-ben.dev and every tool site. Professional, artistic developer portfolio.

Context:
- you MUST use the /caveman full skill
- stack: TanStack Start (React 19, Vite 7) on a Cloudflare Worker, pnpm 10, Biome, Vitest, Tailwind v4 (tailwind-merge, tailwind-variants), Zod, Lucide icons. No database (YAGNI).
- project registry `src/data/projects.ts` is the single source of truth for the portfolio grid AND `<sub>.mad-ben.dev` redirects
- WCAG 2.2 AA mandatory; respect prefers-reduced-motion
- never add "Co-Authored-By: Claude" or "Generated with Claude Code" to commits/PRs
- never use any or unknown; KISS, DRY
