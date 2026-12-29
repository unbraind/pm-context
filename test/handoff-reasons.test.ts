import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { PmClient, resolveRuntimeStatusRegistry, SETTINGS_DEFAULTS } from "@unbrained/pm-cli/sdk";
import { createExtensionTestHarness } from "@unbrained/pm-cli/sdk/testing";
import extension, { buildAgentHandoff, buildContextPack, renderAgentHandoff, type AgentHandoff } from "../index.ts";

const root = await mkdtemp(join(tmpdir(), "context-handoff-")), pmRoot = join(root, ".agents", "pm");
const client = new PmClient({ cwd: root, pmRoot, author: "ada", noExtensions: true });

/** Run a command and return the text that it prints. */
async function output(command: string, options: Record<string, unknown>): Promise<string> {
  const harness = await createExtensionTestHarness(extension, { name: "pm-context", capabilities: ["commands", "renderers", "schema", "services", "hooks", "search"] });
  try {
    return ((await harness.runCommand({ command, pmRoot, options })).result as { output: string }).output;
  } finally { await harness.deactivate(); }
}

before(async () => {
  await client.init("garden", { defaults: true, agentGuidance: "skip", mergeFence: false });
  await client.schemaAddStatus("on_ice", { role: ["blocked"] });
  await client.create({ id: "sync", type: "Task", title: "Sync the calendar", description: "Both ways.", priority: 2, status: "blocked", blockedReason: "Waits for\n the API key" });
  await client.create({ id: "ice", type: "Task", title: "Skate", status: "on_ice" });
  await client.create({ id: "remind", type: "Feature", title: "Remind people", description: "Send a message.", body: "With a sound.", acceptanceCriteria: "It arrives\nwithin a minute", dep: ["id=garden-sync,kind=blocked_by"] });
});
after(() => rm(root, { recursive: true, force: true }));

