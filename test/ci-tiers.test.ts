/** Contracts for deep gate isolation and executable-file CI routing. */
import assert from 'node:assert/strict';
import { spawnSync, type SpawnSyncReturns } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { matchesGlob } from 'node:path';
import { test } from 'node:test';
import { parseDocument } from 'yaml';

/** Workflow fields exercised by the tier contracts. */
interface Workflow {
  on: Record<string, { paths?: string[]; 'paths-ignore'?: string[] }>;
  concurrency: { group: string; 'cancel-in-progress': boolean };
  jobs: Record<string, {
    name?: string;
    'runs-on': string;
    'timeout-minutes': number;
    env?: Record<string, string | number>;
    strategy?: { matrix: Record<string, (string | number)[]> };
    steps: { uses?: string; if?: string; run?: string; with?: Record<string, string> }[];
  }>;
}

/** Parse strictly so duplicate keys cannot silently replace gates. */
function workflow(name: string): Workflow {
  const document = parseDocument(readFileSync(`.github/workflows/${name}.yml`, 'utf8'), { uniqueKeys: true, strict: true });
  assert.deepEqual(document.errors, []);
  return document.toJS() as Workflow;
}

const extensions = ['mjs', 'cjs', 'js', 'jsx', 'ts', 'tsx', 'mts', 'cts', 'sh'];

const releaseGateAction = 'unbraind/pm-ops/.github/actions/release-gate';

/** Match both action calls and direct commands so stray gates cannot pass the contract. */
function releaseGates(steps: Workflow['jobs'][string]['steps']) {
  return steps.filter(step => step.uses?.startsWith(`${releaseGateAction}@`)
    || /\b(?:npm|bun) run release:check\b/u.test(step.run ?? ''));
}

/** Require the original command and an unconditional Node setup before the isolated gate. */
function assertIsolatedGate(steps: Workflow['jobs'][string]['steps'], condition: string, command: string): void {
  const gates = releaseGates(steps).filter(step => step.if === condition);
  assert.equal(gates.length, 1, `one gate for ${condition}`);
  const [gate] = gates;
  assert.match(gate.uses ?? '', /^unbraind\/pm-ops\/\.github\/actions\/release-gate@(?!0{40}$)[a-f0-9]{40}$/u);
  assert.equal(gate.run, undefined);
  assert.deepEqual(gate.with, { command });
  const node = steps.find(step => step.uses?.startsWith('actions/setup-node@') && step.if === undefined);
  assert.ok(node && steps.indexOf(node) < steps.indexOf(gate), `Node setup precedes ${command}`);
  assert.equal(node.with?.['node-version'], '${{ matrix.node-version }}');
}

test('quick CI runs the original npm gate through the pinned action after Node setup', () => {
  const ci = workflow('ci');
  assert.equal(Object.values(ci.jobs).flatMap(job => releaseGates(job.steps)).length, 1);
  assert.equal(ci.jobs.test.env?.PM_TEST_DEPTH, 'quick');
  assertIsolatedGate(ci.jobs.test.steps, "steps.changes.outputs.code == 'true' && matrix.node-version == 26", 'npm run release:check');
});

test('deep jobs retain all four full gates without cancelling active runs', () => {
  const deep = workflow('ci-deep');
  assert.equal(deep.concurrency['cancel-in-progress'], false);
  assert.equal(deep.concurrency.group, 'ci-deep-${{ github.ref }}');
  const job = deep.jobs.deep;
  assert.equal(job.name, 'deep (${{ matrix.node-version }}, ${{ matrix.package-manager }})');
  assert.deepEqual(job.strategy?.matrix, { 'node-version': [22, 26], 'package-manager': ['npm', 'bun'] });
  assert.equal(job.env?.PM_TEST_DEPTH, 'full');
  assert.equal(job.env?.PM_TEST_TIME_SCALE, 3);
  assert.equal(job['timeout-minutes'], 120);
  assert.equal(job['runs-on'], "${{ vars.PM_LOCAL_DEEP != 'off' && fromJSON('[\"self-hosted\",\"pm-local\"]') || 'ubuntu-latest' }}");
  assert.equal(Object.values(deep.jobs).flatMap(job => releaseGates(job.steps)).length, 2);
  for (const manager of ['npm', 'bun']) {
    assertIsolatedGate(job.steps, `matrix.package-manager == '${manager}'`, `${manager} run release:check`);
  }
  const node = job.steps.find(step => step.uses?.startsWith('actions/setup-node@'));
  assert.equal(node?.with?.cache, "${{ runner.environment == 'github-hosted' && 'npm' || '' }}");
  const bun = job.steps.find(step => step.uses?.startsWith('oven-sh/setup-bun@'));
  assert.equal(bun?.if, "runner.environment == 'github-hosted'");
  assert.ok(job.steps.some(step => step.run === 'bun --version'));
});

