import {
  cp,
  mkdir,
  mkdtemp,
  readFile,
  symlink,
  writeFile,
} from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { marketingOrigin } from "../apps/web/lib/marketing/seo.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const origin = marketingOrigin(process.env.FATHOM_SITE_URL);
if (!origin)
  throw new Error(
    "Set FATHOM_SITE_URL to the verified production origin before exporting.",
  );
const exportRoot = path.join(root, ".landing-export");
await mkdir(exportRoot, { recursive: true });
const directory = await mkdtemp(path.join(exportRoot, "build-"));
const source = path.join(directory, "source");
await mkdir(source);
const files = [
  "app/page.tsx",
  "app/(studio)",
  "components/marketing/studio-frame.tsx",
  "lib/marketing/posts.ts",
  "app/layout.tsx",
  "app/globals.css",
  "app/services.module.css",
  "app/robots.ts",
  "app/sitemap.ts",
  "app/icon.svg",
  "app/ai-media/page.tsx",
  "lib/marketing/studio.ts",
  "components/marketing/landing-motion.tsx",
  "components/marketing/mark.tsx",
  "lib/marketing/seo.ts",
];
for (const file of files) {
  const destination = path.join(source, file);
  await mkdir(path.dirname(destination), { recursive: true });
  await cp(path.join(root, "apps/web", file), destination, { recursive: true });
}
for (const folder of ["fonts", "images/editions", "press"])
  await cp(
    path.join(root, "apps/web/public", folder),
    path.join(source, "public", folder),
    {
      recursive: true,
      filter: (file) => folder === "press" || !file.endsWith(".md"),
    },
  );
const web = JSON.parse(
  await readFile(path.join(root, "apps/web/package.json"), "utf8"),
);
await writeFile(
  path.join(source, "package.json"),
  JSON.stringify(
    {
      name: "fathom-landing",
      private: true,
      dependencies: {
        next: web.dependencies.next,
        react: web.dependencies.react,
        "react-dom": web.dependencies["react-dom"],
      },
    },
    null,
    2,
  ),
);
const compiler = JSON.parse(
  await readFile(path.join(root, "tsconfig.base.json"), "utf8"),
);
await writeFile(
  path.join(source, "tsconfig.json"),
  JSON.stringify(
    {
      compilerOptions: {
        ...compiler.compilerOptions,
        lib: ["DOM", "DOM.Iterable", "ES2022"],
        module: "ESNext",
        moduleResolution: "Bundler",
        jsx: "react-jsx",
        noEmit: true,
        resolveJsonModule: true,
        isolatedModules: true,
        plugins: [{ name: "next" }],
      },
      include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
      exclude: ["node_modules"],
    },
    null,
    2,
  ),
);
await writeFile(
  path.join(source, "next.config.mjs"),
  'export default { output: "export", trailingSlash: true, images: { unoptimized: true } };\n',
);
await symlink(
  path.join(root, "node_modules"),
  path.join(source, "node_modules"),
  "dir",
);
const result = spawnSync(
  process.execPath,
  [path.join(root, "node_modules/next/dist/bin/next"), "build", "--webpack"],
  {
    cwd: source,
    stdio: "inherit",
    env: {
      ...process.env,
      FATHOM_SITE_URL: origin.href,
      NEXT_TELEMETRY_DISABLED: "1",
    },
    timeout: 180_000,
  },
);
if (result.error) throw new Error("Landing export could not complete.");
if (result.status !== 0) process.exit(result.status ?? 1);
const output = path.join(source, "out");
const info = { source, output, origin: origin.href };
await writeFile(
  path.join(exportRoot, "latest.json"),
  JSON.stringify(info, null, 2),
);
console.log(JSON.stringify(info));
