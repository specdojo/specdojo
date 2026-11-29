---
specdojo:
  id: prj-0001:pjr-ntwb-dist-hook-main-node-modules
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-29T10:40:47Z"
  due_on: "2026-11-30"
  derived_from:
    - PJR-M1SQ
  depends_on:
    - PJR-M1SQ
---

# PJR-NTWB 配る pre-commit の入口で、作業ツリーに node_modules が無ければ主の作業ツリーの道具を使う

## 1. 概要

登録簿の専用 worktree は node_modules を持たないため、利用者は npm ci を流さないと記帳の commit の hook が止まる。配るフックが主の作業ツリーの node_modules から道具を探すようにし、npm ci を要らなくする

## 2. 入力

- 利用者の報告（2026-11-29、indie 経由）: sync の worktree で npm ci を実行する必要があった。自動化したい
- indie の選択（2026-11-29）: 案 B（symlink を作らず、フックが主の作業ツリーの `node_modules` から道具を探す）。担当 DEV・期限 2026-11-30 は indie の指定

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
