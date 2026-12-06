---
specdojo:
  id: prj-0001:pjr-pcn7-cdfd-plan-leftovers
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2026-12-06T04:48:29Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-6PD7
---

# PJR-PCN7 取り下げた CDFD の計画の名残をカタログと文書から片付ける

## 1. 概要

6PD7 の PDCA の 6 グループの計画の名残（dct-data-flow のファイルの無いエントリ、cdfd-uc-register の depends_on、sysd-index の未作成の行、data-flow-pdca の track）を今の CDFD に合わせて直す

## 2. 入力

- 6PD7 は別の分け方の CDFD（T-CDFD-PROCESS-GROUPS・GHVT・RB0E・67PJ）で目的を達成したため取り下げた（2026-12-06、利用者の決定）
- dct-data-flow にファイルの無いエントリが残る: cdfd-init・cdfd-register-operation・cdfd-register-lifecycle・cdfd-catalog-planning・cdfd-task-execution・cdfd-multi-project・cdfd-agent-config-operation・cdfd-derived-content・cdfd-reporting・cdfd-onboarding・cdfd-plan・cdfd-do・cdfd-check・cdfd-action・cdfd-uc-deliverable
- cdfd-uc-register の `depends_on` が cdfd-plan・cdfd-do・cdfd-check・cdfd-action を指す。sysd-index に cdfd-plan / cdfd-do を未作成とする行がある。tml-index に data-flow-pdca の track が残る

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
