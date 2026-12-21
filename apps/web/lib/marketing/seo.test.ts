import assert from "node:assert/strict";
import { test } from "node:test";
import {
  marketingMetadata,
  marketingOrigin,
  marketingSitemap,
  marketingStructuredData,
} from "./seo.js";

test("unconfigured marketing never invents a canonical domain or sitemap URL", () => {
  assert.equal(marketingOrigin(undefined), undefined);
  assert.equal(marketingOrigin("  "), undefined);
  const metadata = marketingMetadata(undefined);
  assert.equal(metadata.metadataBase, undefined);
  assert.equal(metadata.alternates, undefined);
  assert.deepEqual(marketingSitemap(undefined), []);
  assert.ok(!JSON.stringify(metadata).includes("localhost"));
  assert.ok(
    !JSON.stringify(marketingStructuredData(undefined)).includes('"url"'),
  );
});

test("configured public origin is consistent across canonical, social and sitemap", () => {
  const origin = marketingOrigin("https://fathom.example");
  const metadata = marketingMetadata(origin);
  assert.deepEqual(metadata.alternates, {
    canonical: "https://fathom.example/",
  });
  assert.ok(metadata.metadataBase instanceof URL);
  assert.equal(metadata.metadataBase.href, "https://fathom.example/");
  assert.ok(
    JSON.stringify(metadata.openGraph).includes(
      "https://fathom.example/images/editions/voice.webp",
    ),
  );
  assert.deepEqual(marketingSitemap(origin), [
    { url: "https://fathom.example/" },
  ]);
  const graph = marketingStructuredData(origin);
  assert.equal(graph["@graph"][0]?.name, "Fathom");
  assert.ok(!JSON.stringify(graph).includes("aggregateRating"));
  assert.ok(!JSON.stringify(graph).includes("reviewCount"));
});

test("invalid, private, credential-bearing and non-origin SEO configuration fails safely", () => {
  for (const value of [
    "not a URL",
    "http://fathom.example",
    "https://localhost",
    "https://127.0.0.1",
    "https://preview.local",
    "https://preview.localhost",
    "https://name:private@fathom.example",
    "https://fathom.example/path",
    "https://fathom.example?query=secret",
    "https://fathom.example#section",
    "https://fathom.example:8443",
  ])
    assert.throws(() => marketingOrigin(value), {
      message: "FATHOM_SITE_URL must be the public HTTPS site origin.",
    });
});

import { services, projects } from "./studio.js";
test("The studio publishes the five services and fourteen distinct HTTPS projects", () => {
  const graph = marketingStructuredData(undefined);
  assert.equal(services.length, 5);
  for (const service of services)
    assert.ok(JSON.stringify(graph).includes(service.name));
  assert.equal(new Set(projects.map((p) => p.url)).size, 14);
  assert.equal(projects.filter((p) => p.type === "Web").length, 12);
  assert.equal(
    projects.find((p) => p.url === "https://northernautoglasslondon.ca/")?.type,
    "Web",
  );
  for (const project of projects)
    assert.equal(new URL(project.url).protocol, "https:");
  assert.equal(projects.filter((p) => p.type === "Apps").length, 2);
});

test("The four storefronts have separate Web links", () => {
  for (const [name, url] of [
    ["Miss Poster", "https://missposter.shop/"],
    ["ProBrush", "https://probrush.dk/"],
    ["The Fleece Brand", "https://thefleecebrand.com/"],
    ["Norela", "https://norela.no/"],
  ]) {
    const project = projects.find((p) => p.name === name);
    assert.equal(project?.url, url);
    assert.equal(project?.type, "Web");
  }
});

test("Every service and project has distinct artwork", async () => {
  const { readFile } = await import("node:fs/promises");
  const names = [
    ...services.map(({ id }) => id),
    ...projects.map(({ image }) => image),
  ];
  assert.equal(new Set(names).size, 19);
  const files = new Set<string>();
  for (const name of [...names, "meadow", "sun"]) {
    const file = new URL(
      `../../public/images/editions/${name}.webp`,
      import.meta.url,
    );
    const bytes = await readFile(file);
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
    files.add(bytes.toString("base64"));
  }
  assert.equal(files.size, 21);
});

test("Each stamp pairs with one other service and every service gets a turn", () => {
  const ids = services.map((s) => s.id);
  assert.deepEqual(services.map((s) => s.companion).sort(), ids.sort());
  for (const service of services)
    assert.notEqual(service.id, service.companion);
});

import { posts } from "./posts.js";
import sitemap from "../../app/sitemap.js";
test("Public routes cover the studio without exposing workspace team management", () => {
  const previous = process.env.FATHOM_SITE_URL;
  try {
    process.env.FATHOM_SITE_URL = "https://fathom.example";
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);
    assert.equal(new Set(paths).size, 12);
    assert.ok(!paths.includes("/team/"));
    for (const slug of ["press-kit", "our-team", "blog"])
      assert.ok(paths.includes("/" + slug + "/"));
    for (const s of services)
      assert.ok(paths.includes("/services/" + s.id + "/"));
    assert.equal(posts.length, 2);
    for (const p of posts) {
      assert.ok(paths.includes("/blog/" + p.slug + "/"));
      assert.ok(services.some((s) => s.id === p.service));
      assert.equal(new URL(p.source).protocol, "https:");
    }
  } finally {
    if (previous === undefined) delete process.env.FATHOM_SITE_URL;
    else process.env.FATHOM_SITE_URL = previous;
  }
});
