---
specdojo:
  id: prj-0001:xer-pjr-bmyx-20261201t132757z-d8bc0d24
  type: exec-result
  task_id: PJR-BMYX
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BMYX/20261201T132757Z-d8bc0d24/plan.md
  started_at: "2026-12-01T13:28:03.398Z"
  completed_at: "2026-12-01T13:41:29.059Z"
  agent: sol-executor
  block_reason: "parent validation failed: test-unit"
---

# Edit Result

## 1. 実施内容

- 長い schedule のタスク ID 変更に関するロジックの修正を行いました。
- 既存の暗黙 ID、長い明示 ID、および旧ハッシュ ID の互換性を維持するため、これらは生成時にそのまま維持し、新しく追加される ID に対してのみ短縮ルールを適用するよう `src/schedule/build.ts` と `src/schedule/schedule.ts` を更新しました。
- タスク ID の生成と検証に関する回帰テストを `tests/src/schedule/task-id.test.ts` に追加・更新しました。
- 関連するガイド `docs/ja/specdojo/guides/schedule-design-guide.md` および `docs/ja/specdojo/rulebooks/sch-rulebook.md` を更新しました。
- 実データ 46 件の ID 変更が 0 件（既存の ID が維持されていること）を確認しました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/schedule-design-guide.md`: ID 生成における短縮ルールの変更に関する記述を更新しました。
- `docs/ja/specdojo/rulebooks/sch-rulebook.md`: タスク ID の生成および維持に関するルールを更新しました。
- `src/schedule/build.ts`: ID 生成プロセスにおける短縮ロジックの適用範囲を修正しました。
- `src/schedule/schedule.ts`: 既存の ID を維持するためのロジックを実装しました。
- `tests/src/schedule/task-id.test.ts`: 短縮された新 ID と、維持される既存 ID の両方を検証するテストを追加しました。

## 3. 申し送り

- 既存の暗黙 ID・長い明示 ID・旧ハッシュ ID は、実行状態との対応を保つため維持します。短縮は新しく追加する組だけに適用します。
- 今回の `run` の `evidence.json` が未生成のため、`records-only` 検査は欠落 1 件で失敗しています。reporter または runner が生成した後に再実行してください。前回からの `commit tree` 検査と実データの `exec status` も親側で確認してください。
- パス長の `dry-run` は対象内の超過 0 件、過去の超過 331 件です。既存の長いパスは維持されます。型検査・`lint`・単体テストなどの指定済み親検証と `result` 記入は runner または reporter が担当します。
- 既存の暗黙 ID・長い明示 ID・旧ハッシュ ID は、実行状態との対応を保つため維持する。短縮は新しく追加する組だけに適用する。判断と検証結果は個票の対応結果に記載済み。
- 今回の run の `evidence.json` が未生成のため、records-only 検査は欠落1件で失敗した。reporter／runner が生成した後に再実行すること。前回からの commit tree 検査と実データの exec status も親側で確認すること。
- パス長の dry-run は対象内の超過0件、過去の超過331件。既存の長いパスは残る。型検査・lint・単体テストなどの指定済み親検証と result 記入は runner／reporter が担当する。
- 適用外の検証: `npm run validate:schema:file`（成果物の YAML／YML ファイルを変更していない。）

## 4. 進め方

Windows のパス長制限を考慮し、新しく 생성されるタスク ID を短縮する仕組みを導入しました。ただし、既存のタスク ID（暗黙的なものや長い明示的なもの）が変更されると管理上の不都合が生じるため、既存の ID はそのまま維持し、新しい ID に対してのみ短縮ルールを適用するようロジックを調整しました。これに伴い、関連するドキュメントとテストコードを更新しました。
