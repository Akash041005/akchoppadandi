import type { ReactNode } from "react";

/**
 * Original engraved-plate artwork drawn procedurally as SVG.
 * No external images or third-party art are used. Each plate is decorative
 * and hidden from assistive technology. Scanline and grille overlays give the
 * plates their printed, cut-glass look.
 */

const BONE = "#cdc4ba";
const BONE_DIM = "#8f8880";
const SIGNAL = "#ce5e32";

export type EngravingVariant =
  | "home"
  | "orbit"
  | "showroom"
  | "changelog"
  | "armillary"
  | "seal"
  | "frieze";

type EngravingProps = {
  variant: EngravingVariant;
  className?: string;
};

export function Engraving({ variant, className }: EngravingProps) {
  return (
    <div className={`art art--${variant} ${className ?? ""}`.trim()} aria-hidden="true">
      {variant === "home" && <HomePlate />}
      {variant === "orbit" && <OrbitPlate />}
      {variant === "showroom" && <ShowroomPlate />}
      {variant === "changelog" && <ChangelogPlate />}
      {variant === "armillary" && <ArmillaryPlate />}
      {variant === "seal" && <SealPlate />}
      {variant === "frieze" && <FriezePlate />}
    </div>
  );
}

/* ---------- Deterministic helpers ---------- */

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function Stars({
  count,
  w,
  h,
  seed,
  yMax = h,
  opacity = 0.7,
}: {
  count: number;
  w: number;
  h: number;
  seed: number;
  yMax?: number;
  opacity?: number;
}) {
  const rand = seeded(seed);
  const stars = Array.from({ length: count }, (_, i) => ({
    i,
    x: rand() * w,
    y: rand() * yMax,
    r: 0.5 + rand() * 1.4,
    o: 0.2 + rand() * 0.7,
    plus: rand() > 0.9,
  }));
  return (
    <g fill={BONE}>
      {stars.map((s) =>
        s.plus ? (
          <g key={s.i} stroke={BONE} strokeWidth="1" opacity={s.o * opacity} fill="none">
            <line x1={s.x - 4} y1={s.y} x2={s.x + 4} y2={s.y} />
            <line x1={s.x} y1={s.y - 4} x2={s.x} y2={s.y + 4} />
          </g>
        ) : (
          <circle key={s.i} cx={s.x} cy={s.y} r={s.r} opacity={s.o * opacity} />
        ),
      )}
    </g>
  );
}

function WaveRows({
  w,
  yStart,
  yEnd,
  step,
  amp,
  freq,
  seed = 1,
  xStep = 30,
  opacity = 0.5,
  color = BONE_DIM,
  strokeWidth = 1.1,
}: {
  w: number;
  yStart: number;
  yEnd: number;
  step: number;
  amp: number;
  freq: number;
  seed?: number;
  xStep?: number;
  opacity?: number;
  color?: string;
  strokeWidth?: number;
}) {
  const rows: string[] = [];
  let row = 0;
  for (let y = yStart; y <= yEnd; y += step, row += 1) {
    const depth = (y - yStart) / Math.max(1, yEnd - yStart);
    let d = `M-10 ${y.toFixed(1)}`;
    for (let x = xStep; x <= w + xStep; x += xStep) {
      const yy =
        y +
        Math.sin(x * freq + row * 0.85 + seed) * amp * (0.3 + depth * 0.9) +
        Math.sin(x * freq * 0.37 + row * 1.7) * amp * 0.3;
      d += ` L${x} ${yy.toFixed(1)}`;
    }
    rows.push(d);
  }
  return (
    <g fill="none" stroke={color} strokeWidth={strokeWidth} opacity={opacity}>
      {rows.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </g>
  );
}

function TickRing({
  cx,
  cy,
  r1,
  r2,
  count,
  longEvery = 0,
  longR2 = r2,
  color = BONE,
  opacity = 0.5,
  width = 1,
}: {
  cx: number;
  cy: number;
  r1: number;
  r2: number;
  count: number;
  longEvery?: number;
  longR2?: number;
  color?: string;
  opacity?: number;
  width?: number;
}) {
  const ticks = Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 - Math.PI / 2;
    const outer = longEvery > 0 && i % longEvery === 0 ? longR2 : r2;
    return {
      i,
      x1: cx + Math.cos(a) * r1,
      y1: cy + Math.sin(a) * r1,
      x2: cx + Math.cos(a) * outer,
      y2: cy + Math.sin(a) * outer,
    };
  });
  return (
    <g stroke={color} strokeWidth={width} opacity={opacity}>
      {ticks.map((t) => (
        <line key={t.i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
      ))}
    </g>
  );
}

