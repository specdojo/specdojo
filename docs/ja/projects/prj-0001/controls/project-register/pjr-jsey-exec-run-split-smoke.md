---
specdojo:
  id: prj-0001:pjr-jsey-exec-run-split-smoke
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: DEV
  registered_at: "2026-10-14T15:10:59Z"
  due_on: null
  completed_at: "2026-12-02T10:20:46Z"
  conclusion: PJR-PCBA と T1Q7 の反映の後の smoke が通った
  autopilot: approved
---

# PJR-JSEY runner 変更後の exec run 動作を確かめる

## 1. 概要

runner・register・exec のコード変更を統合した後に exec run --register を 1 件流し、executor・親の検証・reporter・統合まで終わることを確かめるための動作確認用の項目

## 2. 完了条件

- 本個票の「対応結果」の表に、実行した日時（JST）、確認対象の項目 ID、実行した agent の nickname を 1 行追記する。確認対象の項目 ID は、実行時点で `review` または `done` になっている runner・register・exec のコード変更の項目（PJR-3W2N・PJR-2JFM・PJR-GBPX・PJR-13M6・PJR-NA04・PJR-MHHP・PJR-XP0J・PJR-BZ9J・PJR-MX4F・PJR-DT3Q・PJR-GBWW・PJR-CY80・PJR-BHMH・PJR-H06F・PJR-YK1C・PJR-TSP6・PJR-E025・PJR-NJ6J・PJR-6EF8・PJR-T46Y・PJR-8WBN・PJR-6DHY・PJR-E412・PJR-NS8Y・PJR-283N・PJR-G90K・PJR-0EFN・PJR-DKD8・PJR-A6PV・PJR-5HYP・PJR-XRAB・PJR-HE9R・PJR-W93C・PJR-CNNT・PJR-Q4CD・PJR-5B42・PJR-CT6G・PJR-EKRW・PJR-C95G・PJR-ZV60・PJR-SS72・PJR-68KR・PJR-R1FB・PJR-84F7・PJR-JJBY・PJR-6HS2・PJR-XTE6・PJR-P14M・PJR-6WQY・PJR-K87Y・PJR-XSM8・PJR-H988・PJR-8NWR・PJR-6RVJ・PJR-B4Y4・PJR-WAGY・PJR-484B・PJR-0D0T・PJR-EXH2・PJR-0QW0・PJR-3MY5・PJR-6DD7・PJR-SC8T・PJR-D0GB・PJR-YKMA・PJR-E45K・PJR-S23T・PJR-TC62・PJR-790T・PJR-Z7GX・PJR-M1DH・PJR-B5TY・PJR-6NEM・PJR-RKHR・PJR-561Q・PJR-FVRZ・PJR-W7YX・PJR-MERV・PJR-FYN5・PJR-Z807・PJR-Y431・PJR-SJBV・PJR-0MR5・PJR-1BRQ・PJR-H2V8・PJR-Z0XR・PJR-PZBP・PJR-TA6W・PJR-BRN4・PJR-BVS9・PJR-9BY9・PJR-JT5J・PJR-KC0T・PJR-8YH0・PJR-G1W9・PJR-HQVE・PJR-C4KF・PJR-CBV6・PJR-0X0S・PJR-V141・PJR-EWZG・PJR-30SA・PJR-1Y1M・PJR-KVWH・PJR-97KE・PJR-NHT7・PJR-DGRZ・PJR-A61W・PJR-MJ8V・PJR-V0FQ・PJR-DH8E・PJR-C4J1・PJR-JKQX・PJR-R7BQ・PJR-8NB8・PJR-9JN6・PJR-C07H・PJR-ZK3T・PJR-QQRH・PJR-V277・PJR-PP4X・PJR-50RQ・PJR-7KQT・PJR-TF6F・PJR-WB78・PJR-VQK2・PJR-B6NS・PJR-YS9M・PJR-K8F1・PJR-9X52・PJR-EF7M・PJR-0JVB・PJR-TJZM・PJR-N4D0・PJR-EKGQ・PJR-1HJH・PJR-C11R・PJR-TN64・PJR-YQ32・PJR-3M4M・PJR-2Q0G・PJR-T4E0・PJR-FNB7・PJR-AEGN・PJR-1TYG・PJR-VM2S・PJR-VKY2・PJR-ZFCA・PJR-YNQG・PJR-3R7V・PJR-FB3D・PJR-8TPF・PJR-XRR7・PJR-00EK・PJR-WVWZ・PJR-NTWB・PJR-8AT2・PJR-M3G0・PJR-32BZ・PJR-6AAE・PJR-QJ33・PJR-P05C・PJR-ZXC8・PJR-GS5W・PJR-9937・PJR-VW4E・PJR-37YQ・PJR-BMYX・PJR-SX7G・PJR-TTVM・PJR-3Z3D・PJR-N4R1・PJR-XDTA・PJR-PCBA・PJR-E338）のうち最も新しく統合されたものとする。
- 本個票以外のファイルは変更しない。
- 親の検証（lint-ts・lint-fm・lint-md・typecheck・test-unit・test-integration・validate-schema）が通り、統合まで終わる。

