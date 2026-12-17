import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = new URL("../", import.meta.url);
const cli = fileURLToPath(new URL("node_modules/.bin/supabase", root));
const pinnedNode = readFileSync(new URL(".nvmrc", root), "utf8").trim();

export function checkLocalTestPrerequisites({
  nodeVersion = process.versions.node,
  cliInstalled = existsSync(cli),
  run = spawnSync,
} = {}) {
  const issues = [];
  if (nodeVersion !== pinnedNode)
    issues.push(`Use Node ${pinnedNode} from .nvmrc (run nvm use).`);
  if (!cliInstalled)
    issues.push("Install the locked dependencies with npm ci.");
  const options = {
    cwd: fileURLToPath(root),
    encoding: "utf8",
    timeout: 15_000,
    maxBuffer: 1_000_000,
    stdio: ["ignore", "pipe", "pipe"],
  };
  const docker = run(
    "docker",
    ["info", "--format", "{{.ServerVersion}}"],
    options,
  );
  if (docker.error?.code === "ENOENT")
    issues.push(
      "Install a Docker-compatible runtime providing the docker CLI.",
    );
  else if (docker.error || docker.status !== 0)
    issues.push("Start Docker and allow this process to access its daemon.");
  else if (cliInstalled) {
    const stack = run(cli, ["status", "-o", "json"], options);
    if (stack.error || stack.status !== 0)
      issues.push(
        "Local Supabase is unavailable. Run npm run db:start; ensure the CLI can access Docker and its local configuration directory.",
      );
  }
  return issues;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const issues = checkLocalTestPrerequisites();
  if (issues.length) {
    console.error("Local HTTP tests cannot start:");
    for (const issue of issues) console.error(`- ${issue}`);
    process.exitCode = 1;
  } else console.log("Local HTTP test prerequisites available.");
}
