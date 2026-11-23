"use client";

import { useEffect } from "react";

export function ScrollReveals() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !("IntersectionObserver" in window) ||
      !("animate" in Element.prototype)
    )
      return;
    const animations = new Set<Animation>();
    const pending = new Set(document.querySelectorAll("[data-reveal]"));
    const belowViewport = new Set(
      [...pending].filter(
        (element) => element.getBoundingClientRect().top >= window.innerHeight,
      ),
    );
    const enabled = () =>
      !preference.matches && document.documentElement.dataset.motion === "on";
    const cancelAnimations = () => {
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            !entry.isIntersecting ||
            !enabled() ||
            document.hidden ||
            !pending.has(entry.target)
          )
            continue;
          observer.unobserve(entry.target);
          pending.delete(entry.target);
          if (entry.target.contains(document.activeElement)) continue;
          const children = entry.target.querySelectorAll(
            ":scope > .project-caption, :scope > .service-copy, :scope > .geo-note",
          );
          const targets = children.length
            ? [...children]
            : entry.target.querySelector("img")
              ? []
              : [entry.target];
          // Only fade text that is still at the viewport edge. Late hydration
          // and fast scrolling must never hide text the visitor can already see.
          const fade =
            belowViewport.has(entry.target) &&
            entry.target.getBoundingClientRect().top >= window.innerHeight - 24;
          targets.forEach((target) => {
            const animation = target.animate(
              [
                {
                  transform: "translateY(20px)",
                  ...(fade ? { opacity: 0 } : {}),
                },
                { transform: "translateY(0)", ...(fade ? { opacity: 1 } : {}) },
              ],
              {
                duration: fade ? 650 : 800,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              },
            );
            animations.add(animation);
            animation.onfinish = () => animations.delete(animation);
          });
        }
      },
      { threshold: 0, rootMargin: "0px 0px 40px 0px" },
    );
    const update = () => {
      if (!enabled() || document.hidden) {
        observer.disconnect();
        cancelAnimations();
      } else pending.forEach((element) => observer.observe(element));
    };
    update();
    preference.addEventListener("change", update);
    document.addEventListener("fathom:motion-change", update);
    document.addEventListener("visibilitychange", update);
    document.addEventListener("focusin", cancelAnimations);
    return () => {
      observer.disconnect();
      cancelAnimations();
      preference.removeEventListener("change", update);
      document.removeEventListener("fathom:motion-change", update);
      document.removeEventListener("visibilitychange", update);
      document.removeEventListener("focusin", cancelAnimations);
    };
  }, []);
  return null;
}
