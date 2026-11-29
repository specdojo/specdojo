---
specdojo:
  id: prj-0001:pjr-qqa0-guides-wikilink-unify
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
  registered_at: "2026-11-29T05:25:42Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-ECY2
---

# PJR-QQA0 ガイドの文書へのリンクを wikilink にそろえる

## 1. 概要

docs/ja/specdojo/guides のガイドで、文書への Markdown リンクを wikilink にそろえる

## 2. 入力

- indie の承認（2026-11-29）: PJR-ECY2 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- `docs/ja/specdojo/guides/` の下のガイドで、`docs/` の下の文書を指す Markdown リンク（`[表示名](相対パス)`）を wikilink（`[[id|表示名]]`）にそろえる（indie の決定、2026-11-29。PJR-ECY2 の PC-3）。
- 外部の URL・見出しへのアンカーだけのリンク・`docs/` の外のファイルへのリンクの扱いは executor が決め、理由を個票の対応結果に書く。
- 置き換えた件数をガイドごとに個票の対応結果に書く。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
