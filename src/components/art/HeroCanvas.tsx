"use client";

import { useEffect, useRef } from "react";

/**
 * Animated engraved cover plate for the home hero. Drawn in code on a 2D
 * canvas: a ringed planet cut from horizontal hatch lines, moving sea rows,
 * a rocket that climbs the sky on a loop and a small warm orange light. The static
 * SVG plate underneath stays visible when JavaScript or canvas is missing.
 */

const BONE = "205, 196, 186";
const SIGNAL = "206, 94, 50";
const TAU = Math.PI * 2;
const TILT_COS = 0.9613;
const TILT_SIN = 0.2756;

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smooth(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hash2(ix: number, iy: number) {
  let h = Math.imul(ix, 0x27d4eb2d) ^ Math.imul(iy, 0x165667b1);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}

function vnoise(x: number, y: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, octaves = 3) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let px = x;
  let py = y;
  for (let i = 0; i < octaves; i += 1) {
    sum += amp * vnoise(px, py);
    norm += amp;
    px = px * 2.03 + 17.3;
    py = py * 2.03 - 9.1;
    amp *= 0.5;
  }
  return sum / norm;
}

function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

type Scene = {
  w: number;
  h: number;
  px: number;
  py: number;
  R: number;
  base: number;
  portrait: boolean;
  moon: { x: number; y: number; r: number };
};

type Twinkle = { x: number; y: number; r: number; base: number; phase: number; speed: number };
type Pt = [number, number];

function makeScene(w: number, h: number): Scene {
  const portrait = w < 760 || h > w * 1.08;
  const R = portrait ? Math.min(w * 0.27, h * 0.155) : Math.min(h * 0.245, w * 0.3);
  const px = portrait ? w * 0.7 : w * 0.74;
  const py = portrait ? h * 0.34 : h * 0.41;
  return {
    w,
    h,
    px,
    py,
    R,
    base: portrait ? h * 0.76 : h * 0.735,
    portrait,
    moon: portrait
      ? { x: w * 0.19, y: py - R * 1.2, r: R * 0.17 }
      : { x: px - R * 2.15, y: py - R * 0.78, r: R * 0.19 },
  };
}

function horizon(s: Scene, x: number) {
  const n = x / s.w;
  const ridge = fbm(n * 3.4 + 4.2, s.portrait ? 6.1 : 2.4, 2) - 0.5;
  return (
    s.base +
    Math.sin(n * 5.2 + 0.7) * s.h * 0.024 +
    Math.sin(n * 11.3 + 2.1) * s.h * 0.011 +
    ridge * s.h * 0.04
  );
}

/* ---------- Field functions for the hatched bodies ---------- */

function planetField(s: Scene, dx: number, dy: number) {
  const nx = dx / s.R;
  const ny = dy / s.R;
  const q = Math.hypot(nx, ny);
  const warp = fbm(nx * 2.1 + 3.1, ny * 2.1 + 1.2, 3);
  const lat = ny * 5.2 + (warp - 0.5) * 2.1;
  const band = 0.5 + 0.5 * Math.sin(lat * 2.1 + Math.sin(nx * 3 + lat * 0.8) * 1.1);
  const grain = fbm(nx * 8.5 + 2, ny * 8.5 + 7, 2);
  const cloud = smooth(0.25, 0.85, band * 0.72 + grain * 0.42);
  let light = clamp01(0.94 - (nx * 0.62 + ny * 0.5));
  light = Math.pow(light, 0.85);
  const b = light * (0.14 + 0.86 * cloud);
  const rim = smooth(0.86, 0.985, q) * (1 - clamp01(nx * 0.55 + ny * 0.55 + 0.12)) * 0.35;
  return clamp01(b + rim);
}

