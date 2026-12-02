---
specdojo:
  id: prj-0001:pjr-abq3-quick-start-guide-en
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T11:40:47Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-G434
---

# PJR-ABQ3 英語の入門ガイドを今の日本語版に合わせて翻訳する

## 1. 概要

PJR-G434 で日本語の入門ガイドの第5章を epic から始める手順に書き直し、英語版には古くなった旨の注記だけを入れた。英語版の全体を今の日本語版に合わせて訳し直し、v0.12.0 に入れる

## 2. 入力

- 英語の入門ガイドは翻訳して v0.12.0 に入れる（2026-12-02 の利用者の判断）
- 英語版の `translated_from` は旧形式の commit（482fcc65ea）だけで、`source_hash` と date が無い

## 3. 完了条件

- `docs/en/specdojo/guides/quick-start-guide.md` を、今の日本語版（入門ガイド）の全体に合わせて訳し直す。章と節の構成・番号、コマンド、設定の例、対話の例（`chat` のコードブロック）を日本語版と揃える。第5章の古くなった旨の注記は消す。
- 英語版の frontmatter の `specdojo.translated_from` を、`locale: ja`、日本語版のファイル全体の SHA-256 の `source_hash`、翻訳日の `date`（引用符付き `YYYY-MM-DD`）に直し、旧形式の `commit` は消す。
- 英語の言い回しは、ほかの英語のガイドの用語にそろえる。日本語版に誤りや分かりにくい点を見つけたら、日本語版は変えず、個票の対応結果に書く。
- 訳し終えた後に `specdojo index stale-translations` で、入門ガイドが古い翻訳に出ないことを確かめる。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
