# Changelog

## 2027.1.2 - 2027-01-02

### Fixed

- Require pm 2026.11.23, because with older versions a command started through the SDK can wait forever ([pm-context-minimum-pm](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-minimum-pm.toon))

### Security

- Use a patched glob in the coverage tool ([pm-context-glob-15](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-glob-15.toon))

## 2027.1.1 - 2027-01-01

### Fixed

- context-resume does not find a claim of the project's own author ([pm-context-project-author](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-project-author.toon))
- Make the npm README runnable from an empty project ([pm-context-zk1k](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-zk1k.toon))
- The cleanup of a test stops a release when a process still writes ([pm-context-test-cleanup](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-test-cleanup.toon))

### Dependencies

- Bump jscpd ([#364](https://github.com/unbraind/pm-context/pull/364))
- Bump minimatch from 11.0.12 to 11.0.31 ([#361](https://github.com/unbraind/pm-context/pull/361))

## 2026.12.31 - 2026-12-31

### Closed

- Closed: Daily gated issue sync is failing ([pm-context-github-356cb2a080ed-276](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-276.toon)) (recorded late, declared release v2026.12.11)

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#358](https://github.com/unbraind/pm-context/pull/358))

## 2026.12.30 - 2026-12-30

### Fixed

- Finished work in a status of the project's own appears in packs ([pm-context-own-finished-status](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-own-finished-status.toon))
- The daily issue sync fails as soon as an issue changed ([pm-context-sync-journal-format](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-sync-journal-format.toon))

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#355](https://github.com/unbraind/pm-context/pull/355))

## 2026.12.29 - 2026-12-29

### Added

- Reduce context with declared answer-preservation proofs ([pm-context-ubo1](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-ubo1.toon)) (recorded late, declared release v2026.11.13)
- Resume an item from the last recorded claim ([pm-context-claim-resume](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-claim-resume.toon)) (recorded late, declared release v2026.11.19)

### Fixed

- Context packs leave out items whose type another pm package registered ([pm-context-package-types](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-package-types.toon))
- A comment with many empty lines holds up the delta ([pm-context-linear-handoff](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-linear-handoff.toon))

### Other

- Adopt pm-cli 2026.11.24 host-aligned SDK behaviour ([pm-context-j4ca](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-j4ca.toon)) (recorded late, declared release v2026.11.26)
- Adopt pm-cli option contract and current pm-toolchain ([pm-context-option-contract-1114](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-option-contract-1114.toon)) (recorded late, declared release v2026.11.16)
- Adopt SDK codecs and UTF-8 context receipt accounting ([pm-context-sdk-codecs-utf8](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-sdk-codecs-utf8.toon)) (recorded late, declared release v2026.11.13)
- Adopt the released reusable Daily Release caller ([pm-context-release-caller-rollout](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-release-caller-rollout.toon)) (recorded late, declared release v2026.11.16)
- Split quick PR CI from exhaustive local deep validation ([pm-context-ci-v2](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-ci-v2.toon)) (recorded late, declared release v2026.11.16)

### Closed

- Closed: Daily gated issue sync is failing ([pm-context-github-356cb2a080ed-276](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-276.toon)) (recorded late, declared release v2026.12.11)

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#347](https://github.com/unbraind/pm-context/pull/347))

## 2026.12.28 - 2026-12-28

### Fixed

- The command that refreshes a JSON answer asks for JSON ([pm-context-context-refresh-keeps-json](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-context-refresh-keeps-json.toon))
- A handoff does not say why work is blocked or when it is done ([pm-context-handoff-reasons](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-handoff-reasons.toon))

### Other

- Describe the declarations that the docstring check did not see ([pm-context-docstrings-after-interfaces](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-docstrings-after-interfaces.toon))

## 2026.12.27 - 2026-12-27

### Dependencies

- Bump the pm-github-workflows group with 2 updates ([#339](https://github.com/unbraind/pm-context/pull/339))

## 2026.12.26 - 2026-12-26

### Dependencies

- Bump pm-changelog ([#337](https://github.com/unbraind/pm-context/pull/337))

## 2026.12.25 - 2026-12-25

### Closed

- Closed: Daily Release workflow is failing ([pm-context-github-356cb2a080ed-329](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-329.toon))

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#335](https://github.com/unbraind/pm-context/pull/335))

## 2026.12.24 - 2026-12-24

### Fixed

- Authenticate CI release lookups and continue merged releases from their tag ([pm-context-ci-token-continuation](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-ci-token-continuation.toon))

### Dependencies

- Bump pm-changelog from 2026.12.19 to 2026.12.20 in the pm-toolchain group ([#332](https://github.com/unbraind/pm-context/pull/332))

## 2026.12.23 - 2026-12-23

### Dependencies

- Bump the dependencies group across 1 directory with 2 updates ([#325](https://github.com/unbraind/pm-context/pull/325))

## 2026.12.22 - 2026-12-22

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#327](https://github.com/unbraind/pm-context/pull/327))

## 2026.12.21 - 2026-12-21

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#324](https://github.com/unbraind/pm-context/pull/324))

## 2026.12.20 - 2026-12-20

### Dependencies

- Bump unbraind/pm-ops/.github/workflows/daily-release.yml ([#322](https://github.com/unbraind/pm-context/pull/322))
- Bump the codeql-action group with 2 updates ([#320](https://github.com/unbraind/pm-context/pull/320))
- Bump the pm-github-workflows group with 2 updates ([#321](https://github.com/unbraind/pm-context/pull/321))

## 2026.12.19 - 2026-12-19

### Dependencies

- Bump @babel/eslint-parser ([#318](https://github.com/unbraind/pm-context/pull/318))
- Bump the pm-toolchain group with 2 updates ([#317](https://github.com/unbraind/pm-context/pull/317))

## 2026.12.18 - 2026-12-18

### Dependencies

- Bump pm-ops ([#315](https://github.com/unbraind/pm-context/pull/315))

## 2026.12.17 - 2026-12-17

### Other

- Use incremental c8 coverage merging ([pm-context-bo0r](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-bo0r.toon))

### Dependencies

- Bump pm-ops ([#313](https://github.com/unbraind/pm-context/pull/313))

## 2026.12.16 - 2026-12-16

### Other

- Restore the published release changelog sections ([pm-context-6mw9](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-6mw9.toon))

### Dependencies

- Bump eslint ([#308](https://github.com/unbraind/pm-context/pull/308))
- Bump the pm-toolchain group with 2 updates ([#307](https://github.com/unbraind/pm-context/pull/307))

## 2026.12.15 - 2026-12-15

### Dependencies

- Bump the dependencies group with 2 updates ([#303](https://github.com/unbraind/pm-context/pull/303))

## 2026.12.14 - 2026-12-14

### Fixed

- Run the CI release gates through pm-ops's isolated release-gate action ([pm-context-github-356cb2a080ed-297](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-297.toon))

## 2026.12.13 - 2026-12-13

### Security

- Clear the moderate glob advisories in the development dependency graph ([pm-context-ual0](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-ual0.toon))

### Other

- Keep changelog:check in the form release preparation writes ([pm-context-l8n8](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-l8n8.toon))

### Dependencies

- Bump unbraind/pm-ops/.github/workflows/daily-release.yml ([#256](https://github.com/unbraind/pm-context/pull/256))
- Bump the codeql-action group with 2 updates ([#291](https://github.com/unbraind/pm-context/pull/291))
- Bump the pm-github-workflows group with 2 updates ([#292](https://github.com/unbraind/pm-context/pull/292))

## 2026.12.12 - 2026-12-12

### Other

- Adopt the canonical fleet ESLint and duplication gates ([pm-context-g87q](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-g87q.toon))

### Closed

- Closed: Daily gated issue sync is failing ([pm-context-github-356cb2a080ed-276](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-276.toon))
- Closed: Daily Release workflow is failing ([pm-context-github-356cb2a080ed-263](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-263.toon))

## 2026.12.11 - 2026-12-11

### Dependencies

- Bump pm-changelog from 2026.12.5 to 2026.12.7 in the pm-toolchain group ([#286](https://github.com/unbraind/pm-context/pull/286))

## 2026.12.10 - 2026-12-10

### Other

- Use pm-ops' shared changelog date verifier export ([pm-context-shared-changelog-date](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-shared-changelog-date.toon))

### Dependencies

- Bump the pm-toolchain group across 1 directory with 2 updates ([#284](https://github.com/unbraind/pm-context/pull/284))

## 2026.12.9 - 2026-12-09

No changes.

## 2026.12.6 - 2026-12-06

### Dependencies

- Bump the pm-github-workflows group with 2 updates ([#275](https://github.com/unbraind/pm-context/pull/275))

## 2026.12.5 - 2026-12-05

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#273](https://github.com/unbraind/pm-context/pull/273))
- Bump cross-spawn from 7.0.6 to 7.1.2 ([#272](https://github.com/unbraind/pm-context/pull/272))

## 2026.12.4 - 2026-12-04

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#270](https://github.com/unbraind/pm-context/pull/270))

## 2026.11.30 - 2026-11-30

### Fixed

- context-usage silently drops earlier repeated --cite values ([pm-context-github-356cb2a080ed-243](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-243.toon))

### Dependencies

- Bump @types/node from 26.6.6 to 26.6.11 in the dependencies group ([#267](https://github.com/unbraind/pm-context/pull/267))
- Bump the codeql-action group with 2 updates ([#261](https://github.com/unbraind/pm-context/pull/261))

## 2026.11.27 - 2026-11-27

No changes.

## 2026.11.26 - 2026-11-26

### Closed

- Closed: Daily Release workflow is failing ([pm-context-github-356cb2a080ed-190](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-190.toon))

### Dependencies

- Bump the codeql-action group with 2 updates ([#255](https://github.com/unbraind/pm-context/pull/255))

## 2026.11.23 - 2026-11-23

No changes.

## 2026.11.22 - 2026-11-22

### Dependencies

- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#249](https://github.com/unbraind/pm-context/pull/249))
- Bump unbraind/pm-ops/.github/workflows/daily-release.yml ([#247](https://github.com/unbraind/pm-context/pull/247))
- Bump unbraind/pm-github/.github/workflows/pm-github-closeout.yml ([#248](https://github.com/unbraind/pm-context/pull/248))

## 2026.11.20 - 2026-11-20

No changes.

## 2026.11.19 - 2026-11-19

No changes.

## 2026.11.18 - 2026-11-18

No changes.

## 2026.11.16 - 2026-11-16

No changes.

## 2026.11.13 - 2026-11-13

### Fixed

- Abandon prepared releases without usable notes and validate the exact new section ([pm-context-empty-prepared-release](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-empty-prepared-release.toon))
- The release commits a CHANGELOG.md without --include-empty, so CI's changelog:check fails on main after every release ([pm-context-3zzd](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-3zzd.toon))

### Other

- Adopt November 4 SDK clearing in shared-evidence fixtures ([pm-context-toolchain-1104](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-toolchain-1104.toon))

### Closed

- Closed: SDK 2026.10.30 aborts six shared-evidence regressions on obsolete fixture sentinels ([pm-context-github-356cb2a080ed-212](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-212.toon))
- Closed: Exact-budget CLI fixture cleanup fails with ENOTEMPTY in Node 22 Bun release gate ([pm-context-github-356cb2a080ed-197](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-197.toon))

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#221](https://github.com/unbraind/pm-context/pull/221))
- Bump the pm-toolchain group with 3 updates ([#219](https://github.com/unbraind/pm-context/pull/219))
- Bump unbraind/pm-github/.github/workflows/pm-github-closeout.yml ([#217](https://github.com/unbraind/pm-context/pull/217))
- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#216](https://github.com/unbraind/pm-context/pull/216))
- Bump the codeql-action group with 2 updates ([#215](https://github.com/unbraind/pm-context/pull/215))
- Bump the pm-toolchain group with 3 updates ([#211](https://github.com/unbraind/pm-context/pull/211))
- Bump the pm-toolchain group across 1 directory with 3 updates ([#208](https://github.com/unbraind/pm-context/pull/208))
- Bump @types/node ([#209](https://github.com/unbraind/pm-context/pull/209))
- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#205](https://github.com/unbraind/pm-context/pull/205))
- Bump unbraind/pm-github/.github/workflows/pm-github-closeout.yml ([#206](https://github.com/unbraind/pm-context/pull/206))

## 2026.10.31 - 2026-10-31

### Fixed

- Restore generated notes for the prepared 2026.10.29 release ([pm-context-release-notes-1029](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-release-notes-1029.toon))
- Resume must consume a verified same-version changelog recovery ([pm-context-resume-recovery-sha](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-resume-recovery-sha.toon))

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#203](https://github.com/unbraind/pm-context/pull/203))
- Bump the pm-toolchain group with 3 updates ([#199](https://github.com/unbraind/pm-context/pull/199))

## 2026.10.29 - 2026-10-29

### Added

- Factor shared criterion evidence into one revision-bound fragment ([pm-context-shared-fragment-evidence](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-shared-fragment-evidence.toon))

### Fixed

- Reject sparse evidence acquisition contracts before planning ([pm-context-acquisition-boundary](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-acquisition-boundary.toon))

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#194](https://github.com/unbraind/pm-context/pull/194))

## 2026.10.28 - 2026-10-28

### Added

- Keep mandatory task-phase context fields and explain phase switches ([pm-context-task-phase-contracts](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-task-phase-contracts.toon))

### Other

- Stop Hound from linting generated dist/ output ([pm-context-hound-generated-dist](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-hound-generated-dist.toon))
- Point the npm homepage at the package catalog and link the author ([pm-context-78wz](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-78wz.toon))

### Closed

- Closed: Point the npm homepage at the package's website and link the author ([pm-context-github-356cb2a080ed-180](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-180.toon))
- Closed: Daily Release workflow is failing ([pm-context-github-356cb2a080ed-185](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-185.toon))

### Dependencies

- Bump the pm-toolchain group across 1 directory with 3 updates ([#191](https://github.com/unbraind/pm-context/pull/191))
- Bump @toon-format/toon ([#192](https://github.com/unbraind/pm-context/pull/192))
- Bump the pm-toolchain group across 1 directory with 2 updates ([#186](https://github.com/unbraind/pm-context/pull/186))

## 2026.10.26 - 2026-10-26

### Added

- Plan the cheapest next reads for missing criterion evidence ([pm-context-next-evidence](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-next-evidence.toon))

### Fixed

- Saved acquisition plans retain numeric estimates through JSON round trips ([pm-context-json-estimates](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-json-estimates.toon))

### Other

- Use SDK reads for file focus and resumable deltas ([pm-context-sdk-adoption-1025](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-sdk-adoption-1025.toon))

## 2026.10.25 - 2026-10-25

### Added

- Pack criterion evidence with exact budget coverage receipts ([pm-context-coverage-pack](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-coverage-pack.toon))
- Return smallest cited witnesses for contradictory context claims ([pm-context-kzoe](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-kzoe.toon))
- Resumable since delta packs with substantive messages and claims ([pm-context-8bbh](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-8bbh.toon))
- Validate only context assumptions invalidated on resume ([pm-context-vusp](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-vusp.toon))

### Fixed

- Preserve highest-overlap focus during capped packing ([pm-context-gb70](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-gb70.toon))
- Preserve repository roots ending in whitespace for file focus ([pm-context-gyq1](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-gyq1.toon))

### Other

- Certify complete context corpora and recover abandoned receipt locks ([pm-context-pbcw](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-pbcw.toon))
- Correct tracker reconciliation review evidence for PR 163 ([pm-context-r163](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-r163.toon))

### Dependencies

- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#174](https://github.com/unbraind/pm-context/pull/174))
- Bump unbraind/pm-github/.github/workflows/pm-github-closeout.yml ([#173](https://github.com/unbraind/pm-context/pull/173))
- Bump the codeql-action group with 2 updates ([#172](https://github.com/unbraind/pm-context/pull/172))

## 2026.10.24 - 2026-10-24

### Dependencies

- Bump the pm-toolchain group across 1 directory with 3 updates ([#162](https://github.com/unbraind/pm-context/pull/162))

## 2026.10.23 - 2026-10-23

### Added

- Focus context packs on changed and explicit files ([pm-context-ax7z](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-ax7z.toon))

### Changed

- Enable the gated GitHub issue sync ([pm-context-53bz](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-53bz.toon))
- Adopt pm-github 2026.10.16: default-branch-safe gated sync and daily gated closeout PRs ([pm-context-05ub](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-05ub.toon))

### Fixed

- A release that merges but fails to publish is abandoned by the next day's run ([pm-context-7yrb](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-7yrb.toon))
- Harden the release merge wait against mergeStateStatus deadlock ([pm-context-jjbl](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-jjbl.toon))
- The changelog gate stamps an untagged version with the current date, so its verdict flips every midnight with no commit ([pm-context-a9iw](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-a9iw.toon))
- The release job authenticated with a stored npm token that expired, so publishing stopped while every other gate stayed green ([pm-context-594y](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-594y.toon))
- A release run bumped and committed a new version every night while publishing was impossible, because the only externally-failable step runs last ([pm-context-p965](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-p965.toon))

### Other

- Enable GitHub CodeQL code scanning ([pm-context-f4tl](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-f4tl.toon))
- Certify pm-context on PM CLI/SDK 2026.10.4 and consolidate pending dependency updates ([pm-context-ht20](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-ht20.toon))

### Closed

- Closed: File focus loses valid repository roots ending in whitespace ([pm-context-github-356cb2a080ed-154](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-154.toon))
- Closed: File-focused --max-items packing can discard the highest-overlap item despite equal costs ([pm-context-github-356cb2a080ed-153](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-153.toon))

## 2026.10.21 - 2026-10-21

No changes.

## 2026.10.20 - 2026-10-20

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#158](https://github.com/unbraind/pm-context/pull/158))

## 2026.10.18 - 2026-10-18

### Dependencies

- Bump the codeql-action group with 2 updates ([#156](https://github.com/unbraind/pm-context/pull/156))

## 2026.10.17 - 2026-10-17

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#152](https://github.com/unbraind/pm-context/pull/152))

## 2026.10.16 - 2026-10-16

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#146](https://github.com/unbraind/pm-context/pull/146))

## 2026.10.14 - 2026-10-14

### Fixed

- Dependency projection relabels non-ordering relationships as depends_on and reverses blocks ([pm-context-github-356cb2a080ed-136](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-136.toon))

### Dependencies

- Bump @types/node ([#142](https://github.com/unbraind/pm-context/pull/142))

## 2026.10.12 - 2026-10-12

### Added

- pm context-usage: report which served context an agent actually used ([pm-context-ci6v](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-ci6v.toon))

## 2026.10.11 - 2026-10-11

No changes.

## 2026.10.10 - 2026-10-10

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#134](https://github.com/unbraind/pm-context/pull/134))

## 2026.10.9 - 2026-10-09

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#132](https://github.com/unbraind/pm-context/pull/132))

## 2026.10.5 - 2026-10-05

### Other

- Auto-merge green Dependabot updates and group the pm toolchain into one daily PR ([pm-context-h34i](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-h34i.toon))

## 2026.10.3 - 2026-10-03

No changes.

## 2026.9.26 - 2026-09-26

### Other

- Certify pm CLI 2026.9.23 and adopt the guarded pm-ops merge-driver launcher ([pm-context-h04z](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-h04z.toon))

## 2026.9.22 - 2026-09-22

### Fixed

- A publish that npm accepts late is reported as failed and the GitHub Release is skipped on bun mirror lag ([pm-context-ims7](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-ims7.toon))

### Other

- Certify pm CLI 2026.9.21 and install merge drivers through the canonical pm-ops launcher ([pm-context-2axh](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-2axh.toon))

### Dependencies

- Bump yaml from 2.9.0 to 2.9.1 ([#116](https://github.com/unbraind/pm-context/pull/116))
- Bump @types/node from 26.5.1 to 26.6.2 ([#115](https://github.com/unbraind/pm-context/pull/115))

## 2026.9.18 - 2026-09-18

### Other

- Certify pm CLI 2026.9.17 ([pm-context-ptx2](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-ptx2.toon))

## 2026.9.13 - 2026-09-13

### Other

- Certify pm CLI 2026.9.12 and the pm-ops 2026.9.11 auditor ([pm-context-0ruy](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-0ruy.toon))

### Dependencies

- Bump pm-changelog from 2026.9.6 to 2026.9.9 ([#107](https://github.com/unbraind/pm-context/pull/107))
- Bump @types/node from 26.4.1 to 26.5.1 ([#108](https://github.com/unbraind/pm-context/pull/108))
- Bump the codeql-action group with 2 updates ([#109](https://github.com/unbraind/pm-context/pull/109))

## 2026.9.11 - 2026-09-11

### Other

- Certify pm CLI 2026.9.10 and pick up the canonical auditor fixes the lockfile was holding back ([pm-context-syd5](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-syd5.toon))

## 2026.9.9 - 2026-09-09

No changes.

## 2026.9.8 - 2026-09-08

### Security

- Consume the canonical attestation gate instead of carrying a copy of it ([pm-context-m6cr](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-m6cr.toon))

## 2026.9.6 - 2026-09-06

### Other

- Recognize context-usage delivery events on pm-cli 2026.9.5 ([pm-context-d77x](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-d77x.toon))

### Closed

- Closed: Daily Release workflow is failing ([pm-context-github-356cb2a080ed-81](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-github-356cb2a080ed-81.toon))

### Dependencies

- Bump @types/node from 26.4.0 to 26.4.1 ([#98](https://github.com/unbraind/pm-context/pull/98))
- Bump pm-changelog from 2026.8.30 to 2026.9.2 ([#95](https://github.com/unbraind/pm-context/pull/95))

## 2026.8.31 - 2026-08-31

### Fixed

- Remove the unused changelog verifier test import ([pm-context-91b3](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-91b3.toon))
- Keep CodeQL actions versioned and updated as one unit ([pm-context-zwf1](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-zwf1.toon))
- Rebase the changelog date verifier onto the current release workflow ([pm-context-o76d](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-o76d.toon))

### Closed

- Closed: Pin pm-changelog 2026.8.30 before the next release ([pm-context-4w80](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-4w80.toon))

### Dependencies

- Bump @types/node from 26.3.0 to 26.4.0 ([#92](https://github.com/unbraind/pm-context/pull/92))
- Bump @unbrained/pm-cli from 2026.8.26 to 2026.8.27 ([#93](https://github.com/unbraind/pm-context/pull/93))
- Bump @types/node from 26.2.0 to 26.3.0 ([#86](https://github.com/unbraind/pm-context/pull/86))
- Bump @unbrained/pm-cli from 2026.8.24 to 2026.8.26 ([#87](https://github.com/unbraind/pm-context/pull/87))

## 2026.8.29 - 2026-08-29

### Fixed

- Preserve append-only provenance history during review repair ([pm-context-9xfx](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-9xfx.toon))
- Make the affinity tiebreak test use one shared instant ([pm-context-hxj5](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-hxj5.toon))
- Refuse the unattested publish fallback after provenance failure ([pm-context-fuhi](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-fuhi.toon))

## 2026.8.28 - 2026-08-28

### Fixed

- changelog scripts read the pm workspace with default budgets instead of canonical complete reads ([pm-context-8th2](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-8th2.toon))

### Other

- Alert on daily release failure and require merge drivers in CI ([pm-context-qu0a](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-qu0a.toon))

### Closed

- Closed: The identity gate deadlocks the one remediation its own failure message prescribes ([pm-context-nfxp](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-nfxp.toon))

### Dependencies

- Bump pm-changelog from 2026.8.12 to 2026.8.17 ([#71](https://github.com/unbraind/pm-context/pull/71))
- Bump @unbrained/pm-cli from 2026.8.15 to 2026.8.19 ([#70](https://github.com/unbraind/pm-context/pull/70))
- Bump pm-ops from 2026.8.10 to 2026.8.17 ([#69](https://github.com/unbraind/pm-context/pull/69))

## 2026.8.16 - 2026-08-16

### Fixed

- A truncated list-all answer is consumed as if it were complete ([pm-context-kfdx](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-kfdx.toon))

### Dependencies

- Bump @types/node from 26.1.2 to 26.2.0 ([#65](https://github.com/unbraind/pm-context/pull/65))
- Bump pm-changelog from 2026.8.7 to 2026.8.12 ([#66](https://github.com/unbraind/pm-context/pull/66))
- Bump pm-ops from 2026.8.8 to 2026.8.10 ([#64](https://github.com/unbraind/pm-context/pull/64))

## 2026.8.10 - 2026-08-10

### Fixed

- Duplicate changelog verification steps ran the same replace-mode check twice in CI ([pm-context-btl1](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-btl1.toon))
- The release merge-wait read branch protection which the workflow token can never read ([pm-context-vu89](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-vu89.toon))

### Other

- Adopt the canonical docstring gate so the documented surface cannot regress silently ([pm-context-ylx4](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-ylx4.toon))

## 2026.8.9 - 2026-08-09

### Fixed

- Release workflow publishes npm before advancing protected main (GH006 desync) ([pm-context-b7ub](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-b7ub.toon))

### Other

- Restore the 2026.8.9 release on main to match npm ([pm-context-1fqt](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-1fqt.toon))
- Adopt pm CLI 2026.8.7 and protect extension assets during multi-agent merges ([pm-context-5njx](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-5njx.toon))

### Closed

- Closed: Release changelog generate and check derived the section name from two different sources ([pm-context-cilu](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-cilu.toon))

## 2026.8.7 - 2026-08-07

### Fixed

- Gate durable PM project health in CI on pm CLI 2026.8.6 ([pm-context-k6aa](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-k6aa.toon))

### Removed

- Remove unused SDK query import flagged by DeepScan ([pm-context-dmsf](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-dmsf.toon))

### Other

- Harden exact coverage gate and assertions from exact-head review ([pm-context-6ywm](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-6ywm.toon))
- Raise the coverage gate to a measured 100/100/100 and bring scripts/coverage-gate.ts under it ([pm-context-5925](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-5925.toon))

## 2026.8.5 - 2026-08-05

### Other

- Declare renderer ownership so the host enforces scoping the package only applied at runtime ([pm-context-lhse](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-lhse.toon))

## 2026.8.4 - 2026-08-04

### Other

- Resolve pm-changelog to the release that derives release dates in UTC ([pm-context-6rua](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-6rua.toon))

## 2026.8.3 - 2026-08-03

### Dependencies

- Bump @types/node from 26.1.1 to 26.1.2 ([#48](https://github.com/unbraind/pm-context/pull/48))
- Bump pm-changelog from 2026.7.25 to 2026.7.29 ([#49](https://github.com/unbraind/pm-context/pull/49))

## 2026.8.1 - 2026-08-01

### Fixed

- Release commits discard the rebuilt dist, so the git-install path serves the previous version ([pm-context-bbsp](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-bbsp.toon))

## 2026.7.31 - 2026-07-31

No changes.

## 2026.7.29 - 2026-07-29

### Added

- Enforce a real coverage gate by running tests against TypeScript sources ([pm-context-wd30](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-wd30.toon))

### Other

- Adopt pm-cli 2026.7.29 ([pm-context-docu](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-docu.toon))

## 2026.7.28 - 2026-07-28

### Other

- Adopt pm-cli 2026.7.28 ([pm-context-o43q](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-o43q.toon))

## 2026.7.27 - 2026-07-27

### Added

- Adopt sdk/query context engine and drop spawnSync shell-outs ([pm-context-lk82](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-lk82.toon))

### Removed

- Adopt pm-cli 2026.7.26 typed authoring contracts and remove the any-cast defineExtension shim ([pm-context-q67i](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-q67i.toon))

### Other

- Exclude generated dist output from DeepScan static analysis ([pm-context-01lr](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-01lr.toon))

### Closed

- Closed: context-usage redeclared host-owned --author global, failing registration on pm-cli 2026.7.27 ([pm-context-s8q4](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-s8q4.toon))

## 2026.7.26 - 2026-07-26

### Other

- Enable governance duplicate-detection advisory mode and adopt pm-cli 2026.7.25 ([pm-context-x5qt](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-x5qt.toon))

### Dependencies

- Bump pm-changelog from 2026.7.24 to 2026.7.25 ([#34](https://github.com/unbraind/pm-context/pull/34))

## 2026.7.25 - 2026-07-25

### Other

- Adopt --respect-item-release in changelog scripts and bump pm-changelog to 2026.7.24 ([pm-context-pf4e](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-pf4e.toon))

## 2026.7.23 - 2026-07-23

### Other

- Adopt pm field-aware merge driver for multi-agent branch-merge safety ([pm-context-4apx](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-4apx.toon))

### Closed

- Closed: Recommend pm merge reconcile (2026.7.22) over raw history-repair in Multi-agent merge safety docs ([pm-context-164t](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-164t.toon))

## 2026.7.22 - 2026-07-22

No changes.

## 2026.7.20 - 2026-07-20

### Dependencies

- Bump actions/setup-node from 6 to 7 ([#25](https://github.com/unbraind/pm-context/pull/25))
- Bump @unbrained/pm-cli from 2026.7.11 to 2026.7.18 ([#26](https://github.com/unbraind/pm-context/pull/26))
- Bump pm-changelog from 2026.7.11 to 2026.7.18 ([#27](https://github.com/unbraind/pm-context/pull/27))

## 2026.7.14 - 2026-07-14

### Fixed

- context-pack and context-handoff write rendered output to stderr instead of stdout ([pm-context-ubca](https://github.com/unbraind/pm-context/blob/main/.agents/pm/issues/pm-context-ubca.toon))

## 2026.7.13 - 2026-07-13

### Dependencies

- Bump pm-changelog from 2026.7.10 to 2026.7.11 ([#23](https://github.com/unbraind/pm-context/pull/23))
- Bump @unbrained/pm-cli from 2026.7.10 to 2026.7.11 ([#22](https://github.com/unbraind/pm-context/pull/22))

## 2026.7.11 - 2026-07-11

### Dependencies

- Bump actions/checkout from 6 to 7

## 2026.7.10-1 - 2026-07-10

### Added

- Full pm ecosystem production pass for pm-context ([pm-context-mssk](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-mssk.toon))

### Changed

- Refactor section validation, dedup deps, and refresh toolchain ([pm-context-m0ib](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-m0ib.toon))

### Fixed

- Adversarial review pass 2026-07-10 ([pm-context-i9z0](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-i9z0.toon))

### Other

- Full-cycle hardening wave: pm-context ([pm-context-eie5](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-eie5.toon))
- Harden release bun-verify so registry-mirror lag cannot block the GitHub release ([pm-context-p5bz](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-p5bz.toon))

## 2026.7.10 - 2026-07-10

### Other

- Ecosystem release readiness pass 2026-07-06 ([pm-context-m959](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-m959.toon))

## 2026.7.7 - 2026-07-07

No changes.

## 2026.7.6 - 2026-07-06

### Fixed

- Fix release CI ordering (publish-before-tag) ([pm-context-pwa5](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-pwa5.toon))

### Other

- Align Node engine with pm CLI runtime ([pm-context-o7on](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-o7on.toon))
- Align pm-context changelog check with full changelog output ([pm-context-9or3](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-9or3.toon))
- Refresh pm-context to latest pm CLI and changelog toolchain ([pm-context-o5k1](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-o5k1.toon))

## 2026.6.14 - 2026-06-14

### Other

- Regenerate CHANGELOG to drop the duplicate Unreleased section from pm-changelog issue 47 ([pm-context-fgmg](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-fgmg.toon))

## 2026.6.13 - 2026-06-13

### Other

- Daily Release publish step runs prepublishOnly post-tag: align npm publish with --ignore-scripts ([pm-context-wvup](https://github.com/unbraind/pm-context/blob/main/.agents/pm/tasks/pm-context-wvup.toon))

## 2026.6.10 - 2026-06-10

No changes.

## 2026.6.9 - 2026-06-09

### Added

- Add compact format alias and recent activity section ([pm-context-8vgi](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-8vgi.toon))
- Add --neighborhood-depth for transitive context neighbors ([pm-context-qbmf](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-qbmf.toon))

## 2026.6.8 - 2026-06-08

No changes.

## 2026.6.7-2 - 2026-06-07

No changes.

## 2026.6.7-1 - 2026-06-06

No changes.

## 2026.6.7 - 2026-06-06

### Added

- Add agent handoff digest mode to context packs ([pm-context-opzn](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-opzn.toon))
- Build initial context pack command ([pm-context-0gyf](https://github.com/unbraind/pm-context/blob/main/.agents/pm/features/pm-context-0gyf.toon))

### Other

- Run tests during release readiness ([pm-context-cqmc](https://github.com/unbraind/pm-context/blob/main/.agents/pm/chores/pm-context-cqmc.toon))
