---
specdojo:
  id: prj-0001:xer-pjr-wg00-20261205t113555z-693ec65e
  type: exec-result
  task_id: PJR-WG00
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WG00/20261205T113555Z-693ec65e/plan.md
  started_at: "2026-12-05T11:36:04.668Z"
  completed_at: "2026-12-05T11:54:39.431Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 既存変更を完了条件と照合し、本実行直前の移行先ディレクトリの衝突検出と統合テストを補強しました。build・配布内容・文書検査は成功しました。単体・統合テストなどの指定検査は親 runner が実行します。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+49 / -1 行
- `src/migrations/migrate-run-records.ts`: 追加、+419 / -0 行
- `tests/src/migrations/migrate-run-records.integration.test.ts`: 追加、+398 / -0 行
- `tests/src/migrations/migrate-run-records.test.ts`: 追加、+98 / -0 行

## 3. 申し送り

- オーケストレーターは plan/resultライフサイクルガイドの「npm tarball からの導入確認」に従い、tarball を空リポジトリへ導入して確認してください。executor では npm pack の dry-run による移行用 JS の収録まで確認済みです。個票にも記載しました。
- 不足する元記録は生成しません。孤立した evidence や human 以外の result のみの run は、移行後も配置検査で欠落となります。元記録を補うか、対象外として保管するかの判断が必要です。個票にも記載しました。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
