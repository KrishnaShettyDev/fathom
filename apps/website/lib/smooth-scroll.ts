import Lenis from "lenis";

/** Destroy smoothing instead of stopping it: native scrolling must always work. */
export function startSmoothScroll() {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = window.matchMedia("(pointer: fine)");
  let instance: Lenis | undefined;
  const update = () => {
    instance?.destroy();
    instance = undefined;
    if (
      preference.matches ||
      !pointer.matches ||
      document.hidden ||
      document.documentElement.dataset.motion !== "on"
    )
      return;
    instance = new Lenis({
      autoRaf: true,
      duration: 1.2,
      smoothWheel: true,
      syncTouch: false,
      anchors: false,
      stopInertiaOnNavigate: true,
    });
  };
  update();
  preference.addEventListener("change", update);
  pointer.addEventListener("change", update);
  document.addEventListener("visibilitychange", update);
  document.addEventListener("fathom:motion-change", update);
  return () => {
    instance?.destroy();
    preference.removeEventListener("change", update);
    pointer.removeEventListener("change", update);
    document.removeEventListener("visibilitychange", update);
    document.removeEventListener("fathom:motion-change", update);
  };
}
