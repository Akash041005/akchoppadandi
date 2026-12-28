<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Agent Guide: Akash Choppadandi Portfolio

This file tells every coding agent how to work in this repository. The product spec lives in `PORTFOLIO_MASTER_PLAN.md`. Read that file and `docs/IMPLEMENTATION_STATUS.md` before editing anything.

## What this project is

A personal portfolio for Akash Choppadandi (Full-Stack & AI Developer) with a bone-on-black engraved look and six routes: `/`, `/showroom`, `/apps`, `/changelog`, `/develop`, `/verify`. The home cover is an animated canvas engraving over a static SVG plate. Inner routes use inline SVG plates with CSS motion. Projects open in one native `<dialog>`. The footer carries a large display name and the engraved shoreline frieze with an AKASH keycap and an oil lens. The About band on the home page uses the tagline as its heading.

- Stack: Next.js 16 (App Router) + React 19 + TypeScript + hand-written CSS in `src/styles/`. Tailwind, three.js, GSAP and Framer Motion were removed in the six-route rebuild.
- Art: procedural code only (canvas in `HeroCanvas.tsx`, inline SVG in `Engraving.tsx` and `ProjectEmblem.tsx`), plus `public/art/frieze.svg`, adapted from the user's own ESC Code site with the keycap label changed to AKASH. No third-party models, textures, HDRIs, stock images or audio.
- Package manager: npm (lockfile committed). Node 24 is used locally.

## Working rules

1. Inspect before editing. Read the files you are about to change, `docs/IMPLEMENTATION_STATUS.md`, and the relevant Next.js guide in `node_modules/next/dist/docs/`.
2. Work in phases. Do not skip phases or rewrite the whole app to fix one bug. The phase list is in `PORTFOLIO_MASTER_PLAN.md` section 9.
3. Keep files small and single-purpose. Split components by responsibility.
4. Never claim something works unless you ran it. Report commands and results exactly.
5. Update `docs/IMPLEMENTATION_STATUS.md` at the end of every phase.
6. Use the response format below when closing a phase.
7. Ask the user only when a missing fact blocks the work. Do not invent facts to unblock yourself.
8. Do not delete or rewrite `PORTFOLIO_MASTER_PLAN.md`. It is the source of truth.
9. Do not add dependencies unless the plan calls for them or the current task needs them. Check installed versions before using an API.

### Phase close-out format

```text
PHASE:
REPOSITORY FINDINGS:
FILES CREATED:
FILES MODIFIED:
IMPLEMENTATION SUMMARY:
COMMANDS RUN:
CHECK RESULTS:
KNOWN ISSUES:
NEXT PHASE:
```

## Writing rule: no AI slop

Every piece of writing in this repo goes through the No AI Slop skill before it ships. That covers UI copy, metadata, alt text, project descriptions, docs, commit messages, and error messages. The skill is vendored at `.agents/skills/no-ai-slop/` (`SKILL.md` plus `eval.md`). Source: https://github.com/petergyang/no-ai-slop (MIT).

Steps for any new or edited copy:

1. Draft the text.
2. Run the rules in `.agents/skills/no-ai-slop/SKILL.md`.
3. Check the result against `.agents/skills/no-ai-slop/eval.md`.
4. Ship the corrected text.

Patterns that are not allowed in our copy:

- Binary contrasts: "It's not X. It's Y.", "Not just X, but Y."
- Throat-clearing openers: "Here's the thing", "Let me be clear".
- Faux-insight setups: "What most people miss", "Here's what nobody tells you".
- Colon reveals: "The best part: it learns."
- Dramatic fragments and negative listings: "Not a demo. A product."
- Trailing `-ing` commentary: "highlighting", "underscoring", "showcasing".
- Importance puffery: "testament to", "pivotal moment", "plays a vital role".
- Weasel attribution: "experts agree", "studies show". Name the source or cut the claim.
- Fake-profound kickers and summary-recap endings.
- Emoji headings, bold emphasis sprinkled mid-sentence, em dash chains.
- Banned words: delve, foster, leverage, utilize, facilitate, empower, streamline, robust, cutting-edge, paradigm shift, game changer, tapestry, realm, beacon, multifaceted, meticulous, intricate, paramount, transformative, elevate, embark, supercharge, harness, ever-evolving.

Voice for this portfolio: confident, technical, direct. Short sentences. Concrete details from the verified facts. No hype, no filler, no generic "passionate developer" phrasing.

Locked copy from the user stays exact and is exempt from edits:

- Name: Akash Choppadandi
- Title: Full-Stack & AI Developer
- Tagline: BEYOND CODE. BEYOND SCREENS. BEYOND LIMITS.

## Content guardrails

Never invent facts, metrics, dates, awards, clients, testimonials, screenshots, or features. The only facts allowed are in `PORTFOLIO_MASTER_PLAN.md` sections 1 and 4 and `src/data/`.

