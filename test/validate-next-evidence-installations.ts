/** Verify acquisition planning across all packed host installations. */
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { decodePmTableRows } from "@unbrained/pm-cli/sdk";
import { decodeToon } from "@unbrained/pm-cli/sdk/testing";
import type { NextEvidencePacket, NextEvidencePlan } from "../index.ts";
import { assertBlankCheckRefusal, checkPackedHosts } from "./support/packed-hosts.ts";

const fixture = JSON.parse(readFileSync(new URL("fixtures/next-evidence-v1.json", import.meta.url), "utf8")) as { packet: NextEvidencePacket; plan: NextEvidencePlan };

await checkPackedHosts("acquisition-installations-", "acquisition", "fixture-agent", ({ workspace, invoke }) => {
  const packet = join(workspace, "packet.json"); writeFileSync(packet, JSON.stringify(fixture.packet));
  const saved = join(workspace, "plan.json");
  const output = invoke(["context-next-evidence", "--packet", packet, "--format", "json"]);
  assert.deepEqual(JSON.parse(output), fixture.plan); writeFileSync(saved, output);
  assert.deepEqual(JSON.parse(invoke(["context-next-evidence", "--packet", packet, "--check", saved, "--json"])), fixture.plan);
  const { steps, steps_encoding, ...summary } = decodeToon(invoke(["context-next-evidence", "--packet", packet, "--format", "toon"])) as Record<string, unknown>;
  assert.deepEqual({ ...summary, steps: decodePmTableRows({ rows: steps, encoding: steps_encoding } as Parameters<typeof decodePmTableRows>[0]) }, fixture.plan);
  assertBlankCheckRefusal(invoke, "context-next-evidence", packet);
  return 6;
});