type ScreenProps = {
  id: string;
  w: number;
  h: number;
  defs?: ReactNode;
  children: ReactNode;
  scan?: number;
  grille?: number;
};

/** Shared SVG shell with scanline and grille overlays. */
function Screen({ id, w, h, defs, children, scan = 0.58, grille = 0.4 }: ScreenProps) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`${id}-scan`} width="4" height="5" patternUnits="userSpaceOnUse">
          <rect width="4" height="2.35" fill="#000" opacity={scan} />
        </pattern>
        <pattern id={`${id}-grille`} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="2.7" height="8" fill="#000" opacity={grille} />
        </pattern>
        {defs}
      </defs>
      <rect width={w} height={h} fill="#030303" />
      {children}
      <rect width={w} height={h} fill={`url(#${id}-scan)`} />
      <rect width={w} height={h} fill={`url(#${id}-grille)`} />
    </svg>
  );
}

function Halo({ id, cx, cy, r, strength = 0.24 }: { id: string; cx: number; cy: number; r: number; strength?: number }) {
  return <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-halo)`} data-strength={strength} />;
}

function haloDef(id: string, strength: number) {
  return (
    <radialGradient id={`${id}-halo`} cx="50%" cy="50%" r="50%">
      <stop offset="0" stopColor={BONE} stopOpacity={strength} />
      <stop offset="0.55" stopColor={BONE} stopOpacity={strength * 0.32} />
      <stop offset="1" stopColor={BONE} stopOpacity="0" />
    </radialGradient>
  );
}

function planetDef(id: string) {
  return (
    <radialGradient id={id} cx="34%" cy="28%" r="78%">
      <stop offset="0" stopColor="#f0e9e0" />
      <stop offset="0.3" stopColor="#b8afa4" />
      <stop offset="0.62" stopColor="#625c55" />
      <stop offset="0.86" stopColor="#191817" />
      <stop offset="1" stopColor="#070707" />
    </radialGradient>
  );
}

function rocketPath(scale = 1) {
  return (
    <g transform={`scale(${scale})`}>
      <circle r="46" fill="url(#rocket-glow)" />
      <path d="M0 -52 C 15 -31 16 6 9 28 L-9 28 C-16 6 -15 -31 0 -52 Z" fill="#dcd4ca" />
      <path d="M0 -52 C 8 -38 12 -14 12 8 L9 28 L-9 28 C-16 6 -15 -31 0 -52 Z" fill="#b3aa9f" opacity="0.5" />
      <path d="M-9 12 C -25 20 -27 35 -25 46 L -9 33 Z" fill="#b8afa4" />
      <path d="M9 12 C 25 20 27 35 25 46 L 9 33 Z" fill="#b8afa4" />
      <circle cx="0" cy="-9" r="5.6" fill="#0c0c0c" stroke={BONE} strokeWidth="1" />
      <path d="M-5.5 28 C -6.5 41 -3.5 54 0 66 C 3.5 54 6.5 41 5.5 28 Z" fill={SIGNAL} className="eg-flicker" />
      <path d="M-2.2 28 C -2.8 37 -1.2 46 0 53 C 1.2 46 2.8 37 2.2 28 Z" fill="#f2b593" />
    </g>
  );
}

/* ---------- Home hero plate ---------- */

function HomePlate() {
  const id = "eg-home";
  return (
    <Screen
      id={id}
      w={1200}
      h={900}
      defs={
        <>
          {haloDef(id, 0.26)}
          {planetDef(`${id}-planet`)}
          <radialGradient id="rocket-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={SIGNAL} stopOpacity="0.55" />
            <stop offset="1" stopColor={SIGNAL} stopOpacity="0" />
          </radialGradient>
          <clipPath id={`${id}-clip`}>
            <circle cx="840" cy="345" r="232" />
          </clipPath>
        </>
      }
    >
      <Halo id={id} cx={840} cy={360} r={600} />
      <Stars count={96} w={1200} h={900} seed={7} yMax={660} />

      {/* Rings behind the planet */}
      <g transform="rotate(-16 840 345)" fill="none" stroke={BONE}>
        <g className="eg-orbit eg-orbit--slow" style={{ transformOrigin: "840px 345px" }}>
          <ellipse cx="840" cy="345" rx="452" ry="128" opacity="0.2" />
          <ellipse cx="840" cy="345" rx="424" ry="116" opacity="0.32" />
          <ellipse cx="840" cy="345" rx="396" ry="104" opacity="0.48" />
        </g>
      </g>

      {/* Planet with shadowed crescent and cloud bands */}
      <circle cx="840" cy="345" r="232" fill={`url(#${id}-planet)`} />
      <g clipPath={`url(#${id}-clip)`} fill="none" stroke="#000">
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse key={i} cx="840" cy={226 + i * 22} rx="250" ry={10 + i * 2.4} strokeOpacity={0.16 + (i % 3) * 0.08} strokeWidth={7 + (i % 4) * 3} />
        ))}
        <ellipse cx="840" cy="345" rx="118" ry="232" strokeOpacity="0.1" strokeWidth="10" />
      </g>
      <circle cx="892" cy="384" r="236" fill="#020202" opacity="0.74" />

      {/* Rings across the face */}
      <g transform="rotate(-16 840 345)" fill="none" stroke={BONE}>
        <g className="eg-orbit eg-orbit--slow" style={{ transformOrigin: "840px 345px" }}>
          <ellipse cx="840" cy="345" rx="396" ry="104" opacity="0.36" strokeWidth="1.3" />
          <ellipse cx="840" cy="345" rx="424" ry="116" opacity="0.2" />
          <ellipse cx="840" cy="345" rx="452" ry="128" opacity="0.12" />
          <ellipse cx="840" cy="345" rx="466" ry="133" opacity="0.34" strokeDasharray="2 10" />
        </g>
      </g>

      {/* Secondary moon */}
      <circle cx="560" cy="196" r="48" fill={`url(#${id}-planet)`} />
      <circle cx="576" cy="208" r="49" fill="#020202" opacity="0.74" />
      <circle cx="560" cy="196" r="68" fill="none" stroke={BONE} opacity="0.14" />
      <circle cx="560" cy="196" r="90" fill="none" stroke={BONE} opacity="0.06" />

      {/* Trajectory and rocket */}
      <path className="eg-dash" d="M230 790 C 420 660 560 500 760 260" fill="none" stroke={BONE} strokeOpacity="0.42" strokeDasharray="2 9" strokeWidth="1.5" />
      <path d="M120 720 C 330 600 560 420 820 150" fill="none" stroke={BONE} strokeOpacity="0.14" strokeDasharray="1 12" strokeWidth="1.2" />
      <g transform="translate(550 500) rotate(42.4)">
        <g className="eg-float">{rocketPath(1)}</g>
      </g>

      {/* Distant ridge */}
      <path
        d="M0 742 L 90 716 L 160 730 L 250 690 L 330 706 L 420 668 L 500 700 L 590 676 L 680 706 L 790 660 L 880 690 L 980 650 L 1080 684 L 1200 652 L 1200 900 L 0 900 Z"
        fill="#040404"
        stroke={BONE}
        strokeOpacity="0.5"
        strokeWidth="1.2"
      />
      <WaveRows w={1200} yStart={752} yEnd={904} step={6} amp={9} freq={0.018} seed={2} opacity={0.46} />
      <WaveRows w={1200} yStart={758} yEnd={838} step={12} amp={5} freq={0.024} seed={5} opacity={0.2} color={BONE} />

      {/* Signal points */}
      <circle cx="966" cy="236" r="3.6" fill={SIGNAL} className="eg-pulse" />
      <circle cx="966" cy="236" r="12" fill="none" stroke={SIGNAL} strokeOpacity="0.4" />
      <circle cx="356" cy="330" r="2" fill={BONE} opacity="0.8" />
      <circle cx="1082" cy="196" r="2.2" fill={SIGNAL} opacity="0.9" />
    </Screen>
  );
}

