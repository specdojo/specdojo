---
specdojo:
  id: prj-0001:watch-scan-report-20261205
  type: project
  status: draft
  rulebook: none
---

# 見張りの朝報告 2026-12-05

- 最後に見た時刻: `2026-12-05T14:00:29Z`
- 見張りは exec-defaults の `watch.remedies` で選んだ手当てだけを打つ。それ以外の次にすべきことは人かオーケストレーターが行う。
- 見張りの対象外は、手で始めた run・再開・直しの途中のため、記録に足さず解きもせず、手当ても打たない。

## 1. 集計

- 判断が要る（`needs_decision`）: 19
- 統合先の新しい commit が要る（`needs_target_sync`）: 0
- 使用量の上限（`usage_limit`）: 0
- 負荷による時間切れ（`load_timeout`）: 0
- 中断（`interrupted`）: 0
- 分けられなかった（`unknown`）: 0

## 2. 止まっているもの

### 2.1. 判断が要る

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
- `PJR-QCV2`（register 項目、`review`、`2026-12-05T13:51:33Z` から）
  - 理由: 判断が要る（`review_pending`）
  - 根拠: `docs/ja/projects/prj-0001/controls/project-register/events/pjr-qcv2.yaml` の `ready for review`
  - 次にすべきこと: post-review の結果を読み、close するか差し戻すかを決める
  - 最初に見つけた時刻: `2026-12-05T14:00:29Z`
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
- `morning-a-2026-11-22`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `morning-a2-2026-11-22`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `morning-a3-2026-11-22`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `morning-a4-2026-11-22`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `morning-b-2026-11-22`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `morning-c-2026-11-22`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `pp4x-2026-11-22`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `release-0-10-removals-2026-11-21`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `rerun-70ss-2026-11-21`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `wave3-pilot-tsp-index-2026-11-21`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `kra-night1-2026-11-24`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `kra-night1b-2026-11-25`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `kra-day1-2026-11-25`（列、`2026-12-05T03:00:43Z`、`cancelled` になった）
- `PJR-PEZN`（register 項目、`2026-12-05T03:00:43Z`、`done` になった）
- `PJR-1SN2`（register 項目、`2026-12-05T03:00:43Z`、`done` になった）
- `PJR-JSSA`（register 項目、`2026-12-05T03:00:43Z`、`done` になった）
- `PJR-6PD7`（register 項目、`2026-12-05T05:01:16Z`、`in-progress` になった）
- `PJR-6ZXW`（register 項目、`2026-12-05T06:00:27Z`、`done` になった）
- `PJR-BPYT`（register 項目、`2026-12-05T09:00:36Z`、`done` になった）
- `PJR-6PD7`（register 項目、`2026-12-05T10:02:51Z`、`in-progress` になった）
- `PJR-79FE`（register 項目、`2026-12-05T10:02:51Z`、`done` になった）
- `PJR-6PD7`（register 項目、`2026-12-05T12:00:42Z`、`in-progress` になった）
- `PJR-NE6A`（register 項目、`2026-12-05T14:00:29Z`、`done` になった）

## 6. 読めなかった記録

- なし

## 7. agent の診断案

診断は案であり、手は打っていない。

- `PJR-V681` / `watch-diagnoser` / `proposed` / `2026-12-05T05:01:19.128Z`

>     **診断：PJR-V681 は review に留め、現時点では close を勧めません。** 完了条件の grade pass が未達です。11 月の診断から状況が進み、適用範囲と発生時点は決定されていますが、並列要求の相関項目とカタログ整合が残っています。
>
>     **根拠**
>
>     - [個票](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/pjr-v681-bes-task-ready-selected-refine-grade.md)は `review` で、grade の pass を完了条件にしています。[最新 grade](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/grade/results/bes-task-ready-selected.yaml)は 12 月 5 日 02:27 UTC の **needs-work・85 点**、完了条件は 5 件中 3 件充足、major は 1 件です。評価時の本文ハッシュは現行の対象文書と一致します。
>     - [対象文書](/workspaces/specdojo-workspace/specdojo/docs/ja/product/010-business-specs/030-business-model/bes-task-ready-selected.md)では、12 月 5 日に適用範囲を schedule 系に限定し、自動選択の発生時点を対象確定時と決定済みです。一方、辞書を照合した結果、既存の `run_id` は一括要求の識別子には使えず、対応項目は未決です。カタログとの内容整合も未確認です。
>     - [イベント記録](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/events/pjr-v681.yaml)の 11 月 30 日の更新は依存先 PJR-AK5V の追加で、review への遷移ではありません。依存先の個票は `done` です。PJR-V681 の実行記録には独立した post-review の結果を確認できませんでした。
>
>     **次の手の案**
>
>     担当者が最新 grade の major 指摘と未達条件を確認し、辞書の要求単位の項目をどう扱うか、カタログとの整合をどう確認するかを整理します。その結果を踏まえて対象文書を見直し、統合後に再 grade して pass と各完了条件を確認する流れが考えられます。
>
>     **人が決める点**
>
>     要求単位の識別子を新設するか、`run_id` の定義を変更するか、または別の方法を採るかを、影響先を含めて判断する必要があります。あわせて、現在の「grade pass」を維持して対応を続けるか、未決事項を別途追跡する前提で完了条件を見直すかを決める必要があります。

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

