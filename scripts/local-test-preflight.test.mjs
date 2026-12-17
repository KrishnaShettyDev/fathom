import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { checkLocalTestPrerequisites } from "./local-test-preflight.mjs";

const nodeVersion = readFileSync(
  new URL("../.nvmrc", import.meta.url),
  "utf8",
).trim();
const ready = { nodeVersion, cliInstalled: true };
const secretOutput = "sb_secret_test_only_must_never_be_reported";
const success = { status: 0, stdout: secretOutput, stderr: "" };

test("ready environment permits tests without exposing CLI output", () => {
  const calls = [];
  const issues = checkLocalTestPrerequisites({
    ...ready,
    run: (file, args, options) => {
      calls.push({ file, args });
      assert.ok(options.timeout > 0 && options.timeout <= 15_000);
      assert.deepEqual(options.stdio, ["ignore", "pipe", "pipe"]);
      return success;
    },
  });
  assert.deepEqual(issues, []);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].file, "docker");
  assert.deepEqual(calls[1].args, ["status", "-o", "json"]);
});

test("missing Docker produces install guidance and never invokes Supabase", () => {
  let calls = 0;
  const issues = checkLocalTestPrerequisites({
    ...ready,
    run: () => {
      calls++;
      return { error: { code: "ENOENT" }, stderr: secretOutput };
    },
  });
  assert.equal(calls, 1);
  assert.match(issues.join("\n"), /Install a Docker-compatible runtime/);
  assert.ok(!issues.join("\n").includes(secretOutput));
});

for (const failure of [
  { status: 1, stderr: secretOutput },
  { status: null, error: { code: "ETIMEDOUT" }, stdout: secretOutput },
]) {
  test(`daemon failure (${failure.error?.code ?? failure.status}) withholds output`, () => {
    const issues = checkLocalTestPrerequisites({
      ...ready,
      run: () => failure,
    });
    assert.equal(issues.length, 1);
    assert.match(issues[0], /Start Docker/);
    assert.ok(!issues.join("\n").includes(secretOutput));
  });
}

test("stack failure reports local recovery without credentials", () => {
  const issues = checkLocalTestPrerequisites({
    ...ready,
    run: (file) =>
      file === "docker"
        ? success
        : { status: 1, stdout: secretOutput, stderr: secretOutput },
  });
  assert.equal(issues.length, 1);
  assert.match(issues[0], /npm run db:start/);
  assert.ok(!issues.join("\n").includes(secretOutput));
});

test("runtime and dependency failures are collected without invoking absent CLI", () => {
  let calls = 0;
  const issues = checkLocalTestPrerequisites({
    nodeVersion: "24.21.0",
    cliInstalled: false,
    run: () => {
      calls++;
      return success;
    },
  });
  assert.equal(calls, 1);
  assert.equal(issues.length, 2);
  assert.match(issues[0], /nvm use/);
  assert.match(issues[1], /npm ci/);
});