## 3. 作業内容

| No  | 作業                        | 担当 | 状態 | メモ                                             |
| --- | --------------------------- | ---- | ---- | ------------------------------------------------ |
| 1   | 対応結果の表に 1 行追記する | DEV  | done | PJR-E338 の統合後の再実行（19:19 JST）を記録した |

## 4. 対応結果

| 日時（JST）      | 確認対象 | agent                  |
| ---------------- | -------- | ---------------------- |
| 2026-10-15 00:12 | PJR-3W2N | codex-expert-executor  |
| 2026-10-15 00:35 | PJR-2JFM | codex-expert-executor  |
| 2026-10-15 02:44 | PJR-GBPX | codex-expert-executor  |
| 2026-10-15 19:37 | PJR-13M6 | codex-expert-executor  |
| 2026-10-15 20:00 | PJR-NA04 | codex-expert-executor  |
| 2026-10-17 16:04 | PJR-MHHP | codex-expert-executor  |
| 2026-10-17 17:07 | PJR-XP0J | codex-expert-executor  |
| 2026-10-17 17:49 | PJR-BZ9J | codex-expert-executor  |
| 2026-10-17 18:58 | PJR-MX4F | codex-expert-executor  |
| 2026-10-17 19:47 | PJR-DT3Q | codex-expert-executor  |
| 2026-10-17 20:47 | PJR-GBWW | codex-expert-executor  |
| 2026-10-17 21:04 | PJR-CY80 | codex-expert-executor  |
| 2026-10-18 08:51 | PJR-BHMH | codex-expert-executor  |
| 2026-10-18 11:09 | PJR-H06F | agy-expert-executor    |
| 2026-10-18 17:12 | PJR-YK1C | claude-expert-executor |
| 2026-10-18 18:45 | PJR-TSP6 | claude-expert-executor |
| 2026-10-18 19:06 | PJR-E025 | claude-expert-executor |
| 2026-10-18 20:09 | PJR-NJ6J | claude-expert-executor |
| 2026-10-18 21:58 | PJR-6EF8 | claude-expert-executor |
| 2026-10-19 00:08 | PJR-T46Y | sonnet-executor        |
| 2026-10-19 00:20 | PJR-T46Y | sonnet-executor        |
| 2026-10-19 00:39 | PJR-8WBN | sonnet-executor        |
| 2026-10-19 02:44 | PJR-283N | sonnet-executor        |
| 2026-10-19 03:14 | PJR-G90K | sonnet-executor        |
| 2026-10-19 03:41 | PJR-0EFN | sonnet-executor        |
| 2026-10-20 07:03 | PJR-DKD8 | sonnet-executor        |
| 2026-10-20 07:23 | PJR-A6PV | sonnet-executor        |
| 2026-10-20 22:39 | PJR-5HYP | sonnet-executor        |
| 2026-10-21 06:50 | PJR-HE9R | sonnet-executor        |
| 2026-10-21 23:25 | PJR-W93C | sonnet-executor        |
| 2026-10-22 08:23 | PJR-CNNT | sonnet-executor        |
| 2026-10-22 21:45 | PJR-5B42 | sonnet-executor        |
| 2026-10-23 08:19 | PJR-CT6G | sonnet-executor        |
| 2026-10-23 23:56 | PJR-EKRW | sonnet-executor        |
| 2026-10-24 09:10 | PJR-C95G | sonnet-executor        |
| 2026-10-24 18:58 | PJR-ZV60 | sonnet-executor        |
| 2026-10-25 00:03 | PJR-68KR | sonnet-executor        |
| 2026-10-25 08:55 | PJR-84F7 | sonnet-executor        |
| 2026-10-25 10:57 | PJR-XTE6 | sonnet-executor        |
| 2026-10-26 06:21 | PJR-K87Y | sol-executor           |
| 2026-10-27 21:35 | PJR-XSM8 | sonnet-executor        |
| 2026-10-28 00:31 | PJR-8NWR | sonnet-executor        |
| 2026-10-28 08:36 | PJR-6RVJ | sonnet-executor        |
| 2026-10-28 09:18 | PJR-B4Y4 | sonnet-executor        |
| 2026-10-28 09:47 | PJR-WAGY | sonnet-executor        |
| 2026-10-28 20:02 | PJR-484B | sonnet-executor        |
| 2026-10-28 21:30 | PJR-0D0T | sonnet-executor        |
| 2026-10-28 23:15 | PJR-EXH2 | sonnet-executor        |
| 2026-10-29 07:38 | PJR-0QW0 | sonnet-executor        |
| 2026-10-29 19:58 | PJR-3MY5 | sonnet-executor        |
| 2026-10-29 22:50 | PJR-SC8T | sonnet-executor        |
| 2026-10-29 23:20 | PJR-D0GB | sonnet-executor        |
| 2026-10-30 00:04 | PJR-YKMA | sonnet-executor        |
| 2026-10-30 00:39 | PJR-E45K | sonnet-executor        |
| 2026-10-30 19:01 | PJR-S23T | sonnet-executor        |
| 2026-10-31 12:41 | PJR-TC62 | sonnet-executor        |
| 2026-10-31 13:07 | PJR-Z7GX | sonnet-executor        |
| 2026-10-31 13:52 | PJR-M1DH | sonnet-executor        |
| 2026-10-31 17:20 | PJR-B5TY | sonnet-executor        |
| 2026-11-01 00:24 | PJR-6NEM | sonnet-executor        |
| 2026-11-01 22:27 | PJR-RKHR | sonnet-executor        |
| 2026-11-03 15:19 | PJR-FVRZ | sonnet-executor        |
| 2026-11-03 16:05 | PJR-W7YX | sonnet-executor        |
| 2026-11-04 01:15 | PJR-Z807 | sonnet-executor        |
| 2026-11-04 22:44 | PJR-SJBV | sonnet-executor        |
| 2026-11-04 23:31 | PJR-1BRQ | sonnet-executor        |
| 2026-11-05 18:47 | PJR-H2V8 | sonnet-executor        |
| 2026-11-07 08:22 | PJR-TA6W | sonnet-executor        |
| 2026-11-07 08:55 | PJR-BRN4 | sonnet-executor        |
| 2026-11-07 10:08 | PJR-BVS9 | sonnet-executor        |
| 2026-11-07 11:25 | PJR-9BY9 | sonnet-executor        |
| 2026-11-07 16:12 | PJR-KC0T | sonnet-executor        |
| 2026-11-07 17:24 | PJR-G1W9 | sonnet-executor        |
| 2026-11-08 09:26 | PJR-HQVE | sonnet-executor        |
| 2026-11-09 00:31 | PJR-C4KF | sonnet-executor        |
| 2026-11-11 09:41 | PJR-CBV6 | sonnet-executor        |
| 2026-11-11 23:32 | PJR-0X0S | sol-executor           |
| 2026-11-16 22:17 | PJR-KVWH | sonnet-executor        |
| 2026-11-16 22:53 | PJR-DGRZ | sonnet-executor        |
| 2026-11-17 12:06 | PJR-MJ8V | sonnet-executor        |
| 2026-11-17 13:38 | PJR-R7BQ | sonnet-executor        |
| 2026-11-19 23:07 | PJR-9JN6 | sonnet-executor        |
| 2026-11-21 07:46 | PJR-V277 | sonnet-executor        |
| 2026-11-22 12:18 | PJR-PP4X | sonnet-executor        |
| 2026-11-22 17:43 | PJR-WB78 | sonnet-executor        |
| 2026-11-22 21:27 | PJR-YS9M | sonnet-executor        |
| 2026-11-22 23:35 | PJR-EF7M | sonnet-executor        |
| 2026-11-23 10:21 | PJR-0JVB | sonnet-executor        |
| 2026-11-23 10:32 | PJR-0JVB | sonnet-executor        |
| 2026-11-23 13:19 | PJR-TJZM | sonnet-executor        |
| 2026-11-24 14:34 | PJR-TN64 | sonnet-executor        |
| 2026-11-24 15:03 | PJR-YQ32 | sonnet-executor        |
| 2026-11-26 07:23 | PJR-2Q0G | sonnet-executor        |
| 2026-11-26 20:02 | PJR-FNB7 | sonnet-executor        |
| 2026-11-27 00:43 | PJR-1TYG | sonnet-executor        |
| 2026-11-27 00:46 | PJR-1TYG | sonnet-executor        |
| 2026-11-27 07:31 | PJR-1TYG | sonnet-executor        |
| 2026-11-27 23:18 | PJR-1TYG | sonnet-executor        |
| 2026-11-28 08:06 | PJR-YNQG | sonnet-executor        |
| 2026-11-29 00:42 | PJR-3R7V | sonnet-executor        |
| 2026-11-29 10:04 | PJR-8TPF | sonnet-executor        |
| 2026-11-29 20:48 | PJR-NTWB | sonnet-executor        |
| 2026-11-30 10:11 | PJR-6AAE | sonnet-executor        |
| 2026-11-30 21:05 | PJR-P05C | sonnet-executor        |
| 2026-12-01 00:55 | PJR-VW4E | sonnet-executor        |
| 2026-12-01 12:30 | PJR-VW4E | sonnet-executor        |
| 2026-12-01 23:00 | PJR-BMYX | sonnet-executor        |
| 2026-12-02 00:50 | PJR-TTVM | sonnet-executor        |
| 2026-12-02 01:52 | PJR-3Z3D | sonnet-executor        |
| 2026-12-02 07:41 | PJR-XDTA | sonnet-executor        |
| 2026-12-02 08:40 | PJR-E338 | sonnet-executor        |
| 2026-12-02 19:19 | PJR-E338 | sonnet-executor        |

