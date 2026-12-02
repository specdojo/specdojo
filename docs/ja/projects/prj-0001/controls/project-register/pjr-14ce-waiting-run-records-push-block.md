---
specdojo:
  id: prj-0001:pjr-14ce-waiting-run-records-push-block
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
  registered_at: "2026-12-02T21:54:53Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-3PXM
---

# PJR-14CE register の run が waiting の間も、ほかの commit の push が記録の検査で止まらないようにする

## 1. 概要

register の run が止まって waiting になると、runner は plan・result・pipeline-state を統合先へ commit するが、evidence.json は worktree にしか無い。push の前の exec validate --records-only がこれを欠けとみなし、ほかの項目の分も含めて push 全体が止まる

## 2. 入力

- 2026-12-03 に PJR-HFR7 の run が親の検証で止まって waiting の間、develop の先端の records-only の検査が PJR-HFR7 の run の evidence.json の欠けで失敗し、push できなかった。HFR7 の統合の後は通った
- 同じ形は 2026-12-02 の PJR-PZZJ でも起きた（統合の段で止まった run の記録）。--force-restart の場合は PJR-3PXM で直した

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
