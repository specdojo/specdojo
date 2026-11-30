---
specdojo:
  id: prj-0001:pjr-fbmr-cdfd-template-recipe-align
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-30T12:36:10Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-HTYM
---

# PJR-FBMR CDFD の template と recipe を、確定した rulebook の描き方にそろえる

## 1. 概要

PJR-756E の残課題。CDFD の template 3 つと recipe が、確定した rulebook の描き方（囲み・レーン・手順番号・記法の冊の分け方・共通の凡例）とそろっていない

## 2. 入力

- indie の判断（2026-11-30、HTYM の 1）: そろえる todo を起票する。担当 BA・期限 2026-12-10 はオーケストレーターの推奨

## 3. 完了条件

- CDFD の template（`cdfd-overview-template`・`cdfd-template`・`cdfd-uc-template`）と recipe を、PJR-756E・PJR-TE6P・PJR-HHSD で確定した rulebook の描き方（業務のまとまりの囲み、担当のレーン、受け渡しの手順番号、図の種類ごとの記法の冊の分け方、共通の凡例）にそろえる。
- 食い違いを洗い出した表（どの template・recipe の、どの記述を、どう直したか）を個票の対応結果に書く。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが opus の評価者で流す。
- `npm run -s lint:md`・`npm run lint:d2`・`npm run lint:mermaid` を通し、親の検証を通す。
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
