"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * A custom pointer cursor drawn in the site's bone/signal palette. It follows
 * the mouse with a small raf-looped ease so it feels smooth, and stays offscreen
 * until the first move. Touch and coarse-pointer devices keep the native cursor.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const target = useRef({ x: -200, y: -200 });
  const current = useRef({ x: -200, y: -200 });
  const frame = useRef<(() => void) | null>(null);

  const paint = useCallback(() => {
    raf.current = 0;
    const el = cursorRef.current;
    if (!el) return;
    const ease = 0.22;
    current.current.x += (target.current.x - current.current.x) * ease;
    current.current.y += (target.current.y - current.current.y) * ease;
    el.style.setProperty("--x", `${current.current.x}px`);
    el.style.setProperty("--y", `${current.current.y}px`);
    const still =
      Math.abs(current.current.x - target.current.x) > 0.5 ||
      Math.abs(current.current.y - target.current.y) > 0.5;
    if (still && frame.current) {
      raf.current = requestAnimationFrame(frame.current);
    }
  }, []);

  useEffect(() => {
    frame.current = paint;
    const el = cursorRef.current;
    if (!el) return;

    el.style.setProperty("--x", "-200px");
    el.style.setProperty("--y", "-200px");

    function handleMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      target.current = { x: event.clientX - 10, y: event.clientY - 10 };
      if (!raf.current && frame.current) {
        raf.current = requestAnimationFrame(frame.current);
      }
    }

    function handleLeave() {
      target.current = { x: -200, y: -200 };
    }

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerleave", handleLeave);
    window.addEventListener("pointercancel", handleLeave);
    window.addEventListener("blur", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("pointercancel", handleLeave);
      window.removeEventListener("blur", handleLeave);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [paint]);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor__ring" />
      <span className="custom-cursor__dot" />
      <span className="custom-cursor__reticle" />
    </div>
  );
}