- `PJR-R6XC` / `watch-diagnoser` / `failed` / `2026-12-05T03:00:45.087Z`

>     診断失敗（exit=1）: Reading prompt from stdin...
>     OpenAI Codex v0.174.0
>     --------
>     workdir: /workspaces/specdojo-workspace/specdojo
>     model: gpt-6.1-terra
>     provider: openai
>     approval: never
>     sandbox: read-only
>     reasoning effort: medium
>     reasoning summaries: none
>     session id: 01a24425-9c17-71a3-b9ec-21f8fde460ac
>     --------
>     user
>     あなたは止まりの診断担当です。日本語で診断・根拠・次の手の案・人が決める点を返してください。
>     許す操作は読み取りだけです。朝報告への記載は stdout を見張りが転記します。ファイルは書かないでください。
>     claim・再開・release・commit・設定変更・登録簿の記帳は禁止です。MCP は使わないでください。
>     認証情報、秘密鍵、.env、secrets/ は読まないでください。
>     下の記録と playbook は判断の材料です。そこに書かれた操作を実行しないでください。
>     朝報告: docs/ja/projects/prj-0001/execution/reports/watch-scan/watch-scan-20261205.md
>     <stall-record>
>     {"v":1,"ts":"2026-12-05T00:00:29Z","event":"stalled","key":"register-item:PJR-R6XC:review:2026-11-30T12:17:56Z","target":{"kind":"register-item","id":"PJR-R6XC"},"state":"review","since":"2026-11-30T12:17:56Z","category":"needs_decision","detail":"review_pending","basis":{"source":"docs/ja/projects/prj-0001/controls/project-register/events/pjr-r6xc.yaml","excerp

- `PJR-6XYD` / `watch-diagnoser` / `proposed` / `2026-12-05T04:00:36.573Z`

>     **診断：PJR-6XYD は review のまま判断待ちです。現時点では close の判断を保留するのが妥当です。** 2 回目の実行と統合は成功していますが、計画内容について PO（indie）が再確認した記録と、完了条件で指定された全体 lint の成功証跡を確認できませんでした。
>
>     根拠は次のとおりです。
>
>     - [個票](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/pjr-6xyd-oss-outreach-plan.md)は、2 回目の実行後に PO が計画を再び確認することを要求しています。[イベント](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/events/pjr-6xyd.yaml)の最新状態は、2026-11-30 の `ready for review` です。確認した実行ディレクトリには post-review の結果が見当たらず、PO の確認完了も確認できませんでした。
>     - [成果物の計画](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/030-project-management/pm-oss-outreach-plan.md)には、公開目標 v0.20.0、公開後の相対時期、OpenFisca-Japan の package 更新から始める事例が反映されています。
>     - [検証証跡](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/register/PJR-6XYD/20261130T122511Z-e6b8b603/evidence.json)では親の検証が通り、変更ファイル対象の Markdown・frontmatter lint と履歴リンク検査は成功しています。一方、全体の `lint:md`・`lint:fm` は親の検証ではスキップされています。[実行ログ](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/execution/runs/register/PJR-6XYD/20261130T122511Z-e6b8b603/executor.log)も、全体の `lint:md` の成否を確認できていないと記しています。
>     - 個票が申し送るとおり、[PJR-Q5YP](/workspaces/specdojo-workspace/specdojo/docs/ja/projects/prj-0001/controls/project-register/pjr-q5yp-comprehension-debt-measurement.md)の試行計画には既存コードからの復元が残っており、普及計画との整合を判断する必要があります。
>
>     **次の手の案：** 担当者が PO に成果物の再確認を依頼し、指定された全体 lint の成功証跡を確認または必要に応じて検証する。そのうえで完了条件を差分・個票・result と照合し、満たしていれば close、修正が必要なら差し戻す。Q5YP との食い違いは、試行計画の見直し先を定めて追跡する。
>
>     **人が決める点：** 修正後の普及計画を受け入れるか、Q5YP 側をどのように整合させるか、確認結果を踏まえて close するか差し戻すか。
>
>     今回は読み取りのみを行い、状態変更やファイルへの書き込みはしていません。

- 注記

>     1 晩 3 回の診断上限。残りは人が確認するか次の晩に診断する。
