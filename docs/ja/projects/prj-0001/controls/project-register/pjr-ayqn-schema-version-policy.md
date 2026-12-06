---
specdojo:
  id: prj-0001:pjr-ayqn-schema-version-policy
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-06T09:35:59Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-XFVY
    - PJR-9KF7
---

# PJR-AYQN schema を v2 に上げるときの規則を定める

## 1. 概要

PJR-XFVY の材料（PJR-9KF7）で見つかった v0.20.0 の前に足りない約束ごと: schema を v2 に上げるときの規則を定める

## 2. 入力

- PJR-9KF7 の約束ごとの一覧で、形を確かめる手段か移行の道が足りないと分かった（2026-12-06）

## 3. 完了条件

- schema を `v1` から `v2` に上げるときの規則を、標準またはガイドに書く。上げる条件（互換を壊す変更の例）、`v1` を残す期間と読み方、文書と YAML の `$schema` の参照の書き替え、移行のお知らせ（`templates/notices/`）と `specdojo update` の扱いを含める。
- 互換を壊さない変更（キーの追加など）は `v1` のまま行う規則と、その判断の例を書く。
- 検査（`validate:schema`・`exec validate`・frontmatter の検査）が `$schema` の版で schema を選ぶか、今の実装を確かめて個票の対応結果に書き、`v2` を足したときに足りない処理があれば、その todo の案を書く。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。
- CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
