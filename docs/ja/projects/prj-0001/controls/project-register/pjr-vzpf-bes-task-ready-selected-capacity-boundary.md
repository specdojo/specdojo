---
specdojo:
  id: prj-0001:pjr-vzpf-bes-task-ready-selected-capacity-boundary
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
  registered_at: "2026-12-05T02:08:32Z"
  completed_at: "2026-12-05T02:25:17Z"
  conclusion: major 6 件のうち 5 件を直し、F016（並列選択の識別子）は bdd-exec-event に一括の要求の単位の項目が無いため、根拠を明記して制限事項に残した。実行枠不足は、今の実装（稼働枠による延期は対象を確定する前）に合わせて、確定前の見送りと確定後の繰り延べを分け、bes-task-ready-selected と bps-parallel-required の境界をそろえた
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

| No  | 作業                                                                                                                 | 担当         | 状態 | メモ                                                                                         |
| --- | -------------------------------------------------------------------------------------------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------------------- |
| 1   | `bes-task-ready-selected.yaml` の major 6 件と実装（`schedule-mode.ts`・`schedule-prepare.ts`）の稼働枠延期の確認    | BA           | done | 稼働枠不足の延期は `claim`・作業場所用意・並行上限消費より前（対象確定前）と確認             |
| 2   | [[bes-task-ready-selected\|業務イベント: 実行可能タスクの選択]] の枠不足境界・重複削減（F011）・辞書照合（F016）修正 | BA           | done | 第 1.1 章・第 4 章・第 5 章（5.1・5.2）を更新、`status: draft` は維持                        |
| 3   | [[bps-parallel-required\|並行実行受入]] の第 2 章・`S-06`・第 8 章「実行主体の枠」を実装と選択境界に合わせて修正     | BA           | done | 枠不足・範囲重なりによる繰り延べは対象未確定（選択イベント 0 回）と明記、`status: draft`維持 |
| 4   | 修正した文書の再 grade 実行                                                                                          | Orchestrator | open | 完了条件どおり、直した文書の再 grade はオーケストレーターが行うため executor では未実施      |

## 5. 対応結果

### 実施内容

- 現行実装（`src/exec/run/schedule-mode.ts` L230-311、`src/exec/run/schedule-prepare.ts` L472-480）を確認した。schedule 系の並列自動実行では、候補ごとに変更範囲の仮予約（`scopeGate.tryAcquire`）の直後に実行主体の稼働枠（`hasProviderCapacity`）を判定し、全候補の実行主体が上限に達している場合は `"deferred"` を返して仮予約を取り消し（`lease.cancelPreparation()`）、`claim`・作業場所用意・`preparedTasks` への確定・並行上限（`limit` / `batchBudget`）消費を行わずに次の候補へ進む。
- 上記の実装に基づき、[[bes-task-ready-selected|業務イベント: 実行可能タスクの選択]] と [[bps-parallel-required|並行実行受入]]（第 2 章・`S-06`・第 8 章「実行主体の枠」）の境界をそろえた。あわせて「実装・テスト設計への確定入力にしない」の重複記述を 1.1 の表へ集約し、[[bdd-exec-event|業務データ辞書（実行イベント）]] の全項目と照合した結果と ID 誤記（`prj-0001:bdd-exec-event` → `bdd-exec-event`）を反映した。
- いずれの文書も frontmatter の `status`（`draft`）は変更せず、`CHANGELOG.md` も変更していない。

### major 6 件の扱い

| 指摘 ID | 観点                                | 扱い                                            | 根拠                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------- | ----------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `F006`  | `vp-ba-requirements-completeness`   | 直した                                          | [[bes-task-ready-selected\|業務イベント: 実行可能タスクの選択]] の第 4 章・5.1 で、対象確定前の見送り（稼働枠不足による延期を含み 0 回、空きができて確定した時点で 1 回）と、対象確定後の繰り延べ・後続準備失敗（確定時の 1 回を保ち、次の機会に再判定して確定した場合は改めて 1 回）を明示的に分けた                                                                                                       |
| `F009`  | `vp-arc-cross-document-consistency` | 直した                                          | `src/exec/run/schedule-mode.ts`・`src/exec/run/schedule-prepare.ts` では稼働枠不足による繰り延べが対象確定・`claim`・上限消費の前に起きるため、[[bps-parallel-required\|並行実行受入]] の第 2 章・`S-06`・第 8 章「実行主体の枠」と [[bes-task-ready-selected\|業務イベント: 実行可能タスクの選択]] を一致させた                                                                                            |
| `F011`  | `vp-arc-conciseness`                | 直した                                          | 「実装・テスト設計への確定入力にしない」という判断を [[bes-task-ready-selected\|業務イベント: 実行可能タスクの選択]] の 1.1 の表（`並列選択要求識別子` 行）に集約し、1.1 末尾の重複段落・5.1・5.2 の言い直しを削って 1.1 への参照に置き換えた                                                                                                                                                               |
| `F014`  | `vp-dev-implementation-readiness`   | 直した                                          | 第 4 章・5.1 に、対象確定前の稼働枠不足による延期（現行実装・`S-06`）は非発生（0 回、空きができて確定したときに 1 回発行）、対象確定後の繰り延べ・後続準備失敗は選択事実の維持（確定時の 1 回を保ち、再判定して確定した場合は改めて 1 回発行）とする計数規則を明記した                                                                                                                                      |
| `F016`  | `vp-qe-done-criteria`               | 制限事項として残す（根拠の明記・ID 誤記の修正） | [[bdd-exec-event\|業務データ辞書（実行イベント）]] の全項目（`v`・`ts`・`type`・`task_id`・`by`・`msg`・`run_id`・`refs`・`meta`）を照合した結果、`run_id` は task を 1 回実行した単位であり一括要求の単位を表す項目が存在しないため対応を取れない。辞書の変更要求で要求単位の項目が定義されるまで `_UNDECIDED_` の制限事項として残す理由を 1.1・5.2 に明記し、`prj-0001:bdd-exec-event` の ID 誤記を正した |
| `F017`  | `vp-qe-done-criteria`               | 直した                                          | `F006`・`F009`・`F014` とあわせ、[[bes-task-ready-selected\|業務イベント: 実行可能タスクの選択]] と [[bps-parallel-required\|並行実行受入]] の実行枠不足の境界・発生有無・確認例を実装に照らして整合させた                                                                                                                                                                                                  |

### 残課題・申し送り

- [[bes-task-ready-selected|業務イベント: 実行可能タスクの選択]] および [[bps-parallel-required|並行実行受入]] の再 grade は、完了条件どおりオーケストレーターが実行する。
- 「並列選択要求識別子」は [[bdd-exec-event|業務データ辞書（実行イベント）]] に一括要求単位の項目がないため `_UNDECIDED_` の制限事項として残る。解消には `bdd-exec-event` 側で要求単位の項目を新設するか `run_id` の定義を改める変更要求の判断が要る。

### CHANGELOG に書く事項

なし

## 6. 関連ドキュメント

- [[bes-task-ready-selected|業務イベント: 実行可能タスクの選択]]
- [[bps-parallel-required|並行実行受入]]
- [[bps-task-selection-preparation|実行受入]]
- [[bdd-exec-event|業務データ辞書（実行イベント）]]
- [[bes-index|業務イベント一覧]]
- [[stsd-task-execution|ステータス定義（タスク実行）]]
