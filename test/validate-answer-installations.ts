/** Verify answer reduction across all packed host installations. */
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { create } from "@unbrained/pm-cli/sdk";
import { decodeToon } from "@unbrained/pm-cli/sdk/testing";
import { parseAnswerReduction } from "../answer-reduction.ts";
import { assertAnswers, routingRequest } from "./answer-reduction-fixture.ts";
import { assertBlankCheckRefusal, checkPackedHosts } from "./support/packed-hosts.ts";

await checkPackedHosts("answer-installations-", "routing", "fixture", async ({ workspace, pmRoot, invoke }) => {
  const item = (await create({ title: "Routing", description: "Independent background. ".repeat(300), author: "fixture", unset: ["parent", "goal", "objective", "sprint", "release"], clearDeps: true }, { cwd: workspace, pmRoot })).item;
  const packet = join(workspace, "packet.json"); writeFileSync(packet, JSON.stringify(routingRequest(item.id)));
  const saved = join(workspace, "saved.json");
  const output = invoke(["context-reduce", "--packet", packet, "--format", "json"]);
  const reduced = parseAnswerReduction(JSON.parse(output)); assert.equal(assertAnswers(reduced), 4);
  assert.equal(reduced.state, "proved");
  assert.equal(reduced.fragments.find((fragment) => fragment.id === "routing")?.value_json, JSON.stringify("Routing"));
  assert.equal(reduced.fragments.find((fragment) => fragment.id === "background")?.state, "omitted");
  writeFileSync(saved, output);
  const full = parseAnswerReduction(JSON.parse(invoke(["context-reduce", "--packet", packet, "--representation", "full", "--json"])));
  assert.equal(assertAnswers(full), 4);
  assert.deepEqual(JSON.parse(invoke(["context-reduce", "--packet", packet, "--check", saved, "--json"])), reduced);
  assert.deepEqual(parseAnswerReduction(decodeToon(invoke(["context-reduce", "--packet", packet, "--format", "toon"]))), reduced);
  assertBlankCheckRefusal(invoke, "context-reduce", packet);
  return 10;
});
