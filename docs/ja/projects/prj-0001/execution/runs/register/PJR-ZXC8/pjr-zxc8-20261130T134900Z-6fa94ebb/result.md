---
specdojo:
  id: prj-0001:xer-pjr-zxc8-20261130t134900z-6fa94ebb
  type: exec-result
  task_id: PJR-ZXC8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZXC8/pjr-zxc8-20261130T134900Z-6fa94ebb/plan.md
  started_at: "2026-11-30T13:49:08.483Z"
  completed_at: "2026-11-30T14:15:12.957Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- New runs are now stored at runs/&lt;origin&gt;/&lt;item&gt;/&lt;UTC&gt;-&lt;rand&gt;/ and no longer repeat the item ID. Run IDs and plan doc ids are unchanged. Old directory names are still read. Added `exec shorten-run-dirs [--dry-run]` to move existing records. On prj-0001 the longest path goes from 263 to 185 characters; the dry-run moves 1,928 directories and the count over 200 characters drops from 492 to 0. The prj-0001 records have not been moved yet. Updated the guides, the references and the ticket.

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+27 / -0 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+24 / -23 行
- `docs/ja/specdojo/references/directory-layout-reference.md`: 変更、+1 / -1 行
- `src/exec/commands.ts`: 変更、+3 / -0 行
- `src/exec/register-resume.ts`: 変更、+21 / -16 行
- `src/exec/watch-scan.ts`: 変更、+7 / -1 行
- `src/shared/run-records.ts`: 変更、+82 / -18 行
- `tests/src/exec/register-resume.integration.test.ts`: 変更、+3 / -2 行
- `tests/src/exec/register-resume.test.ts`: 変更、+2 / -1 行
- `tests/src/exec/run-records.test.ts`: 変更、+78 / -0 行
- `tests/src/exec/run/inplace.test.ts`: 変更、+2 / -6 行
- `tests/src/exec/validate-records.test.ts`: 変更、+11 / -0 行
- `tests/src/exec/worktree-ops.integration.test.ts`: 変更、+2 / -1 行
- `src/exec/shorten-run-dirs.ts`: 追加、+206 / -0 行
- `tests/src/exec/shorten-run-dirs.test.ts`: 追加、+124 / -0 行

## 3. 申し送り

- Migrating the existing prj-0001 records (ticket work item No 5, still open): the executor cannot write the Git index from the sandbox, and run worktrees are still active, so it did not run the move. After runs finish and worktrees are cleaned up: run `specdojo exec shorten-run-dirs --project prj-0001 --dry-run` to check, then run it without `--dry-run`, stage with `git add -A docs/ja/projects/prj-0001/execution`, commit, and confirm with `exec validate --records-only` and a second `--dry-run` that shows 0 moves.
- Decision: `run_id` and plan doc ids keep the item ID (for example `pjr-zxc8-&lt;UTC&gt;-&lt;rand&gt;`); only the directory name drops it. When a run ID is rebuilt from a short directory, the item ID is added back (lowercase for register). As a result, the run ID in resume messages and in evidence `run_id` includes the item ID. Two resume expectations in the integration tests were updated to match.
- Decision: long file names inside a run (`parent-validation-metrics.jsonl`, `parent-validation-attempt-&lt;n&gt;-&lt;check&gt;.attempt-&lt;n&gt;.log`) are not shortened. Removing the repeated item ID already fits the 200-character budget, and renaming the files would require changing every reader and all existing records.
- Decision: the path-length budget is at most 200 characters from the repository root (260 minus 60 for the clone destination). It is not added to `exec validate --records-only`, because before the migration it would stop pre-push and CI. Decide separately whether to add it after the migration.
- Not changed: job runs (`runs/job/JBR-.../JBR-.../`) use the same value for run ID and item ID, so the name is still repeated. The ID is short and fits the budget.
- CHANGELOG.md is not changed. The draft lines and the migration note are in the ticket section "CHANGELOG に書く事項". No protected configuration was changed.

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
