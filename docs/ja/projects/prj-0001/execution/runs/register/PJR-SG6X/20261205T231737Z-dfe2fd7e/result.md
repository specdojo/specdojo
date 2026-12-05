---
specdojo:
  id: prj-0001:xer-pjr-sg6x-20261205t231737z-dfe2fd7e
  type: exec-result
  task_id: PJR-SG6X
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SG6X/20261205T231737Z-dfe2fd7e/plan.md
  started_at: "2026-12-05T23:17:44.350Z"
  completed_at: "2026-12-05T23:32:44.605Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- grade run に --worktree / --in-place と exec-defaults の `run.grade_execution`（未設定は in-place）を追加した。worktree では文書ごとに worktree のブランチへ commit し、run の最後に 1 件へ畳んで現在のブランチへ 1 回で取り込む（件名に run id と文書数、本文に一覧）。途中で止まっても済んだ分を取り込み、同じ run id で再開できる。統合先とぶつかったときは取り込まずに worktree を残して止まる。exec の worktree の中で動く review 前の grade と job-grade-kata / job-grade-deliverable には --in-place を付けた。--path のヘルプを繰り返しの指定と分かる説明にした。統合テスト・単体テスト、コマンドリファレンス・exec 設定ガイド・exec 運用ガイド、個票の対応結果（使い回した部品の表、入口の表、CHANGELOG の文案）を更新した。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/jobs/job-grade-deliverable.yaml`: 変更、+3 / -1 行
- `docs/ja/projects/prj-0001/jobs/job-grade-kata.yaml`: 変更、+3 / -1 行
- `docs/ja/specdojo/guides/exec-config-guide.md`: 変更、+2 / -0 行
- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+14 / -0 行
- `docs/specdojo/schemas/v1/exec-defaults.schema.yaml`: 変更、+8 / -0 行
- `src/exec/agent-config.ts`: 変更、+15 / -0 行
- `src/grade/command-run.ts`: 変更、+14 / -2 行
- `src/grade/command-shared.ts`: 変更、+1 / -1 行
- `src/grade/run.ts`: 変更、+217 / -17 行
- `src/review/grade.ts`: 変更、+3 / -0 行
- `src/shared/agent-plan.ts`: 変更、+29 / -0 行
- `src/specdojo.ts`: 変更、+3 / -0 行
- `tests/src/exec/agent-config.test.ts`: 変更、+14 / -0 行
- `tests/src/review/grade.test.ts`: 変更、+1 / -0 行
- `src/exec/grade-worktree.ts`: 追加、+227 / -0 行
- `tests/src/grade/integration-message.test.ts`: 追加、+28 / -0 行
- `tests/src/grade/run-worktree.integration.test.ts`: 追加、+190 / -0 行

## 3. 申し送り

- 保護された設定の案（反映はオーケストレーター）: .specdojo/exec-defaults.yaml の run を次の全文にする。 # register 項目は失敗時の変更と再開用 checkpoint を隔離するため、既定で task worktree # を使う。短時間の軽微な作業を現在の作業ツリーで行う場合だけ --in-place を明示する。 # grade run も既定で worktree で評価し、結果を run の最後に 1 回で取り込む（PJR-SG6X）。 run: `register_execution:` worktree `grade_execution:` worktree 個票の作業内容 No 7 はこのため open のまま残した。
- `grade run` は `exec stop` などの中断の合図を見ていない（in-place も同じ）。強制終了の後は、同じ `--run-id` の再実行で残った worktree から取り込む。この経路は統合テストでは確かめていない。
- CHANGELOG の文案は個票の「CHANGELOG に書く事項」にある（区分は主に「追加」、review 前の grade・job の --in-place と --path のヘルプは「変更」）。CHANGELOG.md は変えていない。
- job-grade-kata / job-grade-deliverable の `run.idempotency_key`（command-v10）は上げていない。--in-place は設定が無い今の動きと同じで、同じ Run の再試行の結果を変えないため。
- tmp/run-worktree-append.ts（作業用のファイル）は削除の承認が要ったため残っている。tmp/ 配下なので commit には入らない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
