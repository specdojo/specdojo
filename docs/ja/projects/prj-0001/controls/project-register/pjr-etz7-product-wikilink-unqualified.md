---
specdojo:
  id: prj-0001:pjr-etz7-product-wikilink-unqualified
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-02T13:15:04Z"
  due_on: "2026-12-10"
---

# PJR-ETZ7 product の文書の wikilink を project を付けない ID に直す

## 1. 概要

docs/ja/product の文書の ID は project を付けない形（cdfd-overview）だが、12-01 に作った BPS などが [[prj-0001:cdfd-overview]] の形でリンクしており、docs:dev で 94 件が解決できない。正しい ID に直し、原因を調べる

## 2. 入力

- 2026-12-02 の docs:dev の起動で、[external-links] unresolved wikilink が 94 件出た（多いのは prj-0001:cdfd-overview 10 件、prj-0001:bes-index 9 件、prj-0001:cdfd-uc-schedule 8 件）
- v0.12.0 に入れる（2026-12-02 の利用者の判断）

## 3. 完了条件

- `docs/ja/product/` の下の文書（`generated/` を除く）で、`[[prj-0001:<id>]]` と `[[prj-0001:<id>|表示名]]` の形の wikilink のうち、`<id>` が project を付けない ID の product の文書に当たるものを、`[[<id>]]`・`[[<id>|表示名]]` に直す。表の中の `\|` の書き方は保つ。
- project の文書（`docs/ja/projects/prj-0001/` の下）への `prj-0001:` 付きのリンクは変えない。直した後も解決しないリンク（まだ無い文書への参照など）は、文書ごとに個票の対応結果に書き、捏造して作らない。
- なぜ project を付けた形で書かれたか（型の rulebook・sample・recipe の指示、plan の規約など）を調べ、原因と、再発を防ぐ直しの案を個票の対応結果に書く。型や規約の直しは、この項目では行わない。
- 直した件数と、直す前後の未解決の件数を、個票の対応結果に書く。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。`docs:dev` での未解決の件数の確かめは、統合の後にオーケストレーターが行う。
- `CHANGELOG.md` は変えない。利用者向けの変更ではないため、「CHANGELOG に書く事項」は「なし」と書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
