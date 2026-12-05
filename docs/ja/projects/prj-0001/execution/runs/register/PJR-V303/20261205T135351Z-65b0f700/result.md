---
specdojo:
  id: prj-0001:xer-pjr-v303-20261205t135351z-65b0f700
  type: exec-result
  task_id: PJR-V303
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-V303/20261205T135351Z-65b0f700/plan.md
  started_at: "2026-12-05T13:54:00.252Z"
  completed_at: "2026-12-05T14:01:59.950Z"
  agent: neon-executor
---

# Edit Result

## 1. 実施内容

- plan または result が欠けた組（missing）に属するファイルを moves・updates から除外して旧配置に残し、files と reason を出力するよう migrate-run-records.ts を修正した。単体・実 Git 統合テスト、ライフサイクルガイド、個票の対応結果（CHANGELOG 文案含む）を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+8 / -7 行
- `src/migrations/migrate-run-records.ts`: 変更、+66 / -21 行
- `tests/src/migrations/migrate-run-records.integration.test.ts`: 変更、+164 / -32 行
- `tests/src/migrations/migrate-run-records.test.ts`: 変更、+54 / -5 行

## 3. 申し送り

- なし

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
