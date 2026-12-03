---
specdojo:
  id: prj-0001:pjr-tzb4-windows-generated-drift-timeout
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  owner: DEV
  registered_at: "2026-12-03T14:39:06Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-03EC
---

# PJR-TZB4 Windows の CI で generated-drift のテストの準備が時間切れになる

## 1. 概要

Windows の CI（run 47118301959）で、tests/src/update/generated-drift.test.ts の beforeEach が 10 秒で時間切れになり、後片付けの一時ディレクトリの削除が ENOTEMPTY で落ちた。前の run では通っており、Windows の遅さによる時々の失敗と見られる。準備を軽くするか待ち時間を延ばし、後片付けを確実にする

## 2. 入力

- 2026-12-03 の CI（commit 40ff91d9a1、Actions の run 47118301959）の windows-git-bash で、collectGeneratedDriftCandidates の 2 件が Hook timed out in 10000ms で落ちた。続けて rmdir の ENOTEMPTY（new/templates/codex）が出た
- 前の run 46970605196 では同じテストが通っていた
- 利用者の判断（2026-12-03）: 03EC は close し、この時間切れは別の todo で扱う。continue-on-error は Windows が安定して通るまで残す。担当 DEV、期限 2026-12-31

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
