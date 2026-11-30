---
specdojo:
  id: prj-0001:pjr-zxc8-run-record-short-paths
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-30T12:22:59Z"
  due_on: "2026-12-10"
---

# PJR-ZXC8 実行記録のパスを短くし、Windows でも clone できるようにする

## 1. 概要

run のディレクトリ名がタスクの ID を 2 回繰り返し、実行記録のパスが最長 263 文字になって Windows の既定の上限（260 文字）を超え、clone で展開できない。利用者のリポジトリでも同じことが起きるため、置き場を短くする

## 2. 入力

- indie の報告（2026-11-30）: specdojo を Windows で clone すると、ファイル名が長くて展開できないものがいくつかあった
- オーケストレーターの確認（2026-11-30）: 26,433 件のうち 230 文字を超えるパスが 96 件、240 文字を超えるものが 59 件、最長 263 文字。すべて docs/ja/projects/prj-0001/execution/runs/ の下で、runs/schedule/`<タスク ID>`/`<タスク ID>-<日時>-<識別子>`/ のようにタスクの ID を繰り返している
- 当面の回避は、Windows の長いパスの設定と core.longpaths、WSL2 への clone、sparse-checkout で runs を外すこと。担当 DEV・期限 2026-12-10 は indie の指定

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
