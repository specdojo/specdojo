---
specdojo:
  id: prj-0001:watch-scan-report-20261205
  type: project
  status: draft
  rulebook: none
---

# 見張りの朝報告 2026-12-05

- 最後に見た時刻: `2026-12-05T02:00:25Z`
- 見張りは exec-defaults の `watch.remedies` で選んだ手当てだけを打つ。それ以外の次にすべきことは人かオーケストレーターが行う。
- 見張りの対象外は、手で始めた run・再開・直しの途中のため、記録に足さず解きもせず、手当ても打たない。

## 1. 集計

- 判断が要る（`needs_decision`）: 30
- 統合先の新しい commit が要る（`needs_target_sync`）: 0
- 使用量の上限（`usage_limit`）: 0
- 負荷による時間切れ（`load_timeout`）: 0
- 中断（`interrupted`）: 5
- 分けられなかった（`unknown`）: 0

## 2. 止まっているもの

### 2.1. 判断が要る

- `morning-a-2026-11-22`（列、`stopped`、`2026-11-21T23:24:06.976Z` から）
  - 理由: 判断が要る（`queue_step_failed`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/morning-a-2026-11-22.json` の `step 2 (exec-run): specdojo exec run --register PJR-QTZ7 --resume --resume-from executor --worktree --if-busy wait --on-rate-limit fallback --project prj-0001`
  - 次にすべきこと: 止まった段の対象の止まりを先に片付け、`specdojo exec queue run` で列を続けるか `exec queue cancel` で止める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `morning-a2-2026-11-22`（列、`stopped`、`2026-11-22T00:23:25.013Z` から）
  - 理由: 判断が要る（`queue_step_failed`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/morning-a2-2026-11-22.json` の `step 2 (exec-run): specdojo exec run --register PJR-HCHH --worktree --if-busy wait --on-rate-limit fallback --project prj-0001`
  - 次にすべきこと: 止まった段の対象の止まりを先に片付け、`specdojo exec queue run` で列を続けるか `exec queue cancel` で止める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `morning-a3-2026-11-22`（列、`stopped`、`2026-11-22T00:34:51.005Z` から）
  - 理由: 判断が要る（`queue_step_failed`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/morning-a3-2026-11-22.json` の `step 1 (exec-run): specdojo exec run --register PJR-HCHH --resume --resume-from executor --executor-by sonnet-executor --fallback-executor-by opus-executor --worktree --if-busy wait --on-rate-limit fa`
  - 次にすべきこと: 止まった段の対象の止まりを先に片付け、`specdojo exec queue run` で列を続けるか `exec queue cancel` で止める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `morning-a4-2026-11-22`（列、`stopped`、`2026-11-22T00:46:44.486Z` から）
  - 理由: 判断が要る（`queue_step_failed`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/morning-a4-2026-11-22.json` の `step 1 (exec-run): specdojo exec run --register PJR-HCHH --resume --worktree --if-busy wait --on-rate-limit fallback --project prj-0001`
  - 次にすべきこと: 止まった段の対象の止まりを先に片付け、`specdojo exec queue run` で列を続けるか `exec queue cancel` で止める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `morning-b-2026-11-22`（列、`stopped`、`2026-11-21T23:05:14.720Z` から）
  - 理由: 判断が要る（`queue_step_failed`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/morning-b-2026-11-22.json` の `step 2 (exec-run): specdojo exec run --register PJR-BNAV --worktree --if-busy wait --on-rate-limit fallback --project prj-0001`
  - 次にすべきこと: 止まった段の対象の止まりを先に片付け、`specdojo exec queue run` で列を続けるか `exec queue cancel` で止める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `morning-c-2026-11-22`（列、`stopped`、`2026-11-21T23:49:55.650Z` から）
  - 理由: 判断が要る（`queue_step_failed`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/morning-c-2026-11-22.json` の `step 3 (exec-run): specdojo exec run --task T-KATA-WAVE-3-trc-requirements-to-tests-sample-050 --resume --resume-from executor --fallback-executor-by sonnet-executor --exec-defaults tmp/orchestrator/e`
  - 次にすべきこと: 止まった段の対象の止まりを先に片付け、`specdojo exec queue run` で列を続けるか `exec queue cancel` で止める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `PJR-1SN2`（register 項目、`review`、`2026-12-05T01:08:43Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-1sn2.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T02:00:25Z`
