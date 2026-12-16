/**
 * Tests for `scripts/coverage-gate.ts`.
 *
 * Drives the gate's exported {@link runCoverageGate} function against
 * purpose-built temporary fixture projects so every real failure mode — a
 * missing source, a `.d.ts` source, an `ignore` entry not under `sources`, an
 * empty source walk, a threshold miss, and the success path — is exercised
 * against a tiny `package.json` + source file + test file.
 *
 * The test is self-contained and free of anything specific to any one package:
 * it creates its own fixture projects under `mkdtemp` and passes the fixture
 * directory to `runCoverageGate`. It can be reused across the fleet by copying
 * this file into any package's `test/` directory.
 */

import assert from "node:assert/strict";
import { existsSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { delimiter, join } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { tempDirectory } from "./support/tracker.ts";

import { runCoverageGate, runScriptEntry } from "../scripts/coverage-gate.ts";

/**
 * The parent package's `node_modules/.bin`, prepended to `PATH` in fixtures so
 * `npx tsc --showConfig` (called by the gate's `resolveEmitPaths`) can find the
 * TypeScript compiler installed in the real package.
 */
const NODE_MODULES_BIN = join(import.meta.dirname, "..", "node_modules", ".bin");

const fullCoverage = { lines: 100, branches: 100, functions: 100 };
const noMinimum = { lines: 0, branches: 0, functions: 0 };
const scriptPath = fileURLToPath(new URL("../scripts/coverage-gate.ts", import.meta.url));

/** Write a root-scoped fixture manifest with the usual source test and thresholds. */
function writeRootGate(dir: string, overrides: Record<string, unknown> = {}): void {
  writePackageJson(dir, { sources: ["."], tests: [testPath("src")], thresholds: fullCoverage, ...overrides });
}

/** Populate the standard source and its test under a valid compiler config. */
function writePassingSource(dir: string): void {
  writeTsConfig(dir);
  writeSource(dir, "src");
  writeTest(dir, "src", "src");
}

/** Supply a test compiler or runner through the current Node executable. */
function nodeCommand(path: string) {
  return { executable: process.execPath, args: [path] };
}

/** Run the script as an entry point without allowing it to terminate the test process. */
function entryExitCode(dir: string, entry: string, mode?: string): number | undefined {
  const savedArgv = process.argv;
  const savedExit = process.exit;
  let exitCode: number | undefined;
  process.argv = [process.execPath, entry, ...(mode ? [mode] : [])];
  process.exit = ((code?: number) => { exitCode = code; }) as typeof process.exit;
  try {
    runScriptEntry(dir);
    return exitCode;
  } finally {
    process.argv = savedArgv;
    process.exit = savedExit;
  }
}

/**
 * Writes a minimal `package.json` with a `coverageGate` block into a directory.
 *
 * @param dir - The fixture root directory.
 * @param gate - The `coverageGate` configuration object.
 */
function writePackageJson(dir: string, gate: Record<string, unknown>): void {
  writeFileSync(join(dir, "package.json"), JSON.stringify({ coverageGate: gate }));
}

/**
 * Writes a minimal `tsconfig.json` so `tsc --showConfig` can resolve emit paths.
 *
 * @param dir - The fixture root directory.
 * @param outDir - The `outDir` compiler option (defaults to `"dist"`).
 */
function writeTsConfig(dir: string, outDir = "dist"): void {
  writeFileSync(join(dir, "tsconfig.json"), JSON.stringify({
    compilerOptions: { outDir, rootDir: "." },
  }));
}

/**
 * Writes a tiny TypeScript source file that exports a single constant.
 *
 * @param dir - The fixture root directory.
 * @param name - The file name (without `.ts` extension).
 * @param content - The file content (defaults to a one-line export).
 */
function writeSource(dir: string, name: string, content = "export const value = 42;\n"): void {
  writeFileSync(join(dir, `${name}.ts`), content);
}

/**
 * Writes a tiny test file in a `test/` subdirectory, importing the source and
 * asserting on its value. The subdirectory is in the gate's
 * `DEFAULT_SKIP_DIRS`, so the test file is excluded from the source walk and
 * does not appear in the coverage report.
 *
 * @param dir - The fixture root directory.
 * @param sourceName - The source module name (without `.ts`).
 * @param testName - The test file name (without `.test.ts`).
 */
function writeTest(dir: string, sourceName: string, testName: string): void {
  mkdirSync(join(dir, "test"), { recursive: true });
  writeFileSync(join(dir, "test", `${testName}.test.ts`), [
    'import assert from "node:assert/strict";',
    'import test from "node:test";',
    `import { value } from "../${sourceName}.ts";`,
    'test("value is 42", () => { assert.strictEqual(value, 42); });',
    "",
  ].join("\n"));
}

/** Write a platform-independent Node fixture used as a spawned command. */
function writeNodeCommand(dir: string, name: string, source: string): string {
  const path = join(dir, `${name}.mjs`);
  writeFileSync(path, source);
  return path;
}

/**
 * Returns the test file path relative to the fixture root, for use in the
 * `tests` array of `coverageGate`.
 *
 * @param testName - The test file name (without `.test.ts`).
 * @returns The relative path to the test file.
 */
function testPath(testName: string): string {
  return `test/${testName}.test.ts`;
}

/**
 * Captures `console.error` / `console.log` output during a callback.
 *
 * The gate prints diagnostic messages to stderr and a success message to
 * stdout. Capturing both lets each test assert on the exact text.
 *
 * @param fn - The callback to run while capturing.
 * @returns The captured stderr and stdout text.
 */
async function captureOutput(fn: () => Promise<number>): Promise<{ code: number; stderr: string; stdout: string }> {
  const chunks: string[] = [];
  const logChunks: string[] = [];
  const origErr = console.error;
  const origLog = console.log;
  console.error = (msg: string) => { chunks.push(String(msg)); };
  console.log = (msg: string) => { logChunks.push(String(msg)); };
  try {
    const code = await fn();
    return { code, stderr: chunks.join("\n"), stdout: logChunks.join("\n") };
  } finally {
    console.error = origErr;
    console.log = origLog;
  }
}

/**
 * Runs the gate against a fixture directory with `PATH` including the parent
 * package's `node_modules/.bin` so `npx tsc` works, and captures output.
 *
 * @param dir - The fixture root directory.
 * @returns The exit code and captured stderr/stdout text.
 */
async function runGate(dir: string): Promise<{ code: number; stderr: string; stdout: string }> {
  const savedPath = process.env.PATH;
  process.env.PATH = [NODE_MODULES_BIN, savedPath ?? ""].filter(Boolean).join(delimiter);
  try {
    return await captureOutput(() => Promise.resolve(runCoverageGate(dir, "ignore")));
  } finally {
    process.env.PATH = savedPath;
  }
}

// ---------------------------------------------------------------------------
// Success path
// ---------------------------------------------------------------------------

test("coverage gate passes a fully-covered fixture project", async (t) => {
  const dir = tempDirectory(t, "cg-success-");

  writePassingSource(dir);
  writeRootGate(dir);

  const { code, stdout, stderr } = await runGate(dir);
  assert.strictEqual(code, 0, `gate should pass; stderr: ${stderr}`);
  assert.match(stdout, /thresholds met/);
});

// ---------------------------------------------------------------------------
// Failure: sources entry does not exist
// ---------------------------------------------------------------------------

test("coverage gate fails when a sources entry does not exist", async (t) => {
  const dir = tempDirectory(t, "cg-missing-src-");

  writePackageJson(dir, {
    sources: ["nonexistent.ts"],
    tests: [],
    thresholds: fullCoverage,
  });

  const { code, stderr } = await runGate(dir);
  assert.strictEqual(code, 1);
  assert.match(stderr, /does not exist/);
});

// ---------------------------------------------------------------------------
// Failure: sources entry is a .d.ts file
// ---------------------------------------------------------------------------

test("coverage gate fails when a sources entry is a .d.ts file", async (t) => {
  const dir = tempDirectory(t, "cg-dts-src-");

  writeFileSync(join(dir, "types.d.ts"), "export type Point = { x: number; y: number };\n");
  writePackageJson(dir, {
    sources: ["types.d.ts"],
    tests: [],
    thresholds: fullCoverage,
  });

  const { code, stderr } = await runGate(dir);
  assert.strictEqual(code, 1);
  assert.match(stderr, /not a TypeScript source file/);
});

// ---------------------------------------------------------------------------
// Failure: ignore entry not under sources
// ---------------------------------------------------------------------------

test("coverage gate fails when an ignore entry is not under sources", async (t) => {
  const dir = tempDirectory(t, "cg-ignore-missing-");

  writePassingSource(dir);
  writeRootGate(dir, { ignore: ["not-walked.ts"] });

  const { code, stderr } = await runGate(dir);
  assert.strictEqual(code, 1, `expected failure; stderr: ${stderr}`);
  assert.match(stderr, /not under.*sources/);
});

// ---------------------------------------------------------------------------
// Failure: empty source walk
// ---------------------------------------------------------------------------

test("coverage gate fails when the source walk finds no files", async (t) => {
  const dir = tempDirectory(t, "cg-empty-walk-");

  writePackageJson(dir, {
    sources: ["."],
    tests: [],
    thresholds: fullCoverage,
  });

  const { code, stderr } = await runGate(dir);
  assert.strictEqual(code, 1);
  assert.match(stderr, /no files/);
});

// ---------------------------------------------------------------------------
// Failure: threshold miss
// ---------------------------------------------------------------------------

test("coverage gate fails when coverage falls below the threshold", async (t) => {
  const dir = tempDirectory(t, "cg-threshold-miss-");

  writeTsConfig(dir);
  // Source has two functions but the test only exercises one.
  writeSource(dir, "src", [
    "export const value = 42;",
    "export function uncovered(): number { return 99; }",
    "",
  ].join("\n"));
  writeTest(dir, "src", "src");
  writeRootGate(dir);

  const { code, stderr } = await runGate(dir);
  assert.notStrictEqual(code, 0, "gate should fail when coverage is below threshold");
  assert.equal(existsSync(join(dir, "coverage", "lcov.info")), false, "threshold failure must invalidate its incomplete report");
  assert.doesNotMatch(
    stderr,
    /coverage-gate:/,
    `the failure must come from the runner's threshold check, not gate configuration: ${stderr}`,
  );
});

// ---------------------------------------------------------------------------
// Failure: missing source in coverage report (untested file)
// ---------------------------------------------------------------------------

test("coverage gate fails when a source file is never loaded by any test", async (t) => {
  const dir = tempDirectory(t, "cg-untested-");

  writeTsConfig(dir);
  writeSource(dir, "src");
  writeSource(dir, "untested", "export const other = 1;\n");
  // The test imports src but never imports untested.
  writeTest(dir, "src", "src");
  writeRootGate(dir, { thresholds: noMinimum });

  const { code, stderr } = await runGate(dir);
  assert.strictEqual(code, 1, `expected failure; stderr: ${stderr}`);
  assert.match(stderr, /never loaded/);
  assert.match(stderr, /untested\.ts/);
  assert.equal(existsSync(join(dir, "coverage", "lcov.info")), false, "an incomplete inventory must not leave a reusable report");
});

// ---------------------------------------------------------------------------
// Failure: no coverageGate config in package.json
// ---------------------------------------------------------------------------

test("coverage gate fails when package.json has no coverageGate block", async (t) => {
  const dir = tempDirectory(t, "cg-no-config-");

  writeFileSync(join(dir, "package.json"), JSON.stringify({ name: "no-gate" }));
  mkdirSync(join(dir, "coverage"));
  writeFileSync(join(dir, "coverage", "lcov.info"), "predecessor report must not survive");

  const { code, stderr } = await runGate(dir);
  assert.strictEqual(code, 1);
  assert.match(stderr, /no.*coverageGate.*block/);
  assert.equal(existsSync(join(dir, "coverage", "lcov.info")), false);
});

test("coverage gate rejects malformed coverageGate collection shapes", async (t) => {
  for (const [name, gate, diagnostic] of [
    ["sources", { sources: null, tests: [], thresholds: fullCoverage }, /sources.*non-empty array/],
    ["thresholds", { sources: ["."], tests: [], thresholds: null }, /thresholds.*object/],
  ] as const) {
    const dir = tempDirectory(t, `cg-bad-${name}-`);
    writePackageJson(dir, gate);
    const { code, stderr } = await runGate(dir);
    assert.equal(code, 1);
    assert.match(stderr, diagnostic);
  }
});

test("coverage include paths treat glob metacharacters as literal filename characters", async (t) => {
  const dir = tempDirectory(t, "cg-literal-glob-");
  writeTsConfig(dir);
  writeSource(dir, "value[1]");
  writeTest(dir, "value[1]", "literal");
  writePackageJson(dir, {
    sources: ["."],
    tests: [testPath("literal")],
    thresholds: fullCoverage,
  });
  const { code, stdout, stderr } = await runGate(dir);
  assert.equal(code, 0, `literal filename should be measured; stderr: ${stderr}`);
  assert.match(stdout, /thresholds met/);
});

// ---------------------------------------------------------------------------
// Failure: ignore entry with no compiled output
// ---------------------------------------------------------------------------

test("coverage gate fails when an ignored file has no compiled output", async (t) => {
  const dir = tempDirectory(t, "cg-ignore-no-emit-");

  writeTsConfig(dir);
  // Create a type-only source and list it in both sources and ignore.
  writeFileSync(join(dir, "types.ts"), "export type Point = { x: number; y: number };\n");
  writeSource(dir, "src");
  writeTest(dir, "src", "src");
  // Do NOT create dist/types.js — the gate should detect the missing output.
  writeRootGate(dir, { ignore: ["types.ts"] });

  const { code, stderr } = await runGate(dir);
  assert.strictEqual(code, 1, `expected failure; stderr: ${stderr}`);
  assert.match(stderr, /no compiled output/);
});

// ---------------------------------------------------------------------------
// Failure: ignore entry that emits runtime code
// ---------------------------------------------------------------------------

test("coverage gate fails when an ignored file emits runtime code", async (t) => {
  const dir = tempDirectory(t, "cg-ignore-runtime-");

  writeTsConfig(dir);
  // Create a source file with runtime code and list it in ignore.
  writeSource(dir, "runtime");
  writeSource(dir, "src");
  writeTest(dir, "src", "src");
  // Manually create the compiled output with runtime code.
  mkdirSync(join(dir, "dist"), { recursive: true });
  writeFileSync(join(dir, "dist", "runtime.js"), "export const value = 42;\n");
  writeRootGate(dir, { ignore: ["runtime.ts"] });

  const { code, stderr } = await runGate(dir);
  assert.strictEqual(code, 1, `expected failure; stderr: ${stderr}`);
  assert.match(stderr, /emits runtime code/);
});

// ---------------------------------------------------------------------------
// Success: ignore entry that is genuinely type-only
// ---------------------------------------------------------------------------

test("coverage gate passes when an ignored file is genuinely type-only", async (t) => {
  const dir = tempDirectory(t, "cg-ignore-typeonly-");

  writeTsConfig(dir);
  // Create a type-only source.
  writeFileSync(join(dir, "types.ts"), "export type Point = { x: number; y: number };\n");
  writeSource(dir, "src");
  writeTest(dir, "src", "src");
  // Manually create the compiled output with only `export {};`.
  mkdirSync(join(dir, "dist"), { recursive: true });
  writeFileSync(join(dir, "dist", "types.js"), "export {};\n");
  writeRootGate(dir, { ignore: ["types.ts"] });

  const { code, stderr } = await runGate(dir);
  assert.strictEqual(code, 0, `a type-only ignore entry should pass; stderr: ${stderr}`);
});

// ---------------------------------------------------------------------------
// Failure: resolveEmitPaths fails (broken tsconfig)
// ---------------------------------------------------------------------------

test("coverage gate fails when tsc is unavailable to resolve emit paths", async (t) => {
  const dir = tempDirectory(t, "cg-no-tsc-");

  writePassingSource(dir);
  writeRootGate(dir, { ignore: ["src.ts"] });

  // Run with a PATH that has no `tsc` so `resolveEmitPaths` cannot reach the
  // compiler. `tsc --showConfig` is extremely lenient — it happily reads a
  // broken tsconfig and emits defaults — so an unreachable compiler is the
  // only reliable way to exercise the "could not resolve" failure. Bypass
  // `runGate` (which prepends `NODE_MODULES_BIN` to PATH) and call
  // `captureOutput` + `runCoverageGate` directly with a bare PATH.
  const savedPath = process.env.PATH;
  process.env.PATH = "/nonexistent";
  try {
    const { code, stderr } = await captureOutput(() => Promise.resolve(runCoverageGate(dir, "ignore")));
    assert.strictEqual(code, 1);
    assert.match(stderr, /could not resolve.*tsconfig/);
  } finally {
    process.env.PATH = savedPath;
  }
});

// ---------------------------------------------------------------------------
// Success: threshold at 0 passes with partial coverage
// ---------------------------------------------------------------------------

test("coverage gate passes at zero threshold with an untested but loaded source", async (t) => {
  const dir = tempDirectory(t, "cg-zero-threshold-");

  writeTsConfig(dir);
  writeSource(dir, "src", [
    "export const value = 42;",
    "export function unused(): number { return 99; }",
    "",
  ].join("\n"));
  writeTest(dir, "src", "src");
  writeRootGate(dir, { thresholds: noMinimum });

  const { code, stderr } = await runGate(dir);
  assert.strictEqual(code, 0, `a zero threshold should pass; stderr: ${stderr}`);
});

// ---------------------------------------------------------------------------
// File source entry — collectSources returns a file entry directly
// ---------------------------------------------------------------------------

test("coverage gate accepts a single .ts file as a source entry", async (t) => {
  const dir = tempDirectory(t, "cg-file-source-");

  writePassingSource(dir);
  writePackageJson(dir, {
    sources: ["src.ts"],
    tests: [testPath("src")],
    thresholds: fullCoverage,
  });

  const { code, stdout, stderr } = await runGate(dir);
  assert.strictEqual(code, 0, `a file source entry should pass; stderr: ${stderr}`);
  assert.match(stdout, /thresholds met/);
});

// ---------------------------------------------------------------------------
// Recursive directory walk — collectSources descends into subdirectories
// ---------------------------------------------------------------------------

test("coverage gate walks subdirectories to find source files", async (t) => {
  const dir = tempDirectory(t, "cg-recursive-walk-");

  writeTsConfig(dir);
  // Create a source file in a subdirectory (not in DEFAULT_SKIP_DIRS).
  mkdirSync(join(dir, "lib"), { recursive: true });
  writeFileSync(join(dir, "lib", "utils.ts"), "export const value = 42;\n");
  // Test imports the nested source.
  mkdirSync(join(dir, "test"), { recursive: true });
  writeFileSync(join(dir, "test", "utils.test.ts"), [
    'import assert from "node:assert/strict";',
    'import test from "node:test";',
    'import { value } from "../lib/utils.ts";',
    'test("value is 42", () => { assert.strictEqual(value, 42); });',
    "",
  ].join("\n"));
  writePackageJson(dir, {
    sources: ["."],
    tests: [testPath("utils")],
    thresholds: fullCoverage,
  });

  const { code, stdout, stderr } = await runGate(dir);
  assert.strictEqual(code, 0, `recursive walk should find lib/utils.ts; stderr: ${stderr}`);
  assert.match(stdout, /thresholds met/);
});

// ---------------------------------------------------------------------------
// Re-throw non-CoverageGateFailure errors from collectSources
// ---------------------------------------------------------------------------

test("coverage gate propagates unexpected filesystem errors from the source walk", async (t) => {
  const dir = tempDirectory(t, "cg-walk-error-");
  writePackageJson(dir, {
    sources: ["."],
    tests: [],
    thresholds: fullCoverage,
  });
  const filesystemError = Object.assign(new Error("source walk failed"), { code: "EIO" });
  await assert.rejects(
    () => captureOutput(() => Promise.resolve(runCoverageGate(dir, "ignore", {
      sourceCollector: () => { throw filesystemError; },
    }))),
    (err: unknown) => err === filesystemError,
    "the gate must re-throw the original filesystem error",
  );
});

// ---------------------------------------------------------------------------
// Re-throw non-CoverageGateFailure errors from resolveEmitPaths
// ---------------------------------------------------------------------------

test("coverage gate propagates non-JSON tsc output as an unexpected error", async (t) => {
  const dir = tempDirectory(t, "cg-bad-tsc-output-");

  writePassingSource(dir);
  // Create a fake `tsc` that exits 0 but prints non-JSON — JSON.parse will
  // throw SyntaxError, which is not a CoverageGateFailure and must be re-thrown.
  const fakeTsc = writeNodeCommand(dir, "fake-tsc", 'console.log("this is not json");\n');
  writeRootGate(dir, { ignore: ["src.ts"] });

  await assert.rejects(
    () => captureOutput(() => Promise.resolve(runCoverageGate(dir, "ignore", {
      compiler: nodeCommand(fakeTsc),
    }))),
    (err: unknown) => err instanceof SyntaxError,
    "the gate must re-throw the JSON.parse SyntaxError, not swallow it",
  );
});

// ---------------------------------------------------------------------------
// spawnSync error — the test runner binary cannot start
// ---------------------------------------------------------------------------

test("coverage gate reports a runner startup failure when the binary is missing", async (t) => {
  const dir = tempDirectory(t, "cg-spawn-error-");

  writePassingSource(dir);
  writeRootGate(dir);

  const { code, stderr } = await captureOutput(() => Promise.resolve(runCoverageGate(dir, "ignore", {
    runner: { executable: "/nonexistent-node-binary", args: [] },
  })));
  assert.strictEqual(code, 1);
  assert.match(stderr, /failed to start the test runner/);
});

// ---------------------------------------------------------------------------
// No coverage report — the test runner exits 0 but writes no lcov file
// ---------------------------------------------------------------------------

test("coverage gate reports a missing coverage report when the runner exits 0 but writes nothing", async (t) => {
  const dir = tempDirectory(t, "cg-no-report-");

  writePassingSource(dir);
  writeRootGate(dir);

  // Replace process.execPath with a script that exits 0 without running any
  // tests or writing coverage. The gate creates the coverage/ directory and
  // deletes any stale lcov file before spawning, so after the fake runner
  // exits 0 the lcov file is absent — the defensive "no coverage report"
  // check must fire.
  const fakeNode = writeNodeCommand(dir, "fake-node", "process.exit(0);\n");
  const { code, stderr } = await captureOutput(() => Promise.resolve(runCoverageGate(dir, "ignore", {
    runner: nodeCommand(fakeNode),
  })));
  assert.strictEqual(code, 1);
  assert.match(stderr, /no coverage report was written/);
});

// ---------------------------------------------------------------------------
// Script entry point — the module runs the gate when executed directly
// ---------------------------------------------------------------------------

test("coverage launcher bounds c8 merging and invalidates reports after a threshold miss", (t) => {
  const dir = tempDirectory(t, "cg-bounded-reporter-");
  const c8Config = {
    all: true,
    include: ["sample.ts"],
    "reports-dir": "coverage/c8",
    reporter: ["text", "json-summary", "json"],
    "check-coverage": true,
    statements: 100,
    lines: 100,
    functions: 100,
    branches: 99.9,
  };
  writeFileSync(join(dir, "package.json"), JSON.stringify({
    type: "module",
    c8: c8Config,
    coverageGate: { sources: ["sample.ts"], tests: ["test/*.test.ts"], thresholds: noMinimum },
  }));
  writeSource(dir, "sample", "export function choose(value: boolean) { return value ? 1 : 0; }\n");
  mkdirSync(join(dir, "scripts"));
  mkdirSync(join(dir, "test"));
  const ranges = Array.from({ length: 80_000 }, (_, offset) => ({
    startOffset: offset, endOffset: offset + 1, count: offset % 2,
  }));
  writeFileSync(join(dir, "noise.json"), JSON.stringify({ result: [{
    scriptId: "1", url: "node:coverage-fixture-unmeasured",
    functions: [{ functionName: "unmeasured", isBlockCoverage: true, ranges: [
      { startOffset: 0, endOffset: ranges.length, count: 1 }, ...ranges,
    ] }],
  }] }));
  writeFileSync(join(dir, "scripts", "coverage-gate.ts"), [
    'import { linkSync } from "node:fs";',
    'import { join } from "node:path";',
    `import { runCoverageGate } from ${JSON.stringify(pathToFileURL(scriptPath).href)};`,
    'process.exitCode = runCoverageGate(process.cwd());',
    'const counters = process.env.NODE_V8_COVERAGE;',
    'for (let index = 0; counters && index < 24; index++) {',
    '  linkSync("noise.json", join(counters, `noise-${index}.json`));',
    '}',
    '',
  ].join("\n"));
  /** Build one test case that exercises a single branch of the fixture. */
  const fixtureTest = (value: boolean, expected: number) => [
    'import assert from "node:assert/strict";',
    'import test from "node:test";',
    'import { choose } from "../sample.ts";',
    `test("covers its branch", () => assert.equal(choose(${value}), ${expected}));`,
    '',
  ].join("\n");
  writeFileSync(join(dir, "test", "left.test.ts"), fixtureTest(true, 1));
  const rightTest = join(dir, "test", "right.test.ts");
  writeFileSync(rightTest, fixtureTest(false, 0));
  const parentCounters = join(dir, "parent-counters");
  mkdirSync(parentCounters);
  const parentReport = join(parentCounters, "coverage-parent.json");
  writeFileSync(parentReport, '{"result":[]}');
  const oldParentCounters = process.env.NODE_V8_COVERAGE;
  const oldNodeOptions = process.env.NODE_OPTIONS;
  process.env.NODE_V8_COVERAGE = parentCounters;
  process.env.NODE_OPTIONS = `${oldNodeOptions ?? ""} --max-old-space-size=64`.trim();
  try {
    assert.equal(entryExitCode(dir, scriptPath, "--c8"), 0);
    assert.ok(existsSync(parentReport), "the nested launcher must preserve its parent's raw counters");
    const reports = ["c8/coverage-summary.json", "c8/coverage-final.json", "lcov.info"];
    for (const report of reports) assert.equal(existsSync(join(dir, "coverage", report)), true, report);
    rmSync(rightTest);
    try {
      assert.equal(entryExitCode(dir, scriptPath, "--c8"), 1);
      for (const report of reports) assert.equal(existsSync(join(dir, "coverage", report)), false, report);
    } finally {
      writeFileSync(rightTest, fixtureTest(false, 0));
    }
    assert.equal(entryExitCode(dir, scriptPath, "--c8"), 0);
    // A reporter terminated by a signal must invalidate the last good run too.
    writeFileSync(join(dir, "scripts", "coverage-gate.ts"), 'process.kill(process.ppid, "SIGKILL");\n');
    assert.equal(entryExitCode(dir, scriptPath, "--c8"), 1);
    for (const report of reports) assert.equal(existsSync(join(dir, "coverage", report)), false, report);
  } finally {
    if (oldParentCounters === undefined) delete process.env.NODE_V8_COVERAGE;
    else process.env.NODE_V8_COVERAGE = oldParentCounters;
    if (oldNodeOptions === undefined) delete process.env.NODE_OPTIONS;
    else process.env.NODE_OPTIONS = oldNodeOptions;
  }
});

test("runScriptEntry runs the gate and exits when argv[1] matches the script path", async (t) => {
  const dir = tempDirectory(t, "cg-entry-fn-");

  writePassingSource(dir);
  writeRootGate(dir);

  assert.equal(entryExitCode(dir, scriptPath), 0);
});

test("runScriptEntry recognizes a symlink to the coverage-gate script", async (t) => {
  const dir = tempDirectory(t, "cg-entry-symlink-");
  writePassingSource(dir);
  writeRootGate(dir, { skipDirs: ["bin"] });
  mkdirSync(join(dir, "bin"));
  const linkedPath = join(dir, "bin", "coverage-gate-link.ts");
  symlinkSync(scriptPath, linkedPath);
  assert.equal(entryExitCode(dir, linkedPath), 0);
});

// ---------------------------------------------------------------------------
// resolveEmitPaths: stderr in error message (line 163 true branch)
// ---------------------------------------------------------------------------

test("coverage gate includes tsc stderr in the resolve-failure message", async (t) => {
  const dir = tempDirectory(t, "cg-tsc-stderr-");

  writePassingSource(dir);
  // Create a fake `tsc` that exits 1 with stderr — the gate should include
  // the stderr text in the CoverageGateFailure message.
  const fakeTsc = writeNodeCommand(dir, "fake-tsc", 'console.error("tsconfig syntax error");\nprocess.exit(1);\n');
  writeRootGate(dir, { ignore: ["src.ts"] });

  const { code, stderr } = await captureOutput(() => Promise.resolve(runCoverageGate(dir, "ignore", {
    compiler: nodeCommand(fakeTsc),
  })));
  assert.strictEqual(code, 1);
  assert.match(stderr, /could not resolve.*tsconfig/);
  assert.match(stderr, /tsconfig syntax error/, "the tsc stderr must appear in the message");
});

// ---------------------------------------------------------------------------
// resolveEmitPaths: missing compilerOptions uses defaults (lines 169-170)
// ---------------------------------------------------------------------------

test("coverage gate uses default emit paths when tsc output has no compilerOptions", async (t) => {
  const dir = tempDirectory(t, "cg-no-compopts-");

  // The emitted fixture remains under dist, so only the fallback — not this
  // deliberately different configured path — can locate it.
  writeTsConfig(dir, "out");
  // Two source files: one type-only (ignored), one with runtime code (tested).
  writeFileSync(join(dir, "types.ts"), "export type Point = { x: number; y: number };\n");
  writeSource(dir, "main");
  writeTest(dir, "main", "main");
  // Manually create the compiled output for the type-only file.
  mkdirSync(join(dir, "dist"), { recursive: true });
  writeFileSync(join(dir, "dist", "types.js"), "export {};\n");
  // Fake `tsc` that outputs `{}` — no compilerOptions, so defaults are used.
  const fakeTsc = writeNodeCommand(dir, "fake-tsc", 'console.log("{}");\n');
  writePackageJson(dir, {
    sources: ["."],
    tests: [testPath("main")],
    thresholds: noMinimum,
    ignore: ["types.ts"],
  });

  const { code, stdout, stderr } = await captureOutput(() => Promise.resolve(runCoverageGate(dir, "ignore", {
    compiler: nodeCommand(fakeTsc),
  })));
  assert.strictEqual(code, 0, `gate should pass with default emit paths; stderr: ${stderr}`);
  assert.match(stdout, /thresholds met/);
});

// ---------------------------------------------------------------------------
// result.status null fallback (line 380)
// ---------------------------------------------------------------------------

test("coverage gate returns 1 when the test runner is killed by a signal", async (t) => {
  const dir = tempDirectory(t, "cg-signal-kill-");

  writePassingSource(dir);
  writeRootGate(dir);

  // Fake "node" that kills itself with SIGTERM — spawnSync returns
  // status: null, signal: 'SIGTERM', error: undefined, so the gate reaches
  // `result.status ?? 1` and returns the fallback 1.
  const fakeNode = writeNodeCommand(dir, "fake-node", 'process.kill(process.pid, "SIGTERM");\n');
  const { code } = await captureOutput(() => Promise.resolve(runCoverageGate(dir, "ignore", {
    runner: nodeCommand(fakeNode),
  })));
  assert.strictEqual(code, 1, "a signal-killed runner should yield exit code 1");
});

// ---------------------------------------------------------------------------
// Absolute SF: path in lcov report (line 399 true branch)
// ---------------------------------------------------------------------------

test("coverage gate normalises absolute SF: paths in the lcov report", async (t) => {
  const dir = tempDirectory(t, "cg-abs-lcov-");

  writePassingSource(dir);
  writeRootGate(dir, { thresholds: noMinimum });

  // Fake "node" that writes an lcov file with an absolute SF: path, then
  // exits 0. The gate must normalise the absolute path to a repo-relative
  // one so the presence check matches the walked source set.
  const fakeNode = writeNodeCommand(dir, "fake-node", [
    'import { writeFileSync } from "node:fs";',
    'import { join } from "node:path";',
    'const prefix = "--test-reporter-destination=";',
    'const destination = process.argv.find((argument) => argument.startsWith(prefix) && argument !== `${prefix}stdout`);',
    'if (destination) writeFileSync(destination.slice(prefix.length), `SF:${join(process.cwd(), "src.ts")}\\nend_of_record\\n`);',
    "",
  ].join("\n"));
  const { code, stdout, stderr } = await captureOutput(() => Promise.resolve(runCoverageGate(dir, "ignore", {
    runner: nodeCommand(fakeNode),
  })));
  assert.strictEqual(code, 0, `gate should pass with absolute SF: paths; stderr: ${stderr}`);
  assert.match(stdout, /thresholds met/);
});
