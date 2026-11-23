import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const code = ts.transpileModule(
  readFileSync(new URL("./work-motion.ts", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS } },
).outputText;

function mount(fine = true) {
  class Node extends EventTarget {
    values = new Map<string, string>();
    attributes = new Set<string>();
    style = {
      transform: "",
      setProperty: (key: string, value: string) => this.values.set(key, value),
      removeProperty: (key: string) => this.values.delete(key),
    };
    top = 0;
    closest() {
      return this;
    }
    getBoundingClientRect() {
      return { top: this.top, height: 400 };
    }
    setAttribute(name: string) {
      this.attributes.add(name);
    }
    removeAttribute(name: string) {
      this.attributes.delete(name);
    }
  }
  const scene = new Node();
  const cursor = new Node();
  const preference = Object.assign(new EventTarget(), { matches: fine });
  const document = Object.assign(new EventTarget(), {
    hidden: false,
    querySelectorAll: () => [scene],
  });
  const window = Object.assign(new EventTarget(), {
    innerWidth: 1200,
    innerHeight: 800,
    matchMedia: () => preference,
  });
  const frames = new Map<number, (time: number) => void>();
  let sequence = 0;
  const exports: { startWorkMotion?: (cursor: Node) => () => void } = {};
  runInNewContext(code, {
    exports,
    document,
    window,
    Element: Node,
    HTMLElement: Node,
    requestAnimationFrame: (callback: (time: number) => void) => {
      const id = ++sequence;
      frames.set(id, callback);
      return id;
    },
    cancelAnimationFrame: (id: number) => frames.delete(id),
  });
  assert.ok(exports.startWorkMotion);
  const stop = exports.startWorkMotion(cursor);
  const pointer = (type = "mouse") => {
    const event = Object.assign(new Event("pointermove"), {
      pointerType: type,
      clientX: 100,
      clientY: 200,
    });
    Object.defineProperty(event, "target", { value: scene });
    document.dispatchEvent(event);
  };
  const flush = () => {
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach((callback) => callback(sequence * 16));
  };
  return {
    scene,
    cursor,
    document,
    window,
    frames,
    pointer,
    flush,
    stop,
  };
}

test("coarse pointers never animate the cursor", () => {
  const page = mount(false);
  page.pointer("touch");
  assert.equal(page.scene.values.size, 0);
  assert.equal(page.frames.size, 0);
  assert.equal(page.cursor.attributes.size, 0);
  page.stop();
});

test("cursor follows mouse on work, stays native, and becomes idle once settled", () => {
  const page = mount();
  page.pointer();
  assert.ok(page.cursor.attributes.has("data-active"));
  assert.equal(page.frames.size, 1);
  page.flush();
  assert.equal(
    page.cursor.style.transform,
    "translate3d(120.00px, 220.00px, 0)",
  );
  assert.equal(page.frames.size, 0);
  page.document.dispatchEvent(new Event("keydown"));
  assert.equal(page.cursor.attributes.size, 0);
  page.pointer("touch");
  assert.equal(page.cursor.attributes.size, 0);
  page.stop();
});

test("scroll never transforms images or starts animation frames", () => {
  const page = mount();
  page.window.dispatchEvent(new Event("scroll"));
  assert.equal(page.scene.values.size, 0);
  assert.equal(page.frames.size, 0);
  page.pointer();
  page.flush();
  page.window.dispatchEvent(new Event("scroll"));
  assert.equal(page.cursor.attributes.size, 0);
  assert.equal(page.frames.size, 0);
  page.stop();
});

test("hidden tabs cancel pending frames and cleanup removes handlers and transforms", () => {
  const page = mount();
  page.pointer();
  assert.equal(page.frames.size, 1);
  page.document.hidden = true;
  page.document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(page.frames.size, 0);
  page.document.hidden = false;
  page.document.dispatchEvent(new Event("visibilitychange"));
  page.flush();
  page.stop();
  assert.equal(page.frames.size, 0);
  assert.equal(page.scene.values.size, 0);
  page.pointer();
  page.window.dispatchEvent(new Event("scroll"));
  assert.equal(page.frames.size, 0);
  assert.equal(page.cursor.attributes.size, 0);
});
