export { buildClaimResume, CLAIM_RESUME_INTENT } from "./claim-resume.ts";
export type { ClaimResumeChange, ClaimResumePacket, ClaimResumeRequest, ClaimResumeResult, ClaimResumeRevision } from "./claim-resume.ts";
/** Package declarations discoverable by the host context intent registry. */
export declare const contextIntents: {
    command: "context-resume";
    intent: "resume";
    description: string;
    included_field_groups: string[];
    token_budget: number;
    source: "package";
}[];
export { reduceAnswerContext, encodeAnswerReduction, parseAnswerReductionRequest, parseAnswerReduction, readAnswerReductionJson, validateAnswerReduction, AnswerReductionError } from "./answer-reduction.ts";
export type { AnswerValue, AnswerVariable, AnswerPredicate, AnswerRule, AnswerFragment, AnswerReductionRequest, AnswerIrrelevanceProof, ReducedAnswerFragment, AnswerReduction } from "./answer-reduction.ts";
export { createSharedEvidenceReader, packSharedEvidence, encodeSharedEvidence, parseSharedEvidenceRequest, SharedEvidenceError } from "./shared-evidence.ts";
export type { SharedEvidenceRequest, SharedEvidenceReader, RevisionedEvidence, SharedEvidenceFragment, SharedEvidenceBinding, ExpandedSharedEvidence, SharedEvidencePack } from "./shared-evidence.ts";
import type { SuggestedCommand } from "./suggested-command.ts";
export { buildSuggestedCommand, buildRestoreCommand, quotePosixArgument } from "./suggested-command.ts";
export type { SuggestedCommand, SuggestedRestore } from "./suggested-command.ts";
export { buildPhaseContext, encodePhaseContext, parsePhaseContextRequest, readPhaseContextJson, PhaseContextError, TASK_PHASES } from "./task-phase.ts";
export type { TaskPhase, PhaseContextRequest, PhaseContextPacket, PhaseFieldBinding, PhaseFieldRestoration, PhaseFieldFact, PhaseFieldChange } from "./task-phase.ts";
export { planNextEvidence, parseNextEvidencePacket, readNextEvidenceJson, validateNextEvidencePlan, encodeNextEvidencePlan, NextEvidenceError } from "./next-evidence.ts";
export type { EvidenceRead, NextEvidencePacket, NextEvidenceStep, NextEvidencePlan } from "./next-evidence.ts";
export { packCriterionEvidence, encodeEvidencePack, parseEvidencePacket, readEvidencePacket, EvidencePackingError } from "./evidence-packing.ts";
export type { EvidenceBinding, EvidenceCriterion, EvidencePacket, EvidencePack, EvidencePackOptions, CriterionCoverage, PackedEvidence } from "./evidence-packing.ts";
export { checkContextWitnesses, encodeWitnessReport, parseWitnessPacket, readWitnessPacket, WitnessError } from "./witnesses.ts";
export type { ClaimCitation, ContextClaim, ContextWitness, WitnessPacket, WitnessReport } from "./witnesses.ts";
export { createFreshnessReader, encodeFreshness, FRESHNESS_LIMITS, FreshnessError, parseFreshnessPacket, readFreshnessFile, readFreshnessJson, recordFreshness, resumeFreshness } from "./freshness.ts";
export type { FreshnessManifest, FreshnessPacket, FreshnessReader, FreshnessResult, FreshnessSection, FreshnessSource } from "./freshness.ts";
import type { FileFocus } from "./file-focus.ts";
import type { ExtensionApi, RuntimeStatusRegistry, RelationshipKindRegistry, PmCompleteListResult } from "@unbrained/pm-cli/sdk";
import type { ContextRelevanceReport } from "@unbrained/pm-cli/sdk/query";
import type { listAllComplete } from "@unbrained/pm-cli/sdk/core";
/** Stable failure categories reported by context command handlers. */
export declare const EXIT_CODE: {
    readonly GENERIC_FAILURE: 1;
    readonly USAGE: 2;
};
/**
 * Error carrying the process exit code the CLI should terminate with.
 *
 * Lets a failure deep in assembly choose between "the caller made a usage
 * mistake" and "something went wrong", without every throw site having to
 * thread an exit code back through its callers. `name` is set to
 * `"CommandError"` so a handler can recognise it across module boundaries,
 * where `instanceof` is unreliable.
 */