- `PJR-26JZ`（register 項目、`review`、`2026-11-30T15:10:16Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-26jz.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-5TZS`（register 項目、`review`、`2026-11-30T15:39:41Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-5tzs.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-6XYD`（register 項目、`review`、`2026-11-30T12:29:36Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-6xyd.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-7HJC`（register 項目、`review`、`2026-11-30T16:38:42Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-7hjc.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-AQJE`（register 項目、`review`、`2026-11-30T15:13:21Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-aqje.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-AV2X`（register 項目、`review`、`2026-11-30T19:19:21Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-av2x.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-C816`（register 項目、`review`、`2026-11-30T17:09:21Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-c816.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-EPYS`（register 項目、`review`、`2026-11-30T18:44:33Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-epys.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-F0C7`（register 項目、`review`、`2026-11-30T15:36:47Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-f0c7.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-JSSA`（register 項目、`waiting`、`2026-12-05T01:04:03Z` から）
  - 理由: 判断が要る（`validation_failure`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-jssa.yaml` の `parent validation failed: test-integration`
  - 次にすべきこと: 失敗した検査のログを読み、成果物を直すか検査を直すかを決める
  - 最初に見つけた時刻: `2026-12-05T02:00:25Z`
- `PJR-MP91`（register 項目、`review`、`2026-11-30T19:26:08Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-mp91.yaml` の `section "対応結果" updated`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-NRTZ`（register 項目、`review`、`2026-11-30T16:50:51Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-nrtz.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-PBKP`（register 項目、`review`、`2026-11-30T16:11:30Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-pbkp.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-PEZN`（register 項目、`review`、`2026-12-02T11:41:47Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-pezn.yaml` の `fields updated`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-R6XC`（register 項目、`review`、`2026-11-30T12:17:56Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-r6xc.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-V681`（register 項目、`review`、`2026-11-30T12:31:16Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-v681.yaml` の `fields updated`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-VEHX`（register 項目、`review`、`2026-11-30T12:31:51Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-vehx.yaml` の `fields updated`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-X1RW`（register 項目、`review`、`2026-11-16T15:35:01Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-x1rw.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `PJR-XXHP`（register 項目、`review`、`2026-11-30T18:35:44Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-xxhp.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `PJR-Y2X4`（register 項目、`review`、`2026-11-30T15:17:46Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-y2x4.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T00:00:29Z`
- `pp4x-2026-11-22`（列、`stopped`、`2026-11-22T02:38:06.031Z` から）
  - 理由: 判断が要る（`queue_step_failed`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/pp4x-2026-11-22.json` の `step 1 (exec-run): specdojo exec run --register PJR-PP4X --worktree --if-busy wait --on-rate-limit fallback --project prj-0001`
  - 次にすべきこと: 止まった段の対象の止まりを先に片付け、`specdojo exec queue run` で列を続けるか `exec queue cancel` で止める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `release-0-10-removals-2026-11-21`（列、`stopped`、`2026-11-21T11:57:39.857Z` から）
  - 理由: 判断が要る（`queue_step_failed`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/release-0-10-removals-2026-11-21.json` の `step 1 (exec-run): specdojo exec run --register PJR-GV43 --worktree --if-busy wait --on-rate-limit fallback --project prj-0001`
  - 次にすべきこと: 止まった段の対象の止まりを先に片付け、`specdojo exec queue run` で列を続けるか `exec queue cancel` で止める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `wave3-pilot-tsp-index-2026-11-21`（列、`stopped`、`2026-11-21T08:49:54.944Z` から）
  - 理由: 判断が要る（`queue_step_failed`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/wave3-pilot-tsp-index-2026-11-21.json` の `step 3 (exec-run): specdojo exec run --task T-KATA-WAVE-3-tsp-index-sample-080 --worktree --if-busy wait --on-rate-limit fallback --fallback-executor-by sol-executor --exec-defaults tmp/orchestrator/e`
  - 次にすべきこと: 止まった段の対象の止まりを先に片付け、`specdojo exec queue run` で列を続けるか `exec queue cancel` で止める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`

### 2.2. 中断

- `kra-day1-2026-11-25`（列、`running`、`2026-11-24T21:53:39.301Z` から）
  - 理由: 中断（`stale_running`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/kra-day1-2026-11-25.json` の `state=running since=2026-11-24T21:53:39.301Z`
  - 次にすべきこと: 実行中のプロセスがないことを確かめ、`specdojo exec resume` で再開する
  - 最初に見つけた時刻: `2026-11-25T13:00:29Z`
