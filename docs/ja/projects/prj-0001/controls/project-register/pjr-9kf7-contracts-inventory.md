---
specdojo:
  id: prj-0001:pjr-9kf7-contracts-inventory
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
  registered_at: "2026-12-06T06:41:36Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-XFVY
---

# PJR-9KF7 約束ごとの一覧・互換の名前・英語の文書の構造の案を洗い出す

## 1. 概要

PJR-XFVY の材料として、利用する側が頼る約束ごとごとの schema・移行の道・安定か試しかの案、互換の名前、英語の文書の構造の案（2〜3 案）を個票の対応結果にまとめる

## 2. 入力

- 結果は文書にせず、PJR-XFVY の検討した選択肢の材料として個票の対応結果に残す（2026-12-06、利用者）
- 英語版の文書は v0.20.0 で構造を確定するための範囲を作る意向（2026-12-06、利用者）

## 3. 完了条件

- 利用する側のリポジトリが頼る約束ごとの一覧を、個票の対応結果に表で書く。少なくとも設定（`specdojo.config.json`・`specdojo.local.config.json`）、文書の frontmatter、登録簿の個票と event、実行記録の置き場、CLI のコマンドとオプション、`.specdojo/doc-index.json`、型（kata）の ID と eject の形を含める。
- 約束ごとごとに、形を機械で確かめる手段（schema・検査のコマンド）の有無とその場所、変えたときの移行の道（移行のお知らせ・`specdojo update`・移行のスクリプト）の有無を、ファイルのパスかコマンドで示す。
- 約束ごとごとに、安定（stable）か試し（experimental）かの区分の案と理由を書く。
- `src` と設定の schema に残る互換の名前・非推奨の扱い（`register_sync` など）を洗い出し、外す案・残す案と、外したときの移行の道を書く。
- 英語の文書の構造の案を 2〜3 案、利点と欠点をつけて書く。正本の言語、`docs/en` と `docs/ja` の対応の取り方、翻訳の差分の追い方、v0.20.0 で英語を用意する範囲を含め、推奨とその理由を添える。今の `docs/en` と `docs/ja/specdojo` のファイルの数と対応の状態を示す。
- 文書・設定・`src` は変更しない。結果は PJR-XFVY の「検討した選択肢」の材料として個票の対応結果にだけ書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
