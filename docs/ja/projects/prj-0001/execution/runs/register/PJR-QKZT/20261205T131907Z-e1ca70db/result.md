---
specdojo:
  id: prj-0001:xer-pjr-qkzt-20261205t131907z-e1ca70db
  type: exec-result
  task_id: PJR-QKZT
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QKZT/20261205T131907Z-e1ca70db/plan.md
  started_at: "2026-12-05T13:20:28.707Z"
  completed_at: "2026-12-05T13:27:34.167Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 原因は、wait の commit（`commitRegisterState`）が実行記録を pathspec commit で入れるため、pre-commit の整形（`stage_fixed`）が一時 index にしか入らず、後片付けも登録簿のファイルしか見直さないことだった。統合テストで再現した。wait の commit の後に、作業ツリーが HEAD と同じ対象だけ index を HEAD へ戻すようにした。`mergeRegisterBranch` は、実行記録だけのずれなら自分で戻して進み、ほかの staged の変更があれば対象と `specdojo git -- restore --staged -- &lt;path&gt;` を示して止まる。統合テスト 5 件を追加し、個票の影響範囲・対応結果・CHANGELOG に書く事項・関連ドキュメントを更新した。

## 2. 変更ファイル

- `src/exec/run/register-state.ts`: 変更、+15 / -1 行
- `src/shared/register-merge.ts`: 変更、+48 / -3 行
- `tests/src/exec/register-wait-index.integration.test.ts`: 追加、+189 / -0 行

## 3. 申し送り

- CHANGELOG に書く事項（区分: 不具合修正）は個票の対応結果に文案を書いた。`CHANGELOG.md` は変えていない。
- 変更ファイル: `src/exec/run/register-state.ts`、`src/shared/register-merge.ts`、`tests/src/exec/register-wait-index.integration.test.ts`（新規）、個票 `pjr-qkzt-stale-index-after-parent-validation-failure.md`。
- `register --commit`・grade・イベント・登録簿の wait の commit 以外の pathspec commit（`commitTrailingRunRecords`、`commitRegisterItemChanges`）は、後片付けで `worktreeStatusPaths` から対象すべてを見直すため、同じずれは残らない見込み。ただし統合テストでは確かめていない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
