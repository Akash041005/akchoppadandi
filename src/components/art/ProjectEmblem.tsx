import type { ReactNode } from "react";
import type { ProjectArt } from "@/data/projects";

/**
 * Original engraved emblems for the eight projects. Decorative only; every
 * mark is drawn in code in the site palette, with no screenshots or
 * third-party imagery.
 */

const BONE = "#cdc4ba";
const BONE_DIM = "#8f8880";
const SIGNAL = "#ce5e32";

type EmblemProps = {
  art: ProjectArt;
  className?: string;
};

export function ProjectEmblem({ art, className }: EmblemProps) {
  return (
    <div className={`art emblem emblem--${art} ${className ?? ""}`.trim()} aria-hidden="true">
      {art === "neuronix" && <NeuronixEmblem />}
      {art === "esc" && <EscEmblem />}
      {art === "farmphilo" && <FarmPhiloEmblem />}
      {art === "findwho" && <FindWhoEmblem />}
      {art === "blindwatch" && <BlindWatchEmblem />}
      {art === "airsteer" && <AirSteerEmblem />}
      {art === "handpilot" && <HandPilotEmblem />}
    </div>
  );
}

function EmblemBase({
  id,
  defs,
  children,
}: {
  id: string;
  defs?: ReactNode;
  children: ReactNode;
}) {
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`${id}-scan`} width="4" height="5" patternUnits="userSpaceOnUse">
          <rect width="4" height="2.3" fill="#000" opacity="0.56" />
        </pattern>
        <pattern id={`${id}-grille`} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="2.6" height="8" fill="#000" opacity="0.36" />
        </pattern>
        <radialGradient id={`${id}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={BONE} stopOpacity="0.22" />
          <stop offset="0.6" stopColor={BONE} stopOpacity="0.06" />
          <stop offset="1" stopColor={BONE} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-planet`} cx="34%" cy="28%" r="78%">
          <stop offset="0" stopColor="#f0e9e0" />
          <stop offset="0.35" stopColor="#b8afa4" />
          <stop offset="0.68" stopColor="#5d574f" />
          <stop offset="1" stopColor="#0a0a0a" />
        </radialGradient>
        {defs}
      </defs>
      <rect width="480" height="300" fill="#040404" />
      <circle cx="240" cy="150" r="270" fill={`url(#${id}-halo)`} />
      {children}
      <g fill="none" stroke={BONE} strokeOpacity="0.34" strokeWidth="1.2">
        <path d="M14 32 V14 H32" />
        <path d="M466 32 V14 H448" />
        <path d="M14 268 V286 H32" />
        <path d="M466 268 V286 H448" />
      </g>
      <rect width="480" height="300" fill={`url(#${id}-scan)`} />
      <rect width="480" height="300" fill={`url(#${id}-grille)`} />
    </svg>
  );
}

function arcPath(cx: number, cy: number, r: number, a0: number, a1: number) {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const x0 = cx + Math.cos(rad(a0)) * r;
  const y0 = cy + Math.sin(rad(a0)) * r;
  const x1 = cx + Math.cos(rad(a1)) * r;
  const y1 = cy + Math.sin(rad(a1)) * r;
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
}

/* ---------- NeuronixLearn: connected learning graph ---------- */

