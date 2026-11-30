---
specdojo:
  id: prj-0001:pjr-32bz-test-docs-generator
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-11-29T22:56:59Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-N8ZH
---

# PJR-32BZ テストのレポートとテストコードの tag から、テストの対象別の文書とトレースの表を生成するコマンドを作る

## 1. 概要

JUnit XML や Playwright の JSON レポーターとテストコードの tag から、テストの対象別の文書とトレースの表を生成し、テストの無い要求と存在しない ID を検出するコマンドを作る

## 2. 入力

- PJR-N8ZH の決定（案 B、indie の承認 2026-11-30）から分けた後続の作業
- 担当 ARC・期限 2026-12-31 はオーケストレーターの推奨で、indie が承認した

## 3. 完了条件

- PJR-N8ZH の決定内容に従い、テストのレポート（JUnit XML、Playwright の JSON レポーター）とテストコードの tag・annotation から、テストの対象別の文書とトレースの表を生成するコマンドを実装する。コマンドの名前と置き場（`index` や `catalog` の下、新しいサブコマンドなど）は executor が決め、理由を書く。
- 要求の ID の書き方の決まり（tag の形）を決め、テストの無い要求と存在しない ID を指すテストを検出して、終了コードで知らせられるようにする。
- 自動化しないテストのケース（手で書く表）を生成の結果に取り込めるようにする。
- 単体テストまたは統合テストで、2 つの形式のレポートからの生成、ID の検出、手で書くケースの取り込みを確かめる。
- コマンドリファレンスに記述を足す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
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
