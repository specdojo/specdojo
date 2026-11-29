---
specdojo:
  id: prj-0001:pjr-je7c-trc-tests-from-tags
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-11-29T23:01:00Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-N8ZH
---

# PJR-JE7C トレース（要求→テスト）の型を、テストコードの tag から生成する形に改める

## 1. 概要

trc-requirements-to-tests の rulebook と sample を、テストコードの tag に書いた BAC・SAC の ID から生成するビューに改め、テストの文書ごとのトレースの表と trace_key をやめる

## 2. 入力

- PJR-N8ZH の決定（案 B、indie の承認 2026-11-30）から分けた後続の作業
- 担当 ARC・期限 2026-12-31 はオーケストレーターの推奨で、indie が承認した

## 3. 完了条件

- PJR-N8ZH の決定内容に従い、trc-requirements-to-tests の rulebook と sample を、テストコードの tag・annotation に書いた要求の ID（BAC・SAC の文書の ID とシナリオの ID の組）から生成するビューに改める。テストの文書ごとの「トレース」の表と独自の `trace_key` を使わない形にする。
- 項目単位で結ぶのは受入テスト・総合テストと要求だけとし、単体・内部結合・外部結合は仕様の文書の単位で結ぶ。
- テストの無い要求と、存在しない ID を指すテストを、生成のときの検査で検出する決まりを書く。
- PJR-RJV2（トレースの表を生成のビューに変えるか）の論点が、この改訂で満たされるかを確かめ、個票の対応結果に書く。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが opus の評価者で流し、pass でなければ同じ項目の次の回として直す。
- 作業を終える前に `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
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
