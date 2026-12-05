---
specdojo:
  id: prj-0001:pjr-v875-task-selection-decisions-docs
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
  registered_at: "2026-12-05T00:37:07Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-GYAW
---

# PJR-V875 タスク選択の未決の点の決定を bes-task-ready-selected と br-task-selection-strategy に反映する

## 1. 概要

PJR-GYAW で残った 9 件の利用者の決定（U-02 は Ready になった順、ほかは案 A）を、2 文書の本文に反映して印を外す

## 2. 入力

- 利用者の決定（2026-12-05）: bes-task-ready-selected の 3 件は案 A（適用範囲は schedule 系に限ると確定、選ぶことと claim は別のイベントの境目、並列選択の識別子は実行イベントの `run_id` を候補とし辞書と照らすまで制限事項）
- 利用者の決定（2026-12-05）: br-task-selection-strategy の U-03〜U-07 は案 A（U-03 は schema から dependency-first・manual を外す、U-04 は exec run --auto が実行者の既定の戦略を見ない差を意図した差として書く、U-05 は余裕日数と最早開始日を組で扱い片方でも欠ければ計算結果なしとして後ろに並べる、U-06 は文字コードの順、U-07 は戦略の誤り → 派生ビューの異常 → 候補なし → 工程の計算ができない の順）
- 利用者の決定（2026-12-05）: U-02 は案 B。fifo を名前どおり Ready になった順にする。Ready になった時刻は最後の先行タスクの complete の時刻（先行が無いタスクは track に入った時点、reopen で戻ったタスクは reopen の時刻）とし、同じ時刻なら計画の順（`phase_suffix` → track の中の並び → ID の文字コード順）で並べる。schedule のタスク ID は末尾がランダムな 4 文字のため、ID の順は到着順にも計画の順にもならない（利用者の指摘）
- 各件の選択肢と根拠は PJR-GYAW の個票の対応結果 5.1 にある。実装の直しは別の todo（同時に起票）で行う

## 3. 完了条件

- `bes-task-ready-selected` の 3 件（29・46・101 行目付近の `_ASSUMPTION_`・`_UNDECIDED_`）と、`br-task-selection-strategy` の `U-02`〜`U-07` を、入力の決定のとおりに本文へ反映し、印を外す。決定の日付と決定者（indie）を、各文書の決定の記録の書き方（未決事項の表など）に従って残す。
- `U-02` は、`fifo` を「Ready になった順」と定義し、Ready になった時刻の決め方と同じ時刻のときの並べ方を、入力の決定のとおりに書く。「ID の順」と読める記述を残さない。
- 並列選択の識別子（101 行目）は、業務データ辞書 `bdd-exec-event` の `run_id` と照らし、対応が取れればその旨を、取れなければ制限事項として残る点を書く。
- 実装と食い違う点（`fifo` の並べ方、schema の戦略の値、比べ方、戦略の検証）は、実装を直す todo で直す前提として、文書は決定の内容を正として書く。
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
