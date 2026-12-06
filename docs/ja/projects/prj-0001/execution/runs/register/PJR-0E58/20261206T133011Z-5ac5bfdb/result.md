---
specdojo:
  id: prj-0001:xer-pjr-0e58-20261206t133011z-5ac5bfdb
  type: exec-result
  task_id: PJR-0E58
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0E58/20261206T133011Z-5ac5bfdb/plan.md
  started_at: "2026-12-06T13:31:14.085Z"
  completed_at: "2026-12-06T13:38:42.490Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 2 回目の直しを終えた。exec-events の専用ブランチを有効にした project では、入口が統合ブランチで `events` の段を移さず `deferred` に手順を示し、専用ブランチの worktree で流したときだけ `events` の段を移して stage する。専用ブランチを有効にした fixture で guard・`branch-push`・`branch-merge` まで通る統合テストを足し、お知らせ・ガイド・CLI リファレンス・個票を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+9 / -6 行
- `docs/ja/specdojo/guides/record-event-versioning-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+3 / -3 行
- `src/migrations/migrate-records.ts`: 変更、+102 / -8 行
- `templates/notices/records-migration-0-15.yaml`: 変更、+3 / -2 行
- `tests/src/migrations/migrate-records.integration.test.ts`: 変更、+112 / -3 行

## 3. 申し送り

- `exec move-events` を単独で流したときの案内（`src/exec/move-events.ts` の note）は PJR-G2CC の 2 回目の範囲として変えていない。G2CC の直しが入ったら、入口の `deferred` の手順と文言が食い違わないかを確かめる。
- prj-0001 で入口を流して移すものが無いことを確かめるのは、統合の後にオーケストレーターが行う（個票の作業内容 6）。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる（個票の作業内容 7）。
- CHANGELOG（0.15.0）に、専用ブランチを有効にした project では `events` の段を専用ブランチの worktree で流す（`deferred`）変更を足す。文言は個票の対応結果にある。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
