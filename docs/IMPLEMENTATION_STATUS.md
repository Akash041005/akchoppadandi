# Implementation Status

Last updated: 2026-12-29

## Current state

The site is a six-route static portfolio with a bone-on-black engraved look. All routes build as static pages.

| Route | Contents |
| --- | --- |
| `/` | Animated canvas cover over a static SVG plate, project marquee, about, selected work, skills, experience, contact |
| `/showroom` | Six featured projects and two experiments, plus the showroom index rail |
| `/apps` | All eight projects in one grid |
| `/changelog` | Experience and the project ledger |
| `/develop` | The nine skill categories with tabbed explorer and full index |
| `/verify` | Contact channels |

Projects open in one shared native `<dialog>` owned by `ProjectsProvider`. There are no per-project routes.

## Latest changes

- The About band on the home page now uses the tagline "BEYOND CODE. BEYOND SCREENS. BEYOND LIMITS." as its heading, split across three lines.
- The footer frieze now shows an AKASH keycap instead of ESC, with the same shoreline illustration and oil lens.
- The home cover has a pointer lens (`HeroLens`) that applies the footer's oil filter and corner-tick reticle to the art under the cursor. Touch and coarse-pointer devices hide it.
- Removed FindWho from the home marquee at the user's request. It keeps its card on `/apps`, `/showroom`, and the footer.
- Added FarmPhilo AI as a featured live project; removed Velora from the project index (deleted the project object and its `art` type from `projects.ts`, removed the emblem case/function from `ProjectEmblem.tsx`, stripped Velora from the home ticker, metadata keywords, Apps page description/count/foot note, and Changelog working notes). Project count is now seven.
- Rebuilt the footer after the user's own esccode.cv footer: large two-line name, tagline, blurb, Index, Work, Experiments, and Elsewhere columns, the shoreline frieze (`public/art/frieze.svg`) with an AKASH keycap, and an oil-tinted square lens that follows the pointer. Touch and coarse-pointer devices keep the plain frieze.
- Added a color-changing (`color-cycle`) hue-rotate animation to every image/SVG on the site (`.art > svg`, `.emblem svg`, `.lens img`, `.top-logo svg`), disabled under `prefers-reduced-motion`.
- Added a custom theme-matched cursor (`CustomCursor`) that follows the pointer with a bone/signal ring, dot and corner-tick reticle; hidden on touch/coarse-pointer devices; mounted in `layout.tsx` so it is present on every route.
- Fixed hero text hover color on all routes: added `.hero-title` with a `color` transition to `var(--ink-bright)` on hover, applied to headings on `/`, `/showroom`, `/changelog`, `/develop` and `/verify`.
- Added `HeroCanvas`: an original animated canvas engraving for the home cover (hatched ringed planet and moon, sea wave rows, looping rocket, twinkling stars, orange lights, sheen sweep, pointer parallax). It pauses offscreen and when the tab is hidden, caps DPR at 1.5 and width at 2300px, and draws one static frame under reduced motion.
- Added CSS motion to the inline SVG route plates: rotating orbit rings, rays, tick rings, legend, sweeping frame light, dashed flight paths, floating rockets, and pulsing light. `prefers-reduced-motion` stops it.
- Fixed hidden optional nav links at 980px and below so 390px pages have no horizontal overflow.
- Hid the native cursor site-wide (`cursor: none` on `html`/`body` and all buttons, links, cards) so only the custom theme-matched cursor is used.
- Added hover color-changing animation to every photo/image field across the entire site (hero, footer, emblems, logo): `img:hover`/`svg:hover` rotates hue 180°, increases saturation and brightness, disabled under `prefers-reduced-motion`.
- Rewrote the About band copy to be direct and concrete (shipped work, hardware side, cloud tools).
- Rewrote the FindWho case study: shorter summary/problem/contribution/features, added the live link `findwho.org`, and added a "Summary" button to its case-study dialog.

## Files

```text
src/
  app/
    layout.tsx, page.tsx, globals.css, icon.svg, not-found.tsx
    showroom/page.tsx, apps/page.tsx, changelog/page.tsx, develop/page.tsx, verify/page.tsx
  components/
    art/Engraving.tsx, HeroCanvas.tsx, HeroLens.tsx, ProjectEmblem.tsx
    chrome/CustomCursor.tsx, SiteHeader.tsx, SiteFooter.tsx, FooterLens.tsx
    projects/ProjectsProvider.tsx, ProjectCard.tsx, ShowroomRail.tsx, LedgerList.tsx
    skills/SkillExplorer.tsx
    ui/CopyCommand.tsx
  data/profile.ts, projects.ts, skills.ts, experience.ts, socialLinks.ts, navigation.ts
  styles/tokens.css, base.css, chrome.css, home.css, pages.css
public/art/frieze.svg
docs/IMPLEMENTATION_STATUS.md, REPOSITORY_AUDIT.md, ASSET_CREDITS.md, ASSET_MANIFEST.md
```

## Verification

Run on 2026-12-29 against the production build:

| Check | Result |
| --- | --- |
| `npm run lint` | Exit 0 |
| `npm run typecheck` | Exit 0 |
| `npm run build` | Exit 0. All routes static. One warning about `package-lock.json` outside the project root (`outputFileTracingRoot`). |
| 404 route | Returns HTTP 404 and renders the not-found page |
| Widths 1440, 1280, 390 | No horizontal overflow (`scrollWidth` equals viewport width) |
| Home canvas | Planet hatch stays visible after 5 seconds and after a forced resize (pixel probe) |
| Footer lens | Orange tint and corner ticks appear with a real mouse hover over the frieze and over the AKASH keycap |
| Hero lens | Oil-tinted square and corner ticks appear over the cover planet with a real mouse hover at 1440px |
| About tagline | Renders the three tagline lines at 1440px and 390px with no overflow |
| Project dialog | Opens on FarmPhilo AI, ESC Code, BlindWatch; Close, backdrop click, and Escape all dismiss; focus returns; root `dialog-open` class toggles |
| Copy command | Real mouse click at 1440px switched the button to `Copied` with label `Copied`; blocked clipboard shows `Copy failed` on a synthetic click |
| Skill tabs | Tabs switch the panel title and chips; nine categories present |
| Reduced motion | Home canvas draws one static frame; 0 elements with a running CSS animation on home and showroom |
| No JavaScript | Home, Showroom, and Apps render full server HTML, plates, cards, and links |
| Screenshots | Home, Showroom, Apps, Changelog, Develop, Verify, 404, footer hover, and dialog states reviewed at 1440, 1280, and 390 |

## Known issues and open items

- The frieze `<img>` tags use `loading="lazy"`. Full-page screenshot tools that do not scroll will capture the frieze band as black; scrolling visitors see it.
- Build prints the Turbopack workspace-root warning because a `package-lock.json` exists in a parent directory.
- Committed and pushed to https://github.com/Akash041005/akchoppadandi.git (master branch).
- Enhanced the hero section hover animation: hero title now shifts to signal color with a glow and slight scale on hover (plus a focus-visible state), the hero artwork plate brightens when the cover is pointed at, and the hero CTA buttons glow on hover.

## Next steps

1. Optionally make the first frieze image eager if full-page captures or above-the-fold measurement matter.
2. Commit when the user asks.