今回の確認対象は、対象一覧のうち最も新しく統合された PJR-E338 とした（exec commit `78ab3115dd`、2026-12-02 08:37 JST）。その後の統合（図の lint の paths、check の型の列の検査）は対象一覧の項目ではない。この worktree の HEAD に含まれることを `git log` で確認した。executor の nickname は `sonnet-executor` とした。

申し送り: executor が変更した成果物は本個票のみ。親 runner の検証（lint-ts・lint-fm・lint-md・lint-mermaid・lint-d2・typecheck・test-unit・test-integration・validate-schema）、reporter の result 記入、統合、`review` 遷移の完了は後続段で確認する。

### 前回の統合後の確認（2026-10-26）

- `PJR-JSEY` の start と review の event は、どちらも実体 actor `sol-executor` を記録した。結果文書は `complete`、親の検証 7 件はすべて `passed` で、統合 commit `c1244c193` まで完了した。
- executor が変更した本文は本個票だけだった。runner が生成した plan・result・evidence と状態イベントを確認した。

## 5. 関連ドキュメント

- [[prj-0001:pjr-3w2n-exec-run-split-shared]]
- [[prj-0001:pjr-2jfm-exec-run-split-modes]]
- [[prj-0001:pjr-gbpx-exec-run-split-register]]
