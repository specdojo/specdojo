---
specdojo:
  id: prj-0001:pjr-w008-split-docs-site-package
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-06T06:31:37Z"
  due_on: "2026-12-17"
  block_reason: "executor reported incomplete: 文書サイトのプロジェクトの入口を external_projects の相手の概要へ向ける project-nav.ts を足し、specdojo-cli の形でのリンク解決と未 checkout の警告、配る文書のリンク境界、npm pack の中身、配布物だけでの空リポジトリの init・記帳・参照をテストにした。構成のガイドと設定リ…"
  derived_from:
    - PJR-DK3Q
  depends_on:
    - PJR-WW5X
---

# PJR-W008 公開サイトと配布物を分けた形に合わせる

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 F: 公開サイトと配布物を分けた形に合わせる

## 2. 入力

- PJR-PEZN の移行の前の todo の案 F を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した

## 3. 完了条件

- 文書サイトが `specdojo-cli` 側の文書から stable と next を作れ、wikilink・相対リンク・YAML の表示・実行記録への URL が切れないことを確かめる。相手のリポジトリが checkout されていないときは警告を出す。
- `npm pack` で作る配布物に型と schema が入り、`docs/ja/projects` が入らないことをテストで確かめる。
- 空のリポジトリで `init` と登録簿の参照・記帳が通ることを確かめる。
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
