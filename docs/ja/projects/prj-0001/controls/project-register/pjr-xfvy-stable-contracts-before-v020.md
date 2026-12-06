---
specdojo:
  id: prj-0001:pjr-xfvy-stable-contracts-before-v020
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: high
  owner: PO
  registered_at: "2026-12-06T06:36:20Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-DK3Q
  depends_on:
    - PJR-S3PZ
---

# PJR-XFVY v0.20.0 の前に約束ごと（設定・文書の形・CLI・索引・英語の文書の構造）を確定する

## 1. 背景

PJR-DK3Q でリポジトリを `specdojo-cli` と `specdojo-specdojo` に分けることを決め、v0.15.0 に組み込む（後続は PJR-WAXV・PJR-2H8W・PJR-4GAB・PJR-WW5X・PJR-W008・PJR-S3PZ）。置き場の構造はこれでおおむね固まるが、v0.20.0 で広く使ってもらう前に、利用する側のリポジトリが頼る約束ごとを確定しておく必要がある。後から変えると、利用者ごとの移行が要るためである。

次を決める。

- 約束ごとの一覧と、それぞれの安定（stable）・試し（experimental）の区分。対象の候補は設定（`specdojo.config.json`・`specdojo.local.config.json`）、文書の frontmatter、登録簿の個票と event、実行記録の置き場、CLI のコマンドとオプション、`.specdojo/doc-index.json`、型（kata）の ID と eject の形。
- 約束ごとごとに、形を機械で確かめる手段（schema など）と、変えたときの移行の道（PJR-XDAY の移行のお知らせと `specdojo update`）があるか。無いものを v0.20.0 の前にどう用意するか。
- v0.20.0 の前に外す互換の名前（`register_sync` など）。
- VS Code の拡張（`vscode-specdojo`）を別のリポジトリに分ける時期と、その前提の `doc-index.json` の schema。
- 英語の文書の構造。v0.20.0 で構造を確定するための範囲の英語の文書を作る（2026-12-06、利用者の意向）。正本の言語、`docs/en` と `docs/ja` の置き場と対応の取り方、翻訳の差分の追い方、v0.20.0 で英語を用意する範囲を決める。2026-12-06 時点で `docs/en` は 35 ファイル、`docs/ja/specdojo` は 453 ファイル。

材料（約束ごとの一覧と互換の名前の洗い出し）は、DK3Q の後続と並べて進めてよい。決定は PJR-S3PZ（実際の移行）の後に、移した後の構造で確かめてから行う。

## 2. 入力

- 英語版の文書も v0.20.0 で構造を確定するための範囲を作成したい（2026-12-06、利用者）
- 材料の洗い出しは DK3Q の後続と並べて進め、決定は PJR-S3PZ の後に行う（2026-12-06、利用者が起票を承認）

## 3. 検討した選択肢

| 選択肢 | 内容   | 利点   | 懸念   |
| ------ | ------ | ------ | ------ |
| A      | _TODO_ | _TODO_ | _TODO_ |

## 4. 決定内容

_TODO_: 採択した内容を明確に記載する。

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