/* ---------- Orbit plate (home about band) ---------- */

function OrbitPlate() {
  const id = "eg-orbit";
  return (
    <Screen
      id={id}
      w={700}
      h={700}
      defs={
        <>
          {haloDef(id, 0.22)}
          {planetDef(`${id}-p`)}
        </>
      }
    >
      <Halo id={id} cx={350} cy={350} r={380} />
      <Stars count={40} w={700} h={700} seed={21} opacity={0.6} />
      <WaveRows w={700} yStart={560} yEnd={700} step={8} amp={5} freq={0.022} seed={4} opacity={0.16} />

      <TickRing cx={350} cy={350} r1={288} r2={298} count={72} longEvery={6} longR2={312} opacity={0.5} />
      <circle cx="350" cy="350" r="280" fill="none" stroke={BONE} opacity="0.28" />
      <circle className="eg-orbit eg-orbit--b" style={{ transformOrigin: "350px 350px" }} cx="350" cy="350" r="234" fill="none" stroke={BONE} opacity="0.3" strokeDasharray="3 9" />
      <circle cx="350" cy="350" r="168" fill="none" stroke={BONE} opacity="0.24" />

      <g fill="none" stroke={BONE}>
        <g className="eg-orbit eg-orbit--a" style={{ transformOrigin: "350px 350px" }}>
          <ellipse cx="350" cy="350" rx="302" ry="110" transform="rotate(-24 350 350)" opacity="0.5" strokeWidth="1.3" />
          <ellipse cx="350" cy="350" rx="276" ry="94" transform="rotate(38 350 350)" opacity="0.34" />
          <ellipse cx="350" cy="350" rx="248" ry="146" transform="rotate(84 350 350)" opacity="0.22" strokeDasharray="2 8" />
        </g>
      </g>

      {/* Orbiting bodies */}
      <g className="eg-orbit eg-orbit--c" style={{ transformOrigin: "350px 350px" }}>
        <circle cx="350" cy="48" r="4.5" fill={SIGNAL} className="eg-pulse" />
        <circle cx="350" cy="48" r="12" fill="none" stroke={SIGNAL} strokeOpacity="0.35" />
      </g>
      <g className="eg-orbit eg-orbit--b" style={{ transformOrigin: "350px 350px" }}>
        <circle cx="350" cy="70" r="3.4" fill={BONE} opacity="0.85" />
      </g>

      {/* Orbit bodies */}
      <circle cx="562" cy="232" r="13" fill={`url(#${id}-p)`} />
      <circle cx="568" cy="237" r="10" fill="#020202" opacity="0.5" />
      <circle cx="188" cy="512" r="8" fill={SIGNAL} className="eg-pulse" />
      <circle cx="188" cy="512" r="18" fill="none" stroke={SIGNAL} strokeOpacity="0.3" />
      <circle cx="474" cy="556" r="5" fill={BONE} opacity="0.85" />
      <circle cx="128" cy="286" r="4" fill={BONE} opacity="0.6" />

      {/* Compass star */}
      <path d="M350 250 L369 331 L450 350 L369 369 L350 450 L331 369 L250 350 L331 331 Z" fill={BONE} />
      <path d="M350 300 L362 338 L400 350 L362 362 L350 400 L338 362 L300 350 L338 338 Z" fill="#050505" />
      <path d="M350 326 L357 343 L374 350 L357 357 L350 374 L343 357 L326 350 L343 343 Z" fill={SIGNAL} />
      <g stroke={BONE} strokeWidth="1.4" opacity="0.6">
        <line x1="350" y1="22" x2="350" y2="58" />
        <line x1="350" y1="642" x2="350" y2="678" />
        <line x1="22" y1="350" x2="58" y2="350" />
        <line x1="642" y1="350" x2="678" y2="350" />
      </g>
    </Screen>
  );
}

