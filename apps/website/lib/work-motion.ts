/** Optional decoration: native links and the system cursor never depend on it. */
export function startWorkMotion(cursor: HTMLElement) {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!finePointer.matches) return () => {};
  let frame = 0;
  let active = false;
  let positioned = false;
  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;
  let lastTime = 0;

  const hide = () => {
    active = false;
    positioned = false;
    cursor.removeAttribute("data-active");
  };
  const tick = (time: number) => {
    frame = 0;
    if (document.hidden || !finePointer.matches) return;
    const elapsed = lastTime ? Math.min(time - lastTime, 32) : 16;
    lastTime = time;
    if (active) {
      const blend = 1 - Math.exp(-elapsed / 45);
      x += (targetX - x) * blend;
      y += (targetY - y) * blend;
      cursor.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.2) schedule();
    }
  };
  const schedule = () => {
    if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
  };
  const onPointer = (event: PointerEvent) => {
    if (
      event.pointerType !== "mouse" ||
      !finePointer.matches ||
      !(event.target instanceof Element) ||
      !event.target.closest("[data-work-pointer]")
    ) {
      hide();
      return;
    }
    targetX = Math.min(event.clientX + 20, window.innerWidth - 112);
    targetY = Math.min(event.clientY + 20, window.innerHeight - 52);
    if (!positioned) {
      x = targetX;
      y = targetY;
      positioned = true;
    }
    active = true;
    cursor.setAttribute("data-active", "");
    schedule();
  };
  const onScroll = hide;
  const onVisibility = () => {
    hide();
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
  };
  document.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("pointerleave", hide);
  document.addEventListener("focusin", hide);
  document.addEventListener("keydown", hide);
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  window.addEventListener("blur", hide);
  finePointer.addEventListener("change", hide);
  return () => {
    hide();
    if (frame) cancelAnimationFrame(frame);
    document.removeEventListener("pointermove", onPointer);
    document.removeEventListener("pointerleave", hide);
    document.removeEventListener("focusin", hide);
    document.removeEventListener("keydown", hide);
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    window.removeEventListener("blur", hide);
    finePointer.removeEventListener("change", hide);
  };
}