function NeuronixEmblem() {
  const id = "em-neuronix";
  const nodes: Array<[number, number]> = [
    [78, 214],
    [124, 150],
    [168, 204],
    [208, 104],
    [246, 164],
    [288, 84],
    [322, 180],
    [362, 122],
    [398, 208],
    [300, 234],
  ];
  const edges: Array<[number, number]> = [
    [0, 1],
    [1, 2],
    [1, 3],
    [2, 4],
    [3, 4],
    [4, 5],
    [4, 6],
    [5, 6],
    [5, 7],
    [6, 7],
    [6, 8],
    [6, 9],
    [7, 8],
    [2, 9],
  ];
  const accentEdges = new Set(["4-5", "5-7"]);
  return (
    <EmblemBase id={id}>
      <g fill="none" stroke={BONE_DIM}>
        <circle cx="90" cy="84" r="24" opacity="0.4" />
        <circle cx="90" cy="84" r="38" opacity="0.26" strokeDasharray="2 6" />
        <circle cx="90" cy="84" r="52" opacity="0.16" />
      </g>
      <circle cx="90" cy="84" r="5" fill={BONE} opacity="0.75" />

      {edges.map(([a, b]) => {
        const key = `${a}-${b}`;
        const accent = accentEdges.has(key) || accentEdges.has(`${b}-${a}`);
        return (
          <line
            key={key}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke={accent ? SIGNAL : BONE}
            strokeOpacity={accent ? 0.85 : 0.36}
            strokeWidth={accent ? 1.6 : 1.2}
            strokeDasharray={accent ? "2 5" : undefined}
          />
        );
      })}

      {nodes.map(([x, y], i) => {
        const key = i === 3 || i === 5 || i === 7;
        const big = i === 4 || i === 5;
        return (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={big ? 15 : 11} fill="none" stroke={key ? SIGNAL : BONE} strokeOpacity={key ? 0.55 : 0.3} />
            <circle cx={x} cy={y} r={big ? 5.2 : 4} fill={key ? SIGNAL : BONE} className={i === 5 ? "eg-pulse" : undefined} />
          </g>
        );
      })}

      {/* Learning path bars */}
      <g>
        {[
          [370, 34],
          [384, 22],
          [398, 40],
          [412, 16],
        ].map(([x, h], i) => (
          <rect key={x} x={x} y={278 - h} width="8" height={h} fill={i === 3 ? SIGNAL : BONE} opacity={i === 3 ? 0.95 : 0.55} />
        ))}
      </g>
    </EmblemBase>
  );
}

/* ---------- ESC Code: keycap and keyboard rows ---------- */

function EscEmblem() {
  const id = "em-esc";
  return (
    <EmblemBase id={id}>
      {/* Keyboard rows above and below */}
      {[0, 1].map((row) =>
        Array.from({ length: 11 }, (_, i) => {
          const x = 30 + i * 39;
          const y = row === 0 ? 22 : 254;
          const hot = row === 0 && i === 7;
          return (
            <rect
              key={`${row}-${i}`}
              x={x}
              y={y}
              width="30"
              height="20"
              rx="3"
              fill="#0a0a0a"
              stroke={hot ? SIGNAL : BONE}
              strokeOpacity={hot ? 0.95 : 0.28}
            />
          );
        }),
      )}

      {/* Main keycap */}
      <path d="M136 58 H344 L360 74 V190 L344 206 H136 L120 190 V74 Z" fill="#0c0c0c" stroke={BONE} strokeWidth="2.6" />
      <path d="M148 72 H332 L346 86 V172 L332 186 H148 L134 172 V86 Z" fill="none" stroke={BONE} strokeOpacity="0.32" />
      <path d="M120 190 L136 174 H344 L360 190" fill="none" stroke={BONE} strokeOpacity="0.24" />
      <circle cx="156" cy="96" r="4" fill={SIGNAL} className="eg-pulse" />
      <text
        x="236"
        y="154"
        textAnchor="middle"
        fill={BONE}
        fontSize="64"
        fontFamily="var(--f-display), Georgia, serif"
        letterSpacing="2"
      >
        ESC
      </text>
      <rect x="318" y="122" width="9" height="32" fill={SIGNAL} className="eg-blink" />

      {/* Global shortcut markers */}
      <g fill="none" stroke={BONE_DIM} strokeOpacity="0.6">
        <path d="M44 76 V150" />
        <path d="M52 76 H40 M52 150 H40" />
        <path d="M436 76 V150" />
        <path d="M444 76 H428 M444 150 H428" />
      </g>
    </EmblemBase>
  );
}

/* ---------- FarmPhilo AI: scanned leaf under a scanner bar ---------- */

