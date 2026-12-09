/** Prepare authored evidence for read-only measurements in a disposable copy. */
import { chmodSync, cpSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { listAllComplete } from "@unbrained/pm-cli/sdk/core";
import { certifyCompleteListResult } from "@unbrained/pm-cli/sdk/query";
export { fingerprint } from "./snapshot.ts";

/** Copy only the tracker evidence and require SDK certification of the item corpus. */
export async function copyEvidenceTracker(source: string, root: string) {
  const pmRoot = join(root, "tracker");
  const runtimePaths = new Set(["runtime", "locks", "transactions", "search", "extensions"]);
  cpSync(resolve(source), pmRoot, { recursive: true, filter: (path) => !runtimePaths.has(path.split(/[\\/]/).at(-1)!) });
  const result = certifyCompleteListResult(await listAllComplete({ includeBody: true }, { pmRoot, cwd: root, noExtensions: true }));
  const qualified = result.items.filter((item) =>
    typeof item.acceptance_criteria === "string" && item.acceptance_criteria.trim() && Array.isArray(item.tests) && item.tests.length > 0
  ).sort((a, b) => a.id < b.id ? -1 : 1);
  return { pmRoot, result, qualified };
}

/** Freeze the copied source files after the SDK's initial orientation. */
export function freezeFiles(directory: string): void {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) freezeFiles(path);
    else chmodSync(path, 0o444);
  }
}
