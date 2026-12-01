---
specdojo:
  id: prj-0001:xer-pjr-nv08-20261201t153852z-84e98b11
  type: exec-result
  task_id: PJR-NV08
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NV08/20261201T153852Z-84e98b11/plan.md
  started_at: "2026-12-01T15:38:58.291Z"
  completed_at: "2026-12-01T15:48:05.086Z"
  agent: opus-executor
  approach: catalog-planning
  targets:
    - domain:data-flow
  block_reason: "parent validation failed: validate-schema"
---

# Edit Result

## 1. 実施内容

- dct-data-flow にプロセスグループ別 CDFD を 7 区分 1 項目ずつ定めました（`cdfd-project-config`、`cdfd-register`、`cdfd-schedule`、`cdfd-routine`、`cdfd-exec-cycle`、`cdfd-deprecation`、`cdfd-orchestrator`）。
- 旧グループ分けの `cdfd-routine`、`cdfd-deprecation`、`cdfd-orchestrator` は、責務が同じであるため、既存の `local_id` を用いて新しい項目で置き換えました。
- 対応しない残りの 14 項目は、既存の `local_id` を維持したまま「旧グループ分け（アーカイブ）」群としてカタログに残しました。これは、`cdfd-uc-register` 等の `depends_on` 関係や、完了済みの `sch-strategy-data-flow` 等の参照を維持するためです。
- 全体概要（`cdfd-overview.md`）の「詳細 CDFD 一覧」にプロセスグループ別の表を追加しました。
- 判定計画 `dct-plan-data-flow.yaml` を作成し、`catalog plan validate` に通しました。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-overview.md`: 全体概要の「詳細 CDFD 一覧」の章に、新しいプロセスグループ別の表を追加しました。
- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-flow.yaml`: プロセスグループ別の 7 項目を定義し、旧グループ分けの項目を整理（置き換えおよびアーカイブ化）しました。
- `docs/ja/projects/prj-0001/010-deliverables-catalog/plans/dct-plan-data-flow.yaml`: `data-flow` ドメインの判定計画を新規に作成しました。

## 3. 申し送り

- 決定: 旧グループ分けの 14 項目（`cdfd-init`、`cdfd-register-operation`、`cdfd-register-lifecycle`、`cdfd-catalog-planning`、`cdfd-task-execution`、`cdfd-multi-project`、`cdfd-agent-config-operation`、`cdfd-derived-content`、`cdfd-reporting`、`cdfd-onboarding`、`cdfd-plan`、`cdfd-do`、`cdfd-check`、`cdfd-action`）はカタログから外さず、「旧グループ分け（アーカイブ）」群に残しました。理由は 3 つあります。1) 新しい 7 区分と 1 対 1 に対応しないこと。2) 変えない対象の `cdfd-uc-register`・`cdfd-uc-deliverable` が `depends_on` で `cdfd-plan`・`cdfd-do`・`cdfd-check`・`cdfd-action` を参照していること。3) 完了済みの `sch-strategy-data-flow`・`sch-strategy-data-flow-pdca` が `scope.local_ids` で参照しており、外すと `schedule build` が失敗するためです。
- 決定: `cdfd-routine`・`cdfd-deprecation`・`cdfd-orchestrator` は責務が同じであるため、同じ `local_id` で置き換えました。旧 track（`data-flow`・`data-flow-pdca`）の完了済みタスクと `local_id` を共有するため、ダッシュボードでは旧タスクのリンク先が新しい置き場になります。新しい track は接頭辞が異なるため、タスク ID は衝突しません。
- 決定: `catalog scaffold --plan` は全体概要・ユースケース別・アーカイブの項目と個別の `done_criteria` を落とすため、`--force` で上書きせずカタログを手で更新しました。判定計画は `plans/dct-plan-data-flow.yaml` に保存し、`catalog plan validate` を通しました。
- 既存の課題: ユースケース別とアーカイブ項目の `evidence_refs` が re-export だけの `src/exec/exec.ts` を指しており、`catalog validate` が WARN を出しています。ユースcase別は変えない条件のため本項目では直していません。必要なら別の項目で本体への参照へ直してください。
- 次のアクション: 子 todo の `strategy-planning` で track `cdfd-process-groups` の `strategy` を作り、新しい 7 項目を `scope.local_ids` に指定してください。7 文書が未作成であることによる `catalog validate` の WARN は、文書の作成によって解消されます。
- 決定: 旧グループ分けの 14 項目（cdfd-init・cdfd-register-operation・cdfd-register-lifecycle・cdfd-catalog-planning・cdfd-task-execution・cdfd-multi-project・cdfd-agent-config-operation・cdfd-derived-content・cdfd-reporting・cdfd-onboarding・cdfd-plan・cdfd-do・cdfd-check・cdfd-action）はカタログから外さず、「旧グループ分け（アーカイブ）」群に残した。理由は 3 つ。新しい 7 区分と 1 対 1 に対応しない。変えない対象の `cdfd-uc-register`・`cdfd-uc-deliverable` が `depends_on` で cdfd-plan・cdfd-do・cdfd-check・cdfd-action を参照している。完了済みの sch-strategy-data-flow・sch-strategy-data-flow-pdca が `scope.local_ids` で参照しており、外すと `schedule build` が失敗する。
- 決定: cdfd-routine・cdfd-deprecation・cdfd-orchestrator は責務が同じため同じ `local_id` で置き換えた。旧 track（data-flow・data-flow-pdca）の完了済みタスクと `local_id` を共有するため、ダッシュボードで旧タスクのリンク先が新しい置き場になる。新しい track は接頭辞が異なるのでタスク ID は衝突しない。
- 決定: `catalog scaffold --plan` は全体概要・ユースケース別・アーカイブの項目と個別の `done_criteria` を落とすため、`--force` で上書きせずカタログを手で更新した。判定計画は plans/dct-plan-data-flow.yaml に保存し、`catalog plan validate` を通した。
- 既存の課題: ユースケース別とアーカイブ項目の `evidence_refs` が re-export だけの src/exec/exec.ts を指しており、`catalog validate` が WARN を出す。ユースケース別は変えない条件のため本項目では直していない。必要なら別の項目で本体への参照へ直す。
- 次のアクション: 子 todo の strategy-planning で track cdfd-process-groups の strategy を作り、新しい 7 項目を `scope.local_ids` に指定する。7 文書が未作成であることによる `catalog validate` の WARN は文書の作成で消える。

## 4. 進め方と実践の型の適用

プロセスグループ別の CDFD を定義し、既存の構成を整理しながらカタログを更新する。
