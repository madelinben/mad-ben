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
