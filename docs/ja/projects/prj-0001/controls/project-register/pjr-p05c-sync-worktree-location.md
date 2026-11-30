---
specdojo:
  id: prj-0001:pjr-p05c-sync-worktree-location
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
  registered_at: "2026-11-30T11:14:51Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-8AT2
---

# PJR-P05C 登録簿の専用 worktree の置き場を設定で変えられるようにし、本物の環境の記帳を速くする

## 1. 概要

8AT2 の後も、Dev Container の bind mount の上にある専用 worktree では記帳 1 件に 33〜42 秒かかる（検査用の環境では 4 秒前後）。専用 worktree の置き場を設定で速い場所に変えられるようにする

## 2. 入力

- indie の指示（2026-11-30）: 8AT2 の残りの案のうち、専用 worktree の置き場を変える案を起票する。担当 DEV・期限 2026-12-10
- オーケストレーターの観測（2026-11-30）: 8AT2 を入れた後の本物の環境で、記帳 1 件が 33〜42 秒だった。PJR-4EFH の測定では、bind mount の上で status が 1 回 1.3〜1.5 秒かかる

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
