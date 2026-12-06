---
specdojo:
  id: prj-0001:pjr-2h8w-working-kata-from-product
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-06T06:30:59Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-DK3Q
---

# PJR-2H8W 本体で作業中の型を参照・編集・評価で使えるようにする

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 C: 本体で作業中の型を参照・編集・評価で使えるようにする

## 2. 入力

- PJR-PEZN の移行の前の todo の案 C を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した

## 3. 完了条件

- `repos` で宣言した本体のリポジトリにある公開前の型（rulebook・standard・recipe・sample・template）を、plan と grade が参照することをテストで確かめる。
- npm に同梱した版（`node_modules/specdojo`）を書き換えないことをテストで確かめる。
- claude と agy の権限の設定で、本体の型を編集できる範囲が宣言した範囲に限られることを確かめ、結果を個票の対応結果に書く。権限の設定を変える場合は案を対応結果に書き、反映は承認の後に行う。
- 構成のガイドに書いた境界と実装が一致する。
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