/* ---------- Showroom plate ---------- */

function ShowroomPlate() {
  const id = "eg-hall";
  const floorLines = Array.from({ length: 17 }, (_, i) => {
    const xBottom = -520 + i * 150;
    return { i, xBottom };
  });
  const floorRows = [478, 506, 542, 588, 646, 720, 814, 900];

  return (
    <Screen
      id={id}
      w={1200}
      h={900}
      defs={
        <>
          {haloDef(id, 0.2)}
          {planetDef(`${id}-p`)}
          <clipPath id={`${id}-frame`}>
            <rect x="550" y="136" width="420" height="264" />
          </clipPath>
          <linearGradient id={`${id}-sweep`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={BONE} stopOpacity="0" />
            <stop offset="0.5" stopColor={BONE} stopOpacity="0.16" />
            <stop offset="1" stopColor={BONE} stopOpacity="0" />
          </linearGradient>
        </>
      }
    >
      <Halo id={id} cx={760} cy={300} r={560} />
      <Stars count={60} w={1200} h={900} seed={31} yMax={430} opacity={0.55} />

      {/* Floor perspective */}
      <g stroke={BONE} strokeOpacity="0.16" strokeWidth="1">
        {floorLines.map((l) => (
          <line key={l.i} x1="760" y1="432" x2={l.xBottom} y2="900" />
        ))}
      </g>
      <g fill="none" stroke={BONE}>
        {floorRows.map((y, i) => (
          <line key={y} x1="0" y1={y} x2="1200" y2={y} strokeOpacity={0.08 + i * 0.02} />
        ))}
      </g>

      {/* Spotlight cones */}
      <path className="eg-breathe" d="M520 0 L900 0 L1000 460 L460 460 Z" fill={BONE} opacity="0.035" />
      <path className="eg-breathe eg-breathe--offset" d="M120 0 L380 0 L430 560 L50 560 Z" fill={BONE} opacity="0.025" />

      {/* Vitrine arcs on the back wall */}
      <g fill="none" stroke={BONE} strokeOpacity="0.1">
        <path d="M330 470 A 430 430 0 0 1 1190 470" />
        <path d="M390 470 A 370 370 0 0 1 1130 470" />
        <path d="M450 470 A 310 310 0 0 1 1070 470" />
      </g>

      {/* Left hanging frame: waveform piece */}
      <g transform="rotate(-4 255 404)">
        <line x1="176" y1="0" x2="176" y2="308" stroke={BONE} strokeOpacity="0.45" />
        <line x1="334" y1="0" x2="334" y2="296" stroke={BONE} strokeOpacity="0.45" />
        <rect x="110" y="304" width="290" height="200" fill="#070707" stroke={BONE} strokeWidth="2" />
        <rect x="120" y="314" width="270" height="180" fill="none" stroke={BONE} strokeOpacity="0.3" />
        <line x1="132" y1="404" x2="378" y2="404" stroke={BONE} strokeOpacity="0.4" />
        {Array.from({ length: 19 }, (_, i) => {
          const h = 14 + Math.abs(Math.sin(i * 1.3 + 0.4)) * 56;
          return (
            <line
              key={i}
              x1={140 + i * 12.6}
              y1={404 - h / 2}
              x2={140 + i * 12.6}
              y2={404 + h / 2}
              stroke={i === 7 || i === 8 ? SIGNAL : BONE}
              strokeOpacity={i === 7 || i === 8 ? 0.95 : 0.62}
              strokeWidth="2.4"
            />
          );
        })}
        <rect x="236" y="284" width="38" height="16" fill="#0a0a0a" stroke={BONE} strokeOpacity="0.4" />
      </g>

      {/* Right hanging frame: target piece */}
      <g transform="rotate(3 1070 402)">
        <line x1="1070" y1="0" x2="1070" y2="328" stroke={BONE} strokeOpacity="0.45" />
        <rect x="976" y="328" width="188" height="150" fill="#070707" stroke={BONE} strokeWidth="2" />
        <rect x="986" y="338" width="168" height="130" fill="none" stroke={BONE} strokeOpacity="0.3" />
        <circle cx="1070" cy="403" r="44" fill="none" stroke={BONE} strokeOpacity="0.6" />
        <circle cx="1070" cy="403" r="28" fill="none" stroke={BONE} strokeOpacity="0.4" />
        <circle cx="1070" cy="403" r="12" fill="none" stroke={BONE} strokeOpacity="0.7" />
        <circle cx="1070" cy="403" r="5" fill={SIGNAL} className="eg-pulse" />
        <line x1="1000" y1="403" x2="1140" y2="403" stroke={BONE} strokeOpacity="0.22" />
        <line x1="1070" y1="345" x2="1070" y2="465" stroke={BONE} strokeOpacity="0.22" />
      </g>

      {/* Main frame: orbital study */}
      <g transform="rotate(-1.4 760 264)">
        <line x1="624" y1="0" x2="624" y2="122" stroke={BONE} strokeOpacity="0.55" />
        <line x1="896" y1="0" x2="896" y2="122" stroke={BONE} strokeOpacity="0.55" />
        <rect x="536" y="122" width="448" height="292" fill="#060606" stroke={BONE} strokeWidth="2.4" />
        <rect x="550" y="136" width="420" height="264" fill="none" stroke={BONE} strokeOpacity="0.3" />
        <g clipPath={`url(#${id}-frame)`}>
          <rect className="eg-sweep" x="550" y="136" width="96" height="264" fill={`url(#${id}-sweep)`} />
        </g>
        <circle cx="760" cy="264" r="70" fill={`url(#${id}-p)`} />
        <circle cx="778" cy="276" r="72" fill="#020202" opacity="0.66" />
        <g transform="rotate(-18 760 264)" fill="none" stroke={BONE}>
          <ellipse cx="760" cy="264" rx="152" ry="42" opacity="0.62" strokeWidth="1.4" />
          <ellipse cx="760" cy="264" rx="174" ry="50" opacity="0.36" />
          <ellipse cx="760" cy="264" rx="196" ry="58" opacity="0.2" />
        </g>
        <g fill="none" stroke={BONE} strokeOpacity="0.22">
          <path d="M580 386 A 190 190 0 0 1 940 386" />
          <path d="M610 386 A 160 160 0 0 1 910 386" />
        </g>
        <circle cx="648" cy="182" r="4.5" fill={BONE} opacity="0.9" />
        <circle cx="884" cy="360" r="4" fill={SIGNAL} className="eg-pulse" />
        <circle cx="700" cy="216" r="2" fill={BONE} opacity="0.7" />
        <circle cx="842" cy="212" r="2" fill={BONE} opacity="0.7" />
        <rect x="736" y="98" width="48" height="18" fill="#0b0b0b" stroke={BONE} strokeOpacity="0.45" />
      </g>

      {/* Foreground floor light pool */}
      <ellipse cx="760" cy="880" rx="560" ry="70" fill={BONE} opacity="0.05" />
    </Screen>
  );
}

/* ---------- Changelog banner plate ---------- */

function ChangelogPlate() {
  const id = "eg-log";
  const sunX = 1040;
  const sunY = 566;
  const rays = Array.from({ length: 33 }, (_, i) => {
    const a = Math.PI + (i / 32) * Math.PI;
    const r1 = 128 + (i % 3) * 14;
    const r2 = 380 + (i % 5) * 44;
    return {
      i,
      x1: sunX + Math.cos(a) * r1,
      y1: sunY + Math.sin(a) * r1,
      x2: sunX + Math.cos(a) * r2,
      y2: sunY + Math.sin(a) * r2,
      o: 0.14 + ((i * 7) % 10) * 0.045,
    };
  });
  return (
    <Screen
      id={id}
      w={1440}
      h={620}
      defs={
        <>
          {haloDef(id, 0.24)}
          <radialGradient id={`${id}-sun`} cx="50%" cy="42%" r="62%">
            <stop offset="0" stopColor="#f4eee6" />
            <stop offset="0.45" stopColor="#c3baae" />
            <stop offset="0.8" stopColor="#6a645c" />
            <stop offset="1" stopColor="#171614" />
          </radialGradient>
          <radialGradient id="rocket-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={SIGNAL} stopOpacity="0.55" />
            <stop offset="1" stopColor={SIGNAL} stopOpacity="0" />
          </radialGradient>
        </>
      }
    >
      <Halo id={id} cx={sunX} cy={sunY - 90} r={640} />
      <Stars count={84} w={1440} h={620} seed={41} yMax={400} opacity={0.7} />

      <g stroke={BONE} strokeWidth="1.1">
        <g className="eg-orbit eg-orbit--rays" style={{ transformOrigin: "1040px 566px" }}>
          {rays.map((r) => (
            <line key={r.i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} opacity={r.o} />
          ))}
        </g>
      </g>

      {/* Concentric arcs over the horizon */}
      <g className="eg-breathe" fill="none" stroke={BONE}>
        <path d={`M ${sunX - 150} ${sunY} A 150 150 0 0 1 ${sunX + 150} ${sunY}`} opacity="0.62" strokeWidth="1.6" />
        <path d={`M ${sunX - 214} ${sunY} A 214 214 0 0 1 ${sunX + 214} ${sunY}`} opacity="0.42" />
        <path d={`M ${sunX - 292} ${sunY} A 292 292 0 0 1 ${sunX + 292} ${sunY}`} opacity="0.26" strokeDasharray="2 9" />
        <path d={`M ${sunX - 388} ${sunY} A 388 388 0 0 1 ${sunX + 388} ${sunY}`} opacity="0.16" />
      </g>

      <circle cx={sunX} cy={sunY} r="112" fill={`url(#${id}-sun)`} />
      <circle cx={sunX + 26} cy={sunY + 34} r="114" fill="#020202" opacity="0.55" />

      {/* Flight path and rocket */}
      <path className="eg-dash" d="M 70 596 C 400 570 700 430 930 214" fill="none" stroke={SIGNAL} strokeOpacity="0.8" strokeWidth="1.6" strokeDasharray="1 8" />
      <path d="M 40 610 C 380 600 700 470 960 226" fill="none" stroke={BONE} strokeOpacity="0.18" strokeWidth="1.2" />
      <g transform="translate(934 210) rotate(38)">
        <g className="eg-float">{rocketPath(0.82)}</g>
      </g>

      {/* Ridges and water */}
      <path
        d="M0 566 L 80 548 L 150 558 L 230 540 L 320 558 L 420 548 L 510 564 L 620 552 L 720 566 L 840 552 L 930 566 L 1040 574 L 1160 556 L 1250 566 L 1340 548 L 1440 562 L 1440 620 L 0 620 Z"
        fill="#040404"
        stroke={BONE}
        strokeOpacity="0.35"
      />
      <WaveRows w={1440} yStart={574} yEnd={622} step={5} amp={5} freq={0.014} seed={3} opacity={0.42} />
      <circle cx="1280" cy="118" r="3.2" fill={SIGNAL} className="eg-pulse" />
      <circle cx="170" cy="150" r="2.2" fill={BONE} opacity="0.8" />
    </Screen>
  );
}

/* ---------- Armillary plate (skills hero) ---------- */

function ArmillaryPlate() {
  const id = "eg-arm";
  return (
    <Screen
      id={id}
      w={700}
      h={700}
      defs={
        <>
          {haloDef(id, 0.2)}
          {planetDef(`${id}-p`)}
        </>
      }
    >
      <Halo id={id} cx={350} cy={350} r={400} />
      <Stars count={34} w={700} h={700} seed={51} opacity={0.6} />
      <WaveRows w={700} yStart={560} yEnd={704} step={7} amp={6} freq={0.02} seed={6} opacity={0.2} />

      <g className="eg-orbit eg-orbit--b" style={{ transformOrigin: "350px 350px" }}>
        <TickRing cx={350} cy={350} r1={294} r2={304} count={120} longEvery={5} longR2={318} opacity={0.55} />
      </g>
      <circle cx="350" cy="350" r="288" fill="none" stroke={BONE} opacity="0.34" />
      <circle className="eg-orbit eg-orbit--slow" style={{ transformOrigin: "350px 350px" }} cx="350" cy="350" r="232" fill="none" stroke={BONE} opacity="0.22" strokeDasharray="2 10" />

      <g fill="none" stroke={BONE}>
        <g className="eg-orbit eg-orbit--rings" style={{ transformOrigin: "350px 350px" }}>
          <ellipse cx="350" cy="350" rx="282" ry="102" transform="rotate(0 350 350)" opacity="0.55" strokeWidth="1.4" />
          <ellipse cx="350" cy="350" rx="282" ry="68" transform="rotate(60 350 350)" opacity="0.46" strokeWidth="1.3" />
          <ellipse cx="350" cy="350" rx="282" ry="68" transform="rotate(-60 350 350)" opacity="0.46" strokeWidth="1.3" />
          <ellipse cx="350" cy="350" rx="80" ry="286" transform="rotate(18 350 350)" opacity="0.26" strokeDasharray="2 8" />
        </g>
      </g>

      {/* Central sphere */}
      <circle cx="350" cy="350" r="66" fill={`url(#${id}-p)`} />
      <circle cx="366" cy="364" r="68" fill="#020202" opacity="0.68" />
      <path d="M306 322 A 58 58 0 0 1 348 290" fill="none" stroke={BONE} strokeOpacity="0.55" strokeWidth="1.6" />

      {/* Bodies riding the rings */}
      <circle cx="618" cy="350" r="8" fill={SIGNAL} className="eg-pulse" />
      <circle cx="618" cy="350" r="20" fill="none" stroke={SIGNAL} strokeOpacity="0.3" />
      <g transform="rotate(60 350 350)">
        <circle cx="626" cy="350" r="6" fill={BONE} />
      </g>
      <g transform="rotate(-60 350 350)">
        <circle cx="90" cy="350" r="9" fill={`url(#${id}-p)`} />
      </g>
      <g transform="rotate(18 350 350)">
        <circle cx="350" cy="64" r="4.5" fill={BONE} opacity="0.85" />
      </g>
      <g className="eg-orbit eg-orbit--c" style={{ transformOrigin: "350px 350px" }}>
        <circle cx="632" cy="350" r="6" fill={SIGNAL} className="eg-pulse" />
        <circle cx="632" cy="350" r="16" fill="none" stroke={SIGNAL} strokeOpacity="0.35" />
      </g>
      <g className="eg-orbit eg-orbit--b" style={{ transformOrigin: "350px 350px" }}>
        <circle cx="350" cy="62" r="3.8" fill={BONE} opacity="0.9" />
      </g>
      <g stroke={BONE} strokeWidth="1.4" opacity="0.55">
        <line x1="350" y1="14" x2="350" y2="42" />
        <line x1="350" y1="658" x2="350" y2="686" />
        <line x1="14" y1="350" x2="42" y2="350" />
        <line x1="658" y1="350" x2="686" y2="350" />
      </g>
    </Screen>
  );
}

/* ---------- Seal plate (contact) ---------- */

function SealPlate() {
  const id = "eg-seal";
  return (
    <Screen
      id={id}
      w={700}
      h={700}
      defs={
        <>
          {haloDef(id, 0.18)}
          <path id={`${id}-ring`} d="M 350 146 A 204 204 0 1 1 349.9 146" fill="none" />
        </>
      }
      grille={0.34}
    >
      <Halo id={id} cx={350} cy={350} r={380} />
      <Stars count={30} w={700} h={700} seed={61} opacity={0.45} />

      {/* Rippled wax edge */}
      <g className="eg-breathe" fill="none" stroke={BONE}>
        {Array.from({ length: 9 }, (_, i) => (
          <circle
            key={i}
            cx="350"
            cy="350"
            r={252 + i * 9}
            opacity={0.11 - i * 0.008}
            strokeDasharray={i % 2 === 0 ? undefined : "2 7"}
          />
        ))}
        <circle cx="350" cy="350" r="338" opacity="0.26" strokeWidth="1.6" />
        <circle cx="350" cy="350" r="220" opacity="0.5" />
        <circle cx="350" cy="350" r="168" opacity="0.36" strokeDasharray="2 6" />
        <circle cx="350" cy="350" r="142" opacity="0.5" />
      </g>

      <g className="eg-orbit eg-orbit--seal" style={{ transformOrigin: "350px 350px" }}>
        <TickRing cx={350} cy={350} r1={220} r2={234} count={96} longEvery={6} longR2={244} opacity={0.6} />
        <TickRing cx={350} cy={350} r1={142} r2={152} count={48} longEvery={4} longR2={162} opacity={0.5} />
      </g>

      {/* Circular legend */}
      <g className="eg-orbit eg-orbit--legend" style={{ transformOrigin: "350px 350px" }}>
        <text
          fill={BONE}
          fontSize="14.5"
          fontFamily="var(--f-mono), monospace"
          fontWeight={500}
          letterSpacing="2.4"
          opacity="0.9"
        >
          <textPath href={`#${id}-ring`} startOffset="0" textLength="1262" lengthAdjust="spacing">
            AKASH CHOPPADANDI · FULL-STACK &amp; AI DEVELOPER · INDIA ·
          </textPath>
        </text>
      </g>

      {/* Monogram */}
      <text
        x="350"
        y="404"
        textAnchor="middle"
        fill={BONE}
        fontSize="152"
        fontFamily="var(--f-display), Georgia, serif"
        letterSpacing="-2"
      >
        AC
      </text>
      <path d="M350 268 L357 283 L372 290 L357 297 L350 312 L343 297 L328 290 L343 283 Z" fill={SIGNAL} />
      <line x1="300" y1="430" x2="336" y2="430" stroke={BONE} strokeOpacity="0.5" />
      <line x1="364" y1="430" x2="400" y2="430" stroke={BONE} strokeOpacity="0.5" />
      <path d="M350 424 L356 436 L350 448 L344 436 Z" fill={BONE} opacity="0.85" />

      <circle cx="350" cy="146" r="4" fill={SIGNAL} />
      <circle cx="350" cy="146" r="11" fill="none" stroke={SIGNAL} strokeOpacity="0.4" />
    </Screen>
  );
}

/* ---------- Footer frieze plate ---------- */

function FriezePlate() {
  const id = "eg-frieze";
  return (
    <Screen
      id={id}
      w={1440}
      h={320}
      defs={
        <>
          {haloDef(id, 0.22)}
          {planetDef(`${id}-p`)}
          <radialGradient id="rocket-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={SIGNAL} stopOpacity="0.55" />
            <stop offset="1" stopColor={SIGNAL} stopOpacity="0" />
          </radialGradient>
        </>
      }
      scan={0.52}
      grille={0.32}
    >
      <Halo id={id} cx={1130} cy={300} r={560} />
      <Stars count={72} w={1440} h={320} seed={71} yMax={200} opacity={0.7} />

      {/* Rising planet on the right */}
      <circle cx="1130" cy="430" r="310" fill={`url(#${id}-p)`} />
      <circle cx="1176" cy="460" r="314" fill="#020202" opacity="0.74" />
      <g transform="rotate(-12 1130 430)" fill="none" stroke={BONE}>
        <ellipse cx="1130" cy="430" rx="520" ry="112" opacity="0.4" strokeWidth="1.4" />
        <ellipse cx="1130" cy="430" rx="556" ry="122" opacity="0.22" />
        <ellipse cx="1130" cy="430" rx="590" ry="132" opacity="0.4" strokeDasharray="2 10" />
      </g>

      {/* Small moon */}
      <circle cx="300" cy="112" r="34" fill={`url(#${id}-p)`} />
      <circle cx="312" cy="120" r="35" fill="#020202" opacity="0.72" />
      <circle cx="300" cy="112" r="50" fill="none" stroke={BONE} opacity="0.14" />

      {/* Trajectory and rocket */}
      <path d="M60 300 C 250 250 430 186 640 70" fill="none" stroke={BONE} strokeOpacity="0.4" strokeDasharray="2 9" strokeWidth="1.4" />
      <g transform="translate(520 142) rotate(34)">{rocketPath(0.86)}</g>

      {/* Ridges and sea */}
      <path
        d="M0 236 L 110 216 L 220 232 L 330 200 L 440 226 L 560 206 L 670 228 L 790 204 L 890 226 L 1000 214 L 1100 236 L 1220 220 L 1330 234 L 1440 214 L 1440 320 L 0 320 Z"
        fill="#040404"
        stroke={BONE}
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <WaveRows w={1440} yStart={244} yEnd={324} step={5} amp={6} freq={0.012} seed={8} opacity={0.46} />
      <circle cx="880" cy="86" r="3.4" fill={SIGNAL} className="eg-pulse" />
      <circle cx="1260" cy="70" r="2.4" fill={SIGNAL} opacity="0.85" />
      <circle cx="164" cy="66" r="2" fill={BONE} opacity="0.8" />
    </Screen>
  );
}
