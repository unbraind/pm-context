import { evidenceDescriptionCandidates } from "./support/native-model.ts";
import { copyPublicSnapshot, snapshotPaths, freezeSnapshot, thawDirectories } from "./support/snapshot.ts";
/** Measure a committed public tracker copy without writing or normalizing its contents. */
import assert from "node:assert/strict";
import { existsSync, lstatSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readFileFocusItems } from "../file-focus.ts";
import { createSharedEvidenceReader, encodeAnswerReduction, reduceAnswerContext, validateAnswerReduction } from "../index.ts";
import { assertAnswers, fingerprint, routingRequest } from "./answer-reduction-fixture.ts";

const source = process.argv[2]; assert.ok(source, "Supply a public committed tracker export");
const sourceStat = lstatSync(source);
assert.ok(!sourceStat.isSymbolicLink() && sourceStat.isDirectory(), "Supply a real export directory, not a symlink");
process.env.GIT_CEILING_DIRECTORIES = tmpdir();
const scratch = mkdtempSync(join(tmpdir(), "answer-public-")); const root = join(scratch, "copy");
let entries: string[] = [];
try {
  copyPublicSnapshot(source, root);
  entries = snapshotPaths(root);
  freezeSnapshot(root, entries);
  const before = fingerprint(root);
  const pmRoot = join(root, ".agents/pm"); const items = await readFileFocusItems(pmRoot);
  const candidates = evidenceDescriptionCandidates(items, true);
  assert.ok(candidates.length >= 4);
  const selected = candidates.slice(0, 4); const request = routingRequest(selected[0]!.id); const read = createSharedEvidenceReader(pmRoot);
  request.fragments = [request.fragments[0]!, ...selected.map((item, i) => ({ id: `background-${i}`, item: item.id, field: "description", variables: ["background"] }))];
  const full = await reduceAnswerContext(request, read, "full"); const reduced = await reduceAnswerContext(request, read);
  assert.equal(full.state, "proved"); assert.equal(reduced.state, "proved");
  const checked = assertAnswers(full) + assertAnswers(reduced);
  await validateAnswerReduction(reduced, request, read);
  const results = ["json", "toon"].map((format) => {
    const fullBytes = Buffer.byteLength(encodeAnswerReduction(full, format as "json" | "toon"));
    const reducedBytes = Buffer.byteLength(encodeAnswerReduction(reduced, format as "json" | "toon"));
    assert.ok(reducedBytes * 2 <= fullBytes, "inclusive exact 50 percent acceptance");
    return { format, full_bytes: fullBytes, reduced_bytes: reducedBytes, saved_bytes: fullBytes - reducedBytes, saved_percent: (fullBytes - reducedBytes) * 100 / fullBytes };
  });
  assert.equal(fingerprint(root), before); assert.deepEqual(snapshotPaths(root), entries);
  console.log(JSON.stringify({ public_items: items.length, selected_items: selected.map((item) => item.id), source_description_bytes: selected.reduce((sum, item) => sum + Buffer.byteLength(item.description!), 0), combinations: full.combinations, independently_checked_answers: checked, omitted_fragments: reduced.fragments.filter((row) => row.state === "omitted").length, proved_branches: reduced.proofs.flatMap((proof) => proof.branches).length, tracker_unchanged: true, results }, null, 2));
} finally {
  if (existsSync(root)) thawDirectories(root, entries);
  rmSync(scratch, { recursive: true, force: true });
}