function ringField(s: Scene, dx: number, dy: number) {
  const lx = dx * TILT_COS - dy * TILT_SIN;
  const ly = dx * TILT_SIN + dy * TILT_COS;
  const er = Math.hypot(lx / (s.R * 1.94), ly / (s.R * 0.52));
  if (er <= 0.6 || er >= 1) return 0;
  const gap = (er > 0.795 && er < 0.816) || (er > 0.884 && er < 0.896) ? 0 : 1;
  const bands = 0.44 + 0.42 * Math.sin(er * 64 + 0.9) + 0.16 * Math.sin(er * 23 + 2);
  const fade = smooth(0.6, 0.635, er) * (1 - smooth(0.965, 1, er));
  return clamp01(gap * fade * (0.26 + 0.74 * Math.max(0, bands)) * (ly > 0 ? 1 : 0.82));
}

function bodyField(s: Scene, x: number, y: number) {
  const dx = x - s.px;
  const dy = y - s.py;
  const q = Math.hypot(dx, dy) / s.R;
  const planet = q <= 1 ? planetField(s, dx, dy) : 0;
  const ring = ringField(s, dx, dy);
  const ly = dx * TILT_SIN + dy * TILT_COS;
  const showRing = ring > 0 && (q > 1 || ly > 0.3 * s.R);
  let halo = 0;
  if (q > 1 && q < 1.12) {
    halo = Math.exp(-Math.pow((q - 1) / 0.055, 2)) * 0.17;
  }
  return clamp01(Math.max(planet, showRing ? ring : 0) + halo);
}

function moonField(s: Scene, x: number, y: number) {
  const m = s.moon;
  const mx = (x - m.x) / m.r;
  const my = (y - m.y) / m.r;
  const q = Math.hypot(mx, my);
  if (q > 1) return 0;
  const n = fbm(mx * 2.2 + 8.1, my * 2.2 + 2.3, 2);
  const light = clamp01(0.95 - (mx * 0.55 + my * 0.45) * 0.9);
  return clamp01(light * (0.22 + 0.78 * smooth(0.3, 0.72, n)));
}

/* ---------- Scanline helpers ---------- */

