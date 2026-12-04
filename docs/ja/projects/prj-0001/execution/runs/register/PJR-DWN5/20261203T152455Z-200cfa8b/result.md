---
specdojo:
  id: prj-0001:xer-pjr-dwn5-20261203t152455z-200cfa8b
  type: exec-result
  task_id: PJR-DWN5
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-DWN5/20261203T152455Z-200cfa8b/plan.md
  started_at: "2026-12-03T15:25:01.756Z"
  completed_at: "2026-12-03T15:44:47.903Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 個票 docs/ja/projects/prj-0001/controls/project-register/pjr-dwn5-prune-commands-approaches.md に、全148コマンド・20 approach の利用根拠、整理案、影響・移行方法・優先順を記載しました。コード・利用文書・設定・result・登録簿の状態は変更していません。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 整理案の採否と互換期間を利用者が決めた後、別項目で実施する。互換別名・無作用/非対応オプションの整理を優先する。
- C1: exec scaffold のレビュー観点生成の移行先は要判断。C5: trial の継続用途と active な比較記録4件の扱い、register renumber の配布先での必要性は未決。
- C2 の内部起動・配布hook移行、A1/A2 の approach 統合は、旧記録の読取り・再開互換を伴う別項目として扱う。提案した新フィールドは未実装。
- 字面参照件数と実行件数を区別して記録した。最終CLI起動日を特定できないものは不明とした。指定された親検証は runner に委ねる。
- 適用外の検証: `npm run validate:schema:file`（executor の変更対象はMarkdown個票のみで、YAML変更がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
