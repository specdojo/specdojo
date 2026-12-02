---
specdojo:
  id: prj-0001:pjr-3pxm-force-restart-incomplete-run-records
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
  registered_at: "2026-12-02T14:38:52Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-PZZJ
---

# PJR-3PXM --force-restart で作り直したとき、前の run の記録が evidence の欠けた形で残らないようにする

## 1. 概要

統合の段で止まった register の run を exec run --force-restart で作り直すと、worktree にだけあった前の run の evidence.json と executor.log が消え、統合先に commit 済みの plan・result・pipeline-state だけが残る。push の前の exec validate --records-only がこれを止める

## 2. 入力

- 2026-12-02 に PJR-PZZJ の run（20261202T131829Z-54c8bd15）を統合の段で止めたあと --force-restart で作り直した。push の前の検査が evidence.json の欠けを見つけ、オーケストレーターが使わなかった run の記録を外す commit（c93eaa42f0）で対処した
- 前の run の plan・result・pipeline-state は、止まったときに runner が wait の commit で統合先に入れていた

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
