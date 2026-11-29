---
specdojo:
  id: prj-0001:pjr-eq9j-orchestrator-sync-wording
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-11-29T10:20:23Z"
  due_on: "2026-11-30"
  derived_from:
    - PJR-WVWZ
---

# PJR-EQ9J オーケストレーターの指示が互換の register_sync だけを挙げ、sync に触れていない

## 1. 課題内容

0.10.0 で配ったオーケストレーターの指示は、専用ブランチへの push と develop への取り込みの 2 か所で register_sync だけを挙げ、正規の sync を使う project に当てはまらないと読めるため直す

## 2. 入力

- indie の指摘（2026-11-29）: 0.10.0 で配られたオーケストレーターの指示の 20 行目は、互換の `register_sync` だけを挙げていて、sync に触れていない
- オーケストレーターの確認（2026-11-29）: templates/claude/agents/specdojo-orchestrator.md の 20 行目と 159 行目、正本 .agents/specdojo-orchestrator.agent.md の 13 行目と 152 行目が同じ記述。ガイドは sync.enabled（または `register_sync.enabled`）と書いている
- 担当 DEV・期限 2026-11-30 は indie の指定

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
