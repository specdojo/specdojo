---
specdojo:
  id: prj-0001:pjr-tzb4-windows-generated-drift-timeout
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: easy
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

- `tests/src/update/generated-drift.test.ts` の `beforeEach` が Windows の CI で 10 秒の時間切れにならないようにする。準備で写すファイルを、テストが確かめる範囲に限って軽くするか、このテストのファイルに限って hook の待ち時間を延ばす。どちらを選んだかと理由を個票の対応結果に書く。
- 後片付けの一時ディレクトリの削除が、Windows の `ENOTEMPTY`・`EBUSY` で落ちず、一時ディレクトリを残さない形にする（`rm` の `maxRetries` を使うなど）。
- テストが確かめる振る舞い（期待値）は変えない。Linux での振る舞いを変えない。製品のコード（`src/`）は、原因が製品にあると分かった場合に限って直し、その理由を書く。
- executor の環境では Windows で流せないため、Windows で通ったとは報告しない。確かめは、統合と push の後にオーケストレーターが CI の Windows のジョブで行う。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（テストだけの変更なら「なし」と書く）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
