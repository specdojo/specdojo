---
specdojo:
  id: prj-0001:xer-pjr-bmyx-20261201t125743z-8c6b80c9
  type: exec-result
  task_id: PJR-BMYX
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BMYX/20261201T125743Z-8c6b80c9/plan.md
  started_at: "2026-12-01T12:57:50.247Z"
  completed_at: "2026-12-01T13:15:46.009Z"
  agent: sol-executor
  block_reason: "parent validation failed: lint-ts, test-unit"
---

# Edit Result

## 1. 実施内容

- 長い `schedule` のタスク ID を、track 名と 4 桁の乱数へ変更する方式に変更しました。
- 保存・再生成・廃止・重複検出・表示の各仕組みを修正し、ID の短縮化に対応させました。
- パスの長さの目安として、相対 160 文字（根の配置用に 99 文字を確保）を維持する検査を導入しました。
- 導入ガイド、個票、および関連するソースコードとテストを更新しました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/quick-start-guide.md`: 導入ガイドの更新。
- `docs/ja/specdojo/guides/schedule-design-guide.md`: 設計ガイドの更新。
- `docs/specdojo/schemas/v1/sch-track.schema.yaml`: schema 定義の更新。
- `src/exec/commands.ts`: コマンドの実装変更。
- `src/exec/schedule/ready.ts`: ready コマンドの更新。
- `src/exec/schedule/schedule.ts`: schedule コマンドの更新。
- `src/exec/strategy.ts`: 戦略の実装変更。
- `src/schedule/build.ts`: ビルドロジックの更新。
- `src/schedule/schedule.ts`: schedule のコアロジックの更新。
- `src/shared/schedule-index.ts`: インデックス生成の更新。
- `src/shared/schedule-task-id.ts`: タスク ID 生成ロジックの変更。
- `tests/src/exec/schedule/ready.test.ts`: ready コマンドのテスト更新。
- `tests/src/schedule/command.test.ts`: コマンドのテスト更新。
- `tests/src/schedule/task-id.test.ts`: タスク ID 生成のテスト更新。

## 3. 申し送り

- track 名は 21 文字を上限として生成時に検査する方式を選択しました。既存の `kata-review-calibration` は 23 文字であるため、その track の再生成前に名前を短くする必要があります。別 track の再生成では保存済み ID への参照を維持します。
- 保存済みの短い ID は同じ成果物・段・反復の組へ引き継ぎます。削除・移行した ID は `retired_task_ids` に保存して再利用しません。長い旧 ID・旧ハッシュ ID は明示的な再生成時だけ移行し、旧 ID の完了・中断状態は引き継ぎません。prj-0001 の track 内容と記録・イベントの名前にはハッシュ形式の残存は 0 件です。
- パス長の目安は相対 160 文字とし、根の配置用に 99 文字を確保する方式を維持しています。`dry-run` では 21,176 ファイルを対象とし、過去の超過 331 件を除外した結果、検査対象内の超過は 0 件でした。旧記録は改名していません。
- 指定済みの型検査・`lint`・単体テストなどは親 `runner` が実行します。`result` は `reporter`／`runner` が記入します。保護された設定と `CHANGELOG.md` は変更していません。`CHANGELOG` の文案は個票に記載済みです。
- 今回の `run` の `evidence.json` 生成後に、記録検査を再実行してください。`commit` 対象の記録検査と実データの `status` 確認は sandbox の制約で実行できなかったため、親 `runner`／ホスト側で確認が必要です。
- track 名は21文字を上限として生成時に検査する方式を選択した。既存の kata-review-calibration は23文字のため、その track の再生成前に名前を短くする必要がある。別 track の再生成では保存済み ID への参照を維持する。
- 保存済みの短い ID は同じ成果物・段・反復の組へ引き継ぐ。削除・移行した ID は `retired_task_ids` に保存して再利用しない。長い旧 ID・旧ハッシュ ID は明示的な再生成時だけ移行し、旧 ID の完了・中断状態は引き継がない。prj-0001 の track 内容と記録・イベントの名前にはハッシュ形式の残存0件。
- パス長の目安は相対160文字、根の配置用に99文字を確保する方式を維持した。dry-run は21,176ファイル、過去の超過331件を除外し、検査対象内の超過0件だった。旧記録は改名していない。
- 指定済みの型検査・lint・単体テストなどは親 runner が実行する。result は reporter／runner が記入する。保護された設定と CHANGELOG.md は変更していない。CHANGELOG の文案は個票に記載済み。
- 今回の run の `evidence.json` 生成後に記録検査を再実行すること。commit 対象の記録検査と実データの status 確認は sandbox の制約で実行できなかったため、親 runner／ホスト側で確認すること。
- 人の確認が必要: `npm start -- exec validate --project prj-0001 --records-only`（今回の run の `evidence.json` 未生成のみ検出。runner による生成後に再確認が必要。）
- 人の確認が必要: `npm start -- exec validate --project prj-0001 --records-only --commit HEAD`（sandbox の spawnSync git EPERM により、ホスト側での確認が必要。）
- 人の確認が必要: `npm start -- exec status --project prj-0001 --state todo`（共有 Git 領域の同期 lock 作成が EROFS で失敗。ホスト側での確認が必要。）

## 4. 進め方

長い `schedule` ID を shorten することで Windows のパス長制限への耐性を高めるため、ID 生成方式を track 名（最大 21 文字）と 4 桁の乱数による形式へ変更しました。これに伴い、既存の ID をどう扱うか（`retired_task_ids` への保存と再利用防止）、およびパス長を検証するロジック（相対 160 文字）を実装し、ソースコード、テスト、およびドキュメントの更新を行いました。
