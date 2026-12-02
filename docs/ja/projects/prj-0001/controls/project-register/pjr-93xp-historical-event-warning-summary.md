---
specdojo:
  id: prj-0001:pjr-93xp-historical-event-warning-summary
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T13:15:16Z"
  due_on: "2026-12-10"
---

# PJR-93XP 今の schedule に無いタスクの古いイベントの warning を件数の 1 行にまとめる

## 1. 概要

状態を作るときに、今の sch-*.yaml に無いタスクの古いイベントを 1 件ずつ warning に出すため、docs:dev などで 34 行が並ぶ。件数とタスクの数の 1 行にまとめ、詳しい一覧は別の手段で出せるようにする

## 2. 入力

- 2026-12-02 の docs:dev の起動で、`task_id` ... not found in current `sch-*.yaml;` the historical event will be ignored when building state が 34 行出た
- v0.12.0 の後でもよいが、利用者の指示で今流す（2026-12-02）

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
