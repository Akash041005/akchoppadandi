# Akash Choppadandi Portfolio

Personal portfolio for Akash Choppadandi, Full-Stack & AI Developer. The site has a bone-on-black engraved look and six routes:

| Route | What it holds |
| --- | --- |
| `/` | Animated canvas cover, ticker, about, selected work, skills, experience and contact summary |
| `/showroom` | Featured projects and experiments on one wall |
| `/apps` | All eight projects |
| `/changelog` | Experience and the project ledger |
| `/develop` | The nine skill systems |
| `/verify` | Contact channels |

Tagline: **BEYOND CODE. BEYOND SCREENS. BEYOND LIMITS.** The About band on the home page uses it as its heading.

## Stack

- Next.js 16.5.3 (App Router), React 19.3.1, TypeScript
- Hand-written CSS in `src/styles/` (no Tailwind, no UI or animation libraries)
- Fonts via `next/font/google`: Geologica, Martian Mono, Grenze Gotisch
- npm, Node 24

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
npm run typecheck
```

## How it works

- All six routes are static. Content lives in `src/data/`.
- Home cover: `HeroCanvas` draws the animated engraving on a 2D canvas. A hatched planet and moon, moving sea rows, a looping rocket, twinkling stars, orange light pulses, a moving sheen and smoothed pointer parallax. The static inline SVG plate from `Engraving` sits underneath and stays visible when JavaScript is off or reduced motion is requested. The canvas pauses when scrolled out of view or when the tab is hidden, caps DPR at 1.5 and canvas width at 2300px. `HeroLens` layers a pointer-following oil lens over the cover on hover devices, using the same filter and corner ticks as the footer lens.
- Inner routes use inline SVG plates with CSS-animated groups (orbit rings, rays, frame sweep, dashed flight paths, floating rockets, pulsing light). `prefers-reduced-motion` stops them.
- Case studies open in one shared native `<dialog>` owned by `ProjectsProvider`. The browser handles focus trapping and Escape; the Close button and backdrop click also dismiss it.
- Footer: two-line display name, four link columns, and the engraved shoreline frieze with an AKASH keycap and an oil-tinted square lens that follows the pointer on hover devices. Touch and coarse-pointer devices keep the plain frieze.
- No 3D models, textures, HDRIs, stock images or audio are shipped. The only image file is `public/art/frieze.svg`, adapted from the user's own ESC Code site with the keycap label changed to AKASH.

## Project layout

```text
src/
  app/                   six routes, root layout, icon, not-found, global CSS import
  components/
    art/                 Engraving (inline SVG plates), HeroCanvas, HeroLens, ProjectEmblem
    chrome/              SiteHeader, SiteFooter, FooterLens
    projects/            ProjectsProvider dialog, ProjectCard, ShowroomRail, LedgerList
    skills/              SkillExplorer tabs
    ui/                  CopyCommand
  data/                  profile, projects, skills, experience, social links, navigation
  styles/                tokens, base, chrome (header, footer, tiles, dialog), home, pages
public/
  art/frieze.svg         shoreline frieze for the footer with AKASH keycap
docs/                    status, audit, asset credits, asset manifest
.agents/skills/          vendored No AI Slop skill (copy review rules)
```

## Documentation

- `PORTFOLIO_MASTER_PLAN.md` holds the product facts and the original mission-journey plan. The user later asked for a six-route rebuild modeled on ryoku.dev; the current design follows that request while facts still come from the plan and `src/data/`.
- `AGENTS.md` holds working rules for coding agents.
- `docs/IMPLEMENTATION_STATUS.md` tracks the current state, checks and open items.
- `docs/REPOSITORY_AUDIT.md` records the starting state.
- `docs/ASSET_CREDITS.md` and `docs/ASSET_MANIFEST.md` record assets.

## Writing rules

All copy, docs and UI text are reviewed against the No AI Slop skill by Peter Yang (MIT): https://github.com/petergyang/no-ai-slop. A copy lives at `.agents/skills/no-ai-slop/`.

## Content rules

- Only verified facts from the plan and `src/data/` are shown. No invented metrics, dates, clients, testimonials, screenshots or awards.
- NeuronixLearn is the flagship project. The user-reported "250+ active users" figure is not displayed.
- ESC Code is closed source. No prices or plan limits are hard-coded.
- FindWho appears as a sanitized engineering case study only. It is left out of the home ticker at the user's request and still has a card on `/apps`, `/showroom` and the footer.
- FarmPhilo AI and Velora list features seen in their deployed frontends. Both live sites open on sign-in screens, and the case-study notes say so. Unverified bundle claims (accuracy percentage, crop count, speed) are not repeated.
- BlindWatch uses the name BlindWatch and the domain `blindaid.in`. No third-party broadcast content and no licensing claims.
- AirSteer is described as a completed prototype that was demonstrated at college and has since been dismantled.
- HandPilot lists only features verified in its repository.
- Experience lists Calip.io and Sri Amulya Technologies (SAT Pvt. Ltd.) with no dates.
