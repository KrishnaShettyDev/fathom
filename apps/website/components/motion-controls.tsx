"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { startSmoothScroll } from "../lib/smooth-scroll";
import { startWorkMotion } from "../lib/work-motion";

const query = "(prefers-reduced-motion: reduce)";
function subscribe(callback: () => void) {
  const preference = window.matchMedia(query);
  preference.addEventListener("change", callback);
  return () => preference.removeEventListener("change", callback);
}
const getSnapshot = () => window.matchMedia(query).matches;
const getServerSnapshot = () => true;

export function MotionControls() {
  const reduced = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [paused, setPaused] = useState(false);
  const cursor = useRef<HTMLDivElement>(null);
  const enabled = !reduced && !paused;
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motion = enabled ? "on" : "off";
    const updateVisibility = () => {
      root.dataset.pageHidden = String(document.hidden);
    };
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    document.dispatchEvent(new Event("fathom:motion-change"));
    const stopScroll = startSmoothScroll();
    const stop =
      enabled && cursor.current ? startWorkMotion(cursor.current) : undefined;
    return () => {
      stop?.();
      stopScroll();
      document.removeEventListener("visibilitychange", updateVisibility);
      delete root.dataset.motion;
      delete root.dataset.pageHidden;
    };
  }, [enabled]);
  return (
    <>
      <button
        className="motion-toggle"
        type="button"
        aria-pressed={paused || reduced}
        disabled={reduced}
        onClick={() => setPaused((value) => !value)}
      >
        <span className="motion-symbol" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {reduced ? "Reduced motion" : paused ? "Resume motion" : "Pause motion"}
      </button>
      <div ref={cursor} className="work-cursor" aria-hidden="true">
        <span>View work</span>
      </div>
    </>
  );
}
