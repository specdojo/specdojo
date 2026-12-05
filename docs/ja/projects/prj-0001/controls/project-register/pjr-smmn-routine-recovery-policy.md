---
specdojo:
  id: prj-0001:pjr-smmn-routine-recovery-policy
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2026-12-02T11:07:39Z"
  derived_from:
    - PJR-3GT6
---

# PJR-SMMN 定期処理の試行が生きているか分からないときの復旧の方針を決める

## 1. 確認事項

routine の試行の生存が不明なとき（E-05-08、stsd-routine-run の M-01）に、再実行・結果の補正・履歴の補完をしてよいか、確認担当・証跡・承認の条件を決める

## 2. 入力

- PJR-3GT6 の 3 回目の後の再 grade（needs-work 92）で残った major の F007・F008 は、routine 系の CDFD の未決事項の E-05-08 の行への指摘だった（2026-12-02）
- 現行の案は、確認担当を OPS とし、試行の生存・予定と開始の時刻・委譲先の通知・結果と履歴を照合するもの（routine 系の CDFD の `_ASSUMPTION_`）

## 3. 背景

_TODO_: この確認が必要になった背景、前提、制約を記載する。

## 4. 回答候補

| 候補 | 内容   | 利点   | 懸念   |
| ---- | ------ | ------ | ------ |
| A    | _TODO_ | _TODO_ | _TODO_ |

## 5. 回答・結論

_TODO_: 回答または採択した方針を記載する。未回答の場合は `-` とする。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 回答者   | _TODO_ |
| 回答日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
