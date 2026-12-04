---
specdojo:
  id: prj-0001:xer-pjr-pme9-20261202t144032z-6d31d40e
  type: exec-result
  task_id: PJR-PME9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PME9/20261202T144032Z-6d31d40e/plan.md
  started_at: "2026-12-02T14:40:39.102Z"
  completed_at: "2026-12-02T14:50:02.760Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- guarded-push に --expect を追加。ロック内で先端を照合し、不一致なら送信せず終了コード 1 と指定値・現在値・差分件数を表示する。dry-run に Tip を追加し、単体・統合テスト、コマンドリファレンス、個票を更新した。指定済み親検証は runner が実施する。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+6 / -1 行
- `src/commands/guarded-push.ts`: 変更、+17 / -1 行
- `tests/src/commands/guarded-push.integration.test.ts`: 変更、+145 / -55 行
- `tests/src/commands/guarded-push.test.ts`: 変更、+18 / -0 行

## 3. 申し送り

- 保護された指示の改訂案を個票 5.2 節へ記録した。dry-run で範囲・件数と Tip の SHA を提示し、毎回承認を得て、同じ project・branch・remote に --expect &lt;提示した SHA&gt; を付けて実行する。不一致時は再表示・再承認し、承認なしに指定値を更新・省略しない。利用者の承認後にオーケストレーターが指示本文・Safety 相当箇所・配布原本へ反映し、SSOT のラッパーを同期する。
- CHANGELOG に書く事項（Added）: guarded-push --expect &lt;sha&gt; で承認した先端を指定できるようにしました。dry-run の Tip の SHA と実行時の先端が異なる場合は、差分件数を示して送信を停止します。CHANGELOG.md 自体は変更していない。
- 適用外の検証: `npm run validate:schema:file`（変更した YAML / YML ファイルがないため。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
