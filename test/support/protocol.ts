/** Real host fixtures for the structured context protocols. */
import assert from "node:assert/strict";
import type { PhaseContextPacket } from "../../task-phase.ts";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import type { TestContext } from "node:test";
import { isPmCliExpectedError } from "@unbrained/pm-cli/sdk";
import { createExtensionTestHarness } from "@unbrained/pm-cli/sdk/testing";

const packageRoot = resolve(import.meta.dirname, "../..");

/** Match the exact public refusal category and require an actionable remedy. */
export function protocolRefusal(expected: string) {
  return (error: unknown) => isPmCliExpectedError(error) && error.code === expected && error.exitCode === 2
    && "remedy" in error && typeof error.remedy === "string" && error.remedy.length > 0;
}

/** Activate a source or built extension through the real host harness. */
export async function protocolHarness(t: TestContext, extension: Parameters<typeof createExtensionTestHarness>[0]) {
  const harness = await createExtensionTestHarness(extension, { name: "pm-context", capabilities: ["commands", "renderers", "schema"] });
  t.after(() => harness.deactivate());
  return harness;
}

/** Install committed entrypoints and their dependency tree into the owned test tracker. */
export function installBuiltExtension(pmRoot: string): void {
  const installed = join(pmRoot, "extensions", "pm-context");
  mkdirSync(installed, { recursive: true });
  cpSync(join(packageRoot, "manifest.json"), join(installed, "manifest.json"));
  cpSync(join(packageRoot, "dist"), join(installed, "dist"), { recursive: true });
  symlinkSync(join(packageRoot, "node_modules"), join(installed, "node_modules"), "dir");
}

/** Build a CLI fixture that has no Git executable on its PATH. */
export function noGitCommand(root: string, pmRoot: string, author: string, command: string, redactCredentials = false) {
  const noGit = join(root, "no-git");
  mkdirSync(noGit);
  const clean = Object.fromEntries(Object.entries(process.env).filter(([key]) =>
    redactCredentials ? !/^PM_|TOKEN|SECRET|PASSWORD|CREDENTIAL|API.?KEY|NPM_MEDIA_SERVER/i.test(key) : !key.startsWith("PM_")));
  const env = {
    ...clean, PM_PATH: pmRoot, PM_AUTHOR: author, PATH: noGit, GIT_CEILING_DIRECTORIES: tmpdir(),
    PM_TELEMETRY_DISABLED: "1", PM_SENTRY_DISABLED: "1",
  };
  const cli = join(packageRoot, "node_modules/@unbrained/pm-cli/dist/cli.js");
  return (args: string[]) => spawnSync(process.execPath, [cli, command, ...args], { cwd: root, env, encoding: "utf8" });
}

/** Assert that a subprocess returned an actionable usage refusal without leaking fixture paths. */
export function assertCliRefusal(result: ReturnType<ReturnType<typeof noGitCommand>>, code: RegExp, root: string): void {
  assert.equal(result.status, 2, result.stderr);
  const error = JSON.parse(result.stderr) as { code: string; detail: string; next_steps: string[] };
  assert.match(error.code, code);
  assert.ok(error.next_steps.length > 0);
  assert.ok(!JSON.stringify({ detail: error.detail, next_steps: error.next_steps }).includes(root));
}

/** Read the environment of an installed CLI fixture with a disposable HOME and no Git. */
export function isolatedCliEnvironment(root: string, pmRoot: string, author: string) {
  const noGit = join(root, "no-executables");
  mkdirSync(noGit);
  const clean = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("PM_")));
  return {
    ...clean, HOME: root, PM_PATH: pmRoot, PM_AUTHOR: author, PATH: noGit, GIT_CEILING_DIRECTORIES: tmpdir(),
    PM_TELEMETRY_DISABLED: "1", PM_SENTRY_DISABLED: "1",
  };
}

/** Resolve a packet-local fact and verify it holds the authoritative SDK value. */
export function assertNativeBinding(packet: PhaseContextPacket, binding: PhaseContextPacket["bindings"][number], state: Record<string, unknown>): void {
  const fact = packet.facts.find((row) => row.id === binding.fact)!;
  assert.ok("value_json" in fact);
  assert.deepEqual(JSON.parse(fact.value_json), state[binding.field]);
}

/** Exercise both public encodings using the same installed command and packet path. */
export async function assertCliPacketFormats(run: ReturnType<typeof noGitCommand>, path: string, expected: (format: "json" | "toon") => string | Promise<string>): Promise<void> {
  for (const format of ["json", "toon"] as const) {
    const result = run(["--packet", path, "--format", format]);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, await expected(format));
  }
}
