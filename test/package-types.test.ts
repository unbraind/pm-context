/** Items whose type another package registered, in a real pm process with both packages installed. */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { test, type TestContext } from "node:test";
import { runWithActiveExtensions } from "@unbrained/pm-cli/sdk/runtime";
import { createFreshnessReader, readPmItems } from "../index.ts";
import { installBuiltExtension } from "./support/protocol.ts";
import { initTestTracker, tempDirectory } from "./support/tracker.ts";

const packageDir = resolve(import.meta.dirname, "..");
const cli = join(packageDir, "node_modules", "@unbrained", "pm-cli", "dist", "cli.js");

/** Only Node and the pinned pm executable on PATH. */
function pinnedBin(dir: string): string {
  const bin = join(dir, "bin");
  mkdirSync(bin);
  symlinkSync(process.execPath, join(bin, "node"));
  symlinkSync(cli, join(bin, "pm"));
  return bin;
}

/** A project with this package, a package that registers the type Plant and writes a marker on every read, and a task. */
async function garden(t: TestContext) {
  const root = tempDirectory(t, "pm-context-types-");
  const pmRoot = join(root, ".agents", "pm");
  await initTestTracker(root, "sample", "integration-test");
  installBuiltExtension(pmRoot);
  const marker = join(root, "garden-read.txt");
  const extension = join(pmRoot, "extensions", "garden");
  mkdirSync(extension);
  writeFileSync(join(extension, "manifest.json"), JSON.stringify({ name: "garden", version: "1.0.0", entry: "./index.mjs", manifest_version: 1, capabilities: ["schema", "hooks"] }));
  writeFileSync(join(extension, "index.mjs"), `import { appendFileSync } from "node:fs";
export default { activate(api) {
  api.registerItemTypes([{ name: "Plant", folder: "plants" }]);
  api.hooks.onRead(async ({ path }) => { appendFileSync(${JSON.stringify(marker)}, path + "\\n"); });
} };`);
  const env = { ...process.env, PATH: pinnedBin(root), PM_TELEMETRY_DISABLED: "1", PM_SENTRY_DISABLED: "1" };
  /** Run the real pm in the project, whatever the outcome. */
  const run = (...args: string[]) => spawnSync(process.execPath, [cli, "--pm-path", pmRoot, ...args], { cwd: root, encoding: "utf8", env, timeout: 60000 });
  /** Run pm and return its output; a refusal fails the test. */
  const pm = (...args: string[]): string => {
    const result = run(...args);
    assert.equal(result.status, 0, `${args.join(" ")}\n${result.stdout}\n${result.stderr}`);
    return result.stdout;
  };
  /** Run pm and return the id of the item it created. */
  const created = (...args: string[]): string => {
    const result = JSON.parse(pm("create", ...args, "--json")) as { item?: { id: string }; id?: string };
    return (result.item?.id ?? result.id)!;
  };
  const plant = created("Plant", "Tomato", "--description", "Needs water");
  created("Task", "Buy soil");
  // The host itself reads while it creates; only the reads of this package are under test.
  rmSync(marker, { force: true });
  /** The item files the other package's read hook saw; the host and this package read settings.json in the host's scope either way. */
  const itemReads = () => (existsSync(marker) ? readFileSync(marker, "utf8") : "").split("\n").filter((line) => line.endsWith(".toon"));
  return { root, pmRoot, run, pm, plant, itemReads, clearReads: () => rmSync(marker, { force: true }) };
}

test("context-pack and context-handoff include an item of a package type and run no read hook of the other package", async (t) => {
  const { pm, plant, itemReads } = await garden(t);
  const pack = JSON.parse(pm("context-pack", "--id", plant, "--format", "json")) as { summary: { totalItems: number }; items: { id: string }[] };
  assert.equal(pack.summary.totalItems, 2, "the list is complete: the plant and the task");
  assert.deepEqual(pack.items.map((item) => item.id), [plant], "context-pack leaves out the plant");
  const handoff = JSON.parse(pm("context-handoff", "--id", plant, "--format", "json")) as { focus: { id: string }[] };
  assert.deepEqual(handoff.focus.map((item) => item.id), [plant], "context-handoff leaves out the plant");
  assert.deepEqual(itemReads(), [], "the pack read ran the read hook of the other package on an item");
});

test("context-pack since and context-resume read an item of a package type and run no read hook of the other package", async (t) => {
  const { pm, plant, itemReads } = await garden(t);
  const since = pm("context-pack", "since", "--from", "2000-01-01T00:00:00Z");
  assert.match(since, new RegExp(plant), "the delta since 2000 leaves out the plant");
  assert.deepEqual(itemReads(), [], "the since read ran the read hook of the other package on an item");
  pm("claim", plant, "--author", "integration-test");
  assert.match(pm("context-resume", plant, "--claim-author", "integration-test"), new RegExp(plant), "the resume packet leaves out the plant");
});

test("the freshness reader and the complete read find an item of a package type inside a running pm", async (t) => {
  const { root, pmRoot, plant, itemReads, clearReads } = await garden(t);
  await runWithActiveExtensions({ path: pmRoot }, async () => {
    const value = await createFreshnessReader(pmRoot, root)({ kind: "item", id: plant }) as Record<string, unknown>;
    assert.equal(value.id, plant);
    clearReads();
    const items = await readPmItems(pmRoot);
    assert.equal(items.length, 2, "the list is complete: the plant and the task");
    assert.ok(items.some((item) => item.id === plant), "the complete read leaves out the plant");
    assert.deepEqual(itemReads(), [], "the complete read ran the read hook of the other package on an item");
  });
});
