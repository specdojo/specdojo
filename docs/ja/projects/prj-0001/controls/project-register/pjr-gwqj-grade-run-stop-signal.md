---
specdojo:
  id: prj-0001:pjr-gwqj-grade-run-stop-signal
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-06T04:38:37Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-SG6X
---

# PJR-GWQJ grade run が中断の合図で済んだ文書を取り込んでから止まるようにする

## 1. 概要

grade run（worktree）が exec stop などの中断の合図を見ず、強制終了後は同じ --run-id の再実行が要る。合図を受けたら済んだ文書の分を取り込んでから止まるようにする

## 2. 入力

- SG6X の完了条件のうち、中断の合図で止まったときの取り込みが未実装のまま残った（2026-12-06、SG6X を close して別に起票すると利用者が判断）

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
