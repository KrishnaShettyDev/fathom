import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const compiled = ts.transpileModule(
  readFileSync(
    new URL("../components/scroll-reveals.tsx", import.meta.url),
    "utf8",
  ),
  { compilerOptions: { module: ts.ModuleKind.CommonJS } },
).outputText;

function mount({
  reduced = false,
  observerAvailable = true,
  animationAvailable = true,
  imageOnly = false,
  top = 100,
  motion = "on",
} = {}) {
  const preference = Object.assign(new EventTarget(), { matches: reduced });
  const document = Object.assign(new EventTarget(), {
    activeElement: null,
    hidden: false,
    documentElement: { dataset: { motion } },
    querySelectorAll: () => [element],
  });
  const keyframes: Keyframe[][] = [];
  const timings: KeyframeAnimationOptions[] = [];
  let played = 0;
  let canceled = 0;
  let observed = 0;
  let unobserved = 0;
  let disconnected = 0;
  let focused = false;
  let notify: (
    entries: { isIntersecting: boolean; target: typeof element }[],
  ) => void = () => {};
  let cleanup: (() => void) | undefined;
  let position = top;
  const element = {
    getBoundingClientRect: () => ({ top: position }),
    contains: () => focused,
    querySelectorAll: () => [],
    querySelector: () => (imageOnly ? {} : null),
    animate: (frames: Keyframe[], options: KeyframeAnimationOptions) => {
      keyframes.push(frames);
      timings.push(options);
      played++;
      return { cancel: () => canceled++, onfinish: undefined };
    },
  };
  class Observer {
    constructor(callback: typeof notify) {
      notify = callback;
    }
    observe() {
      observed++;
    }
    unobserve() {
      unobserved++;
    }
    disconnect() {
      disconnected++;
    }
  }
  const exports: { ScrollReveals?: () => null } = {};
  runInNewContext(compiled, {
    exports,
    require: (name: string) => {
      assert.equal(name, "react");
      return {
        useEffect: (effect: () => (() => void) | undefined) => {
          cleanup = effect();
        },
      };
    },
    window: {
      innerHeight: 800,
      matchMedia: () => preference,
      ...(observerAvailable ? { IntersectionObserver: Observer } : {}),
    },
    Element: {
      prototype: animationAvailable ? { animate: element.animate } : {},
    },
    IntersectionObserver: Observer,
    document,
  });
  assert.ok(exports.ScrollReveals);
  exports.ScrollReveals();
  return {
    move: (next: number) => {
      position = next;
    },
    enter: () => notify([{ isIntersecting: true, target: element }]),
    outside: () => notify([{ isIntersecting: false, target: element }]),
    focus: () => {
      focused = true;
      document.dispatchEvent(new Event("focusin"));
    },
    pause: () => {
      document.documentElement.dataset.motion = "off";
      document.dispatchEvent(new Event("fathom:motion-change"));
    },
    resume: () => {
      document.documentElement.dataset.motion = "on";
      document.dispatchEvent(new Event("fathom:motion-change"));
    },
    reduce: () => {
      preference.matches = true;
      preference.dispatchEvent(new Event("change"));
    },
    unmount: () => cleanup?.(),
    keyframes,
    timings,
    counts: () => ({ played, canceled, observed, unobserved, disconnected }),
  };
}

test("reduced motion and unavailable browser APIs leave static content alone", () => {
  for (const options of [
    { reduced: true },
    { observerAvailable: false },
    { animationAvailable: false },
  ]) {
    const page = mount(options);
    page.enter();
    assert.equal(page.counts().observed, 0);
    assert.equal(page.counts().played, 0);
  }
});

test("entry reveals once by unregistering the element and cancels on keyboard focus", () => {
  const page = mount();
  page.outside();
  assert.equal(page.counts().played, 0);
  page.enter();
  assert.equal(page.counts().played, 1);
  assert.equal(page.counts().unobserved, 1);
  page.focus();
  assert.equal(page.counts().canceled, 1);
  page.unmount();
  assert.equal(page.counts().disconnected, 1);
});

test("enabling reduced motion cancels active motion and stops new reveals", () => {
  const page = mount();
  page.enter();
  page.reduce();
  page.enter();
  assert.equal(page.counts().played, 1);
  assert.equal(page.counts().canceled, 1);
  assert.equal(page.counts().disconnected, 1);
  page.unmount();
});

test("focused content is never animated and unmount removes event listeners", () => {
  const page = mount();
  page.focus();
  page.enter();
  assert.equal(page.counts().played, 0);
  page.unmount();
  page.reduce();
  assert.equal(page.counts().disconnected, 1);
});

test("manual pause blocks new reveals and resume observes remaining content", () => {
  const page = mount();
  page.pause();
  page.enter();
  assert.equal(page.counts().played, 0);
  page.resume();
  page.enter();
  assert.equal(page.counts().played, 1);
  page.enter();
  assert.equal(page.counts().played, 1);
  page.unmount();
});

test("already visible text never fades or waits for a delayed reveal", () => {
  const page = mount();
  page.enter();
  for (const frames of page.keyframes)
    for (const frame of frames) assert.equal(frame.opacity, undefined);
  for (const timing of page.timings) assert.equal(timing.delay, undefined);
  assert.equal(page.counts().played, 1);
  page.unmount();
});

test("image-only sections are always visible and never receive reveal animation", () => {
  const page = mount({ imageOnly: true });
  page.enter();
  page.enter();
  assert.equal(page.counts().played, 0);
  page.unmount();
});

test("below-fold text fades once at the viewport edge without delay", () => {
  const page = mount({ top: 1000 });
  page.move(810);
  page.enter();
  assert.equal(page.keyframes[0]?.[0]?.opacity, 0);
  assert.equal(page.keyframes[0]?.[1]?.opacity, 1);
  assert.equal(page.timings[0]?.duration, 650);
  assert.equal(page.timings[0]?.delay, undefined);
  page.enter();
  assert.equal(page.counts().played, 1);
  page.unmount();
});

test("fast scrolling past the entry edge never hides visible text", () => {
  const page = mount({ top: 1000 });
  page.move(300);
  page.enter();
  for (const frame of page.keyframes[0] ?? [])
    assert.equal(frame.opacity, undefined);
  page.unmount();
});

test("hydration waits for motion preference before starting any reveals", () => {
  const page = mount({ motion: "" });
  page.enter();
  assert.equal(page.counts().played, 0);
  page.resume();
  page.enter();
  assert.equal(page.counts().played, 1);
  page.unmount();
});
