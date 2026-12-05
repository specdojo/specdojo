---
specdojo:
  id: prj-0001:pjr-v875-task-selection-decisions-docs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-12-05T00:37:07Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T01:02:19Z"
  conclusion: bes-task-ready-selected の 3 件と br-task-selection-strategy の U-02〜U-07 を、2026-12-05 の indie の決定どおりに本文へ反映し、両文書の _UNDECIDED_・_ASSUMPTION_ を 0 件にした。fifo は 3.1.3 で Ready になった順（同じ時刻は phase_suffix → track の中の並び → ID の文字コード順）と定義した。並列選択の識別子は制限事項として残した。実装の直しは PJR-JSSA で行う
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

| No  | 作業                                                                          | 担当 | 状態 | メモ                                                 |
| --- | ----------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------- |
| 1   | `bes-task-ready-selected` の 3 件の決定を本文に反映し、印を外す               | BA   | done | 適用範囲・選択と claim の境目・`run_id` の照合を反映 |
| 2   | `br-task-selection-strategy` の `U-02`〜`U-07` の決定を本文に反映し、印を外す | BA   | done | `fifo` は Ready になった順に統一                     |
| 3   | `lint:md` と整形の確認                                                        | BA   | done | prettier 整形済み。`lint:md` は親の検証で実行        |

## 5. 対応結果

### 5.1. 実施内容

- `bes-task-ready-selected`: 適用範囲を schedule 系に限ると確定し、「適用範囲と未決事項」を「適用範囲と決定事項」に改めた。選択と `claim` は別のイベント・別の発生時点と書いた。並列選択要求識別子は `bdd-exec-event` の `run_id` を候補としつつ、辞書では `run_id` は task の 1 回の run の識別子で一括要求の単位ではないため対応は取れず、制限事項として残ると書いた。
- `br-task-selection-strategy`: `fifo` を Ready になった順と定義し、時刻の決め方と同時刻の並べ方（`phase_suffix` → track の中の並び → ID の文字コード順）を 3.1.3 に書いた。許容値、`exec run --auto` の差、片方欠損の扱い、文字コード順、例外の優先順を反映し、判定例 5・6 を直した。メモの表は決定の記録（2026-12-05、indie）にした。
- 文書の `status` は変えていない。

### 5.2. 残課題

- 実装の直し（`fifo` の並べ方、schema の戦略の値、比べ方、戦略の検証）は別の todo で行う。
- 並列選択要求識別子は、辞書側で要求単位を定義するまで制限事項として残る。
- 直した 2 文書の grade し直しはオーケストレーターが行う。

### 5.3. CHANGELOG に書く事項

なし

## 6. 関連ドキュメント

- [[bes-task-ready-selected]]
- [[br-task-selection-strategy]]
- [[bdd-exec-event]]