function FarmPhiloEmblem() {
  const id = "em-farmphilo";
  const veins: Array<[number, number, number, number]> = [
    [242, 112, 188, 132],
    [242, 112, 296, 128],
    [245, 152, 176, 176],
    [246, 152, 310, 168],
    [246, 190, 190, 214],
    [246, 190, 304, 206],
    [246, 222, 214, 242],
    [246, 222, 284, 236],
  ];
  return (
    <EmblemBase id={id}>
      {/* Field sun and rays */}
      <g fill="none" stroke={BONE_DIM}>
        <circle cx="96" cy="78" r="26" opacity="0.55" />
        <circle cx="96" cy="78" r="40" opacity="0.25" strokeDasharray="2 7" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={96 + Math.cos(a) * 48}
              y1={78 + Math.sin(a) * 48}
              x2={96 + Math.cos(a) * (i % 2 === 0 ? 66 : 58)}
              y2={78 + Math.sin(a) * (i % 2 === 0 ? 66 : 58)}
              opacity={0.5}
            />
          );
        })}
      </g>
      <circle cx="96" cy="78" r="9" fill={BONE} opacity="0.7" />

      {/* Scan brackets */}
      <g fill="none" stroke={BONE} strokeOpacity="0.5" strokeWidth="1.6">
        <path d="M158 54 H134 V78" />
        <path d="M322 54 H346 V78" />
        <path d="M158 250 H134 V226" />
        <path d="M322 250 H346 V226" />
      </g>

      {/* Leaf body */}
      <path
        d="M242 46 C 318 82 344 168 302 226 C 276 260 230 262 202 242 C 148 204 156 112 242 46 Z"
        fill="#0b0d0a"
        stroke={BONE}
        strokeWidth="2.6"
      />
      <path
        d="M242 46 C 284 100 300 170 274 240"
        fill="none"
        stroke={BONE}
        strokeOpacity="0.22"
        strokeWidth="8"
      />
      <path d="M242 46 C 246 114 246 190 242 258" fill="none" stroke={BONE} strokeOpacity="0.75" strokeWidth="2" />
      <g stroke={BONE} strokeOpacity="0.45" strokeWidth="1.4" fill="none">
        {veins.map(([x1, y1, x2, y2], i) => (
          <path key={i} d={`M${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + (i % 2 === 0 ? -8 : 8)} ${x2} ${y2}`} />
        ))}
      </g>

      {/* Scanner bar */}
      <rect x="120" y="150" width="240" height="2" fill={SIGNAL} opacity="0.9" />
      <rect x="120" y="146" width="240" height="10" fill={SIGNAL} opacity="0.12" />
      <circle cx="242" cy="151" r="5" fill={SIGNAL} className="eg-pulse" />
      <circle cx="242" cy="151" r="14" fill="none" stroke={SIGNAL} strokeOpacity="0.45" />

      {/* Soil rows */}
      <g fill="none" stroke={BONE_DIM} strokeOpacity="0.5">
        <path d="M60 270 C 130 262 190 278 260 270 C 330 262 390 276 428 268" />
        <path d="M84 282 C 150 274 210 288 280 280 C 344 272 384 284 410 280" opacity="0.6" />
      </g>

      <circle cx="404" cy="154" r="4" fill={SIGNAL} />
      <circle cx="404" cy="154" r="12" fill="none" stroke={SIGNAL} strokeOpacity="0.4" />
      <path d="M58 180 h22 M69 169 v22" stroke={BONE_DIM} strokeOpacity="0.6" fill="none" />
    </EmblemBase>
  );
}

/* ---------- FindWho: magnifier over abstract records ---------- */

function FindWhoEmblem() {
  const id = "em-findwho";
  const rows: Array<[number, number, boolean]> = [
    [170, 58, false],
    [170, 44, false],
    [170, 70, true],
    [170, 36, false],
    [170, 54, false],
  ];
  return (
    <EmblemBase id={id}>
      {/* Radar sweeps */}
      <g fill="none" stroke={BONE_DIM} strokeOpacity="0.5">
        <path d={arcPath(408, 76, 24, 150, 300)} />
        <path d={arcPath(408, 76, 42, 150, 300)} opacity="0.7" />
        <path d={arcPath(408, 76, 60, 150, 300)} opacity="0.4" />
        <path d={arcPath(70, 236, 26, -70, 80)} opacity="0.5" />
      </g>

      {/* Lens fill and abstract record bars */}
      <circle cx="208" cy="130" r="72" fill="#090909" stroke={BONE} strokeWidth="3.2" />
      <clipPath id={`${id}-lens`}>
        <circle cx="208" cy="130" r="60" />
      </clipPath>
      <g clipPath={`url(#${id}-lens)`}>
        {rows.map(([x, w, hot], i) => {
          const y = 96 + i * 16;
          return (
            <g key={i}>
              <circle cx={x - 12} cy={y + 3.5} r="3.2" fill={hot ? SIGNAL : BONE} opacity={hot ? 0.95 : 0.55} />
              <rect x={x} y={y} width={w} height="7" rx="2" fill={hot ? SIGNAL : BONE} opacity={hot ? 0.95 : 0.48} />
            </g>
          );
        })}
        <path d="M136 150 H280" stroke={BONE} strokeOpacity="0.22" />
      </g>
      <circle cx="208" cy="130" r="60" fill="none" stroke={BONE} strokeOpacity="0.32" />
      <path d="M156 106 A 62 62 0 0 1 192 74" fill="none" stroke={BONE} strokeOpacity="0.6" strokeWidth="2" />

      {/* Handle */}
      <line x1="264" y1="186" x2="338" y2="256" stroke={BONE} strokeWidth="13" strokeLinecap="round" />
      <line x1="273" y1="195" x2="328" y2="247" stroke="#0d0d0d" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />

      <g fill="none" stroke={BONE_DIM} strokeOpacity="0.6">
        <path d="M392 214 h20 M402 204 v20" />
        <path d="M60 68 h16 M68 60 v16" />
      </g>
    </EmblemBase>
  );
}

