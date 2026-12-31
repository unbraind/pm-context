# pm-context

By default, `pm context-evidence-shared --packet criteria.json` stores repeated
evidence once inside a packet while retaining every criterion/item/field citation. Fragments
bind exact values and authoritative revisions; restored text at a later revision
remains distinct. JSON and TOON include complete coverage and byte receipts.
Both representations retain the packet-local registry, so expanded rows also
have resolvable references while keeping their independent inline values.
The typed SDK exposes `packSharedEvidence`, `createSharedEvidenceReader` and
`encodeSharedEvidence`. See the [request example and SDK usage](https://github.com/unbraind/pm-context/blob/main/docs/shared-evidence.md).

`pm-context` generates deterministic context packs from a pm workspace so
handoffs, reviews, and agent sessions start from the same project state.

It complements the core `pm context` command by writing durable markdown or JSON
packs for selected items and their dependency neighborhood.

## Install

Start in an empty folder with Node.js 22.18+, Git 2.28+ and [pm](https://github.com/unbraind/pm-cli#install).

```bash
PM_AUTHOR=agent-a pm init demo --defaults --agent-guidance skip
PM_AUTHOR=agent-a pm package install npm:pm-context --project
```

## Usage

Save the ID from `pm create` and use the same shell for every block.

```bash
started=$(date -u +%Y-%m-%dT%H:%M:%SZ)
PM_AUTHOR=agent-a pm create --title "Parse input" --type Feature --tag release --description "Accept plain text" --json > item.json
id=$(node -p 'require("./item.json").id')
PM_AUTHOR=agent-a pm context-pack --id "$id" --include-body --output context.md
PM_AUTHOR=agent-a pm context-pack --id "$id" --format compact --recent 8
PM_AUTHOR=agent-a pm context-pack --status open --tag release --format json
PM_AUTHOR=agent-a pm context-pack --type Feature --include-closed --limit 20
PM_AUTHOR=agent-a pm context-pack --id "$id" --neighborhood-depth 2 --max-items 10
PM_AUTHOR=agent-a pm context-pack --id "$id" --compress --format json
PM_AUTHOR=agent-a pm context-pack --id "$id" --include-deps --format agent --section focus --section blockers
```

The command reads workspace data in-process through the typed pm SDK, so packs
use the installed CLI's canonical query and relevance engines rather than a
second parser. Normal pack and handoff runs attach a runtime receipt for their rendered facts
and record a best-effort SDK serving event for visible items when an author is
available. `--explain` stays observational and creates neither receipt nor event.

## Output

Markdown packs include:

- a summary with selected item counts by status and type
- focus items sorted by priority and update time
- dependency and dependent context for selected items
- linked docs and files when item metadata exposes them
- optional item bodies

JSON packs expose the same data in a stable shape for automation.

Agent handoff packs (`--format agent` or `--format compact`) are intentionally
compact. They focus on the current work, visible blockers, next actions, recent
activity, linked files/docs, and the exact refresh command another agent should
run before continuing. An item whose status says that it waits is listed under
Blockers with the reason somebody gave. Each focus item has its acceptance
criteria, so the next agent knows when the work is done; `--include-body` adds
the description and the body.

### Focus on the files being changed

```bash
git init -b main
mkdir -p src
printf 'export const parse = (input) => input;\n' > src/parser.js
git add src/parser.js
git -c user.name=Demo -c user.email=demo@example.com commit --no-gpg-sign -m "Add parser"
PM_AUTHOR=agent-a pm files "$id" --add path=src/parser.js
printf '// Trim input before parsing.\n' >> src/parser.js
pm context-pack --changed --format agent
pm context-pack --changed main --format json
pm context-pack --files src/parser.js
```

`--changed [<base>]` includes changes since `merge-base(base, HEAD)`, staged and unstaged edits,
and unignored untracked files. It checks both rename paths and skips the resolved tracker root.
The base defaults to local `origin/HEAD` or `main`. If neither resolves, fetch or name a known base.

Repeat `--files <path>` to add paths, including ones you plan to create. Use
repository-relative paths or absolute paths inside the repository. Backslashes
are normalized. Only one trailing LF or CRLF is removed. A matching working
repository restores whitespace in roots trimmed by older hosts. Directory
links match whole components. `--files` and `--changed` pool their paths and
intersect item filters.

Focus ranks by path overlap, then `in_progress`, `open`, `blocked` and eligible
`closed` status, then ascending priority and ID. Packing, limits and neighborhood
depth still apply. Equal-cost focus items keep that order under `--max-items`.
An empty working set selects no focus items.

All formats and `--explain` show `matched_files` and paths with no link anywhere
in the tracker (`unlinked_changed_files`). Add those links with
`pm files <id> --add path=<path>`. With `--section`, text diagnostics follow
`focus`. Explain ranks reflect the packed items. File focus creates no receipts
or serving events. `--output` writes only the requested file. No Git root, an invalid
base or a path outside the repo produces a usage error.

### Compress mode

`--compress` minimizes output tokens for token-sensitive agent contexts:

- JSON output is minified (no indentation)
- Markdown and agent output have all blank lines removed

### Section filtering

`--section <section>` selects only specific sections of the rendered output.
Repeat the flag for multiple sections. Available sections:

- Markdown: `summary`, `focus`, `neighborhood`, `neighbors`, `links`, `deps`
- Agent: `focus`, `blockers`, `next-actions` (alias: `actions`), `recent`
  (alias: `activity`), `links`, `deps`, `refresh`

### Dependency info

`--include-deps` adds per-item dependency information (`dependsOn` and
`dependedBy` arrays) to the context pack and handoff output. A `## Dependencies`
section is rendered in markdown/agent output when present.

These arrays summarize execution ordering according to the relationship kind
registry: `blocked_by` (including `depends_on`) lists prerequisites, while
`blocks` lists dependents. `related`, `implements`, hierarchy, and other
non-ordering edges remain in typed relationships and neighborhood context but
do not create prerequisites. Commands honor active extension kind definitions;
`buildContextPack`, `buildAgentHandoff`, and `renderAgentHandoff` accept an optional
`relationshipRegistry` for custom kinds. Commands supply the active workspace registry.
Handoff blockers follow the same ordering and precedence semantics even without
`--include-deps`, and retain each raw relationship kind.

### Max items

`--max-items <n>` caps the total number of items (focus + neighbors) in the
pack. The SDK packer first selects candidates under a token budget with
projection degradation, preserving required focus items and relevance-ranked
neighbors; `--max-items` is then enforced as an additional hard item-count
ceiling.

## Command

`pm context-pack`

Options:

- `--session <id>` usage session (also available on `context-handoff`); defaults to
  `PM_CONTEXT_SESSION`, then a fresh receipt id for each bundle
- `--changed [<base>]` focus linked files from a Git base plus the working set
- `--files <path>` explicit repository-relative working set (repeatable)
- `--id <id>` repeatable item ids to focus
- `--ids <id,id>` comma-separated focus item ids (alias for repeated `--id`)
- `--status <status>` filter by status
- `--state <status>` alias for `--status`
- `--type <type>` filter by type
- `--kind <type>` alias for `--type`
- `--tag <tag>` filter by tag
- `--limit <n>` maximum focus item count
- `--format <markdown|json|agent|compact>` output format (`compact` aliases `agent`)
- `--recent <n>` recent activity lines for agent/compact output (default `5`)
- `--output <file>` write the pack to a file
- `--include-body` include descriptions and bodies (also available on `context-handoff`)
- `--include-closed` include closed/canceled items in filtered packs (finished statuses of your own, too)
- `--without-neighborhood` omit dependency/dependent neighbors
- `--neighborhood-depth <n>` include transitive neighbors up to `n` hops (default `1`).
  A breadth-first walk over the dependency relationship graph in both directions
  (`depends_on`/`blocked_by` edges and their reverse). `0` is equivalent to
  `--without-neighborhood`; the value is capped at `5`. Depth `1` is the historical
  default and preserves the prior item selection. Neighbors discovered
  at deeper hops are still classified as neighbors (never focus), de-duplicated, and a
  focus item is never listed as its own neighbor.
- `--compress` minimize output tokens (compact JSON, no blank lines)
- `--include-deps` include per-item dependency info in the context pack
- `--max-items <n>` maximum total items (focus + neighbors) in the pack
- `--explain` explain the exact focus and neighborhood items that the normal
  selection and packing path would emit, without recording a serving event;
  reported ranks and scores are relative to that emitted pack, not the workspace
- `--section <section>` include only specific sections (repeatable):
  `summary`, `focus`, `neighborhood`, `neighbors`, `links`, `deps`,
  `blockers`, `next-actions` (alias: `actions`), `recent` (alias: `activity`),
  `refresh`

`pm context-usage`

Measures the context bundles generated by `context-pack` and `context-handoff`,
with separate compatibility metrics from the host's `context`/`next` ledger.
It reports facts served versus facts reported used per session and item, so
agents can reduce unused context in their next request.

### Agent usage protocol (v1)

1. Reuse `PM_CONTEXT_SESSION` or `--session` to group fresh receipts. Otherwise
   each bundle uses its receipt ID as its session ID.
2. Keep the receipt and fact IDs from the pack or handoff. JSON includes
   `context_receipt` with `protocol`, `receipt_id`, `session`, `author`,
   `served_at`, `sections` and `facts`. Text uses `[s-…]`, `[f-…]` and a footer.
3. Cite the facts you used by ID. Citing a section reports all its facts.
   Hooks can report item IDs or repository-relative paths after successful work.
4. Read the report and narrow future requests if the same context goes unused.

```bash
PM_AUTHOR=agent-a pm context-pack --id "$id" --session review-42 --format json --output receipt-pack.json
cat receipt-pack.json
receipt=$(node -p 'require("./receipt-pack.json").context_receipt.receipt_id')
fact=$(node -p 'require("./receipt-pack.json").context_receipt.facts[0].id')
PM_AUTHOR=agent-a pm context-usage --receipt "$receipt" --session review-42 --cite "$fact" --json
PM_AUTHOR=agent-a pm update "$id" --status in_progress
printf '// Report invalid input.\n' >> src/parser.js
PM_AUTHOR=agent-a pm context-usage --receipt "$receipt" --session review-42 --touch "$id" --edited-file src/parser.js
pm context-usage --session review-42 --json
```

`--cite`, `--touch` and `--edited-file` accept repeated flags or comma-separated
values and require `--receipt`. The SDK accepts the same values through
`client.run("context-usage", { options: { receipt: receiptId, cite: ["A,B", "A"] } })`.
An unknown citation, unserved item or file, invalid path, expired receipt or
session mismatch rejects the submission. Usage counts each fact once per
receipt across repeated reports and categories. `--by` filters the recording
author. The global `--author` sets invocation identity.

A fact is one nonblank content line, including placeholders, or a top-level
JSON field value or array entry. Timestamps and headings are framing. Fact IDs
hash the section, associated items and rendered content. Identical fragments in
a section share an ID and sum their token cost. Section IDs hash the rendered
name. Filters, truncation, link limits and packing apply before fact extraction.
JSON reports every field it serves.

Facts credit visible items and linked files. Use repository-relative edit paths.
Paths normalize to POSIX form and reject URLs, absolute paths and traversal.
Facts spanning multiple items count once per item, session and bundle.

The JSON report adds `bundles`, with `totals`, `sessions`, `items`, and `receipts`:

- `precision = used_facts / served_facts` (`null` for no served facts).
- `cited_facts`, `touch_facts`, and `edit_facts` separate explicit citations from
  mutation/edit proxies. An uncited read can be reported explicitly by fact id.
- `estimated_served_tokens` sums fact cost, estimated as `ceil(characters / 4)`
  per rendered fragment. `unused_context_tokens` sums only unused facts.
  These are estimates, not tokenizer measurements, billing, or cognitive-use proof.
- `protocol_tokens` separately estimates receipt/annotation overhead; headings,
  generated clocks and other framing are outside the fact-cost denominator.
  Overhead is a nonnegative integer, clamped to positive zero when rendering
  removes whitespace so JSON round trips preserve the estimate.
- `unused_fact_ids` identifies unused facts in each detailed receipt. Aggregate
  metrics are computed before `--limit` truncates the detail arrays.

Metrics describe the complete bundle handed to the command host or written to
`--output`. The SDK does not expose a fact-level post-egress callback, so later
host truncation, omitted responses, or an agent failing to read a saved file
cannot be inferred. For complete delivery use `--output` and read the resulting
file, or the host's unbounded output controls. Agents must submit evidence;
silence means **unreported usage**, not proven irrelevance. Host ledger touches
carry no session or fact ids and are never automatically credited to a receipt.

### Runtime storage and failure handling

Receipts live exclusively in the tracker's ignored
`runtime/context-receipts/` directory. Each atomic JSON snapshot stores ids,
associations, token estimates and deduplicated evidence, **no context text**.
Receipt writers use a native SDK lock with an explicit owner, a 60-second lifetime,
a 500 ms total contention ceiling and token-owned release. A verifiably dead writer
is recovered by the SDK before the lifetime expires; a live owner causes bounded
refusal. Existing ownerless `runtime/context-receipts/.lock` directories are
preserved and require explicit recovery after stopping all receipt writers.
Serving still discloses unavailable measurement when persistence fails.

Rotation keeps the current receipt and the most recently written siblings, at
most 200 snapshots of 256 KiB each (50 MiB maximum retained receipt data).
Older receipts are deleted; their
metrics leave the retained-window report. Successful evidence writes refresh a
receipt's retention position. There is no tracked receipt file or schema change,
and the host-owned `runtime/context-usage.jsonl` remains under SDK ownership.
The receipt returned by the current serving call is protected during rotation,
including when older snapshots have future modification times. The remaining
199 slots retain the most recently written siblings.

A directory lock serializes cooperating writers; contention fails a usage
submission and can be retried. A process crash can leave `.lock`; an operator
may remove that abandoned lock after ensuring no writer is running. Corrupt,
oversized or partial snapshots are skipped and counted as `malformed_receipts`.
Serving failures disclose `context_receipt_error` in JSON or a receipt-unavailable
message in text and still return context. They do not claim measured usage.
`--explain` creates no receipt. Failed output-file writes roll back their receipt.

### Host ledger compatibility report

The existing report still reads pm's bounded `runtime/context-usage.jsonl` and
surfaces **conversion** (same-author serve followed by a touch), **waste**
(served without a later touch), and **misses** (touched without a serve).
It uses serve rows' `included` flags; `ranked - serves` identifies budget losses.
Recognized delivery rows do not change that legacy denominator. This historical
conversion is separate from the receipt/session metrics and cannot establish
fact usage or final delivery. When `--by` is supplied, SDK-decayed affinity is
shown when available; the package does not implement a competing relevance model.

```bash
pm context-usage
pm context-usage --surface next --since 7d --json
```

Report options:

- `--session <id>` filter bundle receipts (also reads `PM_CONTEXT_SESSION`)
- `--receipt <id>` filter or submit evidence to one bundle receipt
- `--cite <ids>`, `--touch <ids>`, `--edited-file <paths>` submit usage evidence
- `--by <author>` filter both reports by recording author
- `--surface <context|next>` filter only legacy host serve events
- `--since <when>` drop serves at or before an ISO timestamp or day offset
  (`7d`, `-7d`, `7`); bundle evidence is attributed to the receipt's serve time
- `--limit <n>` maximum detail rows (default `20`)
- `--format <markdown|json>`; the global `--json` also selects JSON


## Philosophy

Project management is context management. `pm-context` makes that concrete by
turning pm's source-of-truth items into portable context that can be reviewed,
sent to another agent, or attached to a pull request — and, with
`pm context-usage`, by measuring whether that context was worth sending.

## Multi-agent merge safety

This repo tracks its project management in `.agents/pm/` and ships a committed `.gitattributes`
that maps those tracker artifacts to pm-cli's field-aware Git merge drivers, so concurrent-branch
tracker edits merge cleanly instead of hard-conflicting. The driver **definitions** live in
per-clone Git config; `npm install` / `npm ci` wires them automatically via the `prepare` script, `scripts/prepare-merge-driver.ts`: the launcher template pm-ops ships, copied unchanged, which a test compares byte for byte with the pinned template. It runs pm-ops's installer, which calls `pm merge install` when the `pm` CLI is on `PATH` and skips with a notice when it is not. A production install of a clone (`npm ci --omit=dev`) has no `pm-ops`, so the launcher skips with one notice, while a stale or broken `pm-ops` fails the install. Registry installs of this package never run `prepare`. Being Node-based, it behaves identically on POSIX shells and Windows `cmd.exe`. To (re)run manually: `npm run merge:install`.

After merging a branch that touched `.agents/pm/`, reconcile any residual history-hash drift with
**`pm merge reconcile`** (pm-cli ≥ 2026.7.22): preview with `pm merge reconcile --dry-run`, apply with
`pm merge reconcile --message "post-merge reconcile"`, then confirm with `pm validate`, which scans the
whole tracker and flags remaining history drift across **every** affected item (`pm merge reconcile`
itself lists each affected stream in its output; `pm history --verify <id>` spot-checks one item). The field-aware driver already unions every author's
content, so `reconcile` only re-greens the hash chain (no data loss) — see the authoritative
[pm-cli merge-safety guide](https://github.com/unbraind/pm-cli/blob/main/docs/MERGE_SAFETY.md). The
older blunt `pm history-repair --all` remains available as a lower-level primitive.

The existing quality owner, `pm-context-3s5f`, remains open. The native coverage
gate enforces 100% lines, branches and functions for nine configured files; it
does not expose an independent statement counter. The same test run is wrapped
by c8, which independently enforces 100% statements, lines and functions and
99.9% branches across all eleven authored TypeScript/JavaScript executables. The
remaining c8 branch converts a non-Error exception from receipt usage into a
command error. Neither measurement covers the shell alert helper, so passing
the release command does not establish whole-source 100/100/100/100.

| Authored executable | Native gate | c8 release gate |
| --- | --- | --- |
| `index.ts` | Included | Included |
| `file-focus.ts` | Included | Included |
| `context-receipts.ts` | Included | Included |
| `context-usage.ts` | Included | Included |
| `scripts/coverage-gate.ts` | Included | Included |
| `scripts/docstring-gate.ts` | Included | Included |
| `scripts/verify-release-publish-attestation.ts` | Included | Included |
| `scripts/main-invocation.ts` | Included | Included |
| `scripts/prepare-merge-driver.ts` | Outside configured scope | Included |
| `scripts/verify-release-changelog-date.ts` (launcher for `pm-ops/release-changelog-date`) | Included | Included |
| `.agents/pm/verify-release-yaml.mjs` | Outside configured scope | Included |
| `scripts/alert-on-release-failure.sh` | Unmeasured | Unmeasured |

Coverage reports are removed before configuration validation and on runner or
inventory failures, preventing an earlier report from surviving a failed gate.
The c8 gate uses `all: true` to count unexecuted files in its configured scope;
its subprocess collection includes the managed prepare launcher and the parsed
workflow verifier. c8 currently reports zero function counters for those two
scripts, so their reported function percentage does not certify their callbacks.
Artifact preparation tests execute the unchanged managed launcher in disposable
Git checkouts and prove `pack` and `publish` preserve local merge configuration.
The parsed-workflow verifier has disposable real-file acceptance and rejection
fixtures in `test/release-workflow-verifier.test.ts`; those tests never contact
GitHub or mutate release controls.

The documentation launcher checks the pm-ops analyzer's selected declaration
policy. It excludes anonymous callbacks and several internal declaration forms,
so its passing count does not certify documentation of every authored declaration.
The managed merge-driver launcher must remain byte-identical to the pinned
pm-ops template; its internal callback is part of the outstanding documentation
scope. The alert and workflow-verifier migration also requires coordinating the
existing `pm-context-qu0a` ownership before migrating its linked paths. No helper
has been marked removed while that dependency remains unresolved.

## Resume an item from your last claim

For the demo, create a claim and make an edit before releasing it.

```sh
PM_AUTHOR=agent-a pm claim "$id"
PM_AUTHOR=agent-a pm update "$id" --description "Trim input before parsing"
PM_AUTHOR=agent-a pm release "$id"
```

Resume the demo item's retained claim with either command.

```sh
PM_AUTHOR=agent-a pm context-resume "$id"
PM_AUTHOR=agent-b pm context-resume "$id" --claim-author agent-a --for resume --token-budget 1200 --json
```

For your own item, run `pm context-resume <id>` as your usual author before claiming
it again. Use `--claim-author` from another identity. The command compares that author's
latest retained claim with the verified item and reports title, status, priority, assignee
and net changes. It works without Git and refuses missing or compacted claims and unverifiable history.

Changes are `set`, `remove` or `append`. An `append` includes the previous
array length and only the added entries when the original prefix is identical.
An edited or reordered array is returned as a whole `set`. The budget fits
whole changes, preserving current item state and both history coordinates. The
default ceiling is 1,600 SDK-estimated tokens over the entire TOON or JSON
output. The `omission_receipt` lists audit-only fields and fields deferred for
budget. Run its `restore_argv.claim` and `restore_argv.head` in the same tracker
to recover the two projected snapshots. For \`raw_restore_fields\`, use SDK
\`getItemAt\` at both recorded versions to recover the stored value. The CLI's
\`restore_argv.history\` returns the raw patches in replay order for the same
purpose. This handles stored field names shared by derived CLI output. If
history has been rewritten, regenerate the brief before using those versions.
The typed SDK entry point
`buildClaimResume(request, pmRoot)` returns both the packet and its measured
rendering. This package requires pm 2026.10.27 or newer for SDK output fitting.

### Public tracker measurement

Measured in pm-context at `13a9f0c` with pm 2026.11.18 and the extension installed.
The selected author's latest claim for `pm-context-ci-v2` is version 28. The
tracker at that revision ends at version 34 for this item.

```text
id=pm-context-ci-v2
fields=id,title,status,assignee,priority,blocked_reason,blocked_by,dependencies,acceptance_criteria,description,body,comments,notes,files,docs,tests
pm --output-budget unbounded --output-limit unbounded history "$id" --compact
pm --output-budget unbounded get "$id" --at 28 --fields "$fields"
pm --output-budget unbounded get "$id" --fields "$fields"
pm context-resume "$id" --claim-author codex-sol --for resume
```

| Complete TOON responses | UTF-8 bytes | `o200k_base` tokens | SDK estimated tokens |
| --- | ---: | ---: | ---: |
| Core compact history plus two projected item reads | 23,936 | 6,587 | 5,985 |
| Claim-based resume brief | 3,894 | 1,145 | 974 |

Count each command's stdout separately with `tiktoken` using `o200k_base`, then
sum each workflow. The brief returned all five work-field changes in one
response, saving 5,442 tokenizer tokens (82.6%). The SDK estimate is the sum
of each response's UTF-8 byte length divided by four and rounded up.

## Resume since your last session

```sh
PM_AUTHOR=agent-a pm context-pack since --from "$started" --token-budget 4000 > delta.json
cursor=$(node -p 'require("./delta.json").cursor')
PM_AUTHOR=agent-a pm context-pack since --cursor "$cursor" --token-budget 4000
```

Returns ranked changes, bounded substantive comments and handoff messages, claims,
a new opaque cursor and an omission receipt. The whole JSON response fits the
conservative UTF-8 byte-token ceiling; budget-deferred rows remain resumable.
See [cursor semantics and recovery](https://github.com/unbraind/pm-context/blob/main/docs/since.md).

## Resume only invalidated assumptions

Record a digest manifest for a packet whose sections declare item, settings and
local evidence dependencies. On resume, receive only invalidated sections;
changes propagate through dependent sections while unchanged assumptions reuse
safely. Deleted or unreadable sources refuse reuse with a bounded receipt.

```sh
cat > packet.json <<EOF
{"sections":[{"id":"parser","content":"The parser is in progress.",
"sources":[{"kind":"item","id":"$id","fields":["status"]}],"depends_on":[]}]}
EOF
pm context-freshness record --packet packet.json > manifest.json
pm context-freshness resume --packet packet.json --manifest manifest.json --json
```

No new snapshot store or event delta stream is created. See the
[packet example, typed SDK and refusal contracts](https://github.com/unbraind/pm-context/blob/main/docs/freshness.md).

## Smallest contradictory claim witnesses

`pm context-witnesses --packet claims.json` checks an explicitly selected packet
of cited, co-current assertions and returns its smallest conflicting pair.
Use `--format json` (or global `--json`) for JSON; default TOON and JSON both
retain complete citations within `--byte-budget 4000`. Oversized results refuse
with a typed code and remedy rather than dropping witness evidence.

Rules compare exact subject/field/scope coordinates: unequal single-valued state,
required/forbidden policy, and explicit supersession of another selected claim.
`NO_DECLARED_CONFLICT` says only that these rules found no conflict; prose and
model proposals remain unchecked. The command performs no edits or model calls.
The SDK exports `checkContextWitnesses`, packet parsing and encoding, and typed
`WitnessError` refusals. See the [packet example and SDK contract](https://github.com/unbraind/pm-context/blob/main/docs/witnesses.md).

## Safe suggested commands

Every generated command starts as argv and uses `buildSuggestedCommand` with one
`quotePosixArgument` renderer. Plain tokens such as `title` remain readable;
spaces, quotes, operators, substitutions, backticks and control characters are
single-quoted, with embedded apostrophes escaped as `'\''`. Empty arguments are
preserved; NUL bytes and malformed Unicode refuse because UTF-8 argv cannot
represent them exactly. Commands are bounded to 4,096 arguments and 262,144 JSON bytes.

JSON and TOON phase packets pair `restore_with` with `restore_argv` for supported
field projections, derived from SDK `listGetProjectionFields`, metadata-only
`listListProjectionFields` and the current runtime field registry. The core-only
get/list difference identifies reserved derived meanings before runtime fields
are added. Registering a field named `notes_count`, `linked` or another derived
selector never makes that selector restore the raw stored metadata value. Unsupported keys carry `restore_unavailable` with code
`UNSUPPORTED_FIELD_PROJECTION` and a reason; neither command field is emitted.
Restorations request JSON so empty collections remain visible. Pack `refresh_command`, `link_command`, delta receipt
`commands`, and `session_restore` use `{command, argv}`. Handoffs pair
`suggestedCommand` with `suggestedArgv`. Typed refusal recovery pairs SDK
`suggested_retry` with `suggested_retry_args`. Execute the array without a shell;
the string is a POSIX display, not an independent source of arguments.

```ts
import { buildSuggestedCommand, commandExamples } from "pm-context";

const suggestion = buildSuggestedCommand([
  "pm", "get", "project-task", "--fields", "title",
]);
// suggestion.command: pm get project-task --fields title
// suggestion.argv: ["pm", "get", "project-task", "--fields", "title"]
const examples = commandExamples(); // fresh {command, argv} examples for help
```

Direct SDK handoff overrides now use `suggestedArgv`; free-form
`suggestedCommand` overrides refuse instead of guessing shell syntax. File-focus
refreshes append `refresh_argv`, never display fragments. Static host help
examples use the same structured builder. Suggestions are not executed by this package. File-linking and delta help
commands use executable `--help` calls until the caller chooses a target. Static
help examples use illustrative item IDs; replace those IDs in argv and rebuild
the display. The generic builder guarantees argv fidelity, not that arbitrary
caller-supplied arguments are valid for a CLI command.

## Task-phase context contracts

`context-phase` binds mandatory top-level tracker fields to **investigation**,
**implementation**, **review** and **handoff**. It returns every selected field
losslessly or refuses the entire request with a typed code and remedy. Selecting
a phase grants no authority, changes no status and executes no linked tests.

```sh
cat > phase.json <<EOF
{"phase":"investigation","items":["$id"],"contracts":{
  "investigation":["title","description"],"implementation":["title","status"],
  "review":["title","files"],"handoff":["title","status","description"]}}
EOF
pm context-phase --packet phase.json --format toon
pm context-phase --packet phase.json --phase review --previous-phase investigation --format json
```

All four contracts are required. Each has 1–32 unique field names and applies
to every selected item.
Mandatory means **present**, so explicit null, empty strings and empty arrays
are retained. Missing fields, unavailable sources, invalid values and inadequate
budgets refuse with exit 2 and `next_steps`. Nothing is truncated to fit. A
request selects 1–32 unique items, optionally restores 0–32 `include_fields`, and
sets `byte_budget` to an integer from 512 through 262144 (default 16000). Both
encodings include an exact `bytes` measurement of the complete UTF-8 output,
including the newline. Unknown keys, sparse arrays, nonfinite numbers, excessive
nesting and requests over 262144 bytes are rejected at the shared boundary.

The packet explains each added, removed and retained requirement relative to
`previous_phase` **in the same supplied contracts**. This is a requirement diff.
It does not attest that tracker contents are unchanged since an earlier packet.
Optional fields stay out unless selected. SDK omission receipts identify every
omitted item/field with an exact `pm get` restoration command, including
heterogeneous item schemas. `--include-fields docs,tests` restores these fields
inside a packet when both are present on every selected item.

```ts
import { buildPhaseContext, encodePhaseContext } from "pm-context";
import type { PhaseContextRequest } from "pm-context";

const request: PhaseContextRequest = {
  phase: "investigation",
  items: ["project-task"],
  contracts: {
    investigation: ["title", "description"],
    implementation: ["title", "body"],
    review: ["title", "acceptance_criteria", "tests"],
    handoff: ["title", "status", "body"],
  },
  session: { version: 1, id: "task-session", token_budget: 50000,
    spent_tokens: 0, seen_item_ids: [] },
};
const initial = await buildPhaseContext(request, trackerRoot);
const review = await buildPhaseContext({ ...request, phase: "review",
  previous_phase: "investigation", session: initial.read_session!.next_state,
}, trackerRoot);
const output = encodePhaseContext(review);
```

Carry the SDK `read_session.next_state` in the next request's `session`. Each
fact id binds the item, field and exact current SDK value. Shared unchanged
fields reuse the SDK's `session:<session-id>:<fact-id>` references; newly required
or changed fields arrive in full. Resolve references from earlier `facts` by id.
`bindings` always retain item/field coordinates, the mandatory marker and native
restoration availability. Execute a present `bindings[].restore_argv` directly;
otherwise inspect `restore_unavailable`. Mandatory values remain in the packet
even when no native projection exists. The legacy SDK placeholder display is
omitted; `session_restore` only probes the concrete selected item's identity with
`--fields id --output-budget unbounded --json`. Broad depth/full reads can
replace stored count fields with derived counts, so field recovery is described
exclusively by each binding. Concrete field references restore through bindings. SDK charging conservatively includes the removed legacy template;
`bytes` exactly measures the selected JSON or TOON transport. Both ceilings
must fit. Refusals do not advance caller state.

Every call rereads the authoritative SDK document; replaying old requests or
sessions cannot restore old tracker values. Sessions are caller-carried and
immutable: serialize calls within a budget group. Independent callers can read
concurrently, but a session is not a cross-process shared budget or a durable
checkpoint. There is no import/sync writer or journaled mutation plan. The packet
is a per-item observation rather than a transaction-wide snapshot. Item fields,
linked metadata and history stay untouched; artifacts are not opened. The source
reader is shared with `context-freshness` and deliberately avoids SDK cache writes.

See [validation and measured public data](https://github.com/unbraind/pm-context/blob/main/docs/task-phase-validation.md).

`context-phase` also works in a plain tracker with no Git executable available.

## Without git

`context-reduce` and its saved-packet `--check` work in plain trackers without Git.
They read SDK-native fields and revisions without creating tracker state.

Next-evidence acquisition plans, criterion evidence packs, item-selected packs, handoffs, usage reports, `context-pack since`, freshness record/resume and `context-witnesses` work in a
plain initialized tracker without invoking Git. Corpus reads use `listAllComplete`
with extension hooks disabled and re-certify its full-corpus receipt before packing,
including custom item types and terminal statuses. Receipt writes and usage updates
also work without Git. File focus (`--changed` or `--files`)
requires a Git working repository and explains that requirement when unavailable.

## Coverage-aware evidence packing

Pack explicit acceptance criteria and their tracker field citations with
`pm context-evidence --packet criteria.json --byte-budget 4000` (TOON by default;
`--format json` or `--json` for compact JSON). Each criterion reports `linked`,
`budget_omitted`, or `unlinked`. A budget cut retains the exact uncovered
criterion ID and text. Citations, coverage receipts and output syntax all count
against the byte ceiling. Whole evidence groups fit or are omitted together.

Coverage means all producer-declared bindings are present, not that acceptance
was semantically verified. Source fields are read for sizing; omitted evidence
is never described as reviewed. Linked artifacts are not opened and tests are
not run. The command and typed `packCriterionEvidence` SDK work without Git and
leave the tracker unchanged. [Packet, CLI and SDK examples, refusal remedies,
and limitations](https://github.com/unbraind/pm-context/blob/main/docs/criterion-evidence.md).

## Plan the next evidence reads

`pm context-next-evidence --packet acquisition.json` chooses the exact cheapest
cover of explicitly missing criteria from a caller-declared read catalog. It
executes **zero reads**. Cost combines estimated tokens and a caller-declared
per-tool-call token overhead; selected reads are ordered by marginal coverage
per cost. Uncoverable criteria remain explicit. JSON and TOON output contain
read IDs, costs and revision contracts, without source content.

Use `--format json > plan.json` to save a plan, then
`pm context-next-evidence --packet acquisition.json --check plan.json` to
revalidate it. Revised criterion/source contracts, coverage or estimates require
replanning. This command also works without Git and leaves tracker state intact.
See the [packet example, typed SDK, limits and remedies](https://github.com/unbraind/pm-context/blob/main/docs/next-evidence.md).
SDK and CLI packets share one strict validation boundary. All arrays must be
dense and within the documented bounds; sparse arrays refuse with
`INVALID_PACKET` before planning or serialization. Valid v1 packets and saved
plans retain their existing contract hashes.

Changelog history explicitly includes empty version windows, including the
package version awaiting release. A version with no qualifying closed tracker
changes is recorded as “No changes.”

## Answer-sensitive context reduction

`pm context-reduce` accepts an explicit finite decision table and source-fragment
influence declarations. It checks every input combination and omits only fields
whose declared variables cannot change the answer, retaining a branch proof and
source revision for every omission. Unsupported predicates keep evidence and
report `unknown`. This complements evidence packing and deduplication.

```sh
cat > routing.json <<EOF
{"contract_revision":"routing-v1","variables":[{"id":"urgent","values":[true,false]}],
"rules":[{"when":[{"variable":"urgent","op":"eq","value":true}],"answer":"priority"}],
"fallback":"normal","fragments":[
  {"id":"title","item":"$id","field":"title","variables":["urgent"]},
  {"id":"description","item":"$id","field":"description","variables":[]}]}
EOF
pm context-reduce --packet routing.json --format toon
pm context-reduce --packet routing.json --json > reduced.json
pm context-reduce --packet routing.json --check reduced.json --json
```

The [contract and SDK guide](https://github.com/unbraind/pm-context/blob/main/docs/answer-reduction.md) has a second example and explains bounds, proof scope,
`full` comparison output, typed remedies, and revision revalidation. The public
tracker benchmark reduced JSON from **7,600 to 2,526 bytes (66.76%)**, including
proofs, while preserving all four routing combinations. This guarantee applies
to the caller's declared task; dependencies are never inferred from prose.