test("a handoff says why work waits, also for statuses of the workspace", async () => {
  const text = await output("context-handoff", { ids: "garden-sync,garden-ice" });
  assert.match(text, /\| Blockers: 2 \|/);
  assert.match(text, /## Blockers [^\n]*\n\n(?:- garden-(?:ice waits: no reason given|sync waits: Waits for the API key) [^\n]*\n){2}/);
  assert.match(text, /## Next Actions [^\n]*\n\n(?:- garden-(?:ice: Skate - waits: no reason given|sync: Sync the calendar - waits: Waits for the API key) [^\n]*\n){2}/);
  const json = JSON.parse(await output("context-handoff", { id: "garden-sync", format: "json" })) as AgentHandoff;
  assert.deepEqual([json.waiting, json.counts.blockers], [[{ itemId: "garden-sync", reason: "Waits for\n the API key" }], 0]);
});

test("a handoff says when the work is done, and includes the text on request", async () => {
  const brief = await output("context-handoff", { id: "garden-remind" });
  assert.match(brief, /\n {2}- done when: It arrives within a minute /);
  assert.doesNotMatch(brief, /Send a message/);
  assert.match(brief, /garden-remind blocked_by garden-sync Sync the calendar \(blocked\)/);
  for (const [command, options] of [["context-handoff", {}], ["context-pack", { format: "agent" }]] as const) {
    const full = await output(command, { id: "garden-remind", "include-body": true, ...options });
    assert.match(full, /\n {2}- context: Send a message\. [^\n]*\n {2}- context: With a sound\. [^\n]*\n {2}- done when: /);
    assert.match(full, /`pm context-[^`]* --include-body/, "the refresh command gives the same text again");
  }
});

test("the command that refreshes a JSON answer asks for JSON", async () => {
  /** The format that the suggested command of an answer names. */
  const named = (argv: string[]) => { const at = argv.indexOf("--format"); return at < 0 ? undefined : argv[at + 1]; };
  const handoff = JSON.parse(await output("context-handoff", { id: "garden-sync", format: "json" })) as AgentHandoff;
  const pack = JSON.parse(await output("context-pack", { id: "garden-sync", format: "json" })) as { refresh_command: { argv: string[] } };
  assert.deepEqual([named(handoff.suggestedArgv), named(pack.refresh_command.argv)], ["json", "json"]);
  assert.doesNotMatch(await output("context-handoff", { id: "garden-sync" }), /--format/);
  assert.match(await output("context-pack", { id: "garden-sync", format: "agent" }), /`pm context-pack --id garden-sync --format agent/);
});

test("the lines below an item count for it, also when one of them mentions another item", async () => {
  await client.create({ id: "talk", type: "Task", title: "Talk", description: "Compare garden-sync first.", body: "Then decide." });
  const text = await output("context-handoff", { ids: "garden-talk,garden-sync", "include-body": true });
  const [, fact] = /context: Then decide\. \[(f-[\da-f]+)\]/.exec(text) ?? [];
  const [, receipt] = /Context receipt: ([\da-f-]{36})/.exec(text) ?? [];
  const file = (await readdir(pmRoot, { recursive: true })).find((name) => name.endsWith(`${receipt}.json`));
  assert.ok(file);
  const { facts } = JSON.parse(await readFile(join(pmRoot, file), "utf8")) as { facts: { id: string; item_ids: string[] }[] };
  assert.deepEqual(facts.find(({ id }) => id === fact)?.item_ids, ["garden-talk"]);
});

test("a markdown pack has the reason and the criteria too", async () => {
  const text = await output("context-pack", { ids: "garden-sync,garden-remind" });
  assert.match(text, /\n {2}- waits: Waits for the API key/);
  assert.match(text, /\n {2}- done when: It arrives within a minute/);
});

test("the text cuts long reasons between characters, the object keeps them, and a pack needs no registry", () => {
  const reason = "😀".repeat(400);
  const pack = buildContextPack([{ id: "a", title: "A", status: "blocked", blocked_reason: reason }]);
  assert.equal(buildAgentHandoff(pack).waiting[0].reason, reason);
  assert.ok(renderAgentHandoff(pack).includes(`- a waits: ${"😀".repeat(299)}…\n`));
});

test("a predecessor that is closed does not hide why the item waits", () => {
  for (const status of ["closed", "done"]) {
    const pack = buildContextPack([{ id: "a", title: "A", status: "blocked", blocked_reason: "Needs access", dependencies: [{ id: "b", kind: "blocked_by" }] }, { id: "b", title: "B", status }], { ids: ["a"], includeClosed: true });
    const handoff = buildAgentHandoff(pack);
    assert.deepEqual([handoff.nextActions, handoff.blockers], [[{ id: "a", title: "A", reason: "waits: Needs access" }], []], status);
  }
});

test("a finished status of the workspace is left out and is no next action", async (t) => {
  await client.schemaAddStatus("delivered", { role: ["terminal"] });
  await client.create({ id: "bake", type: "Chore", title: "Bake a cake" });
  await client.update("garden-bake", { status: "delivered", closeReason: "Eaten" });
  t.after(() => client.delete("garden-bake"));
  /** The ids that a command shows for the chores. */
  const pack = async (options: Record<string, unknown>) => JSON.parse(await output("context-pack", { type: "Chore", format: "json", ...options })) as { items: Array<{ id: string }> };
  assert.deepEqual((await pack({})).items, []);
  assert.deepEqual((await pack({ "include-closed": true })).items.map(({ id }) => id), ["garden-bake"]);
  const { nextActions, recent } = JSON.parse(await output("context-handoff", { ids: "garden-bake,garden-ice", format: "json" })) as AgentHandoff;
  assert.deepEqual([nextActions, recent].map((list) => list.map(({ id }) => id)), [["garden-ice"], ["garden-ice"]]);
  await client.create({ id: "wash", type: "Meeting", title: "Wash up", blockedBy: "garden-bake" });
  t.after(() => client.delete("garden-wash"));
  // What is finished holds nothing up, also when the pack does not show it.
  for (const options of [{}, { "without-neighborhood": true }]) {
    const { blockers } = JSON.parse(await output("context-handoff", { type: "Meeting", format: "json", ...options })) as AgentHandoff;
    assert.deepEqual(blockers, []);
  }
  await client.update("garden-bake", { status: "open" });
  const { blockers } = JSON.parse(await output("context-handoff", { type: "Meeting", format: "json", "without-neighborhood": true })) as AgentHandoff;
  assert.deepEqual(blockers.map(({ itemId, blockedBy }) => [itemId, blockedBy]), [["garden-wash", "garden-bake"]]);
});

test("other spellings of a finished status count, with and without the registry of a workspace", () => {
  const items = ["cancelled", "Closed", "open"].map((status) => ({ id: status, title: status, status }));
  for (const statusRegistry of [undefined, resolveRuntimeStatusRegistry(SETTINGS_DEFAULTS.schema)]) {
    assert.deepEqual(buildContextPack(items, { statusRegistry }).items.map(({ id }) => id), ["open"]);
  }
});
