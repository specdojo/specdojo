---
specdojo:
  id: prj-0001:xer-pjr-nkm7-20261206t115436z-f07f6d17
  type: exec-result
  task_id: PJR-NKM7
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NKM7/20261206T115436Z-f07f6d17/plan.md
  started_at: "2026-12-06T11:55:48.224Z"
  completed_at: "2026-12-06T12:16:30.323Z"
  agent: opus-executor
  block_reason: "integrate failed: git merge failed: CONFLICT (content): Merge conflict in docs/ja/specdojo/guides/plan-result-lifecycle-guide.md"
---

# Edit Result

## 1. 実施内容

- Job の状態の JSON・reports・routines の failures・stops・watch の event を `&lt;UTC&gt;-&lt;乱数&gt;` の規則の置き場へそろえ、昔の置き場の記録も読めるようにした。queue の ID の付け方 `&lt;YYYYMMDD&gt;-&lt;topic&gt;` を `exec queue add` で案内する。移行の道具 `dist/migrations/migrate-record-layout.js`（`--dry-run` と本番、stage まで、commit しない）とテストを足し、ガイドと個票を更新した。prj-0001 では `--dry-run` だけを流した（Job の状態 124、朝報告 12、routines の failures 1、stops 2、event 306、`skipped` 0）。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+1 / -2 行
- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+41 / -3 行
- `docs/ja/specdojo/guides/register-operation-guide.md`: 変更、+2 / -2 行
- `docs/ja/specdojo/guides/routine-operation-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+9 / -7 行
- `src/commands/night-orchestrator.ts`: 変更、+3 / -5 行
- `src/commands/nightly-integration-tests.ts`: 変更、+6 / -3 行
- `src/commands/watch-scan.ts`: 変更、+1 / -1 行
- `src/exec/queue-command.ts`: 変更、+3 / -0 行
- `src/exec/queue.ts`: 変更、+19 / -0 行
- `src/exec/run/job.ts`: 変更、+1 / -0 行
- `src/exec/stop-request.ts`: 変更、+41 / -6 行
- `src/exec/watch-command.ts`: 変更、+3 / -4 行
- `src/exec/watch-control.ts`: 変更、+4 / -9 行
- `src/exec/watch-scan.ts`: 変更、+48 / -15 行
- `src/exec/watch-wait.ts`: 変更、+18 / -27 行
- `src/job/definition.ts`: 変更、+5 / -1 行
- `src/job/job.ts`: 変更、+17 / -11 行
- `src/job/noop.ts`: 変更、+3 / -1 行
- `src/routine/failure.ts`: 変更、+14 / -12 行
- `src/trace/stale-report.ts`: 変更、+3 / -3 行
- `tests/src/commands/watch-diagnosis.integration.test.ts`: 変更、+1 / -1 行
- `tests/src/commands/watch-scan.integration.test.ts`: 変更、+2 / -4 行
- `tests/src/exec/job-sequence.integration.test.ts`: 変更、+3 / -10 行
- `tests/src/exec/job-worktree.integration.test.ts`: 変更、+11 / -6 行
- `tests/src/exec/queue.test.ts`: 変更、+17 / -0 行
- `tests/src/exec/run/auto-run-stop.integration.test.ts`: 変更、+3 / -16 行
- `tests/src/exec/run/inplace.test.ts`: 変更、+10 / -17 行
- `tests/src/exec/stop-request.test.ts`: 変更、+51 / -3 行
- `tests/src/exec/watch-control.test.ts`: 変更、+5 / -8 行
- `tests/src/exec/watch-scan.test.ts`: 変更、+7 / -8 行
- `tests/src/exec/watch-wait.test.ts`: 変更、+60 / -13 行
- `tests/src/grade/run-stop.integration.test.ts`: 変更、+8 / -5 行
- `tests/src/job/job.test.ts`: 変更、+13 / -5 行
- `tests/src/register/dependency.test.ts`: 変更、+1 / -1 行
- `tests/src/routine/storage.test.ts`: 変更、+4 / -1 行
- `src/exec/watch-events.ts`: 追加、+158 / -0 行
- `src/job/run-state.ts`: 追加、+87 / -0 行
- `src/migrations/migrate-record-layout.ts`: 追加、+396 / -0 行
- `src/shared/record-names.ts`: 追加、+104 / -0 行
- `tests/src/migrations/migrate-record-layout.integration.test.ts`: 追加、+244 / -0 行
- `tests/src/shared/record-names.test.ts`: 追加、+81 / -0 行

## 3. 申し送り

- prj-0001 の記録を移すこと（個票の作業内容 No.10）は、統合の後にオーケストレーターが元の作業ツリーで行う。見張り・自動実行・予約の列を止め、`npm run build` の後に `node dist/migrations/migrate-record-layout.js --project prj-0001 --dry-run` で件数（Job の状態 124、朝報告 12、routines の failures 1、stops 2、event 306 前後）と `skipped` が空であることを確かめる。本番を流してから `specdojo exec validate --project prj-0001 --records-only` を流し、もう一度の `--dry-run` で `moves` と `splits` が空であることを確かめて commit する。
- 個票の作業内容 No.11（`npm test` 相当）は、親の検証の `test:unit`・`test:integration`・`typecheck` の結果を result の evidence で確かめてから done にする。
- PJR-G2CC が同じ時期に plan-result ライフサイクルガイドを直している。統合で同じ章がぶつかった場合は、両方の記述を残してまとめる。
- queue の ID は拒否ではなく案内にした（オーケストレーターの手順と既存の列の ID を壊さないため）。拒否にするかは利用者が決める。
- ほかの project 向けの移行のお知らせ（`templates/notices/`）は足していない。昔の置き場は読めるため、PJR-XFVY の「実行記録の置き場」の整理でまとめて決める。
- CHANGELOG に書く事項は個票の対応結果にまとめてある（Changed: Job の状態の置き場・朝報告の時刻・routines の failures と stops の名前・watch の event の置き場、Added: queue の ID の案内・移行の道具、Compatibility: 昔の置き場の記録は移さなくても読める）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