function strokeRow(
  ctx: CanvasRenderingContext2D,
  y: number,
  x0: number,
  x1: number,
  step: number,
  field: (x: number) => number,
) {
  let prev = 0;
  let start = x0;
  for (let x = x0; x <= x1 + 0.01; x += step) {
    const raw = field(x);
    const a = raw < 0.05 ? 0 : Math.min(1, Math.round(raw * 16) / 16);
    if (a !== prev) {
      if (prev > 0 && x - start >= step * 0.8) {
        ctx.strokeStyle = `rgba(${BONE},${prev.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(start + 0.4, y);
        ctx.lineTo(x - 0.4, y);
        ctx.stroke();
      }
      prev = a;
      start = x;
    }
  }
}

function strokeWaveRow(
  ctx: CanvasRenderingContext2D,
  y: number,
  x0: number,
  x1: number,
  step: number,
  field: (x: number) => number,
  dy: (x: number) => number,
) {
  const buckets = 7;
  const paths: Path2D[] = [];
  for (let b = 0; b <= buckets; b += 1) paths.push(new Path2D());
  let prev = 0;
  for (let x = x0; x <= x1 + 0.01; x += step) {
    const a = field(x);
    const b = a < 0.055 ? 0 : Math.min(buckets, Math.ceil(a * buckets));
    if (b > 0) {
      const yy = y + dy(x);
      if (b === prev) paths[b].lineTo(x, yy);
      else paths[b].moveTo(x, yy);
    }
    prev = b;
  }
  for (let b = 1; b <= buckets; b += 1) {
    ctx.strokeStyle = `rgba(${BONE},${((0.9 * b) / buckets).toFixed(3)})`;
    ctx.stroke(paths[b]);
  }
}

/* ---------- Static buffer ---------- */

function pickTwinkles(s: Scene) {
  const rand = seeded(4411);
  const stars: Twinkle[] = [];
  for (let i = 0; i < 240; i += 1) {
    const x = rand() * s.w;
    const y = rand() * Math.max(1, s.base - 10);
    const luck = rand();
    const phase = rand() * TAU;
    const speed = 0.5 + rand() * 1.4;
    if (y > horizon(s, x) - 14) continue;
    const dPlanet = Math.hypot(x - s.px, y - s.py) / s.R;
    if (dPlanet < 1.12) continue;
    if (Math.hypot(x - s.moon.x, y - s.moon.y) < s.moon.r + 8) continue;
    stars.push({ x, y, r: 0.55 + luck * 0.95, base: 0.3 + luck * 0.55, phase, speed });
  }
  return stars;
}

function buildStatic(s: Scene, dpr: number) {
  const off = document.createElement("canvas");
  off.width = Math.max(1, Math.round(s.w * dpr));
  off.height = Math.max(1, Math.round(s.h * dpr));
  // The buffer is drawn into the visible canvas every frame. Keep it on the
  // CPU so the browser never drops its backing store mid-session.
  const c = off.getContext("2d", { willReadFrequently: true });
  if (!c) return { off, twinkles: [] as Twinkle[] };
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.fillStyle = "#000";
  c.fillRect(0, 0, s.w, s.h);

  // Warm bloom around the planet and along the horizon.
  const bloom = c.createRadialGradient(s.px, s.py, s.R * 0.5, s.px, s.py, s.R * 3.7);
  bloom.addColorStop(0, "rgba(206,94,50,0.20)");
  bloom.addColorStop(0.3, "rgba(205,196,186,0.07)");
  bloom.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = bloom;
  c.fillRect(0, 0, s.w, s.h);
  const low = c.createLinearGradient(0, s.base - s.h * 0.22, 0, s.base + s.h * 0.05);
  low.addColorStop(0, "rgba(0,0,0,0)");
  low.addColorStop(1, "rgba(206,94,50,0.08)");
  c.fillStyle = low;
  c.fillRect(0, s.base - s.h * 0.22, s.w, s.h * 0.27);

  // Fine star field.
  const rand = seeded(1907);
  for (let i = 0; i < 260; i += 1) {
    const x = rand() * s.w;
    const y = rand() * (s.base + 24);
    const luck = rand();
    const alpha = 0.1 + rand() * 0.55;
    if (y > horizon(s, x) - 12) continue;
    if (Math.hypot(x - s.px, y - s.py) / s.R < 1.13) continue;
    if (Math.hypot(x - s.moon.x, y - s.moon.y) < s.moon.r + 6) continue;
    c.fillStyle = `rgba(${BONE},${alpha.toFixed(3)})`;
    if (luck > 0.93) {
      c.strokeStyle = `rgba(${BONE},${(alpha * 0.8).toFixed(3)})`;
      c.lineWidth = 0.9;
      c.beginPath();
      c.moveTo(x - 4, y);
      c.lineTo(x + 4, y);
      c.moveTo(x, y - 4);
      c.lineTo(x, y + 4);
      c.stroke();
    } else {
      const size = luck > 0.8 ? 1.8 : 1.2;
      c.fillRect(x, y, size, size);
    }
  }

  // Planet, rings and halo, cut from horizontal hatch lines.
  c.lineCap = "round";
  c.lineWidth = s.portrait ? 1.15 : 1.3;
  const rowStep = s.portrait ? 2.5 : 3;
  const colStep = s.portrait ? 2.4 : 3;
  const x0 = s.px - s.R * 2.08;
  const x1 = s.px + s.R * 2.08;
  for (let y = s.py - s.R * 1.16; y <= s.py + s.R * 1.16; y += rowStep) {
    strokeRow(c, y, x0, x1, colStep, (x) => bodyField(s, x, y));
  }

  // A small hatched moon to the left of the planet.
  const m = s.moon;
  c.lineWidth = s.portrait ? 0.95 : 1.05;
  for (let y = m.y - m.r; y <= m.y + m.r; y += rowStep * 0.85) {
    strokeRow(c, y, m.x - m.r, m.x + m.r, colStep * 0.8, (x) => moonField(s, x, y));
  }
  c.strokeStyle = `rgba(${BONE},0.34)`;
  c.lineWidth = 1;
  c.beginPath();
  c.arc(m.x, m.y, m.r + 7, 0, TAU);
  c.stroke();

  // Soft light on the planet's upper-left face.
  c.save();
  c.beginPath();
  c.arc(s.px, s.py, s.R, 0, TAU);
  c.clip();
  c.globalCompositeOperation = "lighter";
  const face = c.createRadialGradient(
    s.px - s.R * 0.45,
    s.py - s.R * 0.45,
    s.R * 0.05,
    s.px - s.R * 0.45,
    s.py - s.R * 0.45,
    s.R * 1.1,
  );
  face.addColorStop(0, "rgba(255,240,214,0.14)");
  face.addColorStop(1, "rgba(255,240,214,0)");
  c.fillStyle = face;
  c.fillRect(s.px - s.R, s.py - s.R, s.R * 2, s.R * 2);
  c.restore();

  // Ridge silhouette and its upper hatch.
  c.beginPath();
  c.moveTo(-24, s.h + 24);
  for (let x = -24; x <= s.w + 24; x += 10) c.lineTo(x, horizon(s, x));
  c.lineTo(s.w + 24, s.h + 24);
  c.closePath();
  c.fillStyle = "#020202";
  c.fill();
  c.strokeStyle = `rgba(${BONE},0.58)`;
  c.lineWidth = 1.25;
  c.lineJoin = "round";
  c.beginPath();
  for (let x = -24; x <= s.w + 24; x += 10) {
    if (x === -24) c.moveTo(x, horizon(s, x));
    else c.lineTo(x, horizon(s, x));
  }
  c.stroke();

  c.lineWidth = 1.05;
  c.lineCap = "butt";
  for (let y = s.base - s.h * 0.045; y <= s.base + s.h * 0.12; y += 3.4) {
    strokeRow(c, y, -10, s.w + 10, 4, (x) => {
      const gap = y - horizon(s, x);
      if (gap < 1.5) return 0;
      const body = smooth(0, s.h * 0.02, gap) * (1 - smooth(s.h * 0.055, s.h * 0.12, gap));
      const grain = 0.3 + 0.45 * fbm(x * 0.004 + 2.3, y * 0.019 + 7.1, 2);
      return body * grain;
    });
  }

  return { off, twinkles: pickTwinkles(s) };
}

/* ---------- Moving layers ---------- */

function drawSea(ctx: CanvasRenderingContext2D, s: Scene, t: number) {
  const rowStep = s.portrait ? 4 : 4.6;
  const colStep = s.portrait ? 5 : 7;
  const x0 = -16;
  const x1 = s.w + 16;
  ctx.lineCap = "butt";
  ctx.lineWidth = s.portrait ? 0.95 : 1.1;

  let row = 0;
  for (let y = s.base - s.h * 0.04; y < s.h + 14; y += rowStep, row += 1) {
    const dy = (x: number) => {
      const hx = horizon(s, x);
      const depth = clamp01((y - hx) / (s.h - hx + 1));
      return Math.sin(x * (s.portrait ? 0.03 : 0.016) + t * 1.05 + row * 0.78) * (1.2 + depth * 5);
    };
    strokeWaveRow(
      ctx,
      y,
      x0,
      x1,
      colStep,
      (x) => {
        const hx = horizon(s, x);
        const depth = clamp01((y - hx) / (s.h - hx + 1));
        const yy = y + dy(x);
        if (yy < hx + 2) return 0;
        const drift = t * (0.18 + depth * 0.25);
        const n = fbm(
          x * 0.0024 + Math.sin(y * 0.012 + t * 0.22) * (s.portrait ? 0.16 : 0.4),
          y * 0.012 + drift + 3.1,
          3,
        );
        const swell = Math.pow(
          0.5 + 0.5 * Math.sin(x * (s.portrait ? 0.03 : 0.015) + t * 1.25 + y * 0.085 + row * 0.6),
          4,
        );
        const glint = Math.exp(-Math.pow((x - s.px) / (s.R * 1.9), 2));
        return (
          smooth(0.3, 0.78, n) * (0.34 + 0.4 * (1 - depth * 0.5)) +
          swell * (0.12 + 0.3 * depth) +
          glint * 0.2 * (1 - depth * 0.5)
        );
      },
      dy,
    );
  }
}

function bez(curve: Pt[], u: number): Pt {
  const v = 1 - u;
  const a = v * v * v;
  const b = 3 * v * v * u;
  const c = 3 * v * u * u;
  const d = u * u * u;
  return [
    a * curve[0][0] + b * curve[1][0] + c * curve[2][0] + d * curve[3][0],
    a * curve[0][1] + b * curve[1][1] + c * curve[2][1] + d * curve[3][1],
  ];
}

function bezD(curve: Pt[], u: number): Pt {
  const v = 1 - u;
  return [
    3 * v * v * (curve[1][0] - curve[0][0]) +
      6 * v * u * (curve[2][0] - curve[1][0]) +
      3 * u * u * (curve[3][0] - curve[2][0]),
    3 * v * v * (curve[1][1] - curve[0][1]) +
      6 * v * u * (curve[2][1] - curve[1][1]) +
      3 * u * u * (curve[3][1] - curve[2][1]),
  ];
}

function drawRocket(ctx: CanvasRenderingContext2D, s: Scene, t: number) {
  const curve: Pt[] = s.portrait
    ? [
        [-0.08 * s.w, 0.99 * s.h],
        [0.46 * s.w, 0.93 * s.h],
        [0.95 * s.w, 0.72 * s.h],
        [0.86 * s.w, 0.5 * s.h],
      ]
    : [
        [0.25 * s.w, 0.93 * s.h],
        [0.42 * s.w, 0.68 * s.h],
        [0.57 * s.w, 0.4 * s.h],
        [s.px - s.R * 1.6, s.py - s.R * 0.5],
      ];
  const c = (t / 30 + 0.12) % 1;
  if (c > 0.82) return;
  const u = (c / 0.82) * 0.95;
  const fade = smooth(0, 0.05, c) * (1 - smooth(0.74, 0.82, c));
  const p = bez(curve, u);
  const d = bezD(curve, u);
  const ang = Math.atan2(d[1], d[0]) + Math.PI / 2;
  const sc = s.portrait ? 0.62 : Math.max(0.7, Math.min(1.08, s.R / 215));

  // Dotted trail.
  ctx.fillStyle = `rgba(${BONE},0.8)`;
  for (let k = 1; k <= 36; k += 1) {
    const ut = u - k * 0.0068;
    if (ut < 0) break;
    const pt = bez(curve, ut);
    ctx.globalAlpha = (1 - k / 36) * 0.55 * fade;
    ctx.beginPath();
    ctx.arc(pt[0], pt[1] + Math.sin(k * 0.8 + t * 2) * 1.3, 1.25 * (1 - k / 42), 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = fade;

  ctx.save();
  ctx.translate(p[0], p[1]);
  ctx.rotate(ang);
  ctx.scale(sc, sc);

  const flame = 1 + 0.14 * Math.sin(t * 23) + 0.08 * Math.sin(t * 37 + 1);
  const glow = ctx.createRadialGradient(0, 48, 2, 0, 48, 58);
  glow.addColorStop(0, `rgba(${SIGNAL},0.5)`);
  glow.addColorStop(1, `rgba(${SIGNAL},0)`);
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 48, 58, 0, TAU);
  ctx.fill();

  ctx.fillStyle = `rgba(${SIGNAL},0.96)`;
  ctx.beginPath();
  ctx.moveTo(-5.5, 28);
  ctx.quadraticCurveTo(-6.5, 42, 0, 28 + 40 * flame);
  ctx.quadraticCurveTo(6.5, 42, 5.5, 28);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(242,181,147,0.96)";
  ctx.beginPath();
  ctx.moveTo(-2.4, 28);
  ctx.quadraticCurveTo(-2.6, 40, 0, 28 + 26 * flame);
  ctx.quadraticCurveTo(2.6, 40, 2.4, 28);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#9d968d";
  ctx.strokeStyle = "rgba(0,0,0,0.82)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-9, 12);
  ctx.quadraticCurveTo(-25, 20, -25, 46);
  ctx.lineTo(-9, 33);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(9, 12);
  ctx.quadraticCurveTo(25, 20, 25, 46);
  ctx.lineTo(9, 33);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, -52);
  ctx.bezierCurveTo(15, -31, 17, 6, 9, 28);
  ctx.lineTo(-9, 28);
  ctx.bezierCurveTo(-17, 6, -15, -31, 0, -52);
  ctx.closePath();
  ctx.fillStyle = "#d6cec4";
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = "rgba(0,0,0,0.85)";
  ctx.stroke();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = "rgba(34,30,26,0.36)";
  ctx.beginPath();
  ctx.moveTo(0, -52);
  ctx.lineTo(20, -40);
  ctx.lineTo(20, 32);
  ctx.lineTo(-1, 32);
  ctx.bezierCurveTo(6, 4, 5, -28, 0, -52);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.28)";
  ctx.lineWidth = 1;
  for (let yy = -40; yy < 28; yy += 5) {
    ctx.beginPath();
    ctx.moveTo(-18, yy);
    ctx.lineTo(18, yy);
    ctx.stroke();
  }
  ctx.restore();

  ctx.beginPath();
  ctx.arc(0, -9, 5.6, 0, TAU);
  ctx.fillStyle = "#0b0b0b";
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = `rgba(${BONE},0.9)`;
  ctx.stroke();

  ctx.restore();
  ctx.globalAlpha = 1;
}

function drawBeacons(ctx: CanvasRenderingContext2D, s: Scene, t: number) {
  const points = [
    { x: s.px - s.R * 1.36, y: s.py - s.R * 0.82, r: s.portrait ? 2.4 : 3.2, speed: 0.55, phase: 0 },
    { x: s.px + s.R * 1.18, y: s.py - s.R * 0.86, r: s.portrait ? 2 : 2.7, speed: 0.42, phase: 1.8 },
  ];
  for (const p of points) {
    if (p.x < 8 || p.x > s.w - 8 || p.y < 8 || p.y > s.h - 8) continue;
    const pulse = (Math.sin(t * p.speed * 1.8 + p.phase) + 1) / 2;
    const halo = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r * 10);
    halo.addColorStop(0, `rgba(${SIGNAL},0.55)`);
    halo.addColorStop(1, `rgba(${SIGNAL},0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * 10, 0, TAU);
    ctx.fill();

    ctx.fillStyle = `rgba(${SIGNAL},${(0.72 + 0.28 * pulse).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, TAU);
    ctx.fill();

    ctx.strokeStyle = `rgba(${SIGNAL},${(0.55 * (1 - pulse)).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * (2.4 + 2.8 * pulse), 0, TAU);
    ctx.stroke();
  }
}

function drawTwinkles(ctx: CanvasRenderingContext2D, stars: Twinkle[], t: number) {
  for (const star of stars) {
    const a = star.base * (0.55 + 0.45 * Math.sin(t * star.speed + star.phase));
    if (a <= 0.02) continue;
    ctx.fillStyle = `rgba(${BONE},${Math.min(1, a).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, TAU);
    ctx.fill();
  }
}

function drawSheen(ctx: CanvasRenderingContext2D, s: Scene, t: number) {
  const cx = s.px + Math.sin(t * 0.3) * s.R * 1.5;
  ctx.save();
  ctx.beginPath();
  ctx.arc(s.px, s.py, s.R, 0, TAU);
  ctx.clip();
  ctx.globalCompositeOperation = "lighter";
  const g = ctx.createLinearGradient(cx - s.R * 0.55, s.py - s.R, cx + s.R * 0.55, s.py + s.R);
  g.addColorStop(0, "rgba(255,240,214,0)");
  g.addColorStop(0.5, "rgba(255,240,214,0.11)");
  g.addColorStop(1, "rgba(255,240,214,0)");
  ctx.fillStyle = g;
  ctx.fillRect(s.px - s.R, s.py - s.R, s.R * 2, s.R * 2);
  ctx.restore();
}

export function HeroCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const parent = canvas.parentElement ?? canvas;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let scene: Scene | null = null;
    let buffer: HTMLCanvasElement | null = null;
    let twinkles: Twinkle[] = [];
    let raf = 0;
    let running = false;
    let stopped = false;
    let inView = true;
    let last = 0;
    let t = 0;
    let sx = 0;
    let sy = 0;
    let tx = 0;
    let ty = 0;
    let resizeTimer = 0;

    const draw = (time: number) => {
      const s = scene;
      if (!s) return;
      const zoom = s.portrait ? 1.06 : 1.07;
      const offX = -sx * (s.portrait ? 5 : 12);
      const offY = -sy * (s.portrait ? 5 : 9);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(w / 2 + offX, h / 2 + offY);
      ctx.scale(zoom, zoom);
      ctx.translate(-w / 2, -h / 2);

      if (buffer) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(buffer, 0, 0, w, h);
      }
      drawSea(ctx, s, time);
      drawTwinkles(ctx, twinkles, time);
      drawBeacons(ctx, s, time);
      drawRocket(ctx, s, time);
      drawSheen(ctx, s, time);

      ctx.restore();
    };

    const layout = () => {
      const rect = parent.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      w = Math.max(320, Math.round(rect.width));
      h = Math.max(360, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (w * dpr > 2300) dpr = 2300 / w;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      scene = makeScene(w, h);
      const built = buildStatic(scene, dpr);
      buffer = built.off;
      twinkles = built.twinkles;
      draw(reduced ? 14 : t);
      canvas.classList.add("is-ready");
    };

    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000 || 0.016));
      last = now;
      t += dt;
      const ease = Math.min(1, dt * 4.2);
      sx += (tx - sx) * ease;
      sy += (ty - sy) * ease;
      draw(t);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduced || stopped || !inView || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const sync = () => {
      if (!reduced && inView && !document.hidden) start();
      else stop();
    };

    const onPointer = (event: PointerEvent) => {
      tx = Math.max(-1, Math.min(1, (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1));
      ty = Math.max(-1, Math.min(1, (event.clientY / Math.max(1, window.innerHeight)) * 2 - 1));
    };

    const onVisibility = () => {
      sync();
    };

    const scheduleLayout = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        layout();
        if (reduced) draw(14);
      }, 140);
    };

    layout();
    if (reduced) {
      draw(14);
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      start();
    }
    window.addEventListener("resize", scheduleLayout);
    document.addEventListener("visibilitychange", onVisibility);

    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) inView = entry.isIntersecting;
              sync();
            },
            { rootMargin: "80px" },
          )
        : null;
    io?.observe(parent);

    const ro =
      "ResizeObserver" in window
        ? new ResizeObserver(() => {
            scheduleLayout();
          })
        : null;
    ro?.observe(parent);

    return () => {
      stopped = true;
      stop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", scheduleLayout);
      document.removeEventListener("visibilitychange", onVisibility);
      io?.disconnect();
      ro?.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={`hero-canvas ${className ?? ""}`.trim()} aria-hidden="true" />;
}
