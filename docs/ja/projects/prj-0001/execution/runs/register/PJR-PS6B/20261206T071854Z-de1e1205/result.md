---
specdojo:
  id: prj-0001:xer-pjr-ps6b-20261206t071854z-de1e1205
  type: exec-result
  task_id: PJR-PS6B
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PS6B/20261206T071854Z-de1e1205/plan.md
  started_at: "2026-12-06T07:19:59.447Z"
  completed_at: "2026-12-06T07:22:28.772Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- migrate-run-records の本実行が参照の書き換えも stage するようにし、テスト・お知らせ・ガイド・リファレンス・個票を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+2 / -2 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `src/migrations/migrate-run-records.ts`: 変更、+4 / -1 行
- `templates/notices/run-records-relocation.yaml`: 変更、+4 / -2 行
- `tests/src/migrations/migrate-run-records.integration.test.ts`: 変更、+5 / -0 行

## 3. 申し送り

- CHANGELOG: migrate-run-records.js の本実行が、参照を書き換えたファイルも stage する（git status に RM が残らない）。--help の説明も更新。お知らせ run-records-relocation の確かめを、dashboard の build と 2 回目の --dry-run（moves が空）に変更し、exec status は確かめの手段にしない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
