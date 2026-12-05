---
specdojo:
  id: prj-0001:pjr-wg00-migrate-run-records-script
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T11:00:09Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-FWBW
---

# PJR-WG00 古い置き場の実行記録を今の置き場へ移す移行のスクリプトを用意する

## 1. 概要

execution/exec/plans・results・evidence に残る古い置き場の実行記録を、今の置き場（execution/runs/）へ git mv する移行のスクリプトを dist/migrations/ に用意し、npm で入れた specdojo から流せるようにする。CLI のコマンドには足さない

## 2. 入力

- 利用者の判断（2026-12-05）: 古い置き場の実行記録は prj-0002 だけでなくほかの project にも残っているため、移す手段を用意する。specdojo のコマンドにせず、別のスクリプトにする。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-05）: prj-0002 には古い置き場の記録が 166 ファイル（plan 36・result 37・evidence 93）残り、prj-0001 は 0。検査（exec validate）は古い置き場を対象から外しているが、exec status・dashboard など普段の読み取りは新しい置き場しか見ないため、古い履歴が出ない
- 経緯: 0.8 系で exec migrate-records を足し（PJR-9BY9）、0.10.0 で移行用のコマンドとして消した（PJR-GV43、CHANGELOG は「代わるコマンドはなく、旧記録は git mv で移す」）。その後 PJR-ZXC8 で実行記録のパスを短くしたため、消した実装は今の置き場の規則と合わない
- 配り方: package.json の files には dist は入るが tools・scripts は入らない。dist/migrations/ に出せば package.json を変えずに配れる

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