export declare class CommandError extends Error {
    /**
     * Exit code for this failure, defaulting to {@link EXIT_CODE.GENERIC_FAILURE}.
     * Usage errors pass {@link EXIT_CODE.USAGE} explicitly.
     */
    exitCode: number;
    constructor(message: string, exitCode?: number);
}
/**
 * One pm item as read from the tracker, in the shape this package consumes.
 *
 * Only `id` is guaranteed: the rest are optional because a pack may be built
 * from a projection that omits fields, and because item type determines which
 * are populated. The index signature is deliberate — trackers carry
 * project-defined fields this package neither knows nor needs, and they must
 * survive a round trip rather than be dropped.
 *
 * Several relationship fields appear under more than one spelling (`deps` and
 * `dependencies`, `blocked_by` and `blockedBy`) because the SDK and the CLI
 * JSON surface disagree; readers accept either rather than assuming one.
 */
export interface PmItem {
    id: string;
    title?: string;
    type?: string;
    status?: string;
    priority?: number;
    tags?: string[];
    body?: string;
    description?: string;
    /** Null (not absent) when the SDK reports an explicitly unset parent. */
    parent?: string | null;
    assignee?: string;
    sprint?: string;
    release?: string;
    deadline?: string;
    created_at?: string;
    updated_at?: string;
    docs?: unknown;
    files?: unknown;
    /** Unique repository paths responsible for file-focused selection. */
    matched_files?: string[];
    deps?: unknown;
    dependencies?: unknown;
    blocked_by?: unknown;
    blockedBy?: unknown;
    [key: string]: unknown;
}
/** The most hops `--neighborhood-depth` may ask for; a larger number is cut to this. */
export declare const MAX_NEIGHBORHOOD_DEPTH = 5;
/**
 * Section names `--section` accepts for markdown output.
 *
 * `neighborhood` and `neighbors` are two distinct sections despite the similar
 * names, and the markdown renderer matches each exactly: `neighborhood` emits
 * "Dependency Neighborhood", the relationship edges between focus items, while
 * `neighbors` emits "Neighbor Items", the neighbouring items themselves.
 * Selecting one does not include the other.
 *
 * {@link validateSections} rejects anything outside this list and names the
 * permitted sections in the error.
 */
export declare const MARKDOWN_SECTIONS: readonly ["summary", "focus", "neighborhood", "neighbors", "links", "deps"];
/**
 * Section names `--section` accepts for agent output.
 *
 * A different set from {@link MARKDOWN_SECTIONS}: `blockers`, `next-actions`,
 * `recent` and `refresh` have no markdown equivalent, and `summary` is markdown
 * only. Unlike the markdown renderer, which matches every section name
 * exactly, the agent renderer accepts aliases: `actions` and `nextactions`
 * both select `next-actions`, and `activity` selects `recent`.
 */
export declare const AGENT_SECTIONS: readonly ["focus", "blockers", "next-actions", "actions", "nextactions", "recent", "activity", "links", "deps", "refresh"];
/**
 * Inputs controlling which items enter a context pack and how it is rendered.
 *
 * Every field is optional: the assembly path applies its own defaults, so a
 * caller supplies only what it wants to override. The options fall into three
 * groups — selection (`ids`, `status`, `type`, `tag`, `includeClosed`), size
 * (`limit`, `maxItems`, `neighborhood`, `neighborhoodDepth`), and rendering
 * (`includeBody`, `includeDeps`, `generatedAt`).
 *
 * `generatedAt` exists so a caller can stamp a fixed timestamp instead of
 * reading the clock, which is what keeps generated packs comparable between
 * runs.
 */
