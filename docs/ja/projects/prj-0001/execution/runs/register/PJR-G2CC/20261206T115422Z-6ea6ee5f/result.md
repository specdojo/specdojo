---
specdojo:
  id: prj-0001:xer-pjr-g2cc-20261206t115422z-6ea6ee5f
  type: exec-result
  task_id: PJR-G2CC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-G2CC/20261206T115422Z-6ea6ee5f/plan.md
  started_at: "2026-12-06T11:54:30.793Z"
  completed_at: "2026-12-06T12:11:09.974Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- New exec events are written to exec/events/&lt;task ID&gt;/&lt;UTC&gt;-&lt;8-hex random&gt;[-&lt;n&gt;].json (by and type kept only in the file). Reading, ordering, exec validate --records-only (working tree and --commit), the path-length check and exec watch handle both the old flat layout and the new one. Added `specdojo exec move-events` (--dry-run lists source and destination; a real run moves and stages without committing). Tests cover the new layout, the sync/exec-events branch, commit scope, and identical state and order before and after a move (including a copy of all 4,001 prj-0001 events). Updated the versioning guide, plan/result lifecycle guide and related docs, and the ticket's work table and results. The actual prj-0001 move is left to the orchestrator after integration.

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+10 / -4 行
- `docs/ja/specdojo/guides/record-event-versioning-guide.md`: 変更、+31 / -11 行
- `docs/ja/specdojo/guides/schedule-operation-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+2 / -1 行
- `src/commands/watch.ts`: 変更、+13 / -6 行
- `src/exec/commands.ts`: 変更、+2 / -0 行
- `src/exec/event-records.ts`: 変更、+24 / -18 行
- `src/exec/events.ts`: 変更、+10 / -8 行
- `src/exec/record-path-budget.ts`: 変更、+2 / -1 行
- `src/exec/validate-records-commit.ts`: 変更、+3 / -1 行
- `tests/src/commands/watch-scan.integration.test.ts`: 変更、+4 / -2 行
- `tests/src/exec/event-records.test.ts`: 変更、+42 / -3 行
- `tests/src/exec/events.test.ts`: 変更、+41 / -2 行
- `tests/src/exec/pipeline-e2e-fixture.ts`: 変更、+3 / -4 行
- `tests/src/exec/pipeline-e2e-resume-restart.integration.test.ts`: 変更、+6 / -10 行
- `tests/src/exec/release-all-blocked.test.ts`: 変更、+8 / -16 行
- `tests/src/exec/release-reset-worktree.integration.test.ts`: 変更、+2 / -2 行
- `tests/src/exec/reopen-command.test.ts`: 変更、+12 / -12 行
- `tests/src/exec/trailing-records.integration.test.ts`: 変更、+27 / -0 行
- `tests/src/exec/validate-records-commit.integration.test.ts`: 変更、+28 / -0 行
- `tests/src/exec/validate-records.test.ts`: 変更、+5 / -0 行
- `tests/src/register/register-branch.integration.test.ts`: 変更、+9 / -4 行
- `tests/src/register/sync-branches.integration.test.ts`: 変更、+4 / -1 行
- `tools/e2e/exec-run-e2e.ts`: 変更、+4 / -4 行
- `src/exec/event-paths.ts`: 追加、+77 / -0 行
- `src/exec/move-events.ts`: 追加、+209 / -0 行
- `tests/src/exec/move-events.integration.test.ts`: 追加、+129 / -0 行
- `tests/src/exec/move-events.test.ts`: 追加、+244 / -0 行

## 3. 申し送り

- prj-0001 move (orchestrator, main working tree, after integration): run `npx specdojo exec move-events --project prj-0001 --dry-run` and confirm 4001 to move, 0 skipped; run it for real and commit the staged moves; check that `npx specdojo exec validate --project prj-0001 --records-only` passes and that a second --dry-run shows 0 to move. prj-0001 has sync enabled, so push develop and then run `register branch-refresh --sync exec-events`. Until then the old layout on the sync branch is read; state is unaffected.
- `_ASSUMPTION_:` the versioning guide said changing file names or layout requires raising `v`. Contents are unchanged, both layouts are read, and a move tool exists, so this keeps `v: 1` and rewrites that rule in the guide. Please confirm in review.
- An older CLI still reads events in the new layout, but its `exec validate --records-only` reports them as `[event-filename]`. Everyone on the same project should update the CLI first (noted in the ticket's CHANGELOG items).
- CHANGELOG items are in the ticket's results section (change, addition, migration note).

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
