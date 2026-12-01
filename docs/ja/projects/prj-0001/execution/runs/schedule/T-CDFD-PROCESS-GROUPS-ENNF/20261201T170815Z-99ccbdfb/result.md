---
specdojo:
  id: prj-0001:xer-t-cdfd-process-groups-ennf-20261201t170815z-99ccbdfb
  type: exec-result
  task_id: T-CDFD-PROCESS-GROUPS-ENNF
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-CDFD-PROCESS-GROUPS-ENNF/20261201T170815Z-99ccbdfb/plan.md
  started_at: "2026-12-01T17:08:25.913Z"
  completed_at: "2026-12-01T17:17:29.856Z"
  agent: opus-executor
  execution: agent
  approach: retrofit
  targets:
    - cdfd-routine
---

# Edit Result

## 1. 実施内容

- 対象成果物が存在せず、カタログに `path` と `done_criteria` が定義されていたため、「新設」と判断して `docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md` を作成した。
- 実装エビデンスとして `src/routine/routine.ts`、`src/job/job.ts`、`src/job/definition.ts` および補完的に `src/routine/definition.ts`、`src/routine/storage.ts`、`src/routine/failure.ts` を参照し、現在動作を抽出して反映した。
- 成果物には routine 系の 5 プロセス（`P-05-01`〜`P-05-03`、`P-06-01`）、D2 による図解、データストア、7 件の主要例外（`E-05-01`〜`E-05-07`）、グループ外への委譲、および 2 件の未決事項を記載した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md`: routine 系グループ（`P-05`〜`P-06`）の領域内プロセス、起点イベント、例外・復旧、データストアの読み書きを定義する概念データフロー図を新設した。

## 3. 申し送り

- 乖離（PJR または review finding の候補）: 実行機会の判定（時期・取りこぼし・busy）は、実装と全体概要では routine 系の責務だが、`cdfd-uc-routine` は Orchestrator に委ねている。本書は routine 系に置き、未決事項に記載した。`cdfd-uc-routine` の修正、または `cdfd-orchestrator` 作成時の判断が必要。
- 乖離: 全体概要の「データストア」は、定期実行定義（次回判定の状態を含む）の保管先を `rtn-*.yaml` としている。実装では状態と実行履歴がリポジトリ外のローカル状態（`routine-state.json`・`routine-runs.jsonl`）にあり、失敗記録だけが `execution/routines/failures/` に残る。全体概要の保管先の改訂が必要かを ARC・OPS が判断する（未決事項に記載）。
- 未確認: AI Agent の利用制限で job run が中断したときに Job の実行が返す結果（失敗か部分完了か）は、`src/exec` を読んでいないため確認していない。`E-05-07` では「失敗または部分完了で返った場合」として書いた。
- 未確認: 定義の型（schema）として Kata を参照する点は、全体概要の「定義の型」の流れに基づく。実装エビデンスでは確認していない。
- job run の生成・重複の防止・checkpoint の更新は `src/job/job.ts` にあるが、`cdfd-exec-cycle` の `P-07-01`（Job 計画）と整合させるため実行サイクルへの委譲として扱い、本グループのプロセスにはしていない。
- 判断は新設。対象パスが存在せず、カタログに `path` と `done_criteria` が定義済みだった。参照した実装エビデンスは `src/routine/routine.ts`・`src/job/job.ts`・`src/job/definition.ts` で、根拠の一覧外の `src/routine/definition.ts`（`missed_run`・cron の遡り）、`src/routine/storage.ts`（状態の保管先）、`src/routine/failure.ts`（失敗記録）も変更せずに読んだ。
- 適用外の検証: `npm run validate:history-links`（変更は product 成果物（`docs/ja/product/` 配下）だけで、plan・result・個票などの履歴ファイルは変更していない）
- 適用外の検証: `npm run validate:catalog`（変更は `docs/ja/product/` 配下だけで、`docs/ja/projects/` 配下の成果物には触れていない）

## 4. 進め方と実践の型の適用

retrofit
