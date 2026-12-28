# Asset Credits

The build ships one image file (`public/art/frieze.svg`). Everything else is drawn in code or loaded through `next/font`. No third-party 3D models, textures, HDRIs, audio, or stock images are used.

## Artwork from the user's own ESC Code site

| Asset | Path | Source | Rights | Notes |
| --- | --- | --- | --- | --- |
| Engraved shoreline frieze | `public/art/frieze.svg` | Adapted from the user's own ESC Code site (`esccode.cv`, `/assets/frieze.svg`) on 2026-12-29 | User's own work | Keycap label changed from ESC to AKASH, title updated, 928,526 bytes (2880 x 686 viewBox). Used in the footer behind `FooterLens`. It is the only file in `public/`. |

## Artwork generated in this repository

| Asset | Path | How it is made | Notes |
| --- | --- | --- | --- |
| Animated cover engraving | `src/components/art/HeroCanvas.tsx` | Hand-written 2D canvas code | Ringed planet and moon cut from horizontal hatch lines, sea wave rows, looping rocket, twinkling stars, orange lights, sheen sweep, pointer parallax. No image files or libraries. |
| Route plates | `src/components/art/Engraving.tsx` | Inline SVG | Home, orbit, showroom, armillary, seal, and index plates. Motion comes from CSS classes in `src/styles/base.css`. |
| Project emblems | `src/components/art/ProjectEmblem.tsx` | Inline SVG | One emblem per project, including FarmPhilo AI and Velora. |
| Site icon | `src/app/icon.svg` | Inline SVG | Rounded square with a four-point star. |

## Fonts

| Font | Source | License |
| --- | --- | --- |
| Geologica | Google Fonts via `next/font/google` | SIL Open Font License 1.1 |
| Martian Mono | Google Fonts via `next/font/google` | SIL Open Font License 1.1 |
| Grenze Gotisch | Google Fonts via `next/font/google` | SIL Open Font License 1.1 |

## Tooling credit

- No AI Slop skill by Peter Yang, used for copy review: https://github.com/petergyang/no-ai-slop (MIT). Vendored at `.agents/skills/no-ai-slop/`.

## Rule for future assets

Check each asset's individual license before adding it. Record the source URL, creator, license, attribution text, modification notes, and local filename here, then add the runtime file to `docs/ASSET_MANIFEST.md`.
