"use client";

import { useEffect, useRef, useState } from "react";

type CopyState = "idle" | "copied" | "failed";

type CopyCommandProps = {
  text: string;
  label?: string;
};

/**
 * A command-bar button that copies its text and confirms in place.
 * Falls back to a temporary textarea when the async clipboard is blocked.
 */
export function CopyCommand({ text, label = "Copy" }: CopyCommandProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  function settle(next: CopyState) {
    setState(next);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2200);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      settle("copied");
      return;
    } catch {
      // Older browsers or a blocked clipboard: try the selection fallback.
    }

    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "0";
      area.style.left = "0";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      settle(ok ? "copied" : "failed");
    } catch {
      settle("failed");
    }
  }

  const action = state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : label;

  return (
    <button type="button" className="command" onClick={copy} data-state={state}>
      <code>{text}</code>
      <span className="command__action" aria-live="polite">
        {action}
      </span>
    </button>
  );
}
