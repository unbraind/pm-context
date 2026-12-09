/** Real tracker input and legacy history fixtures for delta tests. */
import type { TestContext } from "node:test";
import { create, update } from "@unbrained/pm-cli/sdk/core";
import { createHistoryEntry, emptyImportedDocument, type PmClientOptions } from "@unbrained/pm-cli/sdk";
import { readPmItems } from "../../index.ts";
import { buildSincePack, type SinceOptions } from "../../since.ts";
import { initTestTracker, tempDirectory } from "./tracker.ts";

const terminal = new Set(["closed", "canceled"]);
const epoch = "2000-01-01T00:00:00Z";
const author = "agent-a";

/** Exercise the delta builder over complete real SDK reads, never a mocked tracker. */
export async function sinceFixture(t: TestContext, prefix: string, tokenBudget: number, defaultFrom?: string) {
  const root = tempDirectory(t, prefix);
  const { path: pmRoot } = await initTestTracker(root, "delta", author);
  const client = { cwd: root, pmRoot };
  const pack = async (options: Partial<SinceOptions> = defaultFrom ? { from: defaultFrom } : {}) =>
    buildSincePack(pmRoot, await readPmItems(pmRoot), terminal, { author, tokenBudget, ...options });
  return { root, pmRoot, client, pack };
}

/** A no-op legacy entry still contributes an observable stream identity. */
export function emptyDeltaEvent() {
  const empty = emptyImportedDocument();
  return createHistoryEntry({ nowIso: epoch, author, op: "update", before: empty, after: empty });
}

/** Create a prerequisite and its blocked peer using the SDK's real dependency mutation. */
export async function blockedPair(client: PmClientOptions, prerequisite: string, dependent: string) {
  const id = (await create({ title: prerequisite, author }, client)).item.id;
  const waiting = (await create({ title: dependent, author }, client)).item.id;
  await update(waiting, { dep: ["id=" + id + ",kind=blocked_by"], author }, client);
  return { id, waiting };
}