export interface ContextPackOptions {
    ids?: string[];
    /** Normalized repository working set for file-focused selection. */
    fileFocus?: FileFocus;
    status?: string;
    type?: string;
    tag?: string;
    limit?: number;
    includeBody?: boolean;
    includeClosed?: boolean;
    neighborhood?: boolean;
    neighborhoodDepth?: number;
    generatedAt?: string;
    includeDeps?: boolean;
    maxItems?: number;
    /** Kind semantics for ordering summaries; pure callers default to built-in kinds. */
    relationshipRegistry?: RelationshipKindRegistry;
    /** Status roles of the workspace, which say what is finished; the names that old trackers used without it. */
    statusRegistry?: RuntimeStatusRegistry;
    /**
     * Override the focus-item ranking. Defaults to {@link sortContextItems} (the
     * deterministic priority-then-recency order used by the pure assembly path).
     * The command path supplies the SDK relevance ranker built from
     * {@link defaultScoreContextCandidates} so real packs honor pm's weighted
     * context-relevance model instead of the hand-rolled sort.
     */
    ranker?: (items: PmItem[]) => PmItem[];
    /**
     * Override the total-item budgeting applied when `maxItems` is set. Defaults
     * to the count-based trim (focus first, neighbors trimmed to fit). The
     * command path supplies a {@link packContextCandidates}-backed packer so a
     * token budget selects items with pm's projection-degradation packer rather
     * than a hard count slice.
     */
    packer?: (focus: PmItem[], neighbors: PmItem[], maxItems: number) => {
        focus: PmItem[];
        neighbors: PmItem[];
    };
}
/** Execution prerequisites and dependents for a visible item, excluding non-ordering links. */
export interface ContextPackDepInfo {
    itemId: string;
    dependsOn: string[];
    dependedBy: string[];
}
/** How markdown is written: which sections, whether to compress, and the status roles. An absent option means the default of the SDK. */
export interface RenderOptions {
    sections?: string[];
    compress?: boolean;
    /** Status roles of the workspace; the defaults of the SDK without it. */
    statusRegistry?: RuntimeStatusRegistry;
}
/**
 * The whole answer of a context read: the chosen items, their neighbours and links. A read by files adds the changed
 * files that no item claims and the command that explains how to link them. The agent handoff shortens this answer.
 */
export interface ContextPack {
    generatedAt: string;
    filters: {
        ids: string[];
        status?: string;
        type?: string;
        tag?: string;
        includeClosed: boolean;
        neighborhood: boolean;
        includeDeps: boolean;
        maxItems?: number;
    };
    summary: {
        totalItems: number;
        selectedItems: number;
        neighborItems: number;
        byStatus: Record<string, number>;
        byType: Record<string, number>;
    };
    items: PmItem[];
    neighbors: PmItem[];
    links: Array<{
        itemId: string;
        kind: "doc" | "file";
        value: string;
    }>;
    /** `settled` marks a relation whose first item is finished, so that it holds nothing up. That item can be missing from the pack. */
    relationships: Array<{
        from: string;
        to: string;
        kind: string;
        settled?: true;
    }>;
    unlinked_changed_files?: string[];
    /** Literal argv template for attaching a file link. */
    link_command?: SuggestedCommand;
    /** Native argv and POSIX display for command-owned JSON packets. */
    refresh_command?: SuggestedCommand;
    deps?: ContextPackDepInfo[];
}
/**
 * The shorter agent answer built from a context pack: counts instead of every item, at most twelve links, and the
 * argv that reads the same selection again in the same format.
 */
export interface AgentHandoff {
    generatedAt: string;
    counts: {
        focus: number;
        neighbors: number;
        blockers: number;
        links: number;
        recent: number;
        deps: number;
    };
    focus: Array<{
        id: string;
        title: string;
        status: string;
        type: string;
        priority?: number;
        deadline?: string;
        acceptance_criteria?: string;
        context?: string[];
        matched_files?: string[];
    }>;
    blockers: Array<{
        itemId: string;
        blockedBy: string;
        kind: string;
        title?: string;
        status?: string;
    }>;
    /** Focus items whose status says that they wait, with the reason somebody gave. They need no blocker in the tracker. */
    waiting: Array<{
        itemId: string;
        reason?: string;
    }>;
    nextActions: Array<{
        id: string;
        title: string;
        reason: string;
    }>;
    recent: Array<{
        id: string;
        title: string;
        status: string;
        updatedAt?: string;
    }>;
    links: Array<{
        itemId: string;
        kind: "doc" | "file";
        value: string;
    }>;
    deps?: ContextPackDepInfo[];
    unlinked_changed_files?: string[];
    /** Literal argv template for attaching a file link. */
    link_command?: SuggestedCommand;
    suggestedCommand: string;
    /** Execute this array directly instead of evaluating suggestedCommand. */
    suggestedArgv: string[];
}
/**
 * The item selectors once the options are read. `inferredStatus` is true when the status came from the default rather
 * than from the caller; the JSON answer then reports it as defaulted.
 */
export interface SelectionOptions {
    ids: string[];
    status?: string;
    type?: string;
    tag?: string;
    inferredStatus: boolean;
}
interface RenderedCommandResult {
    pmContextRendered: true;
    output: string;
}
/** Wraps finished text so the command runner prints it as is, with exactly one trailing newline. */
export declare function renderedCommandResult(output: string): RenderedCommandResult;
/**
 * What the suggested-command builders need: the command, the selection and every limit in its effective form, so that
 * only values that differ from their default appear in the command.
 */
