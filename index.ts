import { buildClaimResume, CLAIM_RESUME_INTENT } from "./claim-resume.ts";
export { buildClaimResume, CLAIM_RESUME_INTENT } from "./claim-resume.ts";
export type { ClaimResumeChange, ClaimResumePacket, ClaimResumeRequest, ClaimResumeResult, ClaimResumeRevision } from "./claim-resume.ts";

/** Package declarations discoverable by the host context intent registry. */
export const contextIntents = [CLAIM_RESUME_INTENT];

import { buildSuggestedCommand } from "./suggested-command.ts";
import { reduceAnswerContext, encodeAnswerReduction, readAnswerReductionJson, validateAnswerReduction, AnswerReductionError } from "./answer-reduction.ts";
export { reduceAnswerContext, encodeAnswerReduction, parseAnswerReductionRequest, parseAnswerReduction, readAnswerReductionJson, validateAnswerReduction, AnswerReductionError } from "./answer-reduction.ts";
export type { AnswerValue, AnswerVariable, AnswerPredicate, AnswerRule, AnswerFragment, AnswerReductionRequest, AnswerIrrelevanceProof, ReducedAnswerFragment, AnswerReduction } from "./answer-reduction.ts";
import type { AnswerReductionRequest } from "./answer-reduction.ts";
import { createSharedEvidenceReader, packSharedEvidence, encodeSharedEvidence, SharedEvidenceError } from "./shared-evidence.ts";
import type { SharedEvidenceRequest } from "./shared-evidence.ts";
export { createSharedEvidenceReader, packSharedEvidence, encodeSharedEvidence, parseSharedEvidenceRequest, SharedEvidenceError } from "./shared-evidence.ts";
export type { SharedEvidenceRequest, SharedEvidenceReader, RevisionedEvidence, SharedEvidenceFragment, SharedEvidenceBinding, ExpandedSharedEvidence, SharedEvidencePack } from "./shared-evidence.ts";
import type { SuggestedCommand } from "./suggested-command.ts";
export { buildSuggestedCommand, buildRestoreCommand, quotePosixArgument } from "./suggested-command.ts";
export type { SuggestedCommand, SuggestedRestore } from "./suggested-command.ts";
import { buildPhaseContext, encodePhaseContext, readPhaseContextJson, PhaseContextError } from "./task-phase.ts";
import type { PhaseContextRequest } from "./task-phase.ts";
export { buildPhaseContext, encodePhaseContext, parsePhaseContextRequest, readPhaseContextJson, PhaseContextError, TASK_PHASES } from "./task-phase.ts";
export type { TaskPhase, PhaseContextRequest, PhaseContextPacket, PhaseFieldBinding, PhaseFieldRestoration, PhaseFieldFact, PhaseFieldChange } from "./task-phase.ts";
import { planNextEvidence, readNextEvidenceJson, validateNextEvidencePlan, encodeNextEvidencePlan, NextEvidenceError } from "./next-evidence.ts";
export { planNextEvidence, parseNextEvidencePacket, readNextEvidenceJson, validateNextEvidencePlan, encodeNextEvidencePlan, NextEvidenceError } from "./next-evidence.ts";
export type { EvidenceRead, NextEvidencePacket, NextEvidenceStep, NextEvidencePlan } from "./next-evidence.ts";
import { packCriterionEvidence, encodeEvidencePack, readEvidencePacket, EvidencePackingError } from "./evidence-packing.ts";
export { packCriterionEvidence, encodeEvidencePack, parseEvidencePacket, readEvidencePacket, EvidencePackingError } from "./evidence-packing.ts";
export type { EvidenceBinding, EvidenceCriterion, EvidencePacket, EvidencePack, EvidencePackOptions, CriterionCoverage, PackedEvidence } from "./evidence-packing.ts";
import { createFreshnessReader, encodeFreshness, FreshnessError, parseFreshnessPacket, readFreshnessJson, recordFreshness, resumeFreshness } from "./freshness.ts";
import { checkContextWitnesses, encodeWitnessReport, readWitnessPacket, WitnessError } from "./witnesses.ts";
export { checkContextWitnesses, encodeWitnessReport, parseWitnessPacket, readWitnessPacket, WitnessError } from "./witnesses.ts";
export type { ClaimCitation, ContextClaim, ContextWitness, WitnessPacket, WitnessReport } from "./witnesses.ts";
import type { FreshnessManifest } from "./freshness.ts";
export { createFreshnessReader, encodeFreshness, FRESHNESS_LIMITS, FreshnessError, parseFreshnessPacket, readFreshnessFile, readFreshnessJson, recordFreshness, resumeFreshness } from "./freshness.ts";
export type { FreshnessManifest, FreshnessPacket, FreshnessReader, FreshnessResult, FreshnessSection, FreshnessSource } from "./freshness.ts";
import { buildSincePack, encodeSincePack } from "./since.ts";
import type { ExtensionModule } from "@unbrained/pm-cli/sdk/authoring";
import { writeFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { resolveFileFocus, matchFileFocus, rankFileFocus, renderFileFocus, fileLinkCommand, readFileFocusItems } from "./file-focus.ts";
import type { FileFocus } from "./file-focus.ts";
import type {
  CommandHandlerContext,
  ExtensionApi,
  ItemMetadata,
  RuntimeStatusRegistry,
  RelationshipKindRegistry,
  PmCompleteListResult,
} from "@unbrained/pm-cli/sdk";
import {
  estimatePmOutputTokens,
  readAuthorEnvironment,
  createRelationshipKindRegistry,
  readSettings,
  SETTINGS_DEFAULTS,
  normalizeStatusInput,
  resolveRuntimeStatusRegistry,
  resolveWorkspaceRelationshipKindRegistry,
} from "@unbrained/pm-cli/sdk";
import {
  buildItemContextRelevanceCandidates,
  certifyCompleteListResult,
  PmCompleteListValidationError,
  defaultScoreContextCandidates,
  packContextCandidates,
  recordContextUsageServing,
  readContextUsageAffinity,
} from "@unbrained/pm-cli/sdk/query";
import type {
  ContextPackingCandidate,
  ContextProjectionCosts,
  ContextRelevanceReport,
  ContextUsageServingRow,
} from "@unbrained/pm-cli/sdk/query";
import { DEFAULT_REPORT_LIMIT, renderUsageReport, reportContextUsage, resolveSince } from "./context-usage.ts";
import { recordReceiptUsage, reportContextReceipts, renderReceiptReport, serveContextReceipt } from "./context-receipts.ts";
import type { listAllComplete } from "@unbrained/pm-cli/sdk/core";
import { trackerClient, withPackageTypes } from "./package-types.ts";

/** Stable failure categories reported by context command handlers. */
export const EXIT_CODE = {
  GENERIC_FAILURE: 1,
  USAGE: 2,
} as const;

/**
 * Error carrying the process exit code the CLI should terminate with.
 *
 * Lets a failure deep in assembly choose between "the caller made a usage
 * mistake" and "something went wrong", without every throw site having to
 * thread an exit code back through its callers. `name` is set to
 * `"CommandError"` so a handler can recognise it across module boundaries,
 * where `instanceof` is unreliable.
 */
export class CommandError extends Error {
  /**
   * Exit code for this failure, defaulting to {@link EXIT_CODE.GENERIC_FAILURE}.
   * Usage errors pass {@link EXIT_CODE.USAGE} explicitly.
   */
  exitCode: number;
  constructor(message: string, exitCode: number = EXIT_CODE.GENERIC_FAILURE) {
    super(message);
    this.name = "CommandError";
    this.exitCode = exitCode;
  }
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
export const MAX_NEIGHBORHOOD_DEPTH = 5;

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
export const MARKDOWN_SECTIONS = ["summary", "focus", "neighborhood", "neighbors", "links", "deps"] as const;

/**
 * Section names `--section` accepts for agent output.
 *
 * A different set from {@link MARKDOWN_SECTIONS}: `blockers`, `next-actions`,
 * `recent` and `refresh` have no markdown equivalent, and `summary` is markdown
 * only. Unlike the markdown renderer, which matches every section name
 * exactly, the agent renderer accepts aliases: `actions` and `nextactions`
 * both select `next-actions`, and `activity` selects `recent`.
 */
export const AGENT_SECTIONS = ["focus", "blockers", "next-actions", "actions", "nextactions", "recent", "activity", "links", "deps", "refresh"] as const;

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
  packer?: (focus: PmItem[], neighbors: PmItem[], maxItems: number) => { focus: PmItem[]; neighbors: PmItem[] };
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
  links: Array<{ itemId: string; kind: "doc" | "file"; value: string }>;
  /** `settled` marks a relation whose first item is finished, so that it holds nothing up. That item can be missing from the pack. */
  relationships: Array<{ from: string; to: string; kind: string; settled?: true }>;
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
  focus: Array<{ id: string; title: string; status: string; type: string; priority?: number; deadline?: string; acceptance_criteria?: string; context?: string[]; matched_files?: string[] }>;
  blockers: Array<{ itemId: string; blockedBy: string; kind: string; title?: string; status?: string }>;
  /** Focus items whose status says that they wait, with the reason somebody gave. They need no blocker in the tracker. */
  waiting: Array<{ itemId: string; reason?: string }>;
  nextActions: Array<{ id: string; title: string; reason: string }>;
  recent: Array<{ id: string; title: string; status: string; updatedAt?: string }>;
  links: Array<{ itemId: string; kind: "doc" | "file"; value: string }>;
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
export function renderedCommandResult(output: string): RenderedCommandResult {
  // Ensure the rendered payload ends with exactly one trailing newline. Every
  // render producer already terminates with `\n`, so the `endsWith` arm is the
  // hot path; the append arm is a defensive normaliser for any future producer
  // (and for direct callers) that hands in unterminated text.
  return { pmContextRendered: true, output: output.endsWith("\n") ? output : `${output}\n` };
}

/** Determine whether an unknown command result carries valid pre-rendered pm-context output. */
function isRenderedCommandResult(value: unknown): value is RenderedCommandResult {
  return (
    typeof value === "object" &&
    value !== null &&
    "pmContextRendered" in value &&
    (value as Partial<RenderedCommandResult>).pmContextRendered === true &&
    "output" in value &&
    typeof (value as Partial<RenderedCommandResult>).output === "string"
  );
}

function renderCommandResult(context: { result?: unknown } | null | undefined): string | null {
  return isRenderedCommandResult(context?.result) ? context.result.output : null;
}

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

/** Takes a list or a comma-separated string, trims every entry and drops the empty ones; nested arrays are flattened. */
function asArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(asArray);
  if (typeof value !== "string") return [];
  return value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

/** Reads a flag under any of its spellings; `true`, the text `true` and `1` count as set, anything else as off. */
function boolOption(options: Record<string, unknown>, ...keys: string[]): boolean {
  return keys.some((key) => {
    const value = options[key];
    return value === true || value === "true" || value === "1";
  });
}

/** The first non-blank string among the keys, trimmed; a blank value counts as absent. */
function stringOption(options: Record<string, unknown>, ...keys: string[]): string | undefined {
  for (const key of keys) {
    const value = options[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return undefined;
}

/** Reads a whole number of at least 1. An absent or empty value gives the fallback; a bad one is a usage error that names the flag. */
function intOption(options: Record<string, unknown>, key: string, fallback: number): number {
  const raw = options[key];
  if (raw === undefined || raw === null || raw === "") return fallback;
  const parsed = Number.parseInt(String(raw), 10);
  if (!Number.isFinite(parsed) || parsed < 1) {
    throw new CommandError(`--${key} must be a positive integer`, EXIT_CODE.USAGE);
  }
  return parsed;
}

/** Cleans and de-duplicates the requested sections and refuses any the chosen format does not have; JSON has none at all. */
export function validateSections(format: "markdown" | "agent" | "json", values: string[]): string[] {
  const sections = Array.from(new Set(values.map((value) => value.trim().toLowerCase()).filter(Boolean)));
  if (sections.length === 0) return sections;
  if (format === "json") {
    throw new CommandError("--section is only supported with markdown, agent, or compact output", EXIT_CODE.USAGE);
  }
  const allowed = new Set<string>(format === "markdown" ? MARKDOWN_SECTIONS : AGENT_SECTIONS);
  const unsupported = sections.filter((section) => !allowed.has(section));
  if (unsupported.length > 0) {
    throw new CommandError(
      `--section ${unsupported.map((section) => `'${section}'`).join(", ")} is not available in ${format} output; valid sections: ${[...allowed].join(", ")}`,
      EXIT_CODE.USAGE,
    );
  }
  return sections;
}

/** Like `intOption`, but 0 is allowed and the error names the first of several key spellings. */
function intOptionMin0(options: Record<string, unknown>, keys: string[], fallback: number): number {
  for (const key of keys) {
    const raw = options[key];
    if (raw === undefined || raw === null || raw === "") continue;
    const parsed = Number.parseInt(String(raw), 10);
    if (!Number.isFinite(parsed) || parsed < 0) {
      throw new CommandError(`--${keys[0]} must be a non-negative integer`, EXIT_CODE.USAGE);
    }
    return parsed;
  }
  return fallback;
}

/**
 * Reads the selectors, accepting `ids` as well as `id` and `state` as well as `status`. The fallback status is
 * applied only when nothing was selected and is then marked as inferred.
 */
export function resolveSelectionOptions(
  options: Record<string, unknown>,
  defaults: { fallbackStatus?: string } = {},
): SelectionOptions {
  const ids = Array.from(new Set([...asArray(options.id), ...asArray(options.ids)]));
  const status = stringOption(options, "status", "state");
  const type = stringOption(options, "type", "kind");
  const tag = stringOption(options, "tag");
  const hasExplicitSelector = ids.length > 0 || Boolean(status) || Boolean(type) || Boolean(tag);
  if (hasExplicitSelector || !defaults.fallbackStatus) {
    return { ids, status, type, tag, inferredStatus: false };
  }
  return { ids, status: defaults.fallbackStatus, type, tag, inferredStatus: true };
}

/** Turns ids into `--id` for one and `--ids` with a joined list for more; an empty list adds nothing. */
function idSelectorArgs(ids: string[]): string[] {
  const normalizedIds = Array.from(new Set(ids.map((id) => id.trim()).filter(Boolean)));
  if (normalizedIds.length === 0) return [];
  if (normalizedIds.length === 1) return ["--id", normalizedIds[0]];
  return ["--ids", normalizedIds.join(",")];
}

/** Build a refresh argv before applying any display quoting. */
export function buildSuggestedAgentCommandArgv(input: SuggestedAgentCommandInput): string[] {
  const args: string[] = ["pm", input.commandName];
  if (input.selection.ids.length > 0) {
    args.push(...idSelectorArgs(input.selection.ids));
  } else {
    if (input.selection.status) args.push("--status", input.selection.status);
    if (input.selection.type) args.push("--type", input.selection.type);
    if (input.selection.tag) args.push("--tag", input.selection.tag);
  }
  if (input.json || input.includeFormatFlag) args.push("--format", input.json ? "json" : "agent");
  if (input.limit !== input.defaultLimit) args.push("--limit", String(input.limit));
  if (input.recentLimit !== input.defaultRecentLimit) args.push("--recent", String(input.recentLimit));
  if (input.includeBody) args.push("--include-body");
  if (input.includeClosed) args.push("--include-closed");
  if (input.includeDeps) args.push("--include-deps");
  if (input.compress) args.push("--compress");
  if (typeof input.maxItems === "number" && input.maxItems > 0) args.push("--max-items", String(input.maxItems));
  if (input.sections && input.sections.length > 0) {
    for (const section of input.sections) args.push("--section", section);
  }
  if (!input.neighborhood) {
    args.push("--without-neighborhood");
  } else if (input.neighborhoodDepth !== 1) {
    args.push("--neighborhood-depth", String(input.neighborhoodDepth));
  }
  return buildSuggestedCommand(args).argv;
}

/** Render the refresh argv with the shared POSIX argument quoting policy. */
export function buildSuggestedAgentCommand(input: SuggestedAgentCommandInput): string {
  return buildSuggestedCommand(buildSuggestedAgentCommandArgv(input)).command;
}

function normalizeText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeTags(value: unknown): string[] {
  return asArray(value).map((tag) => tag.toLowerCase());
}

function itemStatus(item: PmItem): string {
  return normalizeText(item.status) || "unknown";
}

function itemType(item: PmItem): string {
  return normalizeText(item.type) || "Item";
}

/** Tell whether a status ends the work, as the workspace defines it. Without a workspace, the names that old trackers used count. */
function isFinished(status: string, registry?: RuntimeStatusRegistry): boolean {
  if (registry) return registry.terminal_statuses.has(normalizeStatusInput(status, registry) ?? "");
  return ["closed", "done", "canceled", "cancelled"].includes(status.toLowerCase());
}

/** Tell whether the item that comes first in a relation is finished, whether or not a pack shows that item. */
function isSettled(rel: { from: string; to: string; kind: string }, byId: ReadonlyMap<string, PmItem>, options: Pick<ContextPackOptions, "relationshipRegistry" | "statusRegistry">): boolean {
  const definition = (options.relationshipRegistry ?? createRelationshipKindRegistry()).resolve(rel.kind);
  const first = definition?.ordering ? byId.get(definition.precedence === "target_before_source" ? rel.to : rel.from) : undefined;
  return first !== undefined && isFinished(itemStatus(first), options.statusRegistry);
}

/** Status roles for callers that have no workspace. */
const DEFAULT_STATUSES = resolveRuntimeStatusRegistry(SETTINGS_DEFAULTS.schema);

/** Tell whether the status of an item says that it waits, as the workspace or the SDK defines it. */
function isWaiting(item: PmItem, registry: RuntimeStatusRegistry = DEFAULT_STATUSES): boolean {
  return registry.blocked_statuses.has(itemStatus(item).toLowerCase());
}

/** Put text on one line and cut it between two characters when it is too long for a list. */
function oneLine(value: unknown, max: number): string {
  const characters = Array.from(normalizeText(value).replace(/\s+/g, " "));
  return characters.length > max ? `${characters.slice(0, max - 1).join("")}…` : characters.join("");
}

/** The reason why an item waits, short enough for a list. */
function waitingText(reason: unknown): string {
  return oneLine(reason, 300) || "no reason given";
}

function itemUpdatedAt(item: PmItem): string {
  return normalizeText(item.updated_at) || normalizeText(item.created_at);
}

/**
 * Order items for a pack without the SDK: most urgent priority first, then the newest change, then the id, so that equal
 * items always come out the same way.
 */
export function sortContextItems(items: PmItem[]): PmItem[] {
  return [...items].sort((a, b) => {
    const priorityA = typeof a.priority === "number" ? a.priority : Number.MAX_SAFE_INTEGER;
    const priorityB = typeof b.priority === "number" ? b.priority : Number.MAX_SAFE_INTEGER;
    if (priorityA !== priorityB) return priorityA - priorityB;
    return itemUpdatedAt(b).localeCompare(itemUpdatedAt(a)) || a.id.localeCompare(b.id);
  });
}

/**
 * Read one relationship field in any of the shapes that trackers used over time: an id, an object with an id and a kind,
 * or a list of both. Entries without an id are left out.
 */
function parseRelationshipValue(value: unknown, fallbackKind: string): Array<{ to: string; kind: string }> {
  if (!value) return [];
  if (typeof value === "string") {
    return asArray(value).map((to) => ({ to, kind: fallbackKind }));
  }
  if (Array.isArray(value)) {
    return value.flatMap((entry) => parseRelationshipValue(entry, fallbackKind));
  }
  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    const to = normalizeText(record.id) || normalizeText(record.to) || normalizeText(record.target) ||
      normalizeText(record.target_id) || normalizeText(record.item) || normalizeText(record.item_id);
    if (!to) return [];
    const kind = normalizeText(record.kind) || normalizeText(record.type) || fallbackKind;
    return [{ to, kind }];
  }
  return [];
}

/**
 * Collect every relation that an item states itself, from the old and the current fields, each pair and kind once. The
 * direction is the stored one; callers that need prerequisites ask the registry of kinds.
 */
export function extractRelationships(item: PmItem): Array<{ from: string; to: string; kind: string }> {
  const rels = [
    ...parseRelationshipValue(item.deps, "depends_on"),
    ...parseRelationshipValue(item.dependencies, "depends_on"),
    ...parseRelationshipValue(item.blocked_by, "blocked_by"),
    ...parseRelationshipValue(item.blockedBy, "blocked_by"),
  ];
  const seen = new Set<string>();
  return rels
    .filter((rel) => rel.to && rel.to !== item.id)
    .map((rel) => ({ from: item.id, to: rel.to, kind: rel.kind }))
    .filter((rel) => {
      const key = `${rel.from}\0${rel.kind}\0${rel.to}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

/** Read the paths of linked files or docs, whether a tracker stored them as text or as objects. */
function extractLinkValues(value: unknown): string[] {
  if (!value) return [];
  if (typeof value === "string") return asArray(value);
  if (Array.isArray(value)) return value.flatMap(extractLinkValues);
  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    return [
      normalizeText(record.path),
      normalizeText(record.url),
      normalizeText(record.href),
      normalizeText(record.file),
      normalizeText(record.doc),
      normalizeText(record.value),
    ].filter(Boolean);
  }
  return [];
}

/** List the linked docs and files of the packed items, in the order of the items and with the docs of each one first. */
function buildLinks(items: PmItem[]): Array<{ itemId: string; kind: "doc" | "file"; value: string }> {
  const links: Array<{ itemId: string; kind: "doc" | "file"; value: string }> = [];
  for (const item of items) {
    for (const value of extractLinkValues(item.docs)) links.push({ itemId: item.id, kind: "doc", value });
    for (const value of extractLinkValues(item.files)) links.push({ itemId: item.id, kind: "file", value });
  }
  return links;
}

/** Check an item against the status, type and tag of the call. Closed items pass only with the option for them. */
function matchesFilters(item: PmItem, options: ContextPackOptions): boolean {
  if (!options.includeClosed && isFinished(itemStatus(item), options.statusRegistry)) return false;
  if (options.status && itemStatus(item).toLowerCase() !== options.status.toLowerCase()) return false;
  if (options.type && itemType(item).toLowerCase() !== options.type.toLowerCase()) return false;
  if (options.tag && !normalizeTags(item.tags).includes(options.tag.toLowerCase())) return false;
  return true;
}

/**
 * Choose the items in focus and their neighbours, and collect links, relations and counts. Works on plain data without a
 * tracker; the commands pass the ranking and the token budget of the SDK.
 */
export function buildContextPack(allItems: PmItem[], options: ContextPackOptions = {}): ContextPack {
  const ids = Array.from(new Set((options.ids ?? []).map((id) => id.trim()).filter(Boolean)));
  const byId = new Map(allItems.map((item) => [item.id, item]));
  const allRelationships = allItems.flatMap(extractRelationships);
  const fileMatches = options.fileFocus ? matchFileFocus(allItems, options.fileFocus, extractLinkValues) : undefined;
  let selected = ids.length > 0
    ? ids.map((id) => byId.get(id)).filter((item): item is PmItem => Boolean(item))
    : allItems.filter((item) => matchesFilters(item, options));
  if (fileMatches) selected = selected.filter((item) => matchesFilters(item, options) && fileMatches.has(item.id));
  const ranker = fileMatches ? (items: PmItem[]) => rankFileFocus(items, fileMatches) : options.ranker ?? sortContextItems;
  const limited = ranker(selected).slice(0, options.limit ?? 25);
  const selectedIds = new Set(limited.map((item) => item.id));
  // Resolve the neighborhood depth. --without-neighborhood (neighborhood === false)
  // forces depth 0. Otherwise default to 1 hop, capped at MAX_NEIGHBORHOOD_DEPTH.
  let depth = options.neighborhoodDepth ?? 1;
  if (options.neighborhood === false) depth = 0;
  if (depth < 0) depth = 0;
  if (depth > MAX_NEIGHBORHOOD_DEPTH) depth = MAX_NEIGHBORHOOD_DEPTH;
  // BFS over the (bidirectional) dependency relationship graph starting from the
  // focus items. Each hop expands the frontier by one degree of separation. The
  // visited set is seeded with focus ids so a focus item is never a neighbor.
  const neighborIds = new Set<string>();
  const neighborDepths = new Map<string, number>();
  const visited = new Set<string>(selectedIds);
  let frontier = new Set<string>(selectedIds);
  for (let hop = 0; hop < depth && frontier.size > 0; hop += 1) {
    const next = new Set<string>();
    for (const rel of allRelationships) {
      if (frontier.has(rel.from) && !visited.has(rel.to)) next.add(rel.to);
      if (frontier.has(rel.to) && !visited.has(rel.from)) next.add(rel.from);
    }
    for (const id of next) {
      visited.add(id);
      neighborIds.add(id);
      neighborDepths.set(id, hop + 1);
    }
    frontier = next;
  }
  for (const id of selectedIds) neighborIds.delete(id);
  let neighbors = sortContextItems([...neighborIds].map((id) => byId.get(id)).filter((item): item is PmItem => Boolean(item)))
    // Every neighbor id is inserted into `neighborDepths` by the same BFS loop
    // that adds it to `neighborIds` (above), so the lookup is always defined
    // here. The cast records that construction invariant rather than guarding a
    // miss that cannot occur, which is why no fallback is needed.
    .sort((a, b) => (neighborDepths.get(a.id) as number) - (neighborDepths.get(b.id) as number));
  // --max-items caps the total item count (focus + neighbors). The default
  // packer gives focus items priority and trims neighbors to fit the remaining
  // budget; the command path supplies a `packContextCandidates`-backed packer
  // that selects under a token budget with projection degradation instead.
  let focusItems = limited;
  if (typeof options.maxItems === "number" && options.maxItems > 0) {
    if (options.packer) {
      const packed = options.packer(focusItems, neighbors, options.maxItems);
      focusItems = packed.focus;
      neighbors = packed.neighbors;
    } else if (focusItems.length >= options.maxItems) {
      focusItems = focusItems.slice(0, options.maxItems);
      neighbors = [];
    } else {
      neighbors = neighbors.slice(0, options.maxItems - focusItems.length);
    }
  }
  const focusIdsFinal = new Set(focusItems.map((item) => item.id));
  const packItems = focusItems.map((item) => ({
    ...(options.includeBody ? item : { ...item, body: undefined, description: undefined }),
    ...(fileMatches ? { matched_files: fileMatches.get(item.id) } : {}),
  }));
  const packNeighbors = neighbors.map((item) => options.includeBody ? item : { ...item, body: undefined, description: undefined });
  const selectedAndNeighbors = [...packItems, ...packNeighbors];
  const byStatus: Record<string, number> = {};
  const byType: Record<string, number> = {};
  for (const item of packItems) {
    byStatus[itemStatus(item)] = (byStatus[itemStatus(item)] ?? 0) + 1;
    byType[itemType(item)] = (byType[itemType(item)] ?? 0) + 1;
  }
  // --include-deps adds per-item dependency info (depends-on and depended-by)
  // for every visible item in the pack.
  let deps: ContextPackDepInfo[] | undefined;
  if (options.includeDeps) {
    const registry = options.relationshipRegistry ?? createRelationshipKindRegistry();
    const visibleIds = [...packItems, ...packNeighbors].map((item) => item.id);
    const dependsOn = new Map<string, Set<string>>();
    const dependedBy = new Map<string, Set<string>>();
    for (const rel of allRelationships) {
      const definition = registry.resolve(rel.kind);
      if (!definition?.ordering) continue;
      // The public kind contract defaults omitted precedence to source before target.
      const targetFirst = definition.precedence === "target_before_source";
      const predecessor = targetFirst ? rel.to : rel.from;
      const successor = targetFirst ? rel.from : rel.to;
      const outgoing = dependsOn.get(successor) ?? new Set<string>();
      outgoing.add(predecessor);
      dependsOn.set(successor, outgoing);
      const incoming = dependedBy.get(predecessor) ?? new Set<string>();
      incoming.add(successor);
      dependedBy.set(predecessor, incoming);
    }
    deps = visibleIds
      .map((itemId) => ({
        itemId,
        dependsOn: [...(dependsOn.get(itemId) ?? [])],
        dependedBy: [...(dependedBy.get(itemId) ?? [])],
      }))
      .filter((dep) => dep.dependsOn.length > 0 || dep.dependedBy.length > 0);
  }
  return {
    generatedAt: options.generatedAt ?? new Date().toISOString(),
    filters: {
      ids,
      status: options.status,
      type: options.type,
      tag: options.tag,
      includeClosed: options.includeClosed === true,
      neighborhood: depth > 0,
      includeDeps: options.includeDeps === true,
      maxItems: options.maxItems,
    },
    summary: {
      totalItems: allItems.length,
      selectedItems: packItems.length,
      neighborItems: packNeighbors.length,
      byStatus,
      byType,
    },
    ...(fileMatches ? { unlinked_changed_files: options.fileFocus!.files.filter((file) => ![...fileMatches.values()].some((matches) => matches.includes(file))), link_command: fileLinkCommand() } : {}),
    items: packItems,
    neighbors: packNeighbors,
    links: buildLinks(selectedAndNeighbors),
    relationships: allRelationships.filter((rel) => focusIdsFinal.has(rel.from) || focusIdsFinal.has(rel.to))
      .map((rel) => isSettled(rel, byId, options) ? { ...rel, settled: true as const } : rel),
    deps,
  };
}

/** Put a value on one line, because a line break would end its entry in a Markdown list. Other markup stays as written. */
export function markdownEscape(value: unknown): string {
  return String(value ?? "").replace(/\r?\n/g, " ").trim();
}

/**
 * Write one Markdown entry for each item, with the lines below it that say why it waits, when it is done and, on request,
 * what it is about.
 */
function renderItemList(items: PmItem[], includeBody: boolean, statusRegistry?: RuntimeStatusRegistry): string[] {
  if (items.length === 0) return ["_None._"];
  const lines: string[] = [];
  for (const item of items) {
    const meta = [
      itemType(item),
      itemStatus(item),
      typeof item.priority === "number" ? `p${item.priority}` : "",
      item.assignee ? `@${item.assignee}` : "",
      item.deadline ? `due ${item.deadline}` : "",
    ].filter(Boolean).join(" | ");
    lines.push(`- **${item.id}** ${markdownEscape(item.title || "(untitled)")} (${meta})`);
    if (Array.isArray(item.matched_files)) lines.push(`  - matched_files: ${item.matched_files.map(markdownEscape).join(", ")}`);
    if (isWaiting(item, statusRegistry)) lines.push(`  - waits: ${waitingText(item.blocked_reason)}`);
    if (normalizeText(item.acceptance_criteria)) lines.push(`  - done when: ${oneLine(item.acceptance_criteria, 300)}`);
    const tags = normalizeTags(item.tags);
    if (tags.length > 0) lines.push(`  - tags: ${tags.join(", ")}`);
    if (includeBody) {
      const body = normalizeText(item.body) || normalizeText(item.description);
      if (body) lines.push(`  - context: ${markdownEscape(body).slice(0, 700)}`);
    }
  }
  return lines;
}

/**
 * Write a pack as Markdown for a person or a pull request. `sections` limits it to the named parts, `compress` drops blank
 * lines.
 */
export function renderMarkdown(pack: ContextPack, options: RenderOptions = {}): string {
  const sectionFilter = options.sections?.map((s) => s.toLowerCase());
  const compress = options.compress === true;
  const include = (name: string) => !sectionFilter || sectionFilter.includes(name);

  const lines: string[] = [
    "# pm context pack",
    "",
    `Generated: ${pack.generatedAt}`,
  ];

  if (include("summary")) {
    lines.push("", "## Summary", "");
    lines.push(`- Total workspace items: ${pack.summary.totalItems}`);
    lines.push(`- Focus items: ${pack.summary.selectedItems}`);
    lines.push(`- Neighbor items: ${pack.summary.neighborItems}`);
    lines.push(`- Statuses: ${Object.entries(pack.summary.byStatus).map(([k, v]) => `${k}=${v}`).join(", ") || "none"}`);
    lines.push(`- Types: ${Object.entries(pack.summary.byType).map(([k, v]) => `${k}=${v}`).join(", ") || "none"}`);
  }

  if (include("focus")) {
    lines.push("", "## Focus Items", "");
    lines.push(...renderItemList(pack.items, pack.items.some((item) => Boolean(item.body || item.description)), options.statusRegistry));
    lines.push(...renderFileFocus(pack));
  }

  if (include("neighborhood")) {
    lines.push("", "## Dependency Neighborhood", "");
    if (pack.relationships.length === 0) {
      lines.push("_No dependency relationships in focus._");
    } else {
      for (const rel of pack.relationships) lines.push(`- ${rel.from} --${rel.kind}--> ${rel.to}`);
    }
  }

  if (include("neighbors")) {
    lines.push("", "## Neighbor Items", "");
    lines.push(...renderItemList(pack.neighbors, false, options.statusRegistry));
  }

  if (include("links")) {
    lines.push("", "## Linked Context", "");
    if (pack.links.length === 0) {
      lines.push("_No docs or files linked in selected context._");
    } else {
      for (const link of pack.links) lines.push(`- ${link.itemId} ${link.kind}: ${link.value}`);
    }
  }

  appendDependencies(lines, include("deps") ? pack.deps : undefined);

  lines.push("");
  return finishMarkdown(lines, compress);
}

/** Complete the output with the same final newline in both Markdown renderers. */
function finishMarkdown(lines: string[], compress: boolean): string {
  let output = `${lines.join("\n")}\n`;
  if (compress) {
    output = `${output.split("\n").filter((line) => line.trim() !== "").join("\n")}\n`;
  }
  return output;
}

/** Render dependencies identically in context packs and handoffs. */
function appendDependencies(lines: string[], deps: ContextPack["deps"]): void {
  if (deps) {
    lines.push("", "## Dependencies", "");
    if (deps.length === 0) {
      lines.push("_No dependency relationships found._");
    } else {
      for (const dep of deps) {
        lines.push(`- ${dep.itemId}: depends_on [${dep.dependsOn.join(", ")}] | depended_by [${dep.dependedBy.join(", ")}]`);
      }
    }
  }
}

/** Construct fresh flags for the shared focus selectors. */
function contextSelectionFlags() {
  return [
      { long: "--session", value_name: "id", description: "Usage session id (defaults to PM_CONTEXT_SESSION or the receipt id)", type: "string" },
      { long: "--id", value_name: "id", description: "Focus item id (repeatable or comma-separated)", type: "string", repeatable: true },
      { long: "--ids", value_name: "ids", description: "Comma-separated focus ids (alias for repeated --id)", type: "string" },
      { long: "--status", value_name: "status", description: "Filter focus items by status", type: "string" },
      { long: "--state", value_name: "status", description: "Alias for --status", type: "string" },
      { long: "--type", value_name: "type", description: "Filter focus items by type", type: "string" },
      { long: "--kind", value_name: "type", description: "Alias for --type", type: "string" },
      { long: "--tag", value_name: "tag", description: "Filter focus items by tag", type: "string" },
  ] as const;
}

/** Construct fresh flags for shared neighborhood and output controls. */
function contextNeighborhoodFlags() {
  return [
      { long: "--include-closed", description: "Include closed/canceled items in filtered packs", type: "boolean" },
      { long: "--without-neighborhood", description: "Omit dependency/dependent neighbors", type: "boolean" },
      { long: "--neighborhood-depth", value_name: "n", description: `Transitive neighbor hops via dependency graph (0-${MAX_NEIGHBORHOOD_DEPTH}, default: 1; 0 = none)`, type: "string" },
      { long: "--compress", description: "Minimize output tokens (compact JSON, no blank lines)", type: "boolean" },
      { long: "--include-body", description: "Include body/description text", type: "boolean" },
  ] as const;
}

/** Read the common pack controls using the same aliases and defaults. */
function contextPackControls(options: Record<string, unknown>, defaultRecentLimit: number) {
  const includeClosed = boolOption(options, "include-closed", "includeClosed");
  const neighborhood = !boolOption(options, "without-neighborhood", "withoutNeighborhood");
  const neighborhoodDepth = intOptionMin0(options, ["neighborhood-depth", "neighborhoodDepth"], 1);
  const recentLimit = intOptionMin0(options, ["recent", "recentLimit", "recent-limit"], defaultRecentLimit);
  const compress = boolOption(options, "compress");
  const includeDeps = boolOption(options, "include-deps", "includeDeps");
  const maxItems = intOptionMin0(options, ["max-items", "maxItems"], 0) || undefined;
  const includeBody = boolOption(options, "include-body", "includeBody");
  return { includeBody, includeClosed, neighborhood, neighborhoodDepth, recentLimit, compress, includeDeps, maxItems };
}

/** Keep only selectors that are part of the context pack input. */
function packSelection(selection: ReturnType<typeof resolveSelectionOptions>) {
  const { ids, status, type, tag } = selection;
  return { ids, status, type, tag };
}

/** Use one corpus ranking and relationship registry for each command. */
function contextRanking(items: PmItem[], rankOptions: SdkRankOptions, maxItems: number | undefined) {
  const ranker = createSdkRanker(items, rankOptions);
  // Pre-rank the corpus for neighbor relevance. Focus arrives in the final
  // selection order, including file overlap, after buildContextPack trims.
  let packer: ContextPackOptions["packer"];
  if (maxItems) {
    const rankedAll = rankContextItems(items, rankOptions);
    packer = createSdkPacker(rankedAll, rankedAll);
  }
  // One registry per command, so pack dependencies and rendered blockers share kind semantics.
  const relationshipRegistry = resolveWorkspaceRelationshipKindRegistry();
  return { ranker, packer, relationshipRegistry, statusRegistry: rankOptions.statusRegistry };
}

/** Keep the host flag shape common while describing each saved artifact accurately. */
function checkPacketFlag(description: string) {
  return { long: "--check", value_name: "file", description, type: "string" } as const;
}

/** Default transport for structured protocol commands. */
function protocolFormatFlag() {
  return { long: "--format", value_name: "format", description: "toon (default) or json", type: "string" } as const;
}

/** Describe the common complete-output byte ceiling. */
function protocolByteBudgetFlag() {
  return { long: "--byte-budget", value_name: "n", description: "Complete-output UTF-8 byte ceiling (default 4000)", type: "string" } as const;
}

/** Read shared transport options without applying command-specific validation. */
function checkedPacketOptions(ctx: CommandHandlerContext) {
  const path = stringOption(ctx.options, "packet");
  const check = stringOption(ctx.options, "check");
  const declaredFormat = stringOption(ctx.options, "format");
  return { path, check, declaredFormat, format: declaredFormat ?? (ctx.global.json ? "json" : "toon") };
}

/** Validate the identical invocation contract used by evidence and witness reports. */
function evidenceCommandInput(ctx: CommandHandlerContext, Refusal: typeof EvidencePackingError | typeof WitnessError): { path: string; format: "json" | "toon" } {
  const path = stringOption(ctx.options, "packet");
  const format = stringOption(ctx.options, "format") ?? (ctx.global.json ? "json" : "toon");
  if (!path || (format !== "json" && format !== "toon") || ctx.args.length) {
    throw new Refusal("INVALID_ARGUMENT", "Supply --packet JSON with --format json or toon; no positional arguments are accepted.");
  }
  return { path, format };
}

function titleFor(items: PmItem[], id: string): string | undefined {
  return items.find((item) => item.id === id)?.title;
}

function statusFor(items: PmItem[], id: string): string | undefined {
  return items.find((item) => item.id === id)?.status;
}

function updatedTimestamp(item: PmItem): number {
  const raw = normalizeText(item.updated_at) || normalizeText(item.created_at);
  const parsed = Date.parse(raw);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Reduce a pack to what the next agent needs: the focus with its goal, open blockers, the reasons of waiting work, next
 * actions and the command that builds it again. Texts stay whole here; {@link renderAgentHandoff} shortens them.
 */
export function buildAgentHandoff(
  pack: ContextPack,
  options: { recentLimit?: number; suggestedArgv?: string[]; suggestedCommand?: never; relationshipRegistry?: RelationshipKindRegistry; statusRegistry?: RuntimeStatusRegistry } = {},
): AgentHandoff {
  const allVisible = [...pack.items, ...pack.neighbors];
  const focusIds = new Set(pack.items.map((item) => item.id));
  const registry = options.relationshipRegistry ?? createRelationshipKindRegistry();
  const blockers = pack.relationships.flatMap((rel) => {
    const definition = registry.resolve(rel.kind);
    if (!definition?.ordering) return [];
    const targetFirst = definition.precedence === "target_before_source";
    const itemId = targetFirst ? rel.from : rel.to;
    const blockedBy = targetFirst ? rel.to : rel.from;
    if (!focusIds.has(itemId)) return [];
    // What is finished blocks nothing any more.
    if (rel.settled || isFinished(statusFor(allVisible, blockedBy) ?? "", options.statusRegistry)) return [];
    return [{
      itemId,
      blockedBy,
      kind: rel.kind,
      title: titleFor(allVisible, blockedBy),
      status: statusFor(allVisible, blockedBy),
    }];
  });
  const blockedFocusIds = new Set(blockers.map((blocker) => blocker.itemId));
  const waiting = pack.items.filter((item) => isWaiting(item, options.statusRegistry)).map((item) => {
    const reason = normalizeText(item.blocked_reason);
    return { itemId: item.id, ...(reason ? { reason } : {}) };
  });
  const waitingReasons = new Map(waiting.map((entry) => [entry.itemId, waitingText(entry.reason)]));
  const nextActions = pack.items
    .filter((item) => !isFinished(itemStatus(item), options.statusRegistry))
    .slice(0, 8)
    .map((item) => ({
      id: item.id,
      title: normalizeText(item.title) || "(untitled)",
      reason: blockedFocusIds.has(item.id)
        ? "resolve blocker first"
        : waitingReasons.has(item.id)
          ? `waits: ${waitingReasons.get(item.id)}`
          : typeof item.priority === "number"
            ? `priority ${item.priority}`
            : "selected focus item",
    }));
  if (Object.hasOwn(options, "suggestedCommand")) throw new CommandError("Supply suggestedArgv instead of a free-form suggestedCommand shell string.", EXIT_CODE.USAGE);
  const ids = pack.items.map((item) => item.id).join(",");
  const suggestion = buildSuggestedCommand(options.suggestedArgv ?? (ids
    ? ["pm", "context-pack", "--id", ids, "--format", "agent"]
    : ["pm", "context-pack", "--status", "in_progress", "--format", "agent"]));
  const recentLimit = options.recentLimit ?? 5;
  const recent = [...allVisible]
    .filter((item) => !isFinished(itemStatus(item), options.statusRegistry))
    .sort((a, b) => updatedTimestamp(b) - updatedTimestamp(a) || a.id.localeCompare(b.id))
    .slice(0, recentLimit)
    .map((item) => ({
      id: item.id,
      title: normalizeText(item.title) || "(untitled)",
      status: itemStatus(item),
      updatedAt: normalizeText(item.updated_at) || normalizeText(item.created_at) || undefined,
    }));
  return {
    generatedAt: pack.generatedAt,
    counts: {
      focus: pack.summary.selectedItems,
      neighbors: pack.summary.neighborItems,
      blockers: blockers.length,
      links: pack.links.length,
      recent: recent.length,
      deps: pack.deps?.length ?? 0,
    },
    focus: pack.items.map((item) => ({
      id: item.id,
      title: normalizeText(item.title) || "(untitled)",
      status: itemStatus(item),
      type: itemType(item),
      priority: typeof item.priority === "number" ? item.priority : undefined,
      deadline: normalizeText(item.deadline) || undefined,
      ...(normalizeText(item.acceptance_criteria) ? { acceptance_criteria: normalizeText(item.acceptance_criteria) } : {}),
      // Present only when the pack was built with bodies.
      ...(normalizeText(item.description) || normalizeText(item.body) ? { context: [item.description, item.body].map(normalizeText).filter(Boolean) } : {}),
      ...(Array.isArray(item.matched_files) ? { matched_files: item.matched_files as string[] } : {}),
    })),
    blockers,
    waiting,
    nextActions,
    recent,
    links: pack.links.slice(0, 12),
    deps: pack.deps,
    ...(pack.unlinked_changed_files ? { unlinked_changed_files: pack.unlinked_changed_files, link_command: fileLinkCommand() } : {}),
    suggestedCommand: suggestion.command,
    suggestedArgv: suggestion.argv,
  };
}

/**
 * Write a handoff as text for the next agent: what is in focus and when it is done, what blocks it and why it waits, the
 * next actions, recent activity, linked files, and the command that writes the handoff again. Long texts are shortened
 * here only; {@link buildAgentHandoff} keeps them whole. `sections` limits the output to the named parts.
 */
export function renderAgentHandoff(
  pack: ContextPack,
  options: { recentLimit?: number; suggestedArgv?: string[]; suggestedCommand?: never; sections?: string[]; compress?: boolean; relationshipRegistry?: RelationshipKindRegistry; statusRegistry?: RuntimeStatusRegistry } = {},
): string {
  const handoff = buildAgentHandoff(pack, options);
  const sectionFilter = options.sections?.map((s) => s.toLowerCase());
  const compress = options.compress === true;
  const include = (name: string, aliases: string[] = []) => !sectionFilter || sectionFilter.includes(name) || aliases.some((a) => sectionFilter!.includes(a));

  const lines: string[] = [
    "# pm agent handoff",
    "",
    `Generated: ${handoff.generatedAt}`,
    `Focus: ${handoff.counts.focus} | Neighbors: ${handoff.counts.neighbors} | Blockers: ${handoff.counts.blockers + handoff.waiting.length} | Links: ${handoff.counts.links} | Recent: ${handoff.counts.recent}${handoff.counts.deps > 0 ? ` | Deps: ${handoff.counts.deps}` : ""}`,
  ];

  if (include("focus")) {
    lines.push("", "## Focus", "");
    if (handoff.focus.length === 0) {
      lines.push("_No focus items._");
    } else {
      for (const item of handoff.focus) {
        const meta = [
          item.type,
          item.status,
          item.priority === undefined ? "" : `p${item.priority}`,
          item.deadline ? `due ${item.deadline}` : "",
        ].filter(Boolean).join(" | ");
        lines.push(`- ${item.id}: ${markdownEscape(item.title)} (${meta})`);
        for (const text of item.context ?? []) lines.push(`  - context: ${oneLine(text, 700)}`);
        if (item.acceptance_criteria) lines.push(`  - done when: ${oneLine(item.acceptance_criteria, 600)}`);
        if (item.matched_files) lines.push(`  - matched_files: ${item.matched_files.map(markdownEscape).join(", ")}`);
      }
    }
  }

  if (include("focus")) lines.push(...renderFileFocus(pack));

  if (include("blockers")) {
    lines.push("", "## Blockers", "");
    if (handoff.blockers.length + handoff.waiting.length === 0) {
      lines.push("_No visible blockers._");
    } else {
      for (const entry of handoff.waiting) lines.push(`- ${entry.itemId} waits: ${waitingText(entry.reason)}`);
      for (const blocker of handoff.blockers) {
        const label = blocker.title ? `${blocker.blockedBy} ${markdownEscape(blocker.title)}` : blocker.blockedBy;
        const status = blocker.status ? ` (${blocker.status})` : "";
        lines.push(`- ${blocker.itemId} ${blocker.kind} ${label}${status}`);
      }
    }
  }

  if (include("next-actions", ["actions", "nextactions"])) {
    lines.push("", "## Next Actions", "");
    if (handoff.nextActions.length === 0) {
      lines.push("_No open focus items._");
    } else {
      for (const action of handoff.nextActions) {
        lines.push(`- ${action.id}: ${markdownEscape(action.title)} - ${action.reason}`);
      }
    }
  }

  if (include("recent", ["activity"])) {
    lines.push("", "## Recent Activity", "");
    if (handoff.recent.length === 0) {
      lines.push("_No recent open activity._");
    } else {
      for (const item of handoff.recent) {
        const updated = item.updatedAt ? ` - updated ${item.updatedAt}` : "";
        lines.push(`- ${item.id}: ${markdownEscape(item.title)} (${item.status})${updated}`);
      }
    }
  }

  if (include("links")) {
    lines.push("", "## Linked Context", "");
    if (handoff.links.length === 0) {
      lines.push("_No linked files or docs._");
    } else {
      for (const link of handoff.links) {
        lines.push(`- ${link.itemId} ${link.kind}: ${link.value}`);
      }
    }
  }

  appendDependencies(lines, include("deps") ? handoff.deps : undefined);

  if (include("refresh")) {
    lines.push("", "## Refresh", "", `\`${handoff.suggestedCommand}\``, `argv: ${JSON.stringify(handoff.suggestedArgv)}`, "");
  }

  return finishMarkdown(lines, compress);
}

/**
 * Re-certify the full SDK envelope and require its producer's certificate.
 * The SDK owns corpus and output invariants; this consumer also refuses a
 * missing or inconsistent producer certificate before constructing a pack.
 */
export function assertListResultComplete(result: unknown): asserts result is PmCompleteListResult {
  const certified = certifyCompleteListResult(result);
  if (!isDeepStrictEqual((result as PmCompleteListResult).complete_list, certified.complete_list)) {
    throw new PmCompleteListValidationError([{
      code: "invalid_envelope", message: "Context input requires a matching complete_list certificate from listAllComplete.",
    }]);
  }
}

/** Injectable complete-read boundary; receipt tests derive inputs from real trackers. */
export type PmListAction = typeof listAllComplete;

/**
 * Read all types and lifecycle states, with the item types of the installed
 * packages and without extension side effects, preserving SDK refusals.
 * Outside a running pm there are no installed packages and the read is unchanged.
 */
export async function readPmItems(pmRoot: string, list: PmListAction = (options) => trackerClient(pmRoot).listAllComplete(options)): Promise<PmItem[]> {
  const result = await withPackageTypes(pmRoot, () => list({ includeBody: true }, { pmRoot, noExtensions: true }));
  assertListResultComplete(result);
  return result.items;
}

/** Default token budget allocated per `--max-items` slot when token-budgeted packing runs. */
const TOKENS_PER_ITEM_SLOT = 220;

/**
 * Coerce a {@link PmItem} into the {@link ItemMetadata} shape the SDK relevance
 * engine requires, filling any absent required scalar with a neutral default.
 * Items returned by {@link readPmItems} already carry every required field, so
 * this is idempotent for real packs; it only papers over the optional fields of
 * the loose `PmItem` projection so hand-built test fixtures still rank.
 */
function toItemMetadata(item: PmItem, now: string): ItemMetadata {
  const priority = typeof item.priority === "number" && item.priority >= 0 && item.priority <= 4 ? item.priority : 3;
  // `readPmItems` returns the SDK list engine's full projection, which already
  // satisfies `ItemMetadata`; it flows through the loose `PmItem` interface only
  // so `buildContextPack` can keep accepting hand-built fixtures. This cast
  // restores the precise SDK type for the relevance engine — the required
  // scalars are filled above, and the optional collection fields (dependencies,
  // docs, files, blocked_by) come straight from the real item. PmItem types
  // those as `unknown` (wider than ItemMetadata), so the assertion bridges that
  // widening rather than hiding a real mismatch.
  return {
    ...item,
    id: item.id,
    title: typeof item.title === "string" ? item.title : "",
    description: typeof item.description === "string" ? item.description : "",
    type: typeof item.type === "string" ? item.type : "Task",
    status: typeof item.status === "string" ? item.status : "unknown",
    priority: priority as 0 | 1 | 2 | 3 | 4,
    tags: Array.isArray(item.tags) ? item.tags.map((tag) => String(tag)) : [],
    created_at: normalizeText(item.created_at) || normalizeText(item.updated_at) || now,
    updated_at: normalizeText(item.updated_at) || normalizeText(item.created_at) || now,
  } as ItemMetadata;
}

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
export function rankContextItems(items: readonly PmItem[], options: SdkRankOptions): PmItem[] {
  const report = scoreContextItems(items, options);
  const byId = new Map<string, PmItem>(items.map((item) => [item.id, item]));
  return report.ranked
    .map((ranked) => byId.get(ranked.id))
    .filter((item): item is PmItem => Boolean(item));
}

/**
 * Score items with the SDK relevance model and return the full report.
 *
 * The report's `ranked[].contributions` map each item's score back to the
 * individual signals that produced it — the data behind `pm context-pack
 * --explain`.
 */
export function scoreContextItems(items: readonly PmItem[], options: SdkRankOptions): ContextRelevanceReport<PmItem> {
  const now = options.now;
  const byId = new Map(items.map((item) => [item.id, item]));
  const candidates = buildItemContextRelevanceCandidates(
    items.map((item) => toItemMetadata(item, now)),
    {
      statusRegistry: options.statusRegistry,
      now,
      author: options.author,
      usageAffinity: options.usageAffinity,
    },
  );
  // `defaultScoreContextCandidates` is the deterministic, extension-free core of
  // `scoreContextCandidates`. The command path runs in-process and does not need
  // the governed `context_relevance` service override, so the synchronous default
  // keeps pack generation deterministic and side-effect free.
  return defaultScoreContextCandidates<PmItem>(
    candidates.map((candidate) => ({ id: candidate.id, item: byIdOrFail(byId, candidate.id), signals: candidate.signals })),
  );
}

/** Look up an item by id or throw a descriptive error (keeps callers honest). */
export function byIdOrFail(byId: ReadonlyMap<string, PmItem>, id: string): PmItem {
  const item = byId.get(id);
  if (!item) throw new CommandError(`relevance candidate ${id} not found among items`);
  return item;
}

/**
 * Build a {@link ContextPackOptions.ranker} closure backed by the SDK relevance
 * model. The closure ranks whatever focus subset {@link buildContextPack} hands
 * it after id/status/type/tag filtering, preserving the SDK's weighted order.
 */
export function createSdkRanker(allItems: readonly PmItem[], options: SdkRankOptions): (items: PmItem[]) => PmItem[] {
  return (items: PmItem[]): PmItem[] => {
    if (items.length <= 1) return items;
    return rankContextItems(items, options);
  };
}

/** SDK UTF-8 estimate for one projection level; these are ranking costs, not an output ceiling. */
function estimateTokens(text: string): number {
  return Math.max(1, estimatePmOutputTokens(Buffer.byteLength(text, "utf8")));
}

/**
 * Estimate the identity / summary / full token costs for one item, matching the
 * monotone projection ladder {@link packContextCandidates} upgrades through.
 */
function estimateProjectionCosts(item: PmItem): ContextProjectionCosts {
  const identity = estimateTokens(`${item.id} ${normalizeText(item.title)}`);
  const meta = `${itemType(item)} ${itemStatus(item)} ${typeof item.priority === "number" ? item.priority : ""} ${(normalizeTags(item.tags)).join(" ")}`;
  const summary = identity + estimateTokens(meta);
  const body = normalizeText(item.body) || normalizeText(item.description);
  const full = summary + (body ? estimateTokens(body) : 0);
  return { identity, summary, full };
}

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
export function createSdkPacker(
  rankedFocus: readonly PmItem[],
  rankedNeighbors: readonly PmItem[],
): (focus: PmItem[], neighbors: PmItem[], maxItems: number) => { focus: PmItem[]; neighbors: PmItem[] } {
  const neighborRank = new Map<string, number>(rankedNeighbors.map((item, index) => [item.id, rankedFocus.length + index + 1]));
  return (focus: PmItem[], neighbors: PmItem[], maxItems: number): { focus: PmItem[]; neighbors: PmItem[] } => {
    if (!(maxItems > 0)) return { focus, neighbors };
    const tokenBudget = maxItems * TOKENS_PER_ITEM_SLOT;
    const candidates: ContextPackingCandidate<PmItem>[] = [
      ...focus.map((item, index) => ({
        id: item.id,
        item,
        rank: index + 1,
        score: 1 / (index + 1),
        token_costs: estimateProjectionCosts(item),
        required: true,
      })),
      ...neighbors.map((item) => ({
        id: item.id,
        item,
        rank: neighborRank.get(item.id) ?? focus.length + 1,
        score: 1 / (neighborRank.get(item.id) ?? focus.length + 1),
        token_costs: estimateProjectionCosts(item),
      })),
    ];
    const packed = packContextCandidates(candidates, { tokenBudget, profile: "context" });
    const included = new Set(packed.included.map((candidate) => candidate.id));
    const packedFocus = focus.filter((item) => included.has(item.id)).slice(0, maxItems);
    const remainingSlots = Math.max(0, maxItems - packedFocus.length);
    return {
      focus: packedFocus,
      neighbors: neighbors.filter((item) => included.has(item.id)).slice(0, remainingSlots),
    };
  };
}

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
export function buildContextExplain(items: readonly PmItem[], options: SdkRankOptions): ContextExplainReport {
  const report = scoreContextItems(items, options);
  return {
    generatedAt: options.now,
    model: report.model,
    ranking_scope: "emitted_pack",
    available_signals: report.available_signals,
    entries: report.ranked.map((ranked) => ({
      id: ranked.id,
      rank: ranked.rank,
      score: ranked.score,
      contributions: ranked.contributions,
    })),
  };
}

/**
 * Render a {@link ContextExplainReport} as an agent-readable Markdown brief.
 *
 * Each focus item is listed with its relevance rank, normalized score, and the
 * per-signal contributions that produced it (sorted most-contributing first), so
 * an agent can judge whether the pack is trustworthy before acting on it.
 */
export function renderContextExplain(report: ContextExplainReport, options: { compress?: boolean } = {}): string {
  const lines: string[] = [
    "# pm context explain",
    "",
    `Generated: ${report.generatedAt}`,
    `Model: ${report.model}`,
    "Ranking scope: emitted pack (not workspace-wide)",
    `Signals: ${report.available_signals.join(", ")}`,
    "",
    "## Relevance",
    "",
  ];
  if (report.entries.length === 0) {
    lines.push("_No focus items to explain._", "");
  } else {
    for (const entry of report.entries) {
      const contributions = Object.entries(entry.contributions)
        .sort((a, b) => b[1] - a[1])
        .map(([signal, value]) => `${signal}=${value.toFixed(3)}`)
        .join(", ");
      lines.push(`- **${entry.id}** rank ${entry.rank} score ${entry.score.toFixed(3)} — ${contributions}`);
      if (entry.matched_files) lines.push(`  - matched_files: ${entry.matched_files.map(markdownEscape).join(", ")}`);
    }
    lines.push("");
  }
  lines.push(...renderFileFocus(report));
  let output = `${lines.join("\n")}\n`;
  if (options.compress) {
    output = `${output.split("\n").filter((line) => line.trim() !== "").join("\n")}\n`;
  }
  return output;
}

/**
 * Resolve the SDK relevance rank options for one command invocation.
 *
 * Builds the workspace lifecycle status registry from pm settings (falling
 * back to the built-in registry when the tracker has no settings file), pins a
 * stable clock, and — when an author is resolvable — pulls decayed
 * served-then-used affinity from the SDK context-usage store so the relevance
 * model's `usage_affinity` signal reflects real agent feedback.
 */
async function resolveSdkRankOptions(ctx: CommandHandlerContext): Promise<SdkRankOptions> {
  const now = new Date().toISOString();
  // `readSettings` is hermetically non-throwing: `core/store/settings.js`'s
  // `readSettingsWithMetadata` wraps every failure mode (missing, corrupt, or
  // unreadable `settings.json`; invalid schema; merge/cache-write error) into a
  // built-in fallback `PmSettings`, and on-read hook errors are swallowed into
  // warnings by `executeRegisteredHooks`. `resolveRuntimeStatusRegistry` thus
  // always receives a valid fallback schema. Verified empirically against empty,
  // read-only, file-typed, and corrupt settings roots, so no try/catch is needed.
  // `ctx.options` and `ctx.global` are non-optional on `CommandHandlerContext`
  // (core/extensions/extension-types.d.ts), so the host always supplies them.
  const settings = await readSettings(ctx.pm_root);
  const statusRegistry = resolveRuntimeStatusRegistry(settings.schema);
  const author = invocationAuthor(ctx, settings);
  let usageAffinity: Readonly<Record<string, number>> | undefined;
  if (author) {
    try {
      const affinity = await readContextUsageAffinity({ pmRoot: ctx.pm_root, author });
      usageAffinity = affinity.affinity;
    } catch {
      // No ledger yet, or unreadable; ranking proceeds without usage affinity.
      usageAffinity = undefined;
    }
  }
  return { statusRegistry, now, author, usageAffinity };
}

/**
 * Resolve the author as the pm commands do: the option, then the environment, then the default of the project. Without the
 * last step a claim made by `pm claim` belongs to an author that `context-resume` does not look for.
 */
function invocationAuthor(ctx: CommandHandlerContext, settings: Awaited<ReturnType<typeof readSettings>>): string | undefined {
  return stringOption(ctx.options, "author") ?? ctx.global.author ?? readAuthorEnvironment() ?? (settings.author_default || undefined);
}

/**
 * Record a context-serving event to pm's own context-usage ledger.
 *
 * This closes the feedback loop: every emitted focus and neighborhood item
 * becomes an included `serve` row in the same `runtime/context-usage.jsonl`
 * pm's `usage_affinity` signal reads, so a later
 * `pm context-usage --author <agent>` can report whether the served context was
 * actually touched. Skipped silently when no author is resolvable, since the
 * ledger is per-author.
 */
async function recordPackServing(ctx: CommandHandlerContext, focus: readonly PmItem[], neighbors: readonly PmItem[]): Promise<void> {
  const author = invocationAuthor(ctx, await readSettings(ctx.pm_root));
  if (!author) return;
  const rows: ContextUsageServingRow[] = [
    ...focus.map((item, index) => ({ id: item.id, rank: index + 1, included: true })),
    ...neighbors.map((item, index) => ({ id: item.id, rank: focus.length + index + 1, included: true })),
  ];
  if (rows.length === 0) return;
  try {
    await recordContextUsageServing({
      pmRoot: ctx.pm_root,
      author,
      surface: "context",
      profile: "context",
      rows,
    });
  } catch {
    // Recording is best-effort: a ledger write failure must not break a pack.
  }
}

/**
 * Measure the rendered subset on both serving paths. A failed runtime write is
 * disclosed in the output rather than inventing a receipt or blocking context.
 */
async function measureContextOutput(ctx: CommandHandlerContext, pack: ContextPack, output: string, format: string, command: string, compress: boolean, outputPath?: string): Promise<string> {
  try {
    const measured = await serveContextReceipt(ctx.pm_root, output, format === "json" ? "json" : "text", {
      item_ids: [...pack.items, ...pack.neighbors].map((item) => item.id),
      files: pack.links.filter((link) => link.kind === "file"),
    }, {
      session: stringOption(ctx.options, "session") ?? process.env.PM_CONTEXT_SESSION,
      author: invocationAuthor(ctx, await readSettings(ctx.pm_root)) ?? "anonymous",
      command,
    }, outputPath);
    const visible = new Set(measured.receipt.facts.flatMap((fact) => fact.item_ids));
    await recordPackServing(ctx, pack.items.filter((item) => visible.has(item.id)), pack.neighbors.filter((item) => visible.has(item.id)));
    return measured.output;
  } catch {
    let fallback: string;
    if (format === "json") {
      const payload = JSON.parse(output) as Record<string, unknown>;
      payload.context_receipt_error = "Runtime receipt unavailable; usage cannot be measured for this bundle";
      fallback = `${JSON.stringify(payload, null, compress ? 0 : 2)}\n`;
    } else {
      fallback = `${output}\nContext receipt unavailable; usage cannot be measured for this bundle.\n`;
    }
    if (outputPath) writeFileSync(outputPath, fallback, "utf8");
    return fallback;
  }
}

/** Return fresh structured examples for SDK/JSON/TOON callers and host help registration. */
export function commandExamples(): Record<"context-pack" | "context-handoff" | "context-usage", SuggestedCommand[]> {
  return {
    "context-pack": [
      buildSuggestedCommand(["pm", "context-pack", "--id", "pm-1234", "--include-body", "--output", "context.md"]),
      buildSuggestedCommand(["pm", "context-pack", "--id", "pm-1234", "--format", "agent"]),
      buildSuggestedCommand(["pm", "context-pack", "--ids", "pm-1234,pm-5678", "--state", "blocked", "--format", "compact"]),
      buildSuggestedCommand(["pm", "context-pack", "--id", "pm-1234", "--format", "compact", "--recent", "8"]),
      buildSuggestedCommand(["pm", "context-pack", "--status", "in_progress", "--tag", "release", "--format", "json"]),
      buildSuggestedCommand(["pm", "context-pack", "--id", "pm-1234", "--compress", "--format", "json"]),
      buildSuggestedCommand(["pm", "context-pack", "--id", "pm-1234", "--format", "agent", "--include-deps", "--section", "focus", "--section", "blockers"]),
      buildSuggestedCommand(["pm", "context-pack", "--id", "pm-1234", "--max-items", "10"]),
      buildSuggestedCommand(["pm", "context-pack", "--status", "in_progress", "--explain"]),
    ],
    "context-handoff": [
      buildSuggestedCommand(["pm", "context-handoff", "--id", "pm-1234"]),
      buildSuggestedCommand(["pm", "context-handoff", "--ids", "pm-1234,pm-5678", "--state", "blocked"]),
      buildSuggestedCommand(["pm", "context-handoff", "--status", "blocked", "--recent", "8"]),
      buildSuggestedCommand(["pm", "context-handoff", "--tag", "release", "--without-neighborhood"]),
      buildSuggestedCommand(["pm", "context-handoff", "--id", "pm-1234", "--format", "json"]),
      buildSuggestedCommand(["pm", "context-handoff", "--id", "pm-1234", "--compress", "--include-deps"]),
    ],
    "context-usage": [
      buildSuggestedCommand(["pm", "context-usage"]),
      buildSuggestedCommand(["pm", "context-usage", "--format", "json"]),
      buildSuggestedCommand(["pm", "context-usage", "--surface", "next", "--since", "7d"]),
      buildSuggestedCommand(["pm", "context-usage", "--by", "agent-a", "--limit", "50"]),
    ],
  };
}

/** Register commands with structured help and argv-first refresh suggestions. */
function setupCommands(api: ExtensionApi): void {
  api.registerCommand({
    name: "context-resume",
    description: "Show verified net item changes since an author's latest recorded claim.",
    intent: "Resume one previously claimed item with bounded context.",
    arguments: [{ name: "id", description: "Previously claimed item id", required: true }],
    flags: [
      { long: "--claim-author", value_name: "id", description: "Recorded claim author (defaults to the invocation author)", value_type: "string" },
      { long: "--for", value_name: "intent", description: "Projection intent (resume)", value_type: "string" },
      { long: "--token-budget", value_name: "n", description: "Complete output token estimate ceiling (default 1600)", value_type: "number", value_validation: "strict" },
    ],
    async run(ctx) {
      return renderedCommandResult((await buildClaimResume({
        id: ctx.args[0]!,
        author: (ctx.options.claimAuthor as string | undefined) ?? invocationAuthor(ctx, await readSettings(ctx.pm_root)) ?? "",
        intent: ctx.options.for as string | undefined,
        tokenBudget: ctx.options.tokenBudget as number | undefined,
        format: ctx.global.json ? "json" : "toon",
      }, ctx.pm_root)).text);
    },
  });
  api.registerCommand({
    name: "context-phase",
    description: "Preserve mandatory task-phase fields or refuse; explain changes and reuse SDK session facts.",
    flags: [
      { long: "--packet", value_name: "file", description: "JSON request with four phase contracts and selected item ids", type: "string" },
      { long: "--phase", value_name: "phase", description: "Override phase: investigation, implementation, review or handoff", type: "string" },
      { long: "--previous-phase", value_name: "phase", description: "Compare requirements against this phase in the same contract", type: "string" },
      { long: "--include-fields", value_name: "fields", description: "Restore comma-separated optional top-level fields", type: "string" },
      { long: "--byte-budget", value_name: "n", description: "Complete transport byte ceiling, 512-262144 (default 16000)", type: "string" },
      protocolFormatFlag(),
    ],
    async run(ctx: CommandHandlerContext) {
      const path = stringOption(ctx.options, "packet");
      if (!path || ctx.args.length) throw new PhaseContextError("INVALID_REQUEST", "Supply --packet JSON without positional arguments.");
      const input = readPhaseContextJson(path);
      if (input === null || typeof input !== "object" || Array.isArray(input)) throw new PhaseContextError("INVALID_REQUEST", "Supply a JSON object with phase, contracts and items.");
      const overrides: Record<string, unknown> = {};
      for (const [option, key] of [["phase", "phase"], ["previousPhase", "previous_phase"], ["format", "format"]]) {
        const value = ctx.options[option];
        if (value !== undefined) overrides[key] = value;
      }
      // GH-1665 canonicalizes string flags but preserves explicit null for shared validation.
      const fields = ctx.options.includeFields;
      if (fields !== undefined) overrides.include_fields = typeof fields === "string" ? fields.split(",") : fields;
      const budget = ctx.options.byteBudget;
      if (budget !== undefined) overrides.byte_budget = typeof budget === "string" && budget.trim() ? Number(budget) : budget;
      if (ctx.global.json && overrides.format === undefined) overrides.format = "json";
      return renderedCommandResult(encodePhaseContext(await buildPhaseContext({ ...input, ...overrides } as unknown as PhaseContextRequest, ctx.pm_root)));
    },
  });
  const contextPackDefaultLimit = 25;
  const contextHandoffDefaultLimit = 12;
  const defaultRecentLimit = 5;
  api.registerCommand({
    name: "context-pack",
    description: "Generate a durable pm context pack for handoffs and reviews.",
    intent: "turn selected pm work into portable context",
    examples: commandExamples()["context-pack"].map((example) => example.command),
    arguments: [{ name: "base", required: false, description: "Git base for --changed (defaults to origin/HEAD, then main)" }],
    flags: [
      { long: "--changed", description: "Focus linked files changed from an optional Git base, including working changes", type: "boolean" },
      { long: "--files", value_name: "path", description: "Explicit repository-relative file path (repeatable)", type: "string", repeatable: true },
      ...contextSelectionFlags(),
      { long: "--limit", value_name: "n", description: "Maximum focus item count (default: 25)", type: "string" },
      { long: "--format", value_name: "format", description: "Output format: markdown, json, agent, or compact", type: "string" },
      { long: "--recent", value_name: "n", description: "Recent activity items in agent/compact output (default: 5)", type: "string" },
      { long: "--output", value_name: "file", description: "Write context pack to a file", type: "string" },
      ...contextNeighborhoodFlags(),
      { long: "--include-deps", description: "Include per-item dependency info in the context pack", type: "boolean" },
      { long: "--max-items", value_name: "n", description: "Maximum total items (focus + neighbors) in the pack", type: "string" },
      { long: "--section", value_name: "section", description: "Include sections (repeatable). Markdown: summary, focus, neighborhood, neighbors, links, deps. Agent/compact: focus, blockers, next-actions, recent, links, deps, refresh", type: "string", repeatable: true },
      { long: "--explain", description: "Explain emitted items with ranks/scores relative to the packed subset instead of emitting a pack", type: "boolean" },
    ],
    async run(ctx: CommandHandlerContext) {
      const options = ctx.options as Record<string, unknown>;
      const requestedFormat = (stringOption(options, "format") ?? "markdown").toLowerCase();
      const format = requestedFormat === "compact" ? "agent" : requestedFormat;
      if (format !== "markdown" && format !== "json" && format !== "agent") {
        throw new CommandError("--format must be markdown, json, agent, or compact", EXIT_CODE.USAGE);
      }
      const selection = resolveSelectionOptions(options);
      const fileFocus = resolveFileFocus(options, ctx.args, ctx.repo_root ?? ctx.source_workspace_root ?? process.cwd(), ctx.pm_root, process.cwd());
      const limit = intOption(options, "limit", contextPackDefaultLimit);
      const { includeBody, includeClosed, neighborhood, neighborhoodDepth, recentLimit, compress, includeDeps, maxItems } = contextPackControls(options, defaultRecentLimit);
      const explain = boolOption(options, "explain");
      const sections = validateSections(format, [...asArray(options.section), ...asArray(options.sections)]);
      const items = fileFocus ? await readFileFocusItems(ctx.pm_root) : await readPmItems(ctx.pm_root);
      const rankOptions = await resolveSdkRankOptions(ctx);
      const ranking = contextRanking(items, rankOptions, maxItems);
      const { relationshipRegistry } = ranking;
      const pack = buildContextPack(items, {
        fileFocus,
        ...packSelection(selection),
        limit,
        includeBody,
        includeClosed,
        neighborhood,
        neighborhoodDepth,
        includeDeps,
        maxItems,
        ...ranking,
      });
      if (explain) {
        const explainReport = buildContextExplain([...pack.items, ...pack.neighbors], rankOptions);
        if (fileFocus) {
          explainReport.entries = [...pack.items, ...pack.neighbors].map((item, index) => ({
            id: item.id, rank: index + 1, score: item.matched_files?.length ?? 0,
            contributions: { file_overlap: item.matched_files?.length ?? 0 },
            ...(item.matched_files ? { matched_files: item.matched_files } : {}),
          }));
          explainReport.available_signals = ["file_overlap", "status", "priority"];
          explainReport.unlinked_changed_files = pack.unlinked_changed_files;
          explainReport.link_command = fileLinkCommand();
          explainReport.model = "file_overlap_status_priority";
        }
        const output = format === "json"
          ? `${JSON.stringify(explainReport, null, compress ? 0 : 2)}\n`
          : renderContextExplain(explainReport, { compress });
        const outputPath = stringOption(options, "output");
        if (outputPath) {
          writeFileSync(outputPath, output, "utf-8");
          return { ok: true, format: format === "json" ? "json" : "markdown", explained: explainReport.entries.length };
        }
        return renderedCommandResult(output);
      }
      const suggestedArgv = buildSuggestedAgentCommandArgv({
        commandName: "context-pack",
        selection,
        limit,
        defaultLimit: contextPackDefaultLimit,
        recentLimit,
        defaultRecentLimit,
        includeBody,
        includeClosed,
        neighborhood,
        neighborhoodDepth,
        includeFormatFlag: true,
        json: format === "json",
        compress,
        includeDeps,
        maxItems,
        sections: sections.length > 0 ? sections : undefined,
      });
      if (fileFocus) {
        suggestedArgv.push(...fileFocus.refresh_argv!);
        if (selection.ids.length > 0) {
          if (selection.status) suggestedArgv.push("--status", selection.status);
          if (selection.type) suggestedArgv.push("--type", selection.type);
          if (selection.tag) suggestedArgv.push("--tag", selection.tag);
        }
      }
      pack.refresh_command = buildSuggestedCommand(suggestedArgv);
      const renderOpts = { recentLimit, suggestedArgv, compress, relationshipRegistry, statusRegistry: rankOptions.statusRegistry, sections: sections.length > 0 ? sections : undefined };
      let output = format === "json"
        ? `${JSON.stringify(pack, null, compress ? 0 : 2)}\n`
        : format === "agent"
          ? renderAgentHandoff(pack, renderOpts)
          : renderMarkdown(pack, renderOpts);
      const outputPath = stringOption(options, "output");
      if (fileFocus) {
        if (outputPath) writeFileSync(outputPath, output, "utf8");
      } else {
        output = await measureContextOutput(ctx, pack, output, format, "context-pack", compress, outputPath);
      }
      if (outputPath) {
        const reportedFormat = requestedFormat === "compact" ? "compact" : format;
        return format === "json" ? JSON.parse(output) as unknown : { ok: true, format: reportedFormat, selected: pack.summary.selectedItems, neighbors: pack.summary.neighborItems };
      }
      return renderedCommandResult(output);
    },
  });

  api.registerCommand({
    name: "context-reduce",
    description: "Omit declared answer-invariant evidence with exhaustive finite-domain proofs.",
    flags: [
      { long: "--packet", value_name: "file", description: "JSON finite decision table and source fragment dependencies", type: "string" },
      checkPacketFlag("Revalidate saved JSON output against current source revisions"),
      { long: "--representation", value_name: "mode", description: "reduced (default) or full for measured comparison", type: "string" },
      protocolFormatFlag(),
    ],
    async run(ctx: CommandHandlerContext) {
      const { path, check, declaredFormat: declared, format } = checkedPacketOptions(ctx);
      const mode = stringOption(ctx.options, "representation");
      if (!path || ctx.args.length || (ctx.options.check !== undefined && !check) || (ctx.options.format !== undefined && !declared) || (ctx.options.representation !== undefined && !mode) || (format !== "json" && format !== "toon") || (mode !== undefined && mode !== "full" && mode !== "reduced") || (check && mode)) throw new AnswerReductionError("INVALID_ARGUMENT", "Supply --packet JSON, --format json|toon and either --representation full|reduced or a nonblank --check JSON path, without positional arguments.");
      const input = readAnswerReductionJson(path) as AnswerReductionRequest;
      const read = createSharedEvidenceReader(ctx.pm_root);
      const packet = check ? await validateAnswerReduction(readAnswerReductionJson(check), input, read) : await reduceAnswerContext(input, read, mode);
      return renderedCommandResult(encodeAnswerReduction(packet, format));
    },
  });

  api.registerCommand({
    name: "context-next-evidence",
    description: "Plan the cheapest declared reads covering explicitly missing evidence; execute nothing.",
    flags: [
      { long: "--packet", value_name: "file", description: "JSON missing criteria, revision contracts and available read estimates", type: "string" },
      checkPacketFlag("Validate a saved JSON plan against the current packet"),
      protocolFormatFlag(),
    ],
    async run(ctx: CommandHandlerContext) {
      const { path, check, declaredFormat, format } = checkedPacketOptions(ctx);
      if (!path || (ctx.options.check !== undefined && !check) || (ctx.options.format !== undefined && !declaredFormat) || (format !== "json" && format !== "toon") || ctx.args.length) throw new NextEvidenceError("INVALID_ARGUMENT", "Supply --packet JSON, a nonblank --check path when checking, and --format json or toon, without positional arguments.");
      const packet = readNextEvidenceJson(path);
      const plan = check ? validateNextEvidencePlan(readNextEvidenceJson(check), packet) : planNextEvidence(packet);
      return renderedCommandResult(encodeNextEvidencePlan(plan, format));
    },
  });

  api.registerCommand({
    name: "context-evidence-shared",
    description: "Pack revision-bound evidence once with every criterion and item citation retained.",
    flags: [
      { long: "--packet", value_name: "file", description: "JSON criteria and optional byte_budget, format and representation", type: "string" },
      { long: "--format", value_name: "format", description: "toon or json; overrides the request transport", type: "string" },
    ],
    async run(ctx: CommandHandlerContext) {
      const path = stringOption(ctx.options, "packet");
      if (!path || ctx.args.length) throw new SharedEvidenceError("INVALID_REQUEST", "Supply --packet JSON without positional arguments; put format, byte_budget and representation in the request.");
      const input = readFreshnessJson(path);
      if (input === null || typeof input !== "object" || Array.isArray(input)) throw new SharedEvidenceError("INVALID_REQUEST", "Supply a JSON object with criteria and optional transport controls.");
      const declared = ctx.options.format;
      const overrides = declared !== undefined ? { format: declared } : ctx.global.json ? { format: "json" } : {};
      const request = { ...input, ...overrides } as SharedEvidenceRequest;
      const pack = await packSharedEvidence(request, createSharedEvidenceReader(ctx.pm_root));
      return renderedCommandResult(encodeSharedEvidence(pack, request.format ?? "toon"));
    },
  });

  api.registerCommand({
    name: "context-evidence",
    description: "Pack explicit criterion evidence with exact coverage lost at a byte budget.",
    flags: [
      { long: "--packet", value_name: "file", description: "JSON acceptance criteria and tracker field bindings", type: "string" },
      protocolFormatFlag(),
      protocolByteBudgetFlag(),
    ],
    async run(ctx: CommandHandlerContext) {
      const { path, format } = evidenceCommandInput(ctx, EvidencePackingError);
      const pack = await packCriterionEvidence(readEvidencePacket(path), createFreshnessReader(ctx.pm_root, "."), {
        format, byteBudget: Number(stringOption(ctx.options, "byte-budget", "byteBudget") ?? "4000"),
      });
      return renderedCommandResult(encodeEvidencePack(pack, format));
    },
  });

  api.registerCommand({
    name: "context-witnesses",
    description: "Find the smallest cited contradiction among declared packet assertions without editing sources.",
    flags: [
      { long: "--packet", value_name: "file", description: "JSON packet of cited co-current claims", type: "string" },
      protocolFormatFlag(),
      protocolByteBudgetFlag(),
    ],
    async run(ctx: CommandHandlerContext) {
      const { path, format } = evidenceCommandInput(ctx, WitnessError);
      const budget = Number(stringOption(ctx.options, "byte-budget", "byteBudget") ?? "4000");
      const report = checkContextWitnesses(readWitnessPacket(path));
      return renderedCommandResult(encodeWitnessReport(report, format, budget));
    },
  });

  for (const action of ["record", "resume"] as const) {
    api.registerCommand({
      name: `context-freshness ${action}`,
      description: action === "record" ? "Record source digests behind declared packet assumptions." : "Return only assumptions invalidated by later source changes.",
      flags: [
        { long: "--packet", value_name: "file", description: "JSON packet with section content and source dependencies", type: "string" },
        { long: "--manifest", value_name: "file", description: "Original JSON digest manifest (resume only)", type: "string" },
        { long: "--evidence-root", value_name: "directory", description: "Root for relative evidence files (default: source workspace)", type: "string" },
        { long: "--format", value_name: "format", description: "Record: json; resume: toon (default) or json", type: "string" },
        { long: "--byte-budget", value_name: "n", description: "Output UTF-8 byte ceiling (default: record 262144; resume 4000)", type: "string" },
      ],
      async run(ctx: CommandHandlerContext) {
        const path = stringOption(ctx.options, "packet");
        const manifestPath = stringOption(ctx.options, "manifest");
        const format = stringOption(ctx.options, "format") ?? (ctx.global.json || action === "record" ? "json" : "toon");
        if (!path || (action === "resume" ? !manifestPath : Boolean(manifestPath)) || (format !== "json" && format !== "toon") || (action === "record" && format !== "json")) {
          throw new FreshnessError("INVALID_ARGUMENT", "Supply --packet JSON; resume also requires --manifest JSON. Record uses json; resume accepts --format json or toon.");
        }
        const budget = Number(stringOption(ctx.options, "byte-budget", "byteBudget") ?? (action === "record" ? "262144" : "4000"));
        if (!Number.isSafeInteger(budget) || budget < 512) throw new FreshnessError("INVALID_ARGUMENT", "Use an integer --byte-budget of at least 512.");
        const packet = parseFreshnessPacket(readFreshnessJson(path));
        const read = createFreshnessReader(ctx.pm_root, stringOption(ctx.options, "evidence-root", "evidenceRoot") ?? ctx.source_workspace_root ?? ctx.repo_root ?? process.cwd());
        if (action === "record") return renderedCommandResult(encodeFreshness(await recordFreshness(packet, read), "json", Math.min(budget, 262144)));
        const report = await resumeFreshness(packet, readFreshnessJson(manifestPath!) as FreshnessManifest, read);
        const output = encodeFreshness(report, format, budget);
        if (report.code === "SOURCE_UNAVAILABLE") process.exitCode = EXIT_CODE.USAGE;
        return renderedCommandResult(output);
      },
    });
  }

  api.registerCommand({
    name: "context-pack since",
    description: "Resume with ranked changes, substantive excerpts, claims and an opaque cursor.",
    flags: [
      { long: "--cursor", value_name: "token", description: "Resume a retained delta checkpoint", type: "string" },
      { long: "--from", value_name: "timestamp", description: "Start from an inclusive ISO timestamp", type: "string" },
      { long: "--token-budget", value_name: "n", description: "Complete JSON byte-token upper bound (default: 4000)", type: "string" },
    ],
    async run(ctx: CommandHandlerContext) {
      const settings = await readSettings(ctx.pm_root);
      const registry = resolveRuntimeStatusRegistry(settings.schema);
      const pack = await buildSincePack(ctx.pm_root, await readPmItems(ctx.pm_root), new Set(registry.terminal_statuses), {
        cursor: stringOption(ctx.options, "cursor"),
        from: stringOption(ctx.options, "from"),
        author: invocationAuthor(ctx, settings) ?? "",
        tokenBudget: Number(stringOption(ctx.options, "token-budget", "tokenBudget") ?? "4000"),
      });
      return renderedCommandResult(encodeSincePack(pack));
    },
  });
  api.registerCommand({
    name: "context-handoff",
    description: "Generate an agent-ready handoff with concise defaults.",
    intent: "produce compact, actionable handoff context for another agent",
    examples: commandExamples()["context-handoff"].map((example) => example.command),
    flags: [
      ...contextSelectionFlags(),
      { long: "--limit", value_name: "n", description: `Maximum focus item count (default: ${contextHandoffDefaultLimit})`, type: "string" },
      { long: "--format", value_name: "format", description: "Output format: agent, json, or compact (default: agent)", type: "string" },
      { long: "--recent", value_name: "n", description: `Recent activity items (default: ${defaultRecentLimit})`, type: "string" },
      { long: "--output", value_name: "file", description: "Write handoff output to a file", type: "string" },
      ...contextNeighborhoodFlags(),
      { long: "--include-deps", description: "Include per-item dependency info in the handoff", type: "boolean" },
      { long: "--max-items", value_name: "n", description: "Maximum total items (focus + neighbors) in the handoff", type: "string" },
      { long: "--section", value_name: "section", description: "Include only specific sections (repeatable): focus, blockers, next-actions, recent, links, deps, refresh", type: "string", repeatable: true },
    ],
    async run(ctx: CommandHandlerContext) {
      const options = ctx.options as Record<string, unknown>;
      const requestedFormat = (stringOption(options, "format") ?? "agent").toLowerCase();
      const format = requestedFormat === "compact" ? "agent" : requestedFormat;
      if (format !== "agent" && format !== "json") {
        throw new CommandError("--format must be agent, json, or compact", EXIT_CODE.USAGE);
      }
      const selection = resolveSelectionOptions(options, { fallbackStatus: "in_progress" });
      const limit = intOption(options, "limit", contextHandoffDefaultLimit);
      const { includeBody, includeClosed, neighborhood, neighborhoodDepth, recentLimit, compress, includeDeps, maxItems } = contextPackControls(options, defaultRecentLimit);
      const sections = validateSections(format, [...asArray(options.section), ...asArray(options.sections)]);
      const items = await readPmItems(ctx.pm_root);
      const rankOptions = await resolveSdkRankOptions(ctx);
      const ranking = contextRanking(items, rankOptions, maxItems);
      const { relationshipRegistry } = ranking;
      const pack = buildContextPack(items, {
        ...packSelection(selection),
        limit,
        includeBody,
        includeClosed,
        neighborhood,
        neighborhoodDepth,
        includeDeps,
        maxItems,
        ...ranking,
      });
      const suggestedArgv = buildSuggestedAgentCommandArgv({
        commandName: "context-handoff",
        json: format === "json",
        selection,
        limit,
        defaultLimit: contextHandoffDefaultLimit,
        recentLimit,
        defaultRecentLimit,
        includeBody,
        includeClosed,
        neighborhood,
        neighborhoodDepth,
        compress,
        includeDeps,
        maxItems,
        sections: sections.length > 0 ? sections : undefined,
      });
      pack.refresh_command = buildSuggestedCommand(suggestedArgv);
      const renderOpts = { recentLimit, suggestedArgv, compress, relationshipRegistry, statusRegistry: rankOptions.statusRegistry, sections: sections.length > 0 ? sections : undefined };
      const handoff = buildAgentHandoff(pack, renderOpts);
      let output = format === "json"
        ? `${JSON.stringify(handoff, null, compress ? 0 : 2)}\n`
        : renderAgentHandoff(pack, renderOpts);
      const outputPath = stringOption(options, "output");
      output = await measureContextOutput(ctx, pack, output, format, "context-handoff", compress, outputPath);
      if (outputPath) {
        return {
          ok: true,
          format: format === "json" ? "json" : "agent",
          selected: pack.summary.selectedItems,
          neighbors: pack.summary.neighborItems,
          defaultedStatus: selection.inferredStatus ? selection.status : undefined,
        };
      }
      return renderedCommandResult(output);
    },
  });

  api.registerCommand({
    name: "context-usage",
    description: "Report which items pm context/next served and which of those were actually touched.",
    intent: "measure whether served context is being used",
    examples: commandExamples()["context-usage"].map((example) => example.command),
    flags: [
      { long: "--session", value_name: "id", description: "Filter bundle receipts to a session", type: "string" },
      { long: "--receipt", value_name: "id", description: "Filter or report usage against one bundle receipt", type: "string" },
      { long: "--cite", value_name: "ids", description: "Used fact or section ids (repeatable/comma-separated; requires --receipt)", type: "string", repeatable: true },
      { long: "--touch", value_name: "ids", description: "Item ids touched in later mutations (repeatable/comma-separated; requires --receipt)", type: "string", repeatable: true },
      { long: "--edited-file", value_name: "paths", description: "Repository-relative edited files (repeatable/comma-separated; requires --receipt)", type: "string", repeatable: true },
      { long: "--by", value_name: "author", description: "Restrict to one recording author", type: "string" },
      { long: "--surface", value_name: "surface", description: "Restrict serve events to one surface: context or next", type: "string" },
      { long: "--since", value_name: "when", description: "Drop events at or before this point (ISO timestamp, or a day offset such as 7d)", type: "string" },
      { long: "--limit", value_name: "n", description: `Maximum per-item rows (default: ${DEFAULT_REPORT_LIMIT})`, type: "string" },
      { long: "--format", value_name: "format", description: "Output format: markdown or json (default: markdown)", type: "string" },
    ],
    async run(ctx: CommandHandlerContext) {
      const options = ctx.options;
      const requestedFormat = stringOption(options, "format")?.toLowerCase();
      if (requestedFormat && requestedFormat !== "markdown" && requestedFormat !== "json") {
        throw new CommandError("--format must be markdown or json", EXIT_CODE.USAGE);
      }
      const surface = stringOption(options, "surface")?.toLowerCase();
      if (surface && surface !== "context" && surface !== "next") {
        throw new CommandError("--surface must be context or next", EXIT_CODE.USAGE);
      }
      const rawSince = stringOption(options, "since");
      const since = rawSince === undefined ? undefined : resolveSince(rawSince);
      if (rawSince !== undefined && since === null) {
        throw new CommandError(`--since '${rawSince}' is not an ISO timestamp or a day offset such as 7d`, EXIT_CODE.USAGE);
      }
      // This is a *filter* over recorded ledger events ("whose usage to report"),
      // which is a different concept from pm's host-owned global `--author`
      // ("override mutation author for this invocation"). Reusing the global
      // would silently narrow every report to the invoking agent, so this keeps
      // a distinct `--by`.
      const author = stringOption(options, "by");
      const session = stringOption(options, "session") ?? process.env.PM_CONTEXT_SESSION;
      const receiptId = stringOption(options, "receipt");
      const citations = asArray(options.cite);
      const touchedItems = asArray(options.touch);
      const editedFiles = asArray(options["edited-file"] ?? options.editedFile);
      if (citations.length + touchedItems.length + editedFiles.length > 0) {
        if (!receiptId) throw new CommandError("Usage evidence requires --receipt", EXIT_CODE.USAGE);
        try {
          await recordReceiptUsage(ctx.pm_root, { receipt_id: receiptId, session, citations, touched_items: touchedItems, edited_files: editedFiles });
        } catch (error) {
          // The owned receipt store and native lock/filesystem APIs throw Error objects.
          throw new CommandError((error as Error).message, EXIT_CODE.USAGE);
        }
      }
      const bundles = reportContextReceipts(ctx.pm_root, { session, author, since: since ?? undefined,
        receipt_id: receiptId, limit: intOption(options, "limit", DEFAULT_REPORT_LIMIT) });
      const report = reportContextUsage(ctx.pm_root, {
        author,
        surface,
        since: since ?? undefined,
        limit: intOption(options, "limit", DEFAULT_REPORT_LIMIT),
      });
      // When an author is selected, fold in pm's own decayed served-then-touched
      // affinity from the SDK context-usage store. This is the same `usage_affinity`
      // signal the relevance model consumes, surfaced directly so an agent can see
      // which items its prior touches reinforced — without this module re-implementing
      // pm's decay model. The event-based waste/misses/conversion report stays because
      // the SDK does not expose the raw ledger event stream (see SDK_PROBLEMS).
      let affinity: { affinity: Record<string, number>; positive_judgments: number; serving_events: number } | undefined;
      if (author) {
        try {
          affinity = await readContextUsageAffinity({ pmRoot: ctx.pm_root, author });
        } catch {
          affinity = undefined;
        }
      }
      const reportWithAffinity = { ...report, bundles, ...(affinity ? { affinity } : {}) };
      // pm's global --json owns that flag name, so a command-level alias would be
      // silently shadowed and never populate ctx.options. Read the global instead,
      // so `pm context-usage --json` returns the raw report as an agent expects.
      const wantsJson = requestedFormat === "json" || ctx.global?.json === true;
      return renderedCommandResult(
        wantsJson ? `${JSON.stringify(reportWithAffinity, null, 2)}\n` : `${renderUsageReport(reportWithAffinity)}\n${renderReceiptReport(bundles)}`,
      );
    },
  });
}

/** Register context commands and renderers with checked host behavior and package metadata. */
export default {
  name: "pm-context",
  version: "2026.12.31",
  description: "Generate deterministic pm context packs for agent handoffs, reviews, and status briefs",
  activate(api: ExtensionApi) {
    setupCommands(api);
    if (typeof api.registerRenderer === "function") {
      const rendererOwnership = {
        commands: ["context-resume", "context-pack", "context-pack since", "context-handoff", "context-usage", "context-freshness record", "context-freshness resume", "context-witnesses", "context-evidence", "context-evidence-shared", "context-next-evidence", "context-phase", "context-reduce"],
        resultDiscriminator: isRenderedCommandResult,
      };
      api.registerRenderer("toon", renderCommandResult, rendererOwnership);
      api.registerRenderer("json", renderCommandResult, rendererOwnership);
    }
  },
} satisfies ExtensionModule & { name: string; version: string; description: string };
