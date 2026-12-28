import { PmCliError } from "@unbrained/pm-cli/sdk";
import type { PmItem } from "./index.ts";
/** A repository-normalized working set and reproducible refresh arguments. */
export interface FileFocus {
    root: string;
    files: string[];
    refresh: string;
    /** Unquoted refresh flags, safe to append to a command argv. */
    refresh_argv?: string[];
}
/** Actionable usage failure from Git discovery or path validation. */
export declare class FileFocusError extends PmCliError {
    /** Every failure of this kind exits with 2, because the repair is a different argument and not a retry. */
    readonly exitCode = 2;
    /** Stable category that tells a caller which Git or path check failed without reading the message. */
    readonly code: "NOT_GIT_REPOSITORY" | "UNKNOWN_BASE" | "GIT_FAILED" | "INVALID_FILE_FOCUS" | "TRACKER_READ_FAILED";
    constructor(code: FileFocusError["code"], message: string, options?: ErrorOptions, retryArgv?: string[]);
}
/** Convert native or slash-separated links to safe paths relative to the repository root. */
export declare function normalizeFocusPath(value: string, root: string): string | undefined;
/** Check tracker containment using repository-relative paths on native and Windows roots. */
export declare function isTrackerPath(path: string, pmRoot: string, repoRoot: string): boolean;
/** Resolve --changed and repeated --files using real Git; an empty working set remains an active filter. */
export declare function resolveFileFocus(options: Record<string, unknown>, args: string[], cwd: string, pmRoot: string, sourceCwd?: string): FileFocus | undefined;
/** Match exact files and linked directory ancestors, retaining unique changed paths per item. */
export declare function matchFileFocus(items: PmItem[], focus: FileFocus, links: (value: unknown) => string[]): Map<string, string[]>;
/** Rank focus by unique overlap, lifecycle status, priority, then deterministic id. */
export declare function rankFileFocus(items: PmItem[], matches: Map<string, string[]>): PmItem[];
/** Executable help for linking files when no target item has been chosen. */
export declare function fileLinkCommand(): import("./suggested-command.ts").SuggestedCommand;
/** Render the unlinked working set with a concrete tracker-linking hint. */
export declare function renderFileFocus(value: {
    unlinked_changed_files?: string[];
}): string[];
/** Enumerate all registered item folders through the canonical SDK parser without creating metadata caches. */
export declare function readFileFocusItems(pmRoot: string): Promise<PmItem[]>;
//# sourceMappingURL=file-focus.d.ts.map