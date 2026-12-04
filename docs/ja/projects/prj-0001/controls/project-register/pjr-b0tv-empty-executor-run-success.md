---
specdojo:
  id: prj-0001:pjr-b0tv-empty-executor-run-success
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-04T12:45:05Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-X0TD
---

# PJR-B0TV executor が何もせず出力も空で終わったのを成功とし、stderr を記録に残さない

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- 2026-12-04、PJR-X0TD の 3 回目を agy の neon-executor で流すと、executor は 26 秒で終了コード 0 を返し、変更は 0 件、`final_message` と executor.log は空だった。runner は stage を succeeded とし、項目を review に進めた。reporter（hydrogen-reporter）は変更が無いことを正しく報告した
- オーケストレーターの再現: 同じ plan を agy に渡すと、stderr に「jetski: no output produced — a tool required the "command" permission that headless mode cannot prompt for, so it was auto-denied」と出た。run の executor.log にはこの stderr が残っていなかった
- 利用者の判断（2026-12-04）: 起票する。担当 DEV、期限 2026-12-17

## 3. 完了条件

- edit の executor が終了コード 0 で終わっても、変更が 0 件で最後のメッセージ（final_message）も空のときは、成功とせず waiting にし、理由（変更も出力も無い）を block_reason に書く。変更が 0 件でも、最後のメッセージで「変える必要が無かった」と報告した場合は、今までどおり reporter に渡す。
- executor と reporter の stderr を、終了コードによらず実行の記録（`executor.log` など）に残す。認証情報を含みうる行の扱いは、今の evidence の秘密情報の検査に合わせる。
- provider ごとの「出力が無い」ことを示す既知の stderr（agy の「no output produced」など）を、理由の文に含めて示す。
- 単体テストまたは統合テストで、変更 0 件・出力空の終了コード 0 が waiting になること、stderr が記録に残ることを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
