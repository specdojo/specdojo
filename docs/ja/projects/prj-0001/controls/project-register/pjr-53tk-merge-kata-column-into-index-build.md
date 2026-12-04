---
specdojo:
  id: prj-0001:pjr-53tk-merge-kata-column-into-index-build
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: medium
  registered_at: "2026-12-04T14:36:42Z"
  derived_from:
    - PJR-DWN5
---

# PJR-53TK index kata-column の書き込みを index build にまとめ、--check は残す（DWN5 の C4）

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- DWN5 の調べ: src/docs/index-command.ts で index kata-column と index build が同じ syncDeliverablesReference を呼び、index build が型の列も生成する。package.json の check:kata-column は鮮度の検査として使っている
- 利用者の判断（2026-12-04）: DWN5 の C4 を起票して今晩の列で流す

## 3. 完了条件

- `index kata-column`（`--check` なし）は、受け付けたまま、`index build` で同じ結果になることを示す非推奨の警告を出す。動きは変えない。
- `index kata-column --check` は鮮度の検査として残し、警告を出さない。`package.json` の `check:kata-column` と CI の検査は失わせない（`package.json` は保護された設定のため変えない）。
- コマンドリファレンスなど利用者向けの文書で、書き込みの用途の案内を `index build` に置き換える。
- 単体テストで、警告の文と、`--check` では警告が出ないことを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
