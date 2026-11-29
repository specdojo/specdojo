---
specdojo:
  id: prj-0001:pjr-te6p-cdfd-mermaid-layout-align
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-11-29T00:05:09Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-756E
    - PJR-DM1N
---

# PJR-TE6P CDFD の Mermaid の記法ルールを、まとまりの囲み・担当のレーン・シーケンス図の描き方にそろえる

## 1. 概要

PJR-DM1N と PJR-756E で D2 に決めた図の種類ごとの描き方を cdfd-mermaid-rulebook に足し、主の CDFD の rulebook の Mermaid の記述もそろえる

## 2. 入力

- indie の指摘（2026-11-29）: ユースケース別のシーケンス図は Mermaid でも描けるか。cdfd-mermaid-rulebook のメンテナンスも合わせて要るのではないか
- 今の cdfd-mermaid-rulebook は 3 種類の図を flowchart LR で描く決まりのまま。cdfd-uc-rulebook は記法の宣言がなければ Mermaid とし、ユースケース別を flowchart TB で描くと書いている（2026-11-29 の確認）
- Mermaid の sequenceDiagram は参加者を六角形にできない（参加者の種類は actor・database など）。D2 の `sequence_diagram` は shape: hexagon で開始・終了の出来事を六角形にしている
- 担当 BA・期限 2026-12-31 は PJR-756E にそろえた（indie が変えてよい）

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
