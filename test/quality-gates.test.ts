/** Keep both canonical gates wired to the release and executable as standalone commands. */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { tempDirectory } from "./support/tracker.ts";

const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
  scripts: Record<string, string>;
  duplicationGate: { threshold: number; minTokens: number };
};

test("release:check runs lint then duplication through the thin launchers", () => {
  assert.equal(manifest.scripts.lint, "node scripts/lint.ts");
  assert.equal(manifest.scripts.duplication, "node scripts/duplication-gate.ts");
  const release = manifest.scripts["release:check"].split(" && ");
  const lintAt = release.indexOf("npm run lint");
  assert.ok(lintAt >= 0);
  assert.equal(release[lintAt + 1], "npm run duplication");
  assert.deepEqual(manifest.duplicationGate, { threshold: 0, minTokens: 50 });
});

test("the launchers reject actual lint errors and clones, then accept the repaired sources", (t) => {
  const cwd = tempDirectory(t, "context-quality-");
  writeFileSync(join(cwd, "package.json"), JSON.stringify({ duplicationGate: manifest.duplicationGate }));
  const first = join(cwd, "sample.ts");
  const second = join(cwd, "copy.ts");
  const duplicated = Array.from({ length: 10 }, (_, n) => `export const field${n} = { position: ${n}, category: "sample" };\n`).join("");
  writeFileSync(first, duplicated + "debugger;\n");
  writeFileSync(second, duplicated);

  /** Invoke the actual launcher with an isolated target and collect its diagnostics. */
  function run(script: string) {
    const path = fileURLToPath(new URL(`../${script}`, import.meta.url));
    return spawnSync(process.execPath, [path], { cwd, encoding: "utf8" });
  }
  const lint = run("scripts/lint.ts");
  assert.equal(lint.status, 1, lint.stderr);
  assert.match(lint.stderr, /no-debugger/u);
  const duplication = run("scripts/duplication-gate.ts");
  assert.equal(duplication.status, 1, duplication.stderr);
  assert.match(duplication.stderr, /exceeds the configured 0% threshold/u);

  writeFileSync(first, duplicated);
  writeFileSync(second, "export const repaired = 42;\n");
  for (const script of ["scripts/lint.ts", "scripts/duplication-gate.ts"]) {
    const repaired = run(script);
    assert.equal(repaired.status, 0, repaired.stderr);
  }
});
