---
specdojo:
  id: prj-0001:xer-pjr-jssa-20261205t004728z-4488aa13
  type: exec-result
  task_id: PJR-JSSA
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JSSA/20261205T004728Z-4488aa13/plan.md
  started_at: "2026-12-05T00:48:33.073Z"
  completed_at: "2026-12-05T01:04:00.645Z"
  agent: sol-executor
  block_reason: "parent validation failed: test-integration"
---

# Edit Result

## 1. 実施内容

- PJR-JSSA（U-02・U-03・U-06・U-07）に基づき、`fifo` 戦略を Ready 到着順へ変更し、ID 比較を文字コード順に統一し、`exec run --auto` の `--strategy` 検証を追加し、名簿 schema（`pm-members.schema.yaml`・`agent-members.schema.yaml` の `scheduler_strategy`）から未実装の `dependency-first`・`manual` を除外した。
- 実装（`src/exec/` 配下・`src/schedule/schedule.ts`）、ドキュメント・サンプル・rulebook・schema（`docs/` 配下）、および回帰テスト・fixture（`tests/` 配下）を更新した。
- executor 実行の整形・schema 個別検証・履歴リンク・登録簿ビルド・秘密情報チェック・`git diff --check`、および runner 実行の `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run test:docs`・`npm run validate:schema`・`npm run lint:md:changed`・`npm run lint:fm:changed`・`npm run lint:mermaid`・`npm run lint:d2` は通過したが、`npm run test:integration` は `exec resume --task` のアサーション失敗により失敗した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/schedule-operation-guide.md`: Ready 到着順の `fifo` および到着時刻の記録がない旧タスクの補完・扱いに関する運用ガイドの記述を更新した。
- `docs/ja/specdojo/references/command-reference.md`: スケジュール・実行コマンドのリファレンス記述を今回の戦略仕様と `--strategy` 検証に合わせて更新した。
- `docs/ja/specdojo/rulebooks/pm-members-rulebook.md`: `scheduler_strategy` から未実装の `dependency-first`・`manual` を除外したことに伴い rulebook の記述を更新した。
- `docs/ja/specdojo/samples/pm-members-sample.yaml`: 更新後の `pm-members.schema.yaml` に適合するようサンプルファイルを更新した。
- `docs/specdojo/schemas/v1/agent-members.schema.yaml`: `scheduler_strategy` の定義から未実装の `dependency-first`・`manual` を除外した。
- `docs/specdojo/schemas/v1/pm-members.schema.yaml`: `scheduler_strategy` の定義から未実装の `dependency-first`・`manual` を除外した。
- `src/exec/commands.ts`: タスク選択・実行コマンド定義を戦略検証および関連変更に合わせて更新した。
- `src/exec/events.ts`: Ready 到着時刻の参照・記録に関わるイベント処理を更新した。
- `src/exec/run/register-command.ts`: `exec run` コマンド登録処理を今回の `--strategy` 検証・戦略処理に合わせて更新した。
- `src/exec/run/schedule-mode.ts`: `exec run --auto` における `--strategy` 検証およびスケジュールモード処理を更新した。
- `src/exec/schedule/cpm.ts`: ID 比較やスケジュール計算処理を文字コード順・新仕様に合わせて更新した。
- `src/exec/schedule/ready.ts`: `orderReadyIds` 等の Ready タスク並び替え処理を Ready 到着順（`fifo`）および文字コード順の ID 比較へ更新した。
- `src/exec/schedule/schedule.ts`: `src/exec/schedule` 配下のスケジュール統合処理を `fifo` 到着順・戦略仕様に合わせて更新した。
- `src/exec/types.ts`: スケジュール・戦略・Ready 到着順に関連する型定義を更新した。
- `src/schedule/schedule.ts`: スケジュール処理を今回の戦略・並び順仕様に合わせて更新した。
- `tests/docs/specdojo/schemas/pm-members-schema.test.ts`: `pm-members.schema.yaml` の `scheduler_strategy` 変更に合わせた schema テストを更新した。
- `tests/fixtures/yaml-pages/specdojo--pm-members-sample.md.snap`: `pm-members-sample.yaml` の更新に伴うスナップショット fixture を更新した。
- `tests/fixtures/yaml-pages/specdojo--pm-members-sample.yaml`: 更新後の `pm-members.schema.yaml` に適合するようテスト用 YAML fixture を更新した。
- `tests/src/exec/plan-markdownlint.integration.test.ts`: `exec` 関連の統合テストを更新した。
- `tests/src/exec/run/track-filter.test.ts`: `exec run` のトラック・戦略関連テストを更新した。
- `tests/src/exec/schedule/cpm.test.ts`: 文字コード順の ID 比較やスケジュール計算のテストを更新した。
- `tests/src/exec/schedule/ready.test.ts`: Ready 並び替え・文字コード順 ID 比較のテストを更新した。
- `tests/src/exec/scheduler-command.test.ts`: スケジューラコマンドおよび `--strategy` 検証のテストを更新した。
- `src/exec/schedule/fifo.ts`: Ready 到着時刻に基づく `fifo` 順序付けロジックを新規作成した。
- `tests/src/exec/schedule/fifo.test.ts`: Ready 到着順 `fifo` ロジックの単体テストを新規作成した。

## 3. 申し送り

- runner 実行の `npm run test:integration` が `exec resume --task` のテストで失敗した（`expected [ 'block', 'claim', 'note' ] to deeply equal [ 'block', 'claim' ]`、ログ: `docs/ja/projects/prj-0001/execution/runs/register/PJR-JSSA/20261205T004728Z-4488aa13/parent-validation-attempt-1-test-integration.log`）。`npm run test:unit`・`npm run test:docs`・`npm run typecheck`・`npm run lint:ts`・`npm run validate:schema` 等の他の runner 検証は通過している。
- 到着時刻の記録がない旧タスクは最初の既存イベント時刻で補完する。イベントもない記録前の直接選択では時刻不明として先に置き、計画順で決める。過去の実際の到着時刻は復元できない。この扱いを個票と運用ガイドに記載した。
- 未実装の dependency-first・manual は schema 検査でもエラーとした。従来も scheduler では実行時エラーになる値であり、利用可能な機能の廃止には当たらないと判断した。既存名簿の検査は通過し、保護された設定の変更は不要。
- CHANGELOG の文案を個票に記録した。Changed:「タスク選択の fifo を Ready になった順に変更。同時刻は計画順で選び、ID 比較をロケールに依存しない文字コード順に統一した。」Fixed:「exec run --auto --strategy の不正値を scheduler と同じエラーで拒否するよう修正し、名簿 schema から未実装の dependency-first・manual を除いた。」
- 型検査・lint・単体／統合テスト・schema 一括検査など、指定された親検証は重複実行していない。親 runner の結果で確認する。業務仕様への決定反映は既存の PJR-V875 が担当する。

## 4. 進め方

決定事項（U-02・U-03・U-06・U-07）に基づき、Ready 到着時刻の算出と `fifo` 順序付け・文字コード順の ID 比較を `src/exec/schedule/` 等へ実装し、`exec run --auto` に `--strategy` 検証を追加した上で、名簿 schema・rulebook・サンプル・ガイド・リファレンスおよび回帰テストを一貫して更新した。