- `kra-night1-2026-11-24`（列、`running`、`2026-11-24T13:56:57.633Z` から）
  - 理由: 中断（`stale_running`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/kra-night1-2026-11-24.json` の `state=running since=2026-11-24T13:56:57.633Z`
  - 次にすべきこと: 実行中のプロセスがないことを確かめ、`specdojo exec resume` で再開する
  - 最初に見つけた時刻: `2026-11-24T18:00:25Z`
- `kra-night1b-2026-11-25`（列、`running`、`2026-11-24T17:53:39.097Z` から）
  - 理由: 中断（`stale_running`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/kra-night1b-2026-11-25.json` の `state=running since=2026-11-24T17:53:39.097Z`
  - 次にすべきこと: 実行中のプロセスがないことを確かめ、`specdojo exec resume` で再開する
  - 最初に見つけた時刻: `2026-11-24T22:00:25Z`
- `PJR-6PD7`（register 項目、`in-progress`、`2026-09-13T02:11:37Z` から）
  - 理由: 中断（`stale_in-progress`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-6pd7.yaml` の `state=in-progress since=2026-09-13T02:11:37Z`
  - 次にすべきこと: 実行中のプロセスがないことを確かめ、`specdojo exec resume` で再開する
  - 最初に見つけた時刻: `2026-12-05T02:00:25Z`
- `rerun-70ss-2026-11-21`（列、`running`、`2026-11-21T00:03:58.232Z` から）
  - 理由: 中断（`stale_running`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/rerun-70ss-2026-11-21.json` の `state=running since=2026-11-21T00:03:58.232Z`
  - 次にすべきこと: 実行中のプロセスがないことを確かめ、`specdojo exec resume` で再開する
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`

## 3. 見張りの対象外

- `T-BUSINESS-SPECS-KATA-2-cdsd-execution-140`（schedule のタスク、`blocked`、`2026-11-15T12:20:52Z` から）
  - 触らない理由: 人かオーケストレーターの claim（`claimed by indie`）
- `T-BUSINESS-SPECS-KATA-2-stsd-task-execution-140`（schedule のタスク、`blocked`、`2026-11-15T12:20:43Z` から）
  - 触らない理由: 人かオーケストレーターの claim（`claimed by indie`）
- `T-KATA-WAVE-1-bes-index-140`（schedule のタスク、`blocked`、`2026-11-15T11:11:15Z` から）
  - 触らない理由: 人かオーケストレーターの claim（`claimed by indie`）
- `T-KATA-WAVE-1-sf-index-140`（schedule のタスク、`blocked`、`2026-11-15T11:11:14Z` から）
  - 触らない理由: 人かオーケストレーターの claim（`claimed by indie`）
- `T-PROJECT-KATA-pm-quality-management-plan-140`（schedule のタスク、`blocked`、`2026-11-15T12:32:06Z` から）
  - 触らない理由: 人かオーケストレーターの claim（`claimed by indie`）
- `T-PROJECT-KATA-pm-raci-140`（schedule のタスク、`blocked`、`2026-11-15T12:32:10Z` から）
  - 触らない理由: 人かオーケストレーターの claim（`claimed by indie`）
- `T-PROJECT-KATA-prj-assumptions-constraints-dependencies-140`（schedule のタスク、`blocked`、`2026-11-15T12:32:15Z` から）
  - 触らない理由: 人かオーケストレーターの claim（`claimed by indie`）
- `T-PROJECT-KATA-prj-comparison-of-alternatives-140`（schedule のタスク、`blocked`、`2026-11-15T12:32:19Z` から）
  - 触らない理由: 人かオーケストレーターの claim（`claimed by indie`）
- `T-STSD-PILOT-stsd-task-execution-140`（schedule のタスク、`blocked`、`2026-11-15T12:20:48Z` から）
  - 触らない理由: 人かオーケストレーターの claim（`claimed by indie`）

## 4. 手当て

- なし

## 5. この日に解けたもの

- `PJR-PXNQ`（register 項目、`2026-12-05T00:00:29Z`、`done` になった）
- `PJR-V681`（register 項目、`2026-12-05T00:00:29Z`、`review` になった）
- `PJR-VEHX`（register 項目、`2026-12-05T00:00:29Z`、`review` になった）
- `PJR-B0B8`（register 項目、`2026-12-05T00:00:29Z`、`rejected` になった）
- `PJR-VKY2`（register 項目、`2026-12-05T00:00:29Z`、`done` になった）
- `PJR-D5RS`（register 項目、`2026-12-05T00:00:29Z`、`done` になった）
- `PJR-VM2S`（register 項目、`2026-12-05T00:00:29Z`、`done` になった）
- `PJR-R8Q3`（register 項目、`2026-12-05T01:00:52Z`、`done` になった）
- `PJR-B3BV`（register 項目、`2026-12-05T02:00:25Z`、`done` になった）

## 6. 読めなかった記録

- なし

## 7. agent の診断案

診断は案であり、手は打っていない。

- `morning-a-2026-11-22` / `watch-diagnoser` / `proposed` / `2026-12-05T01:00:54.638Z`

>     **診断:** `morning-a-2026-11-22` は第2段の失敗を記録したまま停止していますが、対象の PJR-QTZ7 と未実行の第3段 PJR-HCHH は、その後の別の実行でともに `done` になっています。古い列をそのまま続ける必要は薄く、取消しを検討するのが妥当です。
>
>     **根拠:**
>
>     - [列の記録](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/queues/morning-a-2026-11-22.json)では、第2段 PJR-QTZ7 が終了コード 1 で失敗し、第3段 PJR-HCHH は `pending` です。
>     - [PJR-QTZ7 のイベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/events/pjr-qtz7.yaml)では、失敗時の理由は親の `lint-md` 検証失敗です。その後再開され、11月22日に `done` になっています。[別の列](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/queues/morning-a2-2026-11-22.json)にも、PJR-QTZ7 の再開成功が記録されています。
>     - [PJR-HCHH のイベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/events/pjr-hchh.yaml)でも、別途実行・再開された後、11月22日に `done` になっています。
>
>     **次の手の案:** 実施担当者が現在の登録簿と列の状態を改めて確認し、両項目に追加作業が不要なら、この古い列を取り消す案です。対象の停止を先に再開する必要は、確認した記録からは見当たりません。
>
>     **人が決める点:** この列を取消しとして整理するか、現在の状況を踏まえて残すか。今回は読み取りのみで、列や登録簿の状態は変更していません。

- `wave3-pilot-tsp-index-2026-11-21` / `watch-diagnoser` / `proposed` / `2026-11-28T04:00:39.511Z`

>     **診断：列は第3段の失敗記録のまま停止していますが、原因となったタスクはその後、統合成功・完了と記録されています。** 列には第3段までしかないため、当時の残作業を流す目的で列を再開する必要性は低く、列の記録をどう扱うかの判断が残っています。
>
>     **根拠**
>
>     - [列の記録](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/queues/wave3-pilot-tsp-index-2026-11-21.json)では、第1・2段は成功、第3段 `T-KATA-WAVE-3-tsp-index-sample-080` は exit code 1 で失敗し、列は `stopped` です。
>     - 当初の[統合ログ](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-WAVE-3-tsp-index-sample-080/20261121T084251Z-0d4bbfda/integrate.log)は、sample 文書が commit 対象外と判定され、統合が止まったことを示しています。
>     - その後、[unblock イベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/exec/events/20261121T094509Z_opus-executor_T-KATA-WAVE-3-tsp-index-sample-080_unblock_9f54fc2a.json)、[統合成功の状態](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-WAVE-3-tsp-index-sample-080/20261121T084251Z-0d4bbfda/pipeline-state.json)、[complete イベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/exec/events/20261121T094644Z_opus-executor_T-KATA-WAVE-3-tsp-index-sample-080_complete_2f80efe7.json)が残っています。
>
>     **次の手の案：** 担当者が列の運用上の扱いと後続作業の要否を確認したうえで、この古い停止済みの列を終了扱いにする案が妥当です。タスク完了後も列の記録は更新されていないため、列の停止表示だけを根拠にタスクを再実行しないよう注意が必要です。
>
>     **人が決める点：** この列をキャンセルして整理するか、監査上そのまま残すかを決めます。列の記録を成功状態に揃える必要がある場合は、その操作による再実行の有無を先に確認してください。
>
>     指定された `npx specdojo where playbook` は npm がキャッシュ用ディレクトリを作れず失敗したため、指定先の運用メモを直接読みました。ファイルの変更や状態遷移は行っていません。

- `PJR-X1RW` / `watch-diagnoser` / `proposed` / `2026-11-28T03:00:32.533Z`

>     **診断：PJR-X1RW は close を保留し、最新の grade 指摘と QE 確認の扱いを人が判断する段階です。** 個票とイベントの最終状態は `review` です。実装結果が complete でも、完了条件を満たしたことまでは示していません。
>
>     根拠は次のとおりです。
>
>     - [個票](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/pjr-x1rw-bes-index-rework-grade-findings.md)には、11月17日の再 grade が needs-work・90 点で、再 grade の作業行が open と記録されています。
>     - その後の[grade 結果の正本](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/grade/results/bes-index.yaml)は、11月22日時点で **needs-work・87 点、major 1 件・minor 10 件、完了条件 4 件中 3 件達成**です。未達は DC-004 の QE 確認です。個票の90点・2件未達という記載は、この最新結果と一致していません。
>     - major の F008 は、元の領域との対応、PO の範囲承認、QE の網羅確認についてレビュー証跡を求めています。現行の[成果物](/workspaces/specdojo-workspace/specdojo/docs/ja/product/010-business-specs/030-business-model/bes-index.md:103)にも、テスト設計の観点としては未確認とあります。また、成果物の14領域とカタログの10領域の差、およびその追跡先も指摘されています。
>
>     次の手の案は、担当者が最新 grade の F008 と未解消の指摘を確認し、QE の確認結果、PO 承認と領域対応の証跡、カタログ差異の担当・追跡先を整理することです。そのうえで成果物と個票の実績を揃え、必要な手直し後に再 grade の結果を確認します。PJR-AK5V の留保と、QE 確認やカタログ差異の追跡は、それぞれ範囲を確認する必要があります。
>
>     **人が決める点**は、最新の指摘をこの項目でどこまで解消するか、対象外のカタログ差異と QE 確認を誰がどの項目で追うか、留保を残した状態を完了条件上受け入れられるかです。現時点の証拠では、close の推奨には至りません。

- `morning-b-2026-11-22` / `watch-diagnoser` / `proposed` / `2026-12-05T00:00:31.278Z`

>     **診断:** `morning-b-2026-11-22` は第2段の PJR-BNAV が失敗した時点の `stopped` 記録を残していますが、対象項目そのものはその後に再開・統合され、`done` になっています。対象の止まりを再び解消する必要は、確認した記録からは見当たりません。
>
>     **根拠:**
>
>     - [列の記録](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/queues/morning-b-2026-11-22.json)では、第1段は成功、第2段は 2026-11-21 23:05 UTC に終了コード 1 で停止しています。列は全2段です。
>     - [PJR-BNAV のイベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/events/pjr-bnav.yaml)では、当初は sandbox で起動時間の測定と `docs:build` を実施できず待機しました。その後に再開し、親の `lint-md` 失敗も経て、11月22日 02:47 UTC に `done` へ移っています。
>     - [実行状態](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/register/PJR-BNAV/20261121T230220Z-477f46f8/pipeline-state.json)は executor・reporter・統合の成功を示し、[個票](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/pjr-bnav-faster-docs-dev-startup.md)にも測定と `docs:build` 通過の記録があります。
>
>     **次の手の案:** 列の記録だけが古い停止状態として残っているため、人が現在の列と対象の状態を改めて確認したうえで、この列を終了扱いにする方法を選ぶのが妥当です。列を続ける操作が失敗済みの第2段をどう扱うかは、今回確認していないため、実行前にコマンドの仕様を確認してください。
>
>     **人が決める点:** 完了済みの PJR-BNAV を含むこの古い列を、キャンセルして整理するか、列の再開仕様を確認したうえで続行するか。診断ではどちらの操作も行っていません。

- `release-0-10-removals-2026-11-21` / `watch-diagnoser` / `proposed` / `2026-11-28T05:00:34.887Z`

>     **診断:** 列は第1段の失敗記録のまま停止していますが、対象の PJR-GV43 はその後に修正・統合され、完了しています。第2段の PJR-N6FQ も個票上は完了済みです。列の記録と各項目の現在の記録にずれがあるため、列をそのまま続ける必要性は確認できません。
>
>     **根拠:**
>
>     - [列の記録](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/queues/release-0-10-removals-2026-11-21.json)は、第1段の PJR-GV43 が終了コード 1 で失敗し、第2段の PJR-N6FQ が `pending` のまま `stopped` と記録しています。
>     - 初回の[統合テストログ](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/register/PJR-GV43/20261121T113556Z-f4c85a8d/parent-validation-attempt-1-test-integration.attempt-1.log)では、削除した `where` の別名を前提とするテストなど13件が失敗しています。
>     - その後の[実行状態](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/register/PJR-GV43/20261121T113556Z-f4c85a8d/pipeline-state.json)にはテスト修正の再開指示と統合成功があり、[PJR-GV43 のイベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/events/pjr-gv43.yaml)には同日 `done` への close が記録されています。
>     - [PJR-N6FQ の個票](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/pjr-n6fq-remove-antigravity-0-10.md)も `done` です。ただし、列の第2段として完了したという記録ではありません。
>
>     **次の手の案:** 両項目が完了済みであることを踏まえ、この古い列は続行せず、取消しを候補とする。実施前に、必要なら登録簿の最新状態と、この列に別途継続すべき目的が残っていないかを人が確認する。
>
>     **人が決める点:** この列を不要な残存記録として取り消すか、別の事情があって保持・継続するか。今回は読み取りのみで、列や登録簿の状態は変更していません。

- `morning-c-2026-11-22` / `watch-diagnoser` / `proposed` / `2026-12-05T02:00:27.010Z`

>     **診断:** `morning-c-2026-11-22` は第3段の失敗時点で停止した記録が残っています。一方、第3段の対象 `sample-050` と、未実行として残った第4段の対象 `sample-080` は、その後それぞれ別途実行され、統合成功・完了が記録されています。この列を続けて残作業を流す必要性は、確認した記録からは見当たりません。
>
>     **根拠:**
>
>     - [列の記録](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/queues/morning-c-2026-11-22.json)では、第3段が終了コード 1 で失敗し、第4段は `pending` です。第2段の PJR-F6MC も失敗していますが、`on_failure: continue` のため列は第3段へ進んでいます。
>     - 第3段について、列の記録には終了コードしかなく、その実行が約0.5秒で失敗した直接原因は特定できません。その前には [`docs:build` の検証失敗または未実行](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/exec/events/20261121T193441Z_opus-executor_T-KATA-WAVE-3-trc-requirements-to-tests-sample-050_block_16cf1f62.json)による停止が記録されています。その後、[実行状態](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-WAVE-3-trc-requirements-to-tests-sample-050/20261121T192714Z-f0df27e5/pipeline-state.json)では統合が成功し、[完了イベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/exec/events/20261122T004120Z_opus-executor_T-KATA-WAVE-3-trc-requirements-to-tests-sample-050_complete_3ce7389f.json)もあります。
>     - 第4段の対象も、別の[実行状態](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-WAVE-3-trc-requirements-to-tests-sample-080/20261122T005546Z-fa3584e4/pipeline-state.json)で統合成功、[完了イベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/exec/events/20261122T010226Z_opus-executor_T-KATA-WAVE-3-trc-requirements-to-tests-sample-080_complete_26270100.json)で完了が確認できます。
>     - 第2段の [PJR-F6MC のイベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/events/pjr-f6mc.yaml)も、その後の再開と `done` を示しています。
>
>     **次の手の案:** 担当者が列を継続する別の目的がないか確認し、なければ古い停止済み列の取消しを候補にします。列の続行が失敗済み・完了済みの段をどう扱うかは今回確認していないため、続行を選ぶ場合は仕様の確認が必要です。
>
>     **人が決める点:** この列を取り消して整理するか、監査や運用上の理由で停止状態のまま残すか。診断では読み取りのみを行い、状態は変更していません。
