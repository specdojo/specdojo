---
specdojo:
  id: prj-0001:watch-scan-report-20261128
  type: project
  status: draft
  rulebook: none
---

# 見張りの朝報告 2026-11-28

- 最後に見た時刻: `2026-11-28T10:00:31Z`
- 見張りは exec-defaults の `watch.remedies` で選んだ手当てだけを打つ。それ以外の次にすべきことは人かオーケストレーターが行う。
- 見張りの対象外は、手で始めた run・再開・直しの途中のため、記録に足さず解きもせず、手当ても打たない。

## 1. 集計

- 判断が要る（`needs_decision`）: 17
- 統合先の新しい commit が要る（`needs_target_sync`）: 0
- 使用量の上限（`usage_limit`）: 0
- 負荷による時間切れ（`load_timeout`）: 0
- 中断（`interrupted`）: 4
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
- `PJR-B0B8`（register 項目、`review`、`2026-11-25T11:31:21Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-b0b8.yaml` の `section "完了条件" updated`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-11-25T12:00:26Z`
- `PJR-D5RS`（register 項目、`review`、`2026-11-28T04:43:11Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-d5rs.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-11-28T05:00:30Z`
- `PJR-PXNQ`（register 項目、`review`、`2026-11-23T03:29:50Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-pxnq.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `PJR-V681`（register 項目、`review`、`2026-11-16T14:26:42Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-v681.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `PJR-VEHX`（register 項目、`review`、`2026-11-16T15:27:14Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-vehx.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
- `PJR-VKY2`（register 項目、`review`、`2026-11-27T11:28:03Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-vky2.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-11-27T12:00:27Z`
- `PJR-VM2S`（register 項目、`review`、`2026-11-28T05:35:18Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-vm2s.yaml` の `section "対応結果" updated`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-11-28T06:00:35Z`
- `PJR-X1RW`（register 項目、`review`、`2026-11-16T15:35:01Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-x1rw.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`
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
- `rerun-70ss-2026-11-21`（列、`running`、`2026-11-21T00:03:58.232Z` から）
  - 理由: 中断（`stale_running`）
  - 根拠: `docs/ja/projects/prj-0001/execution/queues/rerun-70ss-2026-11-21.json` の `state=running since=2026-11-21T00:03:58.232Z`
  - 次にすべきこと: 実行中のプロセスがないことを確かめ、`specdojo exec resume` で再開する
  - 最初に見つけた時刻: `2026-11-24T01:00:29Z`

## 3. 見張りの対象外

- `PJR-QCJ5`（register 項目、`review`、`2026-11-28T09:55:17Z` から）
  - 触らない理由: 動いているプロセス（`pid 1318888: node /usr/local/share/npm-global/bin/specdojo exec run --project prj-0001 --register PJR-QCJ5 --worktree --executor-by sol-executor --fallback-executor-by opus-`）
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

- `PJR-JSEY`（register 項目、`2026-11-27T15:00:30Z`、`review` になった）
- `PJR-7VTZ`（register 項目、`2026-11-27T15:00:30Z`、`done` になった）
- `PJR-AEWP`（register 項目、`2026-11-27T15:00:30Z`、`done` になった）
- `PJR-MWKE`（register 項目、`2026-11-27T15:00:30Z`、`done` になった）
- `T-BUSINESS-SPECS-KATA-2-cdsd-execution-140`（schedule のタスク、`2026-11-27T23:00:33Z`、`gone` になった）
- `T-BUSINESS-SPECS-KATA-2-stsd-task-execution-140`（schedule のタスク、`2026-11-27T23:00:33Z`、`gone` になった）
- `T-KATA-WAVE-1-bes-index-140`（schedule のタスク、`2026-11-27T23:00:33Z`、`gone` になった）
- `T-KATA-WAVE-1-sf-index-140`（schedule のタスク、`2026-11-27T23:00:33Z`、`gone` になった）
- `T-PROJECT-KATA-pm-quality-management-plan-140`（schedule のタスク、`2026-11-27T23:00:33Z`、`gone` になった）
- `T-PROJECT-KATA-pm-raci-140`（schedule のタスク、`2026-11-27T23:00:33Z`、`gone` になった）
- `T-PROJECT-KATA-prj-assumptions-constraints-dependencies-140`（schedule のタスク、`2026-11-27T23:00:33Z`、`gone` になった）
- `T-PROJECT-KATA-prj-comparison-of-alternatives-140`（schedule のタスク、`2026-11-27T23:00:33Z`、`gone` になった）
- `T-STSD-PILOT-stsd-task-execution-140`（schedule のタスク、`2026-11-27T23:00:33Z`、`gone` になった）
- `PJR-JSEY`（register 項目、`2026-11-27T23:12:28Z`、`review` になった）
- `PJR-ZFCA`（register 項目、`2026-11-27T23:19:55Z`、`done` になった）
- `PJR-JSEY`（register 項目、`2026-11-27T23:19:55Z`、`done` になった）
- `PJR-YNQG`（register 項目、`2026-11-27T23:48:20Z`、`done` になった）
- `PJR-BXYM`（register 項目、`2026-11-27T23:48:20Z`、`review` になった）
- `PJR-0WE7`（register 項目、`2026-11-28T00:00:26Z`、`done` になった）
- `PJR-CSRM`（register 項目、`2026-11-28T01:00:26Z`、`deferred` になった）
- `PJR-F4MG`（register 項目、`2026-11-28T01:00:26Z`、`done` になった）
- `PJR-BXYM`（register 項目、`2026-11-28T04:00:31Z`、`review` になった）
- `PJR-6PD7`（register 項目、`2026-11-28T05:00:30Z`、`in-progress` になった）
- `PJR-VM2S`（register 項目、`2026-11-28T06:00:35Z`、`review` になった）
- `PJR-69ZX`（register 項目、`2026-11-28T08:00:28Z`、`done` になった）
- `kra-day2-2026-11-26`（列、`2026-11-28T08:00:28Z`、`succeeded` になった）
- `PJR-BXYM`（register 項目、`2026-11-28T08:00:28Z`、`done` になった）
- `PJR-6PD7`（register 項目、`2026-11-28T08:00:28Z`、`in-progress` になった）
- `PJR-1TYG`（register 項目、`2026-11-28T09:00:35Z`、`done` になった）
- `PJR-QCJ5`（register 項目、`2026-11-28T10:00:31Z`、`review` になった）
- `PJR-6PD7`（register 項目、`2026-11-28T10:00:31Z`、`in-progress` になった）

## 6. 読めなかった記録

- なし

## 7. agent の診断案

診断は案であり、手は打っていない。

- `PJR-VEHX` / `watch-diagnoser` / `interrupted` / `2026-11-27T23:12:38.118Z`

>     診断の完了前に見張りが中断した。再診断は同じ止まりにつき 1 回まで。

- `PJR-VEHX` / `watch-diagnoser` / `proposed` / `2026-11-28T00:00:31.857Z`

>     **診断：PJR-VEHX は close を見送り、指摘を整理して差し戻す案が妥当です。** 最新の成果物 grade は `needs-work` で、留保だけでは説明できない機能の責務境界の指摘も残っています。
>
>     **根拠**
>
>     - [登録イベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/events/pjr-vehx.yaml) の最新状態は、2026-11-16 15:27 UTC から `review` です。
>     - [最新の sf-index grade](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/grade/results/sf-index.yaml) は 11月22日実施で、81点、major 6件、完了条件は5件中2件達成です。評価対象のハッシュは現在の `sf-index.md` と一致します。ただし、評価に使った他の入力の現在性までは確認していません。
>     - major には、BPS 対応・ORCH の代表 BPS の未解決に加え、登録項目の状態とタスク・Job Run の実行状態の記録責務が曖昧という指摘があります。後者に関する記述は[現行成果物](/workspaces/specdojo-workspace/specdojo/docs/ja/product/010-business-specs/050-system-functions/sf-index.md:72)にも残っています。
>     - [個票](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/pjr-vehx-sf-index-rework-grade-findings.md)の再 grade 行は open で、記載は11月17日の85点までです。正本の11月22日の結果とは時点が異なります。[PJR-AK5V](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/pjr-ak5v-bps-mapping-check-after-bps.md)も open で、照合作業の完了条件などは未記入です。
>
>     **次の手の案**
>
>     1. 11月22日の grade を基に、責務境界の修正と、BPS 未作成に伴う留保・追跡作業を分けて整理する。AK5V や Schedule の現状を確認し、個票の結果を最新評価と照合する。
>     2. 修正と追跡方法が整った後、成果物を再評価し、未達が留保の範囲だけかを確認してから close を判断する。
>
>     **人が決める点**
>
>     - PO：ORCH の代表 BPS を依存に加えるか、対象外とするか。また、BPS 未作成に伴う未達をどの範囲で留保するか。
>     - PM・ARC：照合作業の担当・順序・期限と、実行記録の責務境界をどう扱うか。最新の指摘を同じ項目で対応するかも含めて決める。
>
>     指定の `npx specdojo where playbook` は読み取り専用環境で npm がキャッシュ用ディレクトリを作れず失敗したため、指定された運用メモのファイルを直接読みました。ファイルの変更や状態遷移は行っていません。

- `wave3-pilot-tsp-index-2026-11-21` / `watch-diagnoser` / `proposed` / `2026-11-28T04:00:39.511Z`

>     **診断：列は第3段の失敗記録のまま停止していますが、原因となったタスクはその後、統合成功・完了と記録されています。** 列には第3段までしかないため、当時の残作業を流す目的で列を再開する必要性は低く、列の記録をどう扱うかの判断が残っています。
>
>     **根拠**
>
>     - [列の記録](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/queues/wave3-pilot-tsp-index-2026-11-21.json)では、第1・2段は成功、第3段 `T-KATA-WAVE-3-tsp-index-sample-080` は exit code 1 で失敗し、列は `stopped` です。
>     - 当初の[統合ログ](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-WAVE-3-tsp-index-sample-080/T-KATA-WAVE-3-tsp-index-sample-080-20261121T084251Z-0d4bbfda/integrate.log)は、sample 文書が commit 対象外と判定され、統合が止まったことを示しています。
>     - その後、[unblock イベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/exec/events/20261121T094509Z_opus-executor_T-KATA-WAVE-3-tsp-index-sample-080_unblock_9f54fc2a.json)、[統合成功の状態](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-WAVE-3-tsp-index-sample-080/T-KATA-WAVE-3-tsp-index-sample-080-20261121T084251Z-0d4bbfda/pipeline-state.json)、[complete イベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/exec/events/20261121T094644Z_opus-executor_T-KATA-WAVE-3-tsp-index-sample-080_complete_2f80efe7.json)が残っています。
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

- `PJR-V681` / `watch-diagnoser` / `proposed` / `2026-11-27T23:00:34.024Z`

>     **診断：PJR-V681 は review のまま、人の判断と上流資料の照合を待っています。現時点で close を勧める根拠は不足しています。**
>
>     - [イベント記録](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/events/pjr-v681.yaml)では、2026-11-16 14:26 UTC の `review` が最後です。実行の統合は成功していますが、[実行結果](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/register/PJR-V681/pjr-v681-20261116T140834Z-702028e0/result.md)も業務承認と相関項目の正本照合を未解消としています。
>     - [個票](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/pjr-v681-bes-task-ready-selected-refine-grade.md)の完了条件には grade の pass があり、作業表も再 grade を人の判断待ちとしています。個票に記載された 11 月 16 日の結果は needs-work・87 点です。
>     - さらに新しい [grade の結果](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/grade/results/bes-task-ready-selected.yaml)は 11 月 22 日の needs-work・84 点で、major 6 件、完了条件 5 件中 0 件です。自動選択の発生境界、適用範囲の承認、並列要求の相関項目が主な未解決事項です。個票の 87 点は最新結果ではありません。
>     - PJR-V681 の記録には独立した `post-review` の結果を確認できませんでした。最新 grade はその代わりに判断材料となりますが、grade 時点の内容が現行文書と完全に一致するかは、今回確認できていません。
>
>     **次の手の案：** PM が人間の PO を特定し、BA・ARC とともに対象系統と自動選択の境界を確認する。あわせて ARC が実行記録の辞書・schema の所在と利用可否を確認し、並列要求の相関項目を照合する。その結果を踏まえて成果物と未達条件を見直し、改めて評価する流れが考えられます。
>
>     **人が決める点：** PO はイベントの適用範囲と、対象確定と着手宣言のどちらを発生境界とするかを判断する必要があります。また、現行の「grade pass」を完了条件として維持して対応を続けるか、未決事項を別途追跡する前提で完了条件自体を見直すかを決める必要があります。今回、状態変更や記帳は行っていません。

- `release-0-10-removals-2026-11-21` / `watch-diagnoser` / `proposed` / `2026-11-28T05:00:34.887Z`

>     **診断:** 列は第1段の失敗記録のまま停止していますが、対象の PJR-GV43 はその後に修正・統合され、完了しています。第2段の PJR-N6FQ も個票上は完了済みです。列の記録と各項目の現在の記録にずれがあるため、列をそのまま続ける必要性は確認できません。
>
>     **根拠:**
>
>     - [列の記録](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/queues/release-0-10-removals-2026-11-21.json)は、第1段の PJR-GV43 が終了コード 1 で失敗し、第2段の PJR-N6FQ が `pending` のまま `stopped` と記録しています。
>     - 初回の[統合テストログ](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/register/PJR-GV43/pjr-gv43-20261121T113556Z-f4c85a8d/parent-validation-attempt-1-test-integration.attempt-1.log)では、削除した `where` の別名を前提とするテストなど13件が失敗しています。
>     - その後の[実行状態](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/register/PJR-GV43/pjr-gv43-20261121T113556Z-f4c85a8d/pipeline-state.json)にはテスト修正の再開指示と統合成功があり、[PJR-GV43 のイベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/events/pjr-gv43.yaml)には同日 `done` への close が記録されています。
>     - [PJR-N6FQ の個票](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/pjr-n6fq-remove-antigravity-0-10.md)も `done` です。ただし、列の第2段として完了したという記録ではありません。
>
>     **次の手の案:** 両項目が完了済みであることを踏まえ、この古い列は続行せず、取消しを候補とする。実施前に、必要なら登録簿の最新状態と、この列に別途継続すべき目的が残っていないかを人が確認する。
>
>     **人が決める点:** この列を不要な残存記録として取り消すか、別の事情があって保持・継続するか。今回は読み取りのみで、列や登録簿の状態は変更していません。
>
>     1 晩 3 回の診断上限。残りは人が確認するか次の晩に診断する。
