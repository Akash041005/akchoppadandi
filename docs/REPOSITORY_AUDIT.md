# Repository Audit (Phase 0)

Audit date: 2026-12-28
Auditor: coding agent (fresh session)

## Initial state

The workspace contained exactly one file:

- `PORTFOLIO_MASTER_PLAN.md` (1,574 lines, the product spec).

There was no `package.json`, no lockfile, no source code, no assets, no docs folder, and no git repository. This is a greenfield build, so there is no existing application structure to preserve or migrate.

## Environment inspected

| Item | Value |
| --- | --- |
| OS | Windows (win32) |
| Working directory | `C:\Users\akash\OneDrive\Desktop\poratfolio` |
| Node.js | v24.14.0 |
| npm | 11.19.0 |
| git | 2.52.0.windows.1 |
| pnpm / bun | not installed |

## Baseline checks

| Check | Result |
| --- | --- |
| Existing build | not applicable (no app existed) |
| Existing lint | not applicable |
| Existing typecheck | not applicable |
| Git status | not a git repository at audit time |

## Decisions taken after the audit

1. Scaffolded with `create-next-app@16.5.3` (TypeScript, App Router, `src/` directory, Tailwind CSS v4, ESLint 9/10 flat config, npm) into a temp directory and copied the files into the workspace, then initialized git.
2. Installed runtime dependencies: `three@0.188.0`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`, `gsap@3.15.1`, `framer-motion@15.0.3` (React 19.3.1 compatible).
3. Removed the experimental `cacheComponents` and `partialPrefetching` flags from the generated `next.config.ts`. The site is a static single page, and those flags add constraints without a benefit here. The Tailwind Turbopack loader rule stays.
4. 3D content is built procedurally in Three.js from primitives, procedural textures, shaders, and instancing. No third-party models, textures, HDRIs, or audio are downloaded. This removes license risk and keeps the payload small and verifiable.
5. No Lenis. Smooth scrolling is not required for the ScrollTrigger timeline, and skipping it avoids a second scroll controller.
6. The homepage renders as complete semantic HTML on the server. The 3D journey is a client-side enhancement that disables itself for reduced motion or missing WebGL.
7. A single original static lunar backdrop (`public/images/lunar-horizon.png`) is generated for the no-WebGL fallback and as a loading poster.

## Risks and constraints

| Risk | Mitigation |
| --- | --- |
| Heavy 3D hurts low-end GPUs and phones | Quality tiers, DPR caps, reduced particle counts, no post-processing chain, reduced-motion path, static fallback |
| Scroll lock traps the visitor during launch | Lock is scoped to the launch sequence only and releases on completion, skip, unmount, page hide, error, and reduced motion |
| Procedural ship looks toy-like | Weathered PBR-like materials, panel seams, consistent interior/exterior coordinates, restrained emissive accents |
| Copy drifts into filler or invented claims | All copy lives in `src/data/` or the locked plan, reviewed against the No AI Slop skill |
| Next.js 16 APIs differ from training data | Read `node_modules/next/dist/docs/` before using framework APIs |

## Existing code to preserve

None before this audit. Files created in Phase 0 and Phase 1 are listed in `docs/IMPLEMENTATION_STATUS.md`.

## Dependency gaps after scaffold

Resolved by installing the packages in decision 2. No further dependencies are planned.

## Later update (2026-12-29)

The mission-journey build described above was replaced at the user's request by a six-route portfolio modeled on ryoku.dev with Akash's own content. The original Three.js, R3F, Drei, GSAP, Framer Motion, and Tailwind dependencies were removed; `package.json` now lists only `next`, `react`, and `react-dom` plus the lint and type toolchain. The audit's decisions 2 through 7 describe the first build and no longer match the shipped code. See `docs/IMPLEMENTATION_STATUS.md` for the current state.
