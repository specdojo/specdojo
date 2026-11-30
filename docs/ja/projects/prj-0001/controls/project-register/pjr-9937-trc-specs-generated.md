---
specdojo:
  id: prj-0001:pjr-9937-trc-specs-generated
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-30T12:40:49Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-RJV2
---

# PJR-9937 要求→仕様のトレースを、仕様の文書の relations.satisfies から生成できるようにする

## 1. 概要

要求→テストに続き、要求→仕様のトレース（trc-requirements-to-specs）も手で書く文書から生成のビューに変える

## 2. 入力

- indie の判断（2026-11-30、RJV2）: 案 A（relations.satisfies から生成する）。担当 DEV・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 要求→仕様のトレース（`trc-requirements-to-specs`）を、仕様の文書の frontmatter の `relations.satisfies` と要求の文書から生成できるようにする。生成のコマンドは、PJR-32BZ の `specdojo test-docs generate` に足すか、別のコマンドにするかを executor が決め、理由を書く。
- 要求項目の単位の対応の書き方（仕様の文書のどこに要求の項目 ID を書くか）を決め、`trc-requirements-to-specs` の rulebook と sample を生成のビューの形に改める。仕様の無い要求と、存在しない要求を指す仕様を検出する。
- 単体テストまたは統合テストで、生成と検出を確かめる。型の grade は統合の後にオーケストレーターが opus の評価者で流す。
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
