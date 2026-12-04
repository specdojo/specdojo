---
specdojo:
  id: prj-0001:pjr-gyaw-task-selection-pending-options
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-12-04T23:52:04Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-NYHF
---

# PJR-GYAW bes-task-ready-selected と br-task-selection-strategy の未決の点の案を作る

## 1. 概要

bes-task-ready-selected の未決 2 件・仮定 1 件と、br-task-selection-strategy の U-01〜U-07 について、実装と上流の文書を根拠に選択肢と推奨の案を作り、人の判断に回す

## 2. 入力

- 利用者の判断（2026-12-05）: NYHF は案 B とし、辞書の作成が要るものを 1 件、判断の案が要るものを 1 件の todo にまとめる。担当は BA、期限は 12/17
- bes-task-ready-selected（draft）: 適用範囲の仮定（29 行目、schedule 系だけに適用する前提）、選択と着手宣言（claim）を同じイベント境界とみなすか（46 行目）、並列選択要求識別子の正本上の対応項目（101 行目）
- br-task-selection-strategy（draft）: U-01〜U-07（U-01 は依存先 bps-task-selection-preparation が未作成のための仮置き。この BPS は 2026-12-04 までに作成済み）

## 3. 完了条件

- `bes-task-ready-selected` の未決 2 件・仮定 1 件と、`br-task-selection-strategy` の `U-01`〜`U-07` の 10 件それぞれについて、選択肢（2〜3 案）・利点・懸念・推奨とその理由を、個票の対応結果に表で書く。根拠は今の実装（`src/` のタスク選択・claim・自動選択の処理）と上流の文書（`bps-task-selection-preparation`・`stsd-task-execution`・`cdfd-exec-cycle`）とし、根拠のファイルと場所を書く。
- 実装や作成済みの文書だけで答えが出るもの（依存先の BPS ができた `U-01` など）は、文書を直して印を外し、直したことを表に書く。人の判断が要るものは文書を変えず、表の推奨に留める。
- 文書の `status` は変えない。直した文書を grade し直すのはオーケストレーターが行う。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
