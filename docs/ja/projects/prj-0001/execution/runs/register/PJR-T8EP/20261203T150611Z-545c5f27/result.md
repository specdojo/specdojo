---
specdojo:
  id: prj-0001:xer-pjr-t8ep-20261203t150611z-545c5f27
  type: exec-result
  task_id: PJR-T8EP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-T8EP/20261203T150611Z-545c5f27/plan.md
  started_at: "2026-12-03T15:07:11.516Z"
  completed_at: "2026-12-03T15:16:22.269Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 対象文書の追跡済み pipeline JSON を commit 前に削除し、結果・criteria と同じ commit に含めるよう修正した。通常完了・再開・旧 run 記録に対応し、統合テストを追加した。変更ファイル: src/grade/run.ts、src/grade/pipeline-state.ts、tests/src/grade/commit.integration.test.ts、docs/ja/specdojo/references/command-reference.md、docs/ja/projects/prj-0001/controls/project-register/pjr-t8ep-grade-commit-pipeline-deletion.md。個票に対応結果と CHANGELOG の文案を記録した。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `src/grade/pipeline-state.ts`: 変更、+1 / -1 行
- `src/grade/run.ts`: 変更、+33 / -29 行
- `tests/src/grade/commit.integration.test.ts`: 変更、+134 / -2 行

## 3. 申し送り

- 親 runner で指定済みの型検査・lint・単体テスト・統合テストを実行し、追加した回帰ケースの成功を確認する。executor は指示に従い重複実行していない。
- 適用外の検証: `npm run validate:schema:file`（executor の変更対象に YAML ファイルがないため。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
