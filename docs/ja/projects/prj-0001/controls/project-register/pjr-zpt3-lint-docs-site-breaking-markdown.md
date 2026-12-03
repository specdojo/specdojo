---
specdojo:
  id: prj-0001:pjr-zpt3-lint-docs-site-breaking-markdown
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-03T15:28:11Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-03EC
---

# PJR-ZPT3 文書サイトのビルドを壊す個票の書き方を lint で見つける

## 1. 概要

個票の表の行末の {…} を、文書サイト（markdown-it の属性の書き方）が属性と読んでビルドが止まった。登録簿の個票など文書サイトに載る Markdown で、ビルドを壊す書き方を commit の前の lint で見つけ、site/next へ送るまで気づけない状態をなくす

## 2. 入力

- 2026-12-03、03EC の個票の概要の表の行末の `AssertionError: ... StringContaining{…}` を、文書サイトのビルドが属性と読み、rollup の Unexpected character '…' で止まった。手元の docs:build と、タグ v0.12.0 の deploy の Build the next site（run 47132600008）で落ち、本番の公開も飛ばされた
- 個票の該当の行はコードの書式にして直した（7bf71a1e50）。site/next は 12-02 から同じ原因で落ちていたと見られる
- 利用者の判断（2026-12-04）: 再発を防ぐ todo を起票する。担当 DEV、期限 2026-12-31

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
