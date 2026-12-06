---
specdojo:
  id: prj-0001:xer-pjr-nn3c-20261206t094143z-276d6f50
  type: exec-result
  task_id: PJR-NN3C
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NN3C/20261206T094143Z-276d6f50/plan.md
  started_at: "2026-12-06T09:41:50.149Z"
  completed_at: "2026-12-06T09:47:49.529Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: test-unit"
---

# Edit Result

## 1. 実施内容

- CLI のコマンドの stable / experimental 区分の正本として `src/shared/command-stability.ts` を新設しました。`createProgram()` を `src/commands/cli-program.ts` に切り出し、`--help` でコマンドに `[stable]` または `[experimental]` を表示するようにしました。
- コマンドリファレンスに区分の表を追加しました。表と正本の一致はテストで確かめます。
- 個票の作業内容と対応結果（区分の一覧、警告を出さない理由、CHANGELOG 事項）を記入しました。
- 親 runner の検証では `npm run test:unit` が失敗しました。関連テストの `tests/src/shared/command-stability.test.ts` で、コマンドリファレンスの表を読んだ結果が `commandStability` と一致せず、`toEqual` の比較が落ちています。表の読み取り結果が期待より少ないように見えますが、出力が省略されていて原因は確定できません。executor 自身の実行では同テストを含む 2 ファイル 28 件が通過していました。その他の runner 検証（lint、typecheck、`npm run test:integration` など）は通過しています。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: コマンドごとの stable / experimental 区分の表を追加しました。この表は `src/shared/command-stability.ts` の正本と一致することをテストで確かめます。
- `src/specdojo.ts`: プログラム生成を `src/commands/cli-program.ts` に切り出し、そこから呼び出す形に変更しました。
- `src/commands/cli-program.ts`: 新規ファイルです。`createProgram()` を実装し、各コマンドの `--help` に区分（`[stable]` / `[experimental]`）を表示します。
- `src/shared/command-stability.ts`: 新規ファイルです。コマンドごとの区分を持つ正本 `commandStability` を定義します。オプション単位の例外 `optionStability` は 0 件で始めています。
- `tests/src/shared/command-stability.test.ts`: 新規ファイルです。コマンドリファレンスの区分の表が `commandStability` と一致することを検証します。

## 3. 申し送り

- `npm run test:unit` が親 runner の検証で失敗しています。失敗は `tests/src/shared/command-stability.test.ts:45` の `expect(actual).toEqual(commandStability)` です。次の対応が必要です。まず `parent-validation-attempt-1-test-unit.log` で差分の全体を確認してください。次に、コマンドリファレンスの表の読み取り（`readReferenceTable`）と表の記載内容が `commandStability` と揃っているかを直してください。executor の単独実行では通過しているため、環境差による可能性もありますが、これは推測で、根拠はありません。
- 区分は PJR-9KF7 の案のまま。案に名前のなかった where・doctor・config などは「ほかは experimental」に従って入れており、日常で使うため PJR-XFVY で stable に上げる余地がある（`_ASSUMPTION_`）。
- オプション単位の区分の例外（optionStability）は 0 件で始めた。確定は PJR-XFVY。
- experimental のコマンドを使ったときの警告は出さない。標準出力・標準エラーの追加が agent・hook・CI の出力解析を壊しうるため。警告が要る場合は PJR-XFVY で決める。
- CHANGELOG の追加事項は個票の対応結果 5.4 に記載した。CHANGELOG 自体は編集していない。
- npm test 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。

## 4. 進め方

executor が正本、`--help` 表示、リファレンスの表、整合テストを実装し、個票も更新しました。reporter は evidence に基づいて変更内容と検証結果を整理しました。親 runner の `npm run test:unit` が失敗しているため、人の確認を要する事項として handoff に残しました。
