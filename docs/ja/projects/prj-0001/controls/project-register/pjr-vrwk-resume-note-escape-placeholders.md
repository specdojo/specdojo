---
specdojo:
  id: prj-0001:pjr-vrwk-resume-note-escape-placeholders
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
  registered_at: "2026-11-29T13:07:26Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-XFCT
---

# PJR-VRWK 再開の指示の山括弧が plan に素のまま入り、lint で親の検証が落ちないようにする

## 1. 概要

exec run の --resume-note の文を plan に書くとき、山括弧のプレースホルダが素のまま入り lint-fm-changed で親の検証が落ちるため、plan に書く前に安全な形にする

## 2. 入力

- オーケストレーターの観測（2026-11-29）: PJR-XFCT の再開で、指示文の reporter-attempt と山括弧の n が plan の 72 行目に素のまま入り、lint-fm-changed で止まった。plan の行を手で直して流し直した
- 担当 DEV・期限 2026-12-10 は indie の承認（推奨どおり）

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
