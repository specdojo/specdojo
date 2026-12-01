---
specdojo:
  id: prj-0001:xer-pjr-sx7g-20261201t142016z-cbc5817c
  type: exec-result
  task_id: PJR-SX7G
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SX7G/20261201T142016Z-cbc5817c/plan.md
  started_at: "2026-12-01T14:20:22.868Z"
  completed_at: "2026-12-01T14:41:43.209Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Before the merge into develop, the exec branch's in-between commits (start/prepare checkpoint, deliverable, integration-stage state, review, post-wait merge) are squashed into one commit. This covers exec run --register and schedule task worktree runs. A failed merge restores the branch. A successful run now adds 2 commits to develop without the sync branch and 3 develop-made commits with it; with sync, git log still shows 6 because the 3 sync-branch commits remain. Added integration tests for the counts and for register --resume and schedule exec resume --task. Updated the exec worktree guide, the command reference and the ticket.

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更、+2 / -2 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+2 / -2 行
- `src/exec/run/register-worktree.ts`: 変更、+3 / -0 行
- `src/exec/run/schedule-task.ts`: 変更、+2 / -0 行
- `src/exec/worktree-ops-merge.ts`: 変更、+94 / -0 行
- `src/exec/worktree-ops.ts`: 変更、+2 / -0 行
- `tests/src/exec/pipeline-e2e.integration.test.ts`: 変更、+23 / -8 行
- `tests/src/exec/register-pipeline-e2e.integration.test.ts`: 変更、+19 / -0 行
- `tests/src/exec/worktree-ops.integration.test.ts`: 変更、+93 / -0 行

## 3. 申し送り

- Decision to confirm: the ticket's 2-3 commit target was counted as commits made on develop. Without the register sync branch a successful run adds 2 (squashed commit + merge commit). With it, develop gets 3 (squashed commit, merge commit, sync intake merge commit). The start, publish-response and review commits stay on the sync branch and enter develop through the intake merge, so git log shows 6 per run (was 8).
- Remaining work (ticket work table row 6, left open): fold the sync branch's publish-response commit into the review commit to reduce sync commits from 3 to 2. Proposal: add a hidden option to `register review --commit` that does the 3-way response merge inside the same sync worktree operation, and move `publishRegisterTicket` to just before the review transition. This changes the current order (the ticket is restored before the exec commit), so it needs a design that cannot lose the response; it should be a separate item.
- The merge commit is kept rather than squashing to a single commit. `isExecBranchMergedIntoCurrent` and `integratedCommitRange` use it to detect an already-integrated run and to find the post-review and post-integration diff range.
- Two schedule pipeline E2E tests checked the exec branch's separate commit (`^2~1`). They were rewritten to check the squashed commit (`^2`) and the plan content as prepared.
- The CHANGELOG entry and the user-visible changes are drafted in the ticket's 'CHANGELOG に書く事項' section. CHANGELOG.md itself was not changed. No protected configuration change was needed.

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
