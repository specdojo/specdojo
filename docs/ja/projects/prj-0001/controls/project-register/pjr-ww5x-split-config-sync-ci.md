---
specdojo:
  id: prj-0001:pjr-ww5x-split-config-sync-ci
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
  registered_at: "2026-12-06T06:31:24Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-DK3Q
  depends_on:
    - PJR-WAXV
    - PJR-2H8W
    - PJR-4GAB
---

# PJR-WW5X 設定・同期・hook・CI を 2 つのリポジトリで分け、ブランチの標準と push の範囲を直す

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 E: 設定・同期・hook・CI を 2 つのリポジトリで分け、ブランチの標準と push の範囲を直す

## 2. 入力

- PJR-PEZN の移行の前の todo の案 E を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した

## 3. 完了条件

- `specdojo-cli` と `specdojo-specdojo` のそれぞれの設定（`specdojo.config.json`・agent の名簿・`exec-defaults.yaml`・lefthook・workflow）の案を個票の対応結果に書く。保護された設定は書き換えず、反映は利用者の承認の後に feature ブランチで行う。
- ブランチの標準と `guarded-push` の範囲を、PJR-DK3Q の決定のブランチの形（`main`・`develop`・`feature/<project-id>/<topic>`・`exec/*`・必要なときの `hotfix/*`、`release/*` は使わない）に合わせる。
- 外部への起票、登録簿の記帳の同期、検査の実行先、実文書に依存するテストが、2 つのリポジトリに見立てた統合テストで通る。
- 片側のリポジトリだけを統合した後の再開と、記帳だけの実行が通ることをテストで確かめる。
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
