---
specdojo:
  id: prj-0001:pjr-m1sq-dist-hook-skip-sync-branch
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
  registered_at: "2026-11-29T10:30:48Z"
  due_on: "2026-11-30"
  derived_from:
    - PJR-25TB
---

# PJR-M1SQ 配る pre-commit の入口で、登録簿の専用ブランチの commit では重い検査を飛ばす

## 1. 概要

PJR-25TB はこのリポジトリの lefthook.yml だけを直したため、利用者に配る specdojo-pre-commit.mjs でも専用ブランチの commit では register-build と catalog-validate を飛ばし、利用者の記帳を速くする

## 2. 入力

- オーケストレーターの確認（2026-11-29）: templates/lefthook/tools/specdojo-pre-commit.mjs には専用ブランチで飛ばす仕組みがなく、利用者の記帳では register-build・catalog-validate が毎回流れる
- indie の指示（2026-11-29）: 今回の版に入れ、すぐに流す。担当 DEV・期限 2026-11-30 はオーケストレーターの案で、indie が進めるよう指示した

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
