---
specdojo:
  id: prj-0001:pjr-qj33-sync-branch-refresh-from-develop
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-30T11:17:55Z"
  due_on: "2026-12-10"
---

# PJR-QJ33 登録簿の専用ブランチへ統合ブランチの新しい内容を取り込めるようにする

## 1. 概要

専用ブランチは develop へ取り込むだけで develop の変更が入らず、workflow や設定のファイルが古いままになる。2026-11-30 の CI の変更も専用ブランチに届かず、記帳の push で CI が動き続けている。develop を専用ブランチへ取り込む手順を足す

## 2. 入力

- オーケストレーターの観測（2026-11-30）: CI の変更（d8092a54e0）を develop へ push した後も、project/prj-0001/sync/register は古い workflow のままで、記帳の push で workflow が動いた。専用ブランチに develop を取り込む決まった手順がない
- indie の選択（2026-11-30）: 案 A（取り込みの手順をコマンドに足し、取り込んだ merge を検査で許す）。担当 DEV・期限 2026-12-10 は提案どおり

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