/* ---------- BlindWatch: screen with broadcast rings ---------- */

function BlindWatchEmblem() {
  const id = "em-blindwatch";
  return (
    <EmblemBase id={id}>
      {/* Signal arcs */}
      <g fill="none" stroke={BONE} strokeLinecap="round">
        <path d={arcPath(392, 84, 26, -20, 70)} opacity="0.6" />
        <path d={arcPath(392, 84, 42, -20, 70)} opacity="0.4" />
        <path d={arcPath(392, 84, 58, -20, 70)} opacity="0.22" />
      </g>

      {/* Screen */}
      <path d="M106 82 H374 L388 96 V210 L374 224 H106 L92 210 V96 Z" fill="#090909" stroke={BONE} strokeWidth="2.4" />
      <path d="M114 94 H366 L376 104 V202 L366 212 H114 L104 202 V104 Z" fill="none" stroke={BONE} strokeOpacity="0.24" />
      <line x1="104" y1="104" x2="376" y2="104" stroke={BONE} strokeOpacity="0.14" />
      <line x1="104" y1="202" x2="376" y2="202" stroke={BONE} strokeOpacity="0.14" />

      {/* Broadcast rings and play mark */}
      <g fill="none" stroke={BONE}>
        <circle cx="240" cy="153" r="46" opacity="0.3" />
        <circle cx="240" cy="153" r="33" opacity="0.5" />
        <circle cx="240" cy="153" r="21" opacity="0.75" />
      </g>
      <path d="M230 137 L262 153 L230 169 Z" fill={BONE} />

      {/* Live marker and level bars */}
      <circle cx="124" cy="190" r="4" fill={SIGNAL} className="eg-pulse" />
      <g fill={BONE} opacity="0.6">
        <rect x="138" y="184" width="4" height="12" />
        <rect x="146" y="178" width="4" height="18" />
        <rect x="154" y="187" width="4" height="9" />
        <rect x="162" y="181" width="4" height="15" />
      </g>

      {/* Stand */}
      <line x1="240" y1="224" x2="240" y2="246" stroke={BONE} strokeOpacity="0.5" strokeWidth="1.6" />
      <line x1="212" y1="250" x2="268" y2="250" stroke={BONE} strokeOpacity="0.5" strokeWidth="1.6" />
      <line x1="150" y1="264" x2="330" y2="264" stroke={BONE} strokeOpacity="0.16" strokeDasharray="2 7" />
    </EmblemBase>
  );
}

/* ---------- AirSteer: signal link from webcam to robotic car ---------- */

