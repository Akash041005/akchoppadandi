"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Pointer lens for the home cover. It reuses the footer oil-lens filter and
 * corner-tick reticle over the live cover artwork. Touch and coarse-pointer
 * devices hide it and keep the plain cover.
 */
export function HeroLens() {
  const lensRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -300, y: -300 });
  const active = useRef(false);
  const raf = useRef(0);

  const paint = useCallback(() => {
    raf.current = 0;
    const el = lensRef.current;
    if (!el) return;
    el.style.setProperty("--x", `${target.current.x}px`);
    el.style.setProperty("--y", `${target.current.y}px`);
    el.classList.toggle("is-active", active.current);
  }, []);

  const schedule = useCallback(() => {
    if (raf.current) return;
    raf.current = requestAnimationFrame(paint);
  }, [paint]);

  useEffect(() => {
    const el = lensRef.current;
    const found = el?.parentElement?.closest<HTMLElement>(".cover");
    if (!el || !found) return;
    const host: HTMLElement = found;

    function handleMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      target.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      active.current = true;
      schedule();
    }

    function handleLeave() {
      active.current = false;
      target.current = { x: -300, y: -300 };
      schedule();
    }

    host.addEventListener("pointermove", handleMove);
    host.addEventListener("pointerleave", handleLeave);
    host.addEventListener("pointercancel", handleLeave);
    window.addEventListener("blur", handleLeave);

    return () => {
      host.removeEventListener("pointermove", handleMove);
      host.removeEventListener("pointerleave", handleLeave);
      host.removeEventListener("pointercancel", handleLeave);
      window.removeEventListener("blur", handleLeave);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [schedule]);

  return (
    <div ref={lensRef} className="hero-lens" aria-hidden="true">
      <span className="hero-lens__oil" />
      <span className="hero-lens__box" />
    </div>
  );
}