- NeuronixLearn: flagship project. The "250+ active users" figure is user-reported and is not displayed unless the plan changes. Do not claim verified metrics.
- ESC Code: closed source. Manual review and submit stay with the user. No prices or plan limits hard-coded.
- FarmPhilo AI and Velora: both live sites open on sign-in screens. Only feature details seen in the deployed frontends are listed, and the case-study notes say sign-in is required. Do not repeat the bundle's unverified claims (accuracy percentage, crop count, speed).
- FindWho: engineering case study only. No personal records, no lookup demo, no sample identity data, no API endpoints. No public demo link. It is left out of the home ticker at the user's request (2026-12-29); keep its card on `/apps`, `/showroom` and the footer.
- BlindWatch: use the name BlindWatch. Domain is `blindaid.in`. No copyrighted or unauthorized content in visuals or copy. No claims about licensing.
- AirSteer: completed physical prototype, demonstrated at college, since dismantled. Never describe it as live or assembled.
- HandPilot: only describe features verified in its repository. Planned features stay out.
- Experience: Calip.io and Sri Amulya Technologies (SAT Pvt. Ltd.). No dates. No invented titles.
- Excluded: BlindAid smart stick, Synrev Studio. Never add them. Calip.io is work experience, never a personal project.
- Skills grid: the nine categories in `src/data/skills.ts`. Do not add HTML, CSS, Render, Railway, or Vercel.
- Contact: Email and GitHub and LinkedIn are primary. Instagram, X, and YouTube are secondary.

## Architecture

```text
src/
  app/
    layout.tsx           Root layout, fonts, metadata
    page.tsx             Home: cover, ticker, about, selected work, skills, experience, contact
    globals.css          Imports the five stylesheets in src/styles/
    icon.svg             SVG favicon
    not-found.tsx        404 page
    showroom/            Featured projects and experiments
    apps/                All eight projects
    changelog/           Experience and project ledger
    develop/             Skill systems
    verify/              Contact channels
  components/
    art/                 Engraving (inline SVG plates), HeroCanvas (animated cover), HeroLens, ProjectEmblem
    chrome/              SiteHeader, SiteFooter, FooterLens
    projects/            ProjectsProvider (shared dialog), ProjectCard, ShowroomRail, LedgerList
    skills/              SkillExplorer (category tabs)
    ui/                  CopyCommand
  data/                  Locked content: profile, projects, skills, experience, social links, navigation
  styles/                tokens.css, base.css, chrome.css, home.css, pages.css
public/
  art/frieze.svg         Footer shoreline frieze with AKASH keycap, adapted from the user's ESC Code site
docs/                    Status, audit, asset credits, asset manifest
.agents/skills/          Vendored No AI Slop skill
```

### Key architecture decisions

- Every route is static and server-rendered. All text, links, project cards and controls are real DOM.
- The home cover layers `HeroCanvas` over the static `<Engraving variant="home" />` SVG. The canvas fades in when ready and the SVG remains as the no-JS and reduced-motion fallback. The offscreen hatch buffer uses `willReadFrequently: true`; without it the browser dropped its pixels after a few seconds in headless Chrome.
- `HeroCanvas` pauses offscreen (IntersectionObserver) and while the tab is hidden, caps DPR at 1.5 and width at 2300px, draws one static frame under reduced motion, and smooths pointer parallax in the RAF loop. Keep it dependency-free.
- Inner-route plates are inline SVG. Motion comes from CSS classes in `base.css` (`eg-orbit`, `eg-sweep`, `eg-dash`, `eg-float`, `eg-breathe`, `eg-pulse`, `eg-flicker`) and is switched off by the `prefers-reduced-motion` rule.
- Case studies share one native `<dialog>` in `ProjectsProvider`. Do not add per-project routes.
- `HeroLens` listens for pointer moves on `.cover` and moves an oil-tinted `backdrop-filter` square plus corner-tick reticle over the cover art. It is pointer-only and hidden for touch and coarse pointers.
- `FooterLens` holds two `<img>` copies of `/art/frieze.svg`; the second is clipped to the pointer and tinted. The lens is pointer-only and hidden for touch and coarse pointers.
- All artwork is generated in code except `public/art/frieze.svg`. See `docs/ASSET_CREDITS.md`.

## Commands

```bash
npm run dev        # local dev server
npm run build      # production build
npm run start      # serve production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

Run `npm run lint`, `npm run typecheck`, and `npm run build` before closing a phase.

## Further reading

- Product spec and facts: `PORTFOLIO_MASTER_PLAN.md`
- Current state: `docs/IMPLEMENTATION_STATUS.md`
- Initial audit: `docs/REPOSITORY_AUDIT.md`
- Asset records: `docs/ASSET_CREDITS.md`, `docs/ASSET_MANIFEST.md`
- Writing rules: `.agents/skills/no-ai-slop/SKILL.md`
