import assert from "node:assert/strict";
import test from "node:test";
import { bookingUrl, projects } from "./content";
test("booking preserves the deployed external flow without fabricated submission endpoints", () => {
  assert.equal(bookingUrl, "https://calendly.com/fathom040/30min");
});
test("portfolio distinguishes the studio venture and keeps all supplied live destinations", () => {
  assert.equal(projects.length, 7);
  assert.equal(new Set(projects.map((project) => project.url)).size, 7);
  assert.equal(
    projects.find((project) => project.name === "SOFTR")?.category,
    "Studio venture",
  );
  assert.equal(
    projects.find((project) => project.name === "Medikomp")?.image,
    undefined,
  );
  assert.equal(
    projects.find((project) => project.name === "Medikomp")?.artwork,
    undefined,
  );
  for (const project of projects)
    assert.equal(new URL(project.url).protocol, "https:");
});
