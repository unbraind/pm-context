/** Reusable native-state fixtures. Observations come from the SDK, never a second normalizer. */
import assert from "node:assert/strict";
import { create, focus, get, type PmClientOptions } from "@unbrained/pm-cli/sdk";

/** Read exact SDK values, including optional field projections. */
export async function nativeState(client: PmClientOptions, id: string, fields?: string[]): Promise<Record<string, unknown>> {
  const projection = fields ? { fields: fields.join(",") } : { full: true };
  const result = await get(id, { ...projection, outputBudget: "unbounded", outputLimit: "unbounded" }, client);
  assert.ok("item" in result);
  return JSON.parse(JSON.stringify(result.item)) as Record<string, unknown>;
}

/** A deterministic xorshift stream keeps failed model cases replayable. */
export function xorshift(seed: number) {
  return (max: number): number => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) % max;
  };
}

/** Exercise preserved whitespace and Unicode without changing model seeds. */
export const textVariants = [" text ", "\r\nparagraph\r\n", "\nparagraph\n", "", "é📚,\"\\"] as const;

/** Populate linked native metadata and collections for the SDK replay models. */
export function baselineMetadata(peerId: string) {
  return {
    author: "fixture", parent: peerId, goal: "Goal", objective: "Objective", assignee: "fixture", reviewer: "reviewer", priority: 0, tags: "one,two", deadline: "2030-01-01", estimatedMinutes: "13", body: "Body\r\n", acceptanceCriteria: "One; Two", definitionOfReady: "Ready", order: "12", risk: "medium", confidence: "85", sprint: "future", release: "future", value: "Value", impact: "Impact", outcome: "Outcome", whyNow: "Reason", blockedBy: peerId, blockedReason: "Wait", reporter: "fixture", severity: "high", environment: "test", reproSteps: "Reproduce", resolution: "Pending", expectedResult: "Expected", actualResult: "Actual", affectedVersion: "old", fixedVersion: "new", component: "context", regression: "true", customerImpact: "Bounded", ...baselineCollections(), replaceDeps: true, dep: [`id=${peerId},kind=related_to`],
  };
}

/** Compare descriptions by decreasing size in the benchmark's eligible range. */
export function evidenceDescriptionCandidates<T extends { id: string; description?: string }>(items: readonly T[], stableIdTie = false): T[] {
  return items.filter((item) => typeof item.description === "string" && item.description.length > 500 && item.description.length < 8000)
    .sort((a, b) => b.description!.length - a.description!.length || (stableIdTie ? a.id.localeCompare(b.id) : 0));
}

/** Representative fixture addon records, each retained by native field reads. */
export function baselineCollections() {
  return {
    comment: ["text=Comment"], note: ["text=Note"], learning: ["text=Learning"], file: ["path=index.ts"],
    test: ["command=node --version"], doc: ["path=README.md"],
    reminder: ["at=2030-01-01T00:00:00Z,text=Reminder"], event: ["start=2030-01-01T00:00:00Z,end=2030-01-01T01:00:00Z,title=Event"],
  };
}

/** Switch ambient focus and choose the next text variant without changing random draw order. */
export async function nextModelText(client: PmClientOptions, itemId: string, peerId: string, random: (max: number) => number): Promise<string> {
  await focus(random(2) ? peerId : itemId, {}, client);
  return textVariants[random(textVariants.length)]!;
}

/** Add a second real item for relationship-based SDK reference cases. */
export async function modelPeer(client: PmClientOptions, title: string, clearScope = false): Promise<string> {
  const scope = clearScope ? { unset: ["parent", "goal", "objective", "assignee"], clearDeps: true } : {};
  return (await create({ title, author: "fixture", ...scope }, client)).item.id;
}
