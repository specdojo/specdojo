---
specdojo:
  id: prj-0001:pjr-zpt3-lint-docs-site-breaking-markdown
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-03T15:28:11Z"
  due_on: "2026-12-31"
  block_reason: "parent validation failed: lint-md; rate limit fallback: sol-executor -> opus-executor at 2026-12-04T14:37:37.978Z"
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

- 文書サイトの Markdown の設定（markdown-it の属性の書き方など）で、コードの書式の外にある行末の `{...}` が属性と読まれてビルドを壊す書き方を、文書サイトに載る Markdown（登録簿の個票・実行の記録を含む）から見つける検査を足す。どの書き方を対象にしたかと、その根拠（文書サイトの設定の場所）を個票の対応結果に書く。
- 検査は commit の前の lint（`npm run lint:md` か、それと同じ時機に流れる検査）と、親の検証で流れるようにする。登録簿の専用ブランチの commit でも個票を見るようにする。
- 見つけたときは、ファイルと行と直し方（コードの書式にする）を示して終了コード 1 で止まる。今のリポジトリで誤って止まる箇所が無いことを確かめる（あれば直すか、理由を書いて除く）。
- 単体テストで、行末の `{...}` を含む表の行・箇条書きが見つかり、コードの書式の中のものは見つからないことを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。`lefthook.yml` などの保護された設定を変える必要があれば、案を個票の対応結果に書く（反映は利用者の承認のもとで行う）。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
