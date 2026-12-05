---
specdojo:
  id: prj-0001:xer-pjr-1ezx-20261204t235346z-f783b1e3
  type: exec-result
  task_id: PJR-1EZX
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1EZX/20261204T235346Z-f783b1e3/plan.md
  started_at: "2026-12-04T23:53:56.078Z"
  completed_at: "2026-12-05T00:05:24.025Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Created the 7 business data dictionaries declared in dct-data-model-bdd.yaml as draft and updated cdsd-execution and stsd-routine-run to reference them (M-04 resolved after comparison, `based_on` added, status unchanged). Recorded 3 implementation-vs-schema mismatches as `_UNDECIDED_` in the dictionaries. Updated the register ticket's work table and results. CHANGELOG was not changed.

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/020-data-model/cdsd-execution.md`: 変更、+25 / -18 行
- `docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md`: 変更、+9 / -8 行
- `docs/ja/product/010-business-specs/020-data-model/bdd-exec-event.yaml`: 追加、+80 / -0 行
- `docs/ja/product/010-business-specs/020-data-model/bdd-exec-evidence.yaml`: 追加、+165 / -0 行
- `docs/ja/product/010-business-specs/020-data-model/bdd-exec-plan-result.yaml`: 追加、+119 / -0 行
- `docs/ja/product/010-business-specs/020-data-model/bdd-exec-state.yaml`: 追加、+86 / -0 行
- `docs/ja/product/010-business-specs/020-data-model/bdd-job-run.yaml`: 追加、+128 / -0 行
- `docs/ja/product/010-business-specs/020-data-model/bdd-routine-definition.yaml`: 追加、+156 / -0 行
- `docs/ja/product/010-business-specs/020-data-model/bdd-worktree-branch.yaml`: 追加、+78 / -0 行

## 3. 申し送り

- `_UNDECIDED_` (bdd-exec-plan-result): exec-plan/result frontmatter schema descriptions place records at `exec/plans/&lt;task-id&gt;-plan.md` / `exec/results/&lt;task-id&gt;-result.md`, but `src/shared/run-records.ts` places them under `runs/&lt;origin&gt;/&lt;item&gt;/&lt;run&gt;/`. Decide whether to fix the schema descriptions.
- `_UNDECIDED_` (bdd-exec-plan-result): exec-plan-frontmatter schema and Job plan generation (`src/job/job.ts`) carry `paths`, but the TypeScript type `ExecPlanMeta` lacks `paths`. Decide whether to add it to the type.
- `_UNDECIDED_` (bdd-routine-definition): the implementation writes `skip_reason` and `retry_pending` into routine run history, but `routine-run.schema.yaml` omits them and sets `additionalProperties: false`. No automatic validation currently checks the history. Decide whether to extend the schema or stop writing the fields.
- The dictionaries also define routine run history and operation branches, which are not among the 10 units in cdsd-execution. Decide whether to add routine run history as its own unit when cdsd-execution is next revised.
- The 7 dictionaries and the 2 revised documents remain draft. The orchestrator should grade the dictionaries against their done criteria. The work table row for parent runner validation stays open for the runner.

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
