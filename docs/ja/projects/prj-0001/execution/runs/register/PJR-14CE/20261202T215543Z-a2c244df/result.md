---
specdojo:
  id: prj-0001:xer-pjr-14ce-20261202t215543z-a2c244df
  type: exec-result
  task_id: PJR-14CE
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-14CE/20261202T215543Z-a2c244df/plan.md
  started_at: "2026-12-02T21:55:49.088Z"
  completed_at: "2026-12-02T22:06:31.743Z"
  agent: sol-executor
  block_reason: "parent validation failed: test-integration"
---

# Edit Result

## 1. 実施内容

- register の `run` が `waiting` 状態になった際、`evidence.json` の欠落によって他のコミットの `push` が失敗する問題を修正しました。
- `register-worktree` が `waiting` になった場合でも、保存済みの `state` および `evidence` を `commit` に含めるよう変更しました。
- `CI`、`push` フック、および再開後の記録検査をカバーする統合テストを追加しました。
- 既存の不完全な `run` に対する回帰テスト、運用ガイド、および個票の更新を行いました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-operation-guide.md`: `waiting` 時の `run` に対する動作の変更点を運用ガイドに追記しました。
- `src/exec/run/register-state.ts`: `waiting` 時の記録に `evidence` を含めるためのロジックを変更しました。
- `src/exec/run/register-worktree.ts`: `waiting` 時の `commit` 対象に保存済みの `state` と `evidence` を追加しました。
- `tests/src/exec/register-force-restart.integration.test.ts`: 既存の `--force-restart` に関する回帰テストを更新しました。
- `tests/src/exec/register-wait-records.integration.test.ts`: `waiting` 時の記録の整合性を検証する新しい統合テストを追加しました。

## 3. 申し送り

- 指定された型検査・`lint`・単体／統合テストは親 `runner` が実行してください。個票の作業行 4 は、その理由を記載して `open` にしています。
- 既存の不完全な旧 `run` は、再開して記録を揃えるか、従来の `--force-restart` による整理を使います。
- CHANGELOG 文案を個票に記載しました。区分: `Fixed`。`register` の `worktree` 実行が親検証や統合で `waiting` になった際、保存済み `evidence` も `wait` コミットに含め、ほかの変更の `push` が実行記録の欠けによる検査で止まる問題を修正。
- 指定された型検査・lint・単体／統合テストは親 runner が実行してください。個票の作業行 4 は、その理由を記載して open にしています。
- 既存の不完全な旧 run は、再開して記録を揃えるか、従来の `--force-restart` による整理を使います。
- CHANGELOG 文案を個票に記載しました。区分: Fixed。register の worktree 実行が親検証や統合で waiting になった際、保存済み evidence も wait commit に含め、ほかの変更の push が実行記録の欠落検査で止まる問題を修正。
- 適用外の検証: `npm run validate:schema:file`（executor が変更した YAML ファイルはありません。）

## 4. 進め方

1. `src/exec/run/register-state.ts` および `src/exec/run/register-worktree.ts` を修正し、`waiting` 状態の `run` において `evidence.json` などの重要な成果物が `commit` に含まれるようにしました。 2. `tests/src/exec/register-wait-records.integration.test.ts` にて、この動作の検証を行う統合テストを作成しました。 3. 運用ガイドおよび個票、回帰テストを更新し、一連の変更を完了させました。
