---
specdojo:
  id: prj-0001:xer-pjr-nkm7-20261206t134000z-50ec54a3
  type: exec-result
  task_id: PJR-NKM7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NKM7/20261206T134000Z-50ec54a3/plan.md
  started_at: "2026-12-06T13:40:55.728Z"
  completed_at: "2026-12-06T13:44:44.114Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 3 回目: migrate-record-layout が朝報告を移すときに文書 id を書き換えないようにし、ガイドの一覧・移行の説明を「id は移す前の値を保つ」に直し、移した後も文書の索引で移す前の id が移した先へ解決するテストを足した。個票の作業内容 No.13 と対応結果を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+10 / -10 行
- `src/migrations/migrate-record-layout.ts`: 変更、+2 / -8 行
- `tests/src/migrations/migrate-record-layout.integration.test.ts`: 変更、+19 / -2 行

## 3. 申し送り

- 作業内容 No.10（prj-0001 の記録の移行）と No.11（`npm test` 相当）は引き続き specdojo-orchestrator の担当で open のまま。No.11 は親の検証の `test:unit`・`test:integration`・`typecheck` を result の evidence で確かめてから done にする。
- prj-0001 の朝報告 12 件はオーケストレーターが id を戻し済み（`89c3dbdad9`）のため、本 run では記録を書き換えていない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
