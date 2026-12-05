---
specdojo:
  id: prj-0001:pjr-vzpf-bes-task-ready-selected-capacity-boundary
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
  registered_at: "2026-12-05T02:08:32Z"
  derived_from:
    - PJR-V875
---

# PJR-VZPF bes-task-ready-selected の実行枠不足で繰り延べるときの境界を bps-parallel-required とそろえる

## 1. 概要

V875 の後の grade（run id v875-after-2026-12-05）で bes-task-ready-selected に出た major 6 件（実行枠不足の見送りと繰り延べの境界、判断の繰り返し、並列選択の識別子）を直す

## 2. 入力

- 利用者の判断（2026-12-05）: 新しい major を直す todo を推奨どおり起票する。期限は決めていない
- grade の結果（run id v875-after-2026-12-05、needs-work 81、major 6 件）: F006・F009・F014・F017 は、対象を確定する前に実行枠不足で見送る場合と、確定した後に枠不足で繰り延べる場合の境界がなく、bps-parallel-required の第 2 章・S-06・第 8 章（確定した対象を枠不足で繰り延べる）と選択のイベントを数える境界が合わないという指摘。F011 は「実装・テスト設計への確定入力にしない」という同じ判断の繰り返し。F016 は並列選択の識別子を実行記録のモデルと照らすこと
- V875 で、並列選択の識別子は業務データ辞書で要求単位を定義するまで制限事項として残すとした。業務データ辞書 bdd-exec-event は PJR-1EZX で作成済み

## 3. 完了条件

- `bes-task-ready-selected` の grade の結果（`docs/ja/projects/prj-0001/execution/grade/results/bes-task-ready-selected.yaml`）の major 6 件を 1 件ずつ扱い、直したもの・直さないものを、指摘の ID・扱い・根拠の表にして個票の対応結果に書く。
- 実行枠不足について、対象を確定する前の見送り（選択のイベントは起きない）と、確定した後の繰り延べ（選択の事実を保つか、空いたときに再選択として数えるか）を分け、`bps-parallel-required`（第 2 章・S-06・第 8 章）と今の実装（`src/exec/run/schedule-mode.ts`・`src/exec/run/schedule-prepare.ts` の稼働枠による延期）に合わせて、発生条件と確認例に書く。`bps-parallel-required` と食い違う場合は、どちらを直すべきかを実装で確かめ、`bps-parallel-required` を直す必要があれば直す。決めきれない点は `_UNDECIDED_` として判断に要る点を書く。
- 同じ判断の繰り返し（F011）は 1 か所に集め、ほかは参照にする。
- 並列選択の識別子（F016）は、`bdd-exec-event` の項目と照らし、対応が取れればその旨を、取れなければ制限事項として残る理由を書く。
- minor は直さなくてよい。文書の `status` は変えない。直した文書を grade し直すのはオーケストレーターが行う。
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