test('release gates retain the native and c8 coverage thresholds', () => {
  const manifest = JSON.parse(readFileSync('package.json', 'utf8')) as {
    coverageGate: { thresholds: Record<string, number> };
    c8: Record<string, number | boolean>;
  };
  assert.deepEqual(manifest.coverageGate.thresholds, { lines: 100, branches: 100, functions: 100 });
  const { statements, branches, functions, lines, 'check-coverage': enabled } = manifest.c8;
  assert.deepEqual({ statements, branches, functions, lines, enabled }, {
    statements: 100, branches: 99.9, functions: 100, lines: 100, enabled: true,
  });
});

test('every PR detector routes executable tracker and docs paths to code', () => {
  const ci = workflow('ci');
  const detectors = Object.values(ci.jobs).flatMap(job => job.steps).filter(step => step.run?.includes('case "$path" in'));
  assert.ok(detectors.length > 0);
  const codePaths = extensions.flatMap(extension => [
    `.agents/pm/tool.${extension}`, `.agents/pm/nested/tool.${extension}`,
    `docs/tool.${extension}`, `docs/nested/tool.${extension}`,
  ]);
  codePaths.push('.agents/pm/extensions/plugin/manifest.json', '.agents/pm/extensions/README.md', 'src/index.ts');
  for (const detector of detectors) {
    const cases = detector.run?.match(/case "\$path" in[\s\S]*?esac/u)?.[0];
    assert.ok(cases);
    for (const [expected, paths] of [['true', codePaths], ['false', ['.agents/pm/tasks/item.toon', '.agents/pm/history/item.jsonl', 'README.md', 'docs/guide.md', 'LICENSE']]] as const) {
      for (const path of paths) {
        const result: SpawnSyncReturns<string> = spawnSync('bash', ['-c', `path=$1\ncode=false\n${cases}\nprintf '%s' "$code"`, 'classifier', path], { encoding: 'utf8', timeout: 5000 });
        assert.equal(result.status, 0, result.stderr);
        assert.equal(result.stdout, expected, path);
      }
    }
  }
});

/** Require GitHub's ordered tracker exclusion before every executable re-inclusion. */
function assertCodeqlPaths(trigger: Workflow['on'][string], event: string): void {
  assert.equal(trigger['paths-ignore'], undefined);
  const patterns = trigger.paths;
  assert.ok(patterns);
  assert.equal(patterns[0], '**');
  const trackerExclusion = patterns.indexOf('!.agents/pm/**');
  assert.ok(trackerExclusion > 0, `${event}: tracker exclusion must follow **`);
  for (const inclusion of [...extensions.map(extension => `.agents/pm/**/*.${extension}`), '.agents/pm/extensions/**']) {
    assert.ok(patterns.indexOf(inclusion) > trackerExclusion, `${event}: ${inclusion} must follow tracker exclusion`);
  }
  const included = (path: string): boolean => patterns.reduce((selected, pattern) => {
    const negative = pattern.startsWith('!');
    return matchesGlob(path, negative ? pattern.slice(1) : pattern) ? !negative : selected;
  }, false);
  for (const path of ['README.md', 'docs/guide.md', 'package-lock.json', 'bun.lock', 'bun.lockb', 'pnpm-lock.yaml', 'yarn.lock', 'npm-shrinkwrap.json', '.agents/pm/tasks/item.toon', '.agents/pm/history/item.jsonl']) {
    assert.equal(included(path), false, `${event}: ${path}`);
  }
  for (const path of [...extensions.map(extension => `.agents/pm/nested/tool.${extension}`), '.agents/pm/extensions/plugin/manifest.json', '.agents/pm/extensions/README.md', 'src/index.ts']) {
    assert.equal(included(path), true, `${event}: ${path}`);
  }
}

test('optional CodeQL excludes data and lockfiles but re-includes executable tracker paths', () => {
  const codeql = workflow('codeql');
  for (const event of ['push', 'pull_request']) {
    assertCodeqlPaths(codeql.on[event], event);
  }
});

test('CodeQL path contract rejects a missing tracker exclusion for both events', () => {
  const codeql = workflow('codeql');
  for (const event of ['push', 'pull_request']) {
    const trigger = codeql.on[event];
    const paths = trigger.paths?.filter(pattern => pattern !== '!.agents/pm/**');
    assert.throws(() => assertCodeqlPaths({ ...trigger, paths }, event), /tracker exclusion must follow/u);
  }
});
