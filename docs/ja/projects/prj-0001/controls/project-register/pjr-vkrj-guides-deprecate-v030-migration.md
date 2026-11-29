---
specdojo:
  id: prj-0001:pjr-vkrj-guides-deprecate-v030-migration
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: easy
  owner: BA
  registered_at: "2026-11-29T05:27:01Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-X250
---

# PJR-VKRJ v0.3.0 移行ガイドを非推奨にし、移行の注意の正本を CHANGELOG にする

## 1. 概要

release-v0-3-0-migration-guide を deprecated にし、各版の移行の注意は CHANGELOG を正本とする旨を書く

## 2. 入力

- indie の承認（2026-11-29）: PJR-X250 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- `release-v0-3-0-migration-guide` の `specdojo.status` を `deprecated` にし、冒頭に、各版の�
- �行の注意は `CHANGELOG.md` の「�
- �行の注意」を正本とすること、このガイドは v0.2.1 から v0.3.0 への�
- �行だけを扱い今の版には合わせていないことを書く（indie の決定、2026-11-29、案 A）。
-
- 本文のほかの記述は直さない（PJR-X250 の V1〜V5 は直さない）。
-
- 版ごとの�
- �行ガイドは今後作らない方針を、ドキュメント�
- �成ガイドなど方針を書く文書に 1 文�
- 書く。どこに書くかは executor が決める。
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
