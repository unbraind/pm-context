/** Filesystem evidence shared by real tracker tests and benchmark scripts. */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { chmodSync, cpSync, existsSync, lstatSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/** Hash names and contents recursively, with an explicit symbolic-link policy. */
export function fingerprint(root: string, link: (path: string) => string | Buffer = () => "link", localeOrder = false): string {
  const hash = createHash("sha256");
  const entries = readdirSync(root, { withFileTypes: true });
  entries.sort((a, b) => localeOrder ? a.name.localeCompare(b.name) : a.name < b.name ? -1 : 1);
  for (const entry of entries) {
    const path = join(root, entry.name);
    hash.update(entry.name).update(entry.isSymbolicLink() ? link(path) : entry.isDirectory() ? fingerprint(path, link, localeOrder) : readFileSync(path));
  }
  return hash.digest("hex");
}

/** Hash an already enumerated path list in its declared order. */
export function fingerprintFiles(root: string, files: readonly string[]): string {
  const hash = createHash("sha256");
  for (const path of files) hash.update(path).update(readFileSync(join(root, path)));
  return hash.digest("hex");
}

/** Traverse only the supplied snapshot, rejecting links before permission changes. */
export function snapshotPaths(root: string, prefix = ""): string[] {
  return readdirSync(join(root, prefix)).sort().flatMap((name) => {
    const path = join(prefix, name);
    const stat = lstatSync(join(root, path));
    assert.ok(!stat.isSymbolicLink());
    return stat.isDirectory() ? [path, ...snapshotPaths(root, path)] : [path];
  });
}

/** Make a disposable snapshot read-only after validating its complete path list. */
export function freezeSnapshot(root: string, entries: string[]): string[] {
  const files = entries.filter((path) => lstatSync(join(root, path)).isFile());
  for (const path of files) chmodSync(join(root, path), 0o444);
  for (const path of entries.slice().reverse().filter((path) => lstatSync(join(root, path)).isDirectory())) {
    chmodSync(join(root, path), 0o555);
  }
  chmodSync(root, 0o555);
  return files;
}

/** Restore directory writes on the owned copy to permit its removal. */
export function thawDirectories(root: string, entries: string[]): void {
  chmodSync(root, 0o755);
  for (const path of entries.filter((path) => lstatSync(join(root, path)).isDirectory())) chmodSync(join(root, path), 0o755);
}

/** Copy the public non-Git snapshot into the newly owned target. */
export function copyPublicSnapshot(source: string, root: string): void {
  cpSync(source, root, { recursive: true });
  assert.equal(existsSync(join(root, ".git")), false);
}

/** Collect directories only when requested, preserving the stable traversal order. */
export function snapshotFiles(root: string): string[] {
  return snapshotPaths(root).filter((path) => !lstatSync(join(root, path)).isDirectory());
}
