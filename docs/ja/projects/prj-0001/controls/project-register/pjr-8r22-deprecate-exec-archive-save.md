---
specdojo:
  id: prj-0001:pjr-8r22-deprecate-exec-archive-save
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-03T21:45:09Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-DWN5
---

# PJR-8R22 exec run の --archive-on-success と exec archive の保存の操作を非推奨にする（DWN5 の C3）

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- 利用者の判断（2026-12-04）: DWN5 の整理の案のうち、影響の小さい O1・O2・C1・C3 から 1 件ずつ todo にして流す
- DWN5 の調べ: 保存の操作は保存済みの plan のパスを返すだけで、記録の場所は変わらない。exec archive の --delete は実際に消す別の働き

## 3. 完了条件

- `exec run --archive-on-success` と、`exec archive` の保存の操作（`--delete` を付けないもの）は、受け付けたまま、働きが無いことと、実行の記録は run のディレクトリにそのまま残ることを示す非推奨の警告を出す。動きは変えない。
- `exec archive --delete` は今のまま残し、警告を出さない。記録を残す期間は変えない。
- 利用者向けの文書（exec 運用ガイド・コマンドリファレンス・CLI 仕様）の保存の操作の説明を、非推奨であることと、通常の run のディレクトリに記録が残ることに直す。
- 単体テストで、警告の文と、`--delete` では警告が出ないことを確かめる。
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
