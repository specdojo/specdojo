---
specdojo:
  id: prj-0001:pjr-mgcb-conventions-wikilink-id-scope
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-02T13:52:32Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-ETZ7
---

# PJR-MGCB plan の共通の規約の wikilink の ID の書き方を、project の文書と product の文書で書き分ける

## 1. 概要

plan の共通の規約の雛形が「id は project 修飾 doc id」とだけ書くため、executor が product の文書へのリンクにも prj-0001: を付ける。project の文書と product の文書で書き分け、生成のもとに残る 5 件の誤ったリンクも直す

## 2. 入力

- PJR-ETZ7 の原因の調べ: docs/ja/specdojo/exec-templates/xp-common-conventions-template.md が「id は project 修飾 doc id」と書き、plan の共通の規約に注入されるため、executor が product の文書にも prj-0001: を付けた（2026-12-02）
- ETZ7 の後の docs:dev で、生成されたページに解決できない wikilink が 5 件残った（bdd-register-entry.md の prj-0001:stsd-register-entry、ifx-index.md の prj-0001:ifx-cmd-ai-provider-cli・ifx-cmd-git-cli・ifx-cmd-github-cli、pjr-index.md の prj-0001:cdfd-overview）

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