export interface SuggestedAgentCommandInput {
    commandName: "context-pack" | "context-handoff";
    selection: SelectionOptions;
    limit: number;
    defaultLimit: number;
    recentLimit: number;
    defaultRecentLimit: number;
    includeBody?: boolean;
    includeClosed: boolean;
    neighborhood: boolean;
    neighborhoodDepth: number;
    /** Asks for the agent answer by name, for a command whose default is another one. */
    includeFormatFlag?: boolean;
    /** Set when the answer is JSON, so that the command that refreshes it answers in JSON too. */
    json?: boolean;
    compress?: boolean;
    includeDeps?: boolean;
    maxItems?: number;
    sections?: string[];
}
/** Cleans and de-duplicates the requested sections and refuses any the chosen format does not have; JSON has none at all. */
export declare function validateSections(format: "markdown" | "agent" | "json", values: string[]): string[];
/**
 * Reads the selectors, accepting `ids` as well as `id` and `state` as well as `status`. The fallback status is
 * applied only when nothing was selected and is then marked as inferred.
 */
export declare function resolveSelectionOptions(options: Record<string, unknown>, defaults?: {
    fallbackStatus?: string;
}): SelectionOptions;
/** Build a refresh argv before applying any display quoting. */
export declare function buildSuggestedAgentCommandArgv(input: SuggestedAgentCommandInput): string[];
/** Render the refresh argv with the shared POSIX argument quoting policy. */
export declare function buildSuggestedAgentCommand(input: SuggestedAgentCommandInput): string;
/**
 * Order items for a pack without the SDK: most urgent priority first, then the newest change, then the id, so that equal
 * items always come out the same way.
 */
export declare function sortContextItems(items: PmItem[]): PmItem[];
/**
 * Collect every relation that an item states itself, from the old and the current fields, each pair and kind once. The
 * direction is the stored one; callers that need prerequisites ask the registry of kinds.
 */
export declare function extractRelationships(item: PmItem): Array<{
    from: string;
    to: string;
    kind: string;
}>;
/**
 * Choose the items in focus and their neighbours, and collect links, relations and counts. Works on plain data without a
 * tracker; the commands pass the ranking and the token budget of the SDK.
 */
export declare function buildContextPack(allItems: PmItem[], options?: ContextPackOptions): ContextPack;
/** Put a value on one line, because a line break would end its entry in a Markdown list. Other markup stays as written. */
export declare function markdownEscape(value: unknown): string;
/**
 * Write a pack as Markdown for a person or a pull request. `sections` limits it to the named parts, `compress` drops blank
 * lines.
 */
export declare function renderMarkdown(pack: ContextPack, options?: RenderOptions): string;
/**
 * Reduce a pack to what the next agent needs: the focus with its goal, open blockers, the reasons of waiting work, next
 * actions and the command that builds it again. Texts stay whole here; {@link renderAgentHandoff} shortens them.
 */
export declare function buildAgentHandoff(pack: ContextPack, options?: {
    recentLimit?: number;
    suggestedArgv?: string[];
    suggestedCommand?: never;
    relationshipRegistry?: RelationshipKindRegistry;
    statusRegistry?: RuntimeStatusRegistry;
}): AgentHandoff;
/**
 * Write a handoff as text for the next agent: what is in focus and when it is done, what blocks it and why it waits, the
 * next actions, recent activity, linked files, and the command that writes the handoff again. Long texts are shortened
 * here only; {@link buildAgentHandoff} keeps them whole. `sections` limits the output to the named parts.
 */
export declare function renderAgentHandoff(pack: ContextPack, options?: {
    recentLimit?: number;
    suggestedArgv?: string[];
    suggestedCommand?: never;
    sections?: string[];
    compress?: boolean;
    relationshipRegistry?: RelationshipKindRegistry;
    statusRegistry?: RuntimeStatusRegistry;
}): string;
/**
 * Re-certify the full SDK envelope and require its producer's certificate.
 * The SDK owns corpus and output invariants; this consumer also refuses a
 * missing or inconsistent producer certificate before constructing a pack.
 */
export declare function assertListResultComplete(result: unknown): asserts result is PmCompleteListResult;
/** Injectable complete-read boundary; receipt tests derive inputs from real trackers. */
export type PmListAction = typeof listAllComplete;
/**
 * Read all types and lifecycle states, with the item types of the installed
 * packages and without extension side effects, preserving SDK refusals.
 * Outside a running pm there are no installed packages and the read is unchanged.
 */
