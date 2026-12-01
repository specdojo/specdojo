---
specdojo:
  id: prj-0001:pjr-mr0n-split-pipeline-e2e-register-resume
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-01T22:57:47Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-N4R1
  commit_type: test
  commit_scope: exec
---

# PJR-MR0N 遅い統合テストの pipeline-e2e と register-resume を分ける

## 1. 概要

PJR-N4R1 の後に test-integration の律速になった pipeline-e2e（約 78 秒）と register-resume（約 58 秒）を、共通の fixture と複数のファイルに分ける

## 2. 入力

- PJR-N4R1 で register-pipeline-e2e を 4 つに分け、親の検証の test-integration は約 140 秒から約 80 秒になった。残る律速は pipeline-e2e と register-resume（N4R1 の対応結果の残課題）
- 2026-12-02 に利用者が、しばらく指示できない間に実行できる todo を続けて流すことを求めた。オーケストレーターが N4R1 の残課題から起票した

## 3. 完了条件

- `pipeline-e2e` と `register-resume` の統合テストのファイルを、N4R1 の分け方（`tests/src/exec/` に共通の fixture を置き、`describe` の名前とテストの名前は変えない）にならって、それぞれ複数のファイルに分ける。resume の `describe` 固有の準備（`startReporterBlock` と `afterEach` など）は、分けた先でも同じに働くようにする。
- テストの本文と件数を変えない。分ける前後で、テストの名前の一覧が同じであることを確かめて個票の対応結果に書く。
- 分けた後に、分けたファイルを vitest で流した秒数と、代表の変更（runner の 1 ファイル）での test-integration の秒数を、個票の対応結果に書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml`・vitest の設定など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
