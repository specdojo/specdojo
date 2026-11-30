---
specdojo:
  id: prj-0001:xer-pjr-fb3d-20261129t003950z-d39d6a52
  type: exec-result
  task_id: PJR-FB3D
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FB3D/pjr-fb3d-20261129T003950Z-d39d6a52/plan.md
  started_at: "2026-11-29T00:39:55.583Z"
  completed_at: "2026-11-29T00:47:21.928Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- partitionCommitTargets now reports legacy exec/plans|results plan/result changes (other than the current run's plan) as out of scope, so assertCommitScope blocks integration and keeps the worktree. Added an integration test; ticket updated with results, investigation, decisions, and CHANGELOG draft.

## 2. 変更ファイル

- `src/exec/worktree-ops-commit.ts`: 変更、+7 / -3 行
- `tests/src/exec/worktree-ops.integration.test.ts`: 変更、+50 / -0 行

## 3. 申し送り

- 決めたこと: 今の run の plan（`planRel`）が旧い置き場にある場合は報告の対象に足さなかった。完了条件の「今の run 自身の plan・result の扱いは変えない」を優先した。`runs/` 配下の今の run の plan は従来どおり報告されて止まる。
- `isCommitTargetPath` が外す残り（`.specdojo/doc-index.json`・`tmp/`・`exec/events/`・`generated/`）は、生成物か runner が扱う記録なので、報告せずに捨ててよいと判断した（個票の対応結果に理由を書いた）。
- CHANGELOG に書く事項（区分 Fixed と行の文案）は個票の「CHANGELOG に書く事項」にある。`CHANGELOG.md` は変えていない。
- 作業内容 No.3（統合の後に JSEY で runner の動きを確かめる）は orchestrator の作業として open のまま残した。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
