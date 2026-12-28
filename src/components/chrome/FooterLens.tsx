"use client";

import { useCallback, useEffect, useRef, type PointerEvent } from "react";

/**
 * Footer frieze with the site's engraved shoreline artwork repeated under an
 * oil-tinted lens that follows the pointer. The lens is decorative; touch and
 * coarse-pointer devices hide it and keep the plain frieze.
 */
export function FooterLens() {
  const lensRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -200, y: -200 });
  const raf = useRef(0);

  const paint = useCallback(() => {
    raf.current = 0;
    const el = lensRef.current;
    if (!el) return;
    el.style.setProperty("--x", `${target.current.x}px`);
    el.style.setProperty("--y", `${target.current.y}px`);
  }, []);

  const schedule = useCallback(() => {
    if (raf.current) return;
    raf.current = requestAnimationFrame(paint);
  }, [paint]);

  useEffect(() => {
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    target.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    schedule();
  }

  function handleLeave() {
    target.current = { x: -200, y: -200 };
    schedule();
  }

  return (
    <div
      ref={lensRef}
      className="lens frieze"
      aria-hidden="true"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/frieze.svg" alt="" width={2880} height={686} loading="lazy" decoding="async" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/art/frieze.svg"
        alt=""
        width={2880}
        height={686}
        loading="lazy"
        decoding="async"
        className="lens-oil"
      />
      <span className="lens-box" />
    </div>
  );
}
