---
specdojo:
  id: prj-0001:pjr-waxv-external-deliverable-exec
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
  registered_at: "2026-12-06T06:30:47Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-DK3Q
---

# PJR-WAXV 外部の成果物の schedule・exec・grade を本体と新しい project の両方で通す

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 B: 外部の成果物の schedule・exec・grade を本体と新しい project の両方で通す

## 2. 入力

- PJR-PEZN の移行の前の todo の案 B を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した

## 3. 完了条件

- `repos` で宣言した本体のリポジトリにある catalog の対象について、`exec plan` の targets・result・evidence・commit の範囲が同じリポジトリを指すことを、統合テストで確かめる。
- `grade run` が本体のリポジトリの文書を評価し、指摘と最新の grade を project 側の保存先に記録することを、統合テストで確かめる。
- 探索した対象が 0 件のとき、schedule・exec・grade が成功として終わらない（0 以外で終わる）ことをテストで確かめる。
- 1 つのリポジトリだけの今の構成で、既存のテストが通る。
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
