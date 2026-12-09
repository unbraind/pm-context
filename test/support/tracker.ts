/** Real, deliberately isolated tracker fixtures for SDK and CLI tests. */
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { TestContext } from "node:test";
import { init } from "@unbrained/pm-cli/sdk";

/** Allocate a temporary directory and clean it up even when setup or assertions fail. */
export function tempDirectory(t: TestContext, prefix: string): string {
  const root = mkdtempSync(join(tmpdir(), prefix));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
}

/** Initialize a real tracker with defaults and without generated agent guidance. */
export function initTestTracker(root: string, name: string, author: string) {
  return init(name, { defaults: true, author, agentGuidance: "skip" }, { cwd: root, pmRoot: join(root, ".agents", "pm") });
}

/** Initialize the legacy scratch layout with extensions disabled and optional author defaults. */
export async function scratchTracker(root: string, name: string, author?: string) {
  const client = { cwd: root, pmRoot: join(root, "tracker"), noExtensions: true };
  await init(name, { defaults: true, agentGuidance: "skip", ...(author === undefined ? {} : { author }) }, client);
  return client;
}