export declare function readPmItems(pmRoot: string, list?: PmListAction): Promise<PmItem[]>;
/** Rank options forwarded to the SDK relevance engine. */
export interface SdkRankOptions {
    /** Workspace lifecycle registry, including custom in-progress aliases. */
    statusRegistry: RuntimeStatusRegistry;
    /** Stable clock used for deadline/recency pressure. */
    now: string;
    /** Optional caller identity used for assignment affinity. */
    author?: string;
    /** Optional decayed served-then-used affinity by item id. */
    usageAffinity?: Readonly<Record<string, number>>;
}
/**
 * Rank items with pm's deterministic weighted relevance model.
 *
 * Wraps {@link buildItemContextRelevanceCandidates} +
 * {@link defaultScoreContextCandidates} so the command path uses the same
 * relevance signals (`priority_pressure`, `recency`, `claim_focus`, …) as
 * `pm context` / `pm next` instead of the hand-rolled priority-then-recency
 * sort. Returns the items in ranked order and exposes the full report via
 * {@link scoreContextItems} for `--explain`.
 */
export declare function rankContextItems(items: readonly PmItem[], options: SdkRankOptions): PmItem[];
/**
 * Score items with the SDK relevance model and return the full report.
 *
 * The report's `ranked[].contributions` map each item's score back to the
 * individual signals that produced it — the data behind `pm context-pack
 * --explain`.
 */
export declare function scoreContextItems(items: readonly PmItem[], options: SdkRankOptions): ContextRelevanceReport<PmItem>;
/** Look up an item by id or throw a descriptive error (keeps callers honest). */
export declare function byIdOrFail(byId: ReadonlyMap<string, PmItem>, id: string): PmItem;
/**
 * Build a {@link ContextPackOptions.ranker} closure backed by the SDK relevance
 * model. The closure ranks whatever focus subset {@link buildContextPack} hands
 * it after id/status/type/tag filtering, preserving the SDK's weighted order.
 */
export declare function createSdkRanker(allItems: readonly PmItem[], options: SdkRankOptions): (items: PmItem[]) => PmItem[];
/**
 * Build a {@link ContextPackOptions.packer} closure backed by
 * {@link packContextCandidates}. Each `--max-items` slot maps to a token budget;
 * focus items are required anchors, neighbors compete by relevance rank for the
 * remaining budget. The packer first selects under that token budget with pm's
 * projection-degradation optimizer, then enforces the command's explicit item
 * ceiling. The incoming focus order is authoritative (including file-overlap
 * ranking); corpus ranks apply only to neighbors, so equal-cost focus ties keep
 * the selection order established by buildContextPack.
 */
export declare function createSdkPacker(rankedFocus: readonly PmItem[], rankedNeighbors: readonly PmItem[]): (focus: PmItem[], neighbors: PmItem[], maxItems: number) => {
    focus: PmItem[];
    neighbors: PmItem[];
};
/** One ranked focus item with its per-signal relevance contributions. */
export interface ContextExplainEntry {
    id: string;
    rank: number;
    score: number;
    contributions: Record<string, number>;
    matched_files?: string[];
}
/** Relevance explanation report surfaced by `pm context-pack --explain`. */
export interface ContextExplainReport {
    generatedAt: string;
    model: string;
    /** Population over which ranks and normalized scores were computed. */
    ranking_scope: "emitted_pack";
    available_signals: readonly string[];
    entries: ContextExplainEntry[];
    unlinked_changed_files?: string[];
    /** Literal argv template for attaching a file link. */
    link_command?: SuggestedCommand;
}
/**
 * Build the `--explain` report from the SDK relevance model for the emitted
 * pack. Ranks and normalized scores are relative to this supplied population,
 * not the complete workspace corpus.
 */
export declare function buildContextExplain(items: readonly PmItem[], options: SdkRankOptions): ContextExplainReport;
/**
 * Render a {@link ContextExplainReport} as an agent-readable Markdown brief.
 *
 * Each focus item is listed with its relevance rank, normalized score, and the
 * per-signal contributions that produced it (sorted most-contributing first), so
 * an agent can judge whether the pack is trustworthy before acting on it.
 */
export declare function renderContextExplain(report: ContextExplainReport, options?: {
    compress?: boolean;
}): string;
/** Return fresh structured examples for SDK/JSON/TOON callers and host help registration. */
export declare function commandExamples(): Record<"context-pack" | "context-handoff" | "context-usage", SuggestedCommand[]>;
/** Register context commands and renderers with checked host behavior and package metadata. */
declare const _default: {
    name: string;
    version: string;
    description: string;
    activate(api: ExtensionApi): void;
};
export default _default;
//# sourceMappingURL=index.d.ts.map