import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const compiled = ts.transpileModule(
  readFileSync(new URL("./smooth-scroll.ts", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS } },
).outputText;

function mount({
  reduced = false,
  fine = true,
  hidden = false,
  paused = false,
} = {}) {
  const preference = Object.assign(new EventTarget(), { matches: reduced });
  const pointer = Object.assign(new EventTarget(), { matches: fine });
  const document = Object.assign(new EventTarget(), {
    hidden,
    documentElement: { dataset: { motion: paused ? "off" : "on" } },
  });
  let created = 0;
  let destroyed = 0;
  class Lenis {
    constructor(options: {
      autoRaf: boolean;
      syncTouch: boolean;
      anchors: boolean;
    }) {
      assert.equal(options.autoRaf, true);
      assert.equal(options.syncTouch, false);
      assert.equal(options.anchors, false);
      created++;
    }
    destroy() {
      destroyed++;
    }
  }
  const exports: { startSmoothScroll?: () => () => void } = {};
  runInNewContext(compiled, {
    exports,
    document,
    window: {
      matchMedia: (query: string) =>
        query.includes("reduced") ? preference : pointer,
    },
    require: (name: string) => {
      assert.equal(name, "lenis");
      return Lenis;
    },
  });
  assert.ok(exports.startSmoothScroll);
  const cleanup = exports.startSmoothScroll();
  return {
    document,
    preference,
    pointer,
    cleanup,
    counts: () => ({ created, destroyed }),
  };
}

test("reduced motion, touch, hidden pages and pause leave scrolling native", () => {
  for (const options of [
    { reduced: true },
    { fine: false },
    { hidden: true },
    { paused: true },
  ]) {
    const page = mount(options);
    assert.equal(page.counts().created, 0);
    page.cleanup();
  }
});

test("pause destroys smoothing and resume creates one fresh instance", () => {
  const page = mount();
  page.document.documentElement.dataset.motion = "off";
  page.document.dispatchEvent(new Event("fathom:motion-change"));
  assert.deepEqual(page.counts(), { created: 1, destroyed: 1 });
  page.document.documentElement.dataset.motion = "on";
  page.document.dispatchEvent(new Event("fathom:motion-change"));
  assert.deepEqual(page.counts(), { created: 2, destroyed: 1 });
  page.cleanup();
  page.document.dispatchEvent(new Event("fathom:motion-change"));
  assert.deepEqual(page.counts(), { created: 2, destroyed: 2 });
});

test("hidden tabs and preference changes release animation resources", () => {
  const page = mount();
  page.document.hidden = true;
  page.document.dispatchEvent(new Event("visibilitychange"));
  assert.deepEqual(page.counts(), { created: 1, destroyed: 1 });
  page.document.hidden = false;
  page.document.dispatchEvent(new Event("visibilitychange"));
  page.preference.matches = true;
  page.preference.dispatchEvent(new Event("change"));
  assert.deepEqual(page.counts(), { created: 2, destroyed: 2 });
  page.cleanup();
});
