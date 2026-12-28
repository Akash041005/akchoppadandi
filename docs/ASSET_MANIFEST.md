# Asset Manifest

Runtime assets shipped with the portfolio. Everything else is generated in code or loaded through `next/font`.

| File | Format | Size | Usage | Tier |
| --- | --- | --- | --- | --- |
| `public/art/frieze.svg` | SVG (vector) | 928,526 bytes (2880 x 686 viewBox) | Footer shoreline frieze with AKASH keycap. `FooterLens` loads it twice: once plain, once clipped to the pointer as the oil-tinted lens. | All |
| `src/data/*.ts` | TypeScript modules | n/a | Profile, projects, skills, experience, social links, navigation. Bundled into the app. | All |
| Cover engraving | Code in `src/components/art/HeroCanvas.tsx` and `HeroLens.tsx` | n/a | Home cover canvas and pointer oil lens. Drawn at runtime. | All |
| Route plates and emblems | Code in `src/components/art/Engraving.tsx` and `src/components/art/ProjectEmblem.tsx` | n/a | Inline SVG on every route. | All |
| Fonts: Geologica, Martian Mono, Grenze Gotisch | WOFF2 served by `next/font` at build | build output | Display, body, and mono labels | All |

## Build notes

- No GLB, GLTF, KTX2, HDRI, raster texture, or audio files are shipped.
- Font files are self-hosted by `next/font/google` in the production build. Exact byte sizes appear in the build output.
- `public/art/frieze.svg` is the only file in `public/`. Both `<img>` tags in `FooterLens` point at it, so the browser fetches and caches one file.
- The frieze is loaded with `loading="lazy"`, so it may not appear in full-page screenshot tools that do not scroll. The real footer renders it when the band enters the viewport.
