# Design split tests

How the site's look is decided: a few variants at a time, picked by the owner on the PR preview
(switcher bottom-left) and, once live, compared in GA4 (every event carries `design_variant`;
visitors who accept analytics get a random arm). Variants live in `src/lib/variants.ts` and
`src/styles/variants.css`. Editorial stays in every round as the control.

## Round 1 (Dec 2026): broad styles

Researched popular portfolio styles (bento grids, brutalism, minimal editorial, glass/"floating",
developer terminal) and built one of each.

| Variant | Result |
| --- | --- |
| Editorial | Control |
| Bento | Dropped |
| Neo-brutalist | **Winner (owner preference)** |
| Terminal | **Winner (owner preference)** |
| Aurora | Dropped |

Decision: combine Terminal and Neo-brutalist for the site structure and aesthetic.

## Round 2 (Dec 2026): Terminal × Brutalist hybrids

One change per variant, so each answers one question.

| Variant | Question |
| --- | --- |
| `tb-light` Terminal brutal | Baseline hybrid: mono type, 3px borders, hard shadows, window bars, typed headline, stack ticker |
| `tb-dark` Terminal brutal dark | Light or dark? |
| `tb-blocks` Terminal brutal colour | One accent, or loud colour blocks? |
| `tb-cli` Command line | Does a working prompt in the hero (help, ls, open, whoami, cd) earn its place? |

Next candidates: IDE-style file-tree sidebar nav, ASCII-art name banner, a sound/haptic toggle,
project cards as `ls -l` rows, a "boot sequence" intro (must skip on reduced motion).

## Showcase: live previews of client sites

Client sites (CHSTR, Éire Coffee) show as live, scrollable desktop and phone iframes side by side,
to show range across very different brands. Lazy-loaded; CSP `frame-src` allows only
`https://madelinben.github.io`.

## Round 2 result (Dec 2026)

**Winner: `tb-blocks` Terminal brutal colour (owner preference).** It is now the site design (base CSS, no
variant attribute). The Command line prompt from `tb-cli` was kept and is part of the hero for everyone.
Light, dark and system themes were added (`lib/theme.ts`, header toggle): colour tiles stay light islands in both;
the page, frames and shadows flip.

## Round 3: card motion

| Variant | Question |
| --- | --- |
| `terminal-colour` | Control: cards slide in from the left |
| `cards-fade` | Is a gentle rise and fade better? |
| `cards-still` | Is no scroll animation better? |

## Later candidates (not built yet)

Each changes one thing against the winner:

| Idea | Question | Measure |
| --- | --- | --- |
| Prompt-first hero | Is the terminal the hero, with buttons secondary? | prompt commands run, tool opens |
| Projects as `ls -l` rows | Dense table rows or cards for the tools? | project clicks |
| IDE file-tree sidebar nav | Does a file-tree nav beat the top bar? | pages per visit |
| Boot sequence intro | Does a 1s boot log (skipped on reduced motion) add delight or friction? | bounce rate |
| Hero headline copy | "Hi, I am Ben." or a role-led line ("I build tools people use")? | scroll to tools |
