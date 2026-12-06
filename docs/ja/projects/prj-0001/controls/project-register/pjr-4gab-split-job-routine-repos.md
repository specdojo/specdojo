---
specdojo:
  id: prj-0001:pjr-4gab-split-job-routine-repos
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
  registered_at: "2026-12-06T06:31:12Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-DK3Q
  depends_on:
    - PJR-WAXV
    - PJR-2H8W
---

# PJR-4GAB 分けた後の Job・routine と revision を正しいリポジトリへ向ける

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 D: 分けた後の Job・routine と revision を正しいリポジトリへ向ける

## 2. 入力

- PJR-PEZN の移行の前の todo の案 D を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した

## 3. 完了条件

- 型と成果物の定期の grade、翻訳の差分、本体のテストの Job・routine が、設定から対象のリポジトリを決めて調べることをテストで確かめる。
- 移す前の checkpoint からの未処理の分を、新しい側で落とさずに引き継げることをテストで確かめる。
- `npm test` が通る。
- コマンドリファレンスと構成のガイド（`docs/ja/specdojo/guides/`）の該当箇所を直す。
- CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
