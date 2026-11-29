---
specdojo:
  id: prj-0001:xer-pjr-8at2-20261129t230807z-49649bc3
  type: exec-result
  task_id: PJR-8AT2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8AT2/pjr-8at2-20261129T230807Z-49649bc3/plan.md
  started_at: "2026-11-29T23:08:13.061Z"
  completed_at: "2026-11-29T23:45:26.792Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Split the sync lock per sync branch. The repository-wide lock is now held only for the fetch into `FETCH_HEAD` and for branch/worktree creation. Writes to a sync branch no longer take the root `register lifecycle` lock. Status-change commands now accept several `--id` values and record them in one commit and one push, writing nothing if any item fails. Under `--commit` the views are rebuilt once and the tickets are read once. Measured on a fixture: update --commit went from 5.95–6.71 s (31.1–219.1 s overlapping a run) to 3.86–4.30 s in both cases; five items take 6.6 s batched, against 27.1 s one at a time before. Added tests; updated the command reference, the register operation guide and the ticket.

## 2. 変更ファイル

- `docs/ja/specdojo/guides/register-operation-guide.md`: 変更、+6 / -2 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+4 / -2 行
- `src/register/command-types.ts`: 変更、+4 / -1 行
- `src/register/item.ts`: 変更、+30 / -1 行
- `src/register/register.ts`: 変更、+120 / -37 行
- `src/register/transition-commands.ts`: 変更、+71 / -22 行
- `src/register/views.ts`: 変更、+18 / -0 行
- `src/shared/register-branch.ts`: 変更、+102 / -21 行
- `src/shared/register-merge.ts`: 変更、+6 / -2 行
- `tests/src/register/commit-message.test.ts`: 変更、+36 / -1 行
- `tests/src/register/sync-lock-batch.integration.test.ts`: 追加、+348 / -0 行
- `tests/src/register/transition-commands.test.ts`: 追加、+31 / -0 行

## 3. 申し送り

- Decision (recorded in the ticket's 対応結果): the ticket said "the same lock as the run's integration", but on the sync path `register --commit` was taking `exec-lifecycle` inside the sync worktree, which nothing else takes. The real cause of the wait was the single sync lock `.git/specdojo/register/lock`, shared by the register and exec-events branches. I split it per branch. The repository-wide lock is held only for the fetch into the main worktree's `FETCH_HEAD` and for branch/worktree creation. `register branch-push` holds both locks throughout. `register branch-merge` and the intake during a run's integration stay inside `register lifecycle`, and take the repository-wide lock only for the fetch.
- Decision: batched writes cover only the status-change commands (close/reject/defer/reopen/start/wait/review), whose options are the same for every item. `update` is excluded because its values usually differ per item. `--id` accepts both repeats and commas. Under `--commit`, a failure rolls the declared targets back to HEAD, now also for a single item. A commit or hook failure leaves the files written, as before. Without `--commit`, items are written in order and the first failure stops the rest.
- Decision: of the three optional ideas, only the view rebuild is implemented, and only partly: views are rebuilt once under `--commit` and the tickets are read once. Rebuilding only the changed items, delaying the push, and making the sync worktree location configurable are left as proposals A–C in the ticket. If they are filed, add `--from PJR-8AT2`.
- Human check needed (open row 8 of the ticket's work table): the measurements used a fixture on ext4 with a local bare remote and no lefthook. Re-measure in the real environment (bind mount, lefthook, GitHub) with the `GIT_TRACE2_PERF` commands in the ticket, idle and while a run's integration is in progress, and clean up the measurement items with reject.
- Note: while processes on the old version (for example a long exec run started before the update) run alongside the new one, the old process holds only the shared lock, for its whole write. The new version cannot interleave with it, but it waits for it. Restarting long-running runs after the update avoids that wait.
- CHANGELOG draft: in the ticket's 「CHANGELOG に書く事項」 section (two Changed lines, one Added line). `CHANGELOG.md` was not changed. No protected settings were changed, and none need to be.
- The measurement scripts are in `tmp/pjr8at2/`, which is not committed.
- 人の確認が必要: `real-environment remeasurement of register --commit with GIT_TRACE2_PERF`（Run the commands in the ticket's 本物の環境での測り直し section from the host's develop, idle and overlapping a run's integration; the sandbox cannot write to the main .git or push to GitHub）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