function AirSteerEmblem() {
  const id = "em-airsteer";
  return (
    <EmblemBase id={id}>
      {/* Webcam / PC node */}
      <path d="M48 116 H92 L104 128 V180 L92 192 H48 L36 180 V128 Z" fill="#0b0b0b" stroke={BONE} strokeWidth="2.2" />
      <circle cx="70" cy="150" r="12" fill="none" stroke={BONE} strokeOpacity="0.7" />
      <circle cx="70" cy="150" r="4.5" fill={SIGNAL} className="eg-pulse" />
      <line x1="70" y1="192" x2="70" y2="212" stroke={BONE} strokeOpacity="0.5" />
      <line x1="52" y1="214" x2="88" y2="214" stroke={BONE} strokeOpacity="0.5" />

      {/* Signal arcs from the webcam */}
      <g fill="none" stroke={BONE} strokeLinecap="round">
        <path d={arcPath(106, 150, 26, -46, 46)} opacity="0.7" />
        <path d={arcPath(106, 150, 44, -46, 46)} opacity="0.46" />
        <path d={arcPath(106, 150, 62, -46, 46)} opacity="0.26" />
      </g>

      {/* Link path to the car antenna */}
      <path d="M176 148 C 236 122 320 90 402 104" fill="none" stroke={SIGNAL} strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="2 7" />

      {/* Robot car */}
      <path d="M274 172 H398 L412 186 V208 L398 222 H274 L260 208 V186 Z" fill="#0b0b0b" stroke={BONE} strokeWidth="2.4" />
      <path d="M304 148 H360 L368 172 H296 Z" fill="#0a0a0a" stroke={BONE} strokeWidth="2" />
      <line x1="312" y1="158" x2="352" y2="158" stroke={BONE} strokeOpacity="0.35" />
      <line x1="274" y1="196" x2="398" y2="196" stroke={BONE} strokeOpacity="0.24" />
      <circle cx="296" cy="224" r="20" fill="#050505" stroke={BONE} strokeWidth="2.6" />
      <circle cx="296" cy="224" r="8" fill="none" stroke={BONE} strokeOpacity="0.55" />
      <circle cx="376" cy="224" r="20" fill="#050505" stroke={BONE} strokeWidth="2.6" />
      <circle cx="376" cy="224" r="8" fill="none" stroke={BONE} strokeOpacity="0.55" />

      {/* Antenna */}
      <line x1="398" y1="172" x2="404" y2="112" stroke={BONE} strokeOpacity="0.75" strokeWidth="1.6" />
      <circle cx="404" cy="108" r="5" fill={SIGNAL} className="eg-pulse" />
      <g fill="none" stroke={SIGNAL}>
        <path d={arcPath(404, 108, 14, -140, -40)} opacity="0.6" />
        <path d={arcPath(404, 108, 24, -140, -40)} opacity="0.34" />
      </g>

      <line x1="232" y1="252" x2="446" y2="252" stroke={BONE} strokeOpacity="0.24" strokeDasharray="2 6" />
    </EmblemBase>
  );
}

/* ---------- HandPilot: 21-point hand graph and cursor ---------- */

function HandPilotEmblem() {
  const id = "em-handpilot";
  const wrist: [number, number] = [232, 256];
  const chains: Array<Array<[number, number]>> = [
    [[198, 226], [178, 206], [162, 190], [150, 174]], // thumb
    [[214, 188], [210, 150], [208, 122], [208, 98]], // index
    [[240, 184], [240, 140], [240, 108], [240, 86]], // middle
    [[262, 188], [266, 146], [268, 116], [270, 98]], // ring
    [[282, 196], [290, 166], [296, 142], [300, 124]], // pinky
  ];
  const points = [wrist, ...chains.flat()];
  const toPath = (pts: Array<[number, number]>) => pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");

  return (
    <EmblemBase id={id}>
      {/* Click ripples */}
      <g fill="none" stroke={SIGNAL}>
        <circle cx="342" cy="118" r="24" opacity="0.55" strokeDasharray="3 6" />
        <circle cx="342" cy="118" r="38" opacity="0.32" />
        <circle cx="342" cy="118" r="54" opacity="0.16" />
      </g>

      {/* Palm mass */}
      <path d="M188 216 C 200 192 294 184 306 214 L 302 250 C 282 270 230 274 204 252 Z" fill="#0e0e0e" />

      {/* Finger bodies */}
      {chains.map((chain, i) => (
        <path
          key={i}
          d={toPath([wrist, ...chain])}
          fill="none"
          stroke={BONE}
          strokeOpacity="0.24"
          strokeWidth={i === 0 ? 18 : 14}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {chains.map((chain, i) => (
        <path
          key={`line-${i}`}
          d={toPath([wrist, ...chain])}
          fill="none"
          stroke={BONE}
          strokeOpacity="0.62"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}

      {/* Landmarks */}
      {points.map(([x, y], i) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={i === 0 ? 6 : 4.2}
          fill={i === 0 || i === 13 ? SIGNAL : BONE}
          stroke="#050505"
          strokeWidth="1.4"
        />
      ))}
      <circle cx={points[13][0]} cy={points[13][1]} r="11" fill="none" stroke={SIGNAL} strokeOpacity="0.5" />

      {/* Cursor */}
      <g transform="translate(338 112) scale(1.05)">
        <path d="M0 0 L0 46 L11 36 L19 54 L27 50 L19 33 L34 32 Z" fill={BONE} stroke="#050505" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </EmblemBase>
  );
}
