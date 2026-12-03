---
specdojo:
  id: prj-0001:xer-pjr-f0c7-20261130t152922z-1ed4a075
  type: exec-result
  task_id: PJR-F0C7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-F0C7/20261130T152922Z-1ed4a075/plan.md
  started_at: "2026-11-30T15:29:28.266Z"
  completed_at: "2026-11-30T15:36:35.375Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- P-05・P-06・P-14 の BPS 3 件（`bps-routine-required`・`bps-routine-job-run`・`bps-routine-register-schedule-cycle`）を現行の SpecDojo の動きから復元して draft で作成し、個票の作業内容・対応結果・関連ドキュメントを更新した。sf-index・bes-index・CDFD・カタログとの食い違い 7 件を個票に記録した。型の grade は executor では流さず open のまま残した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/030-business-model/bps-routine-job-run.md`: 追加、+94 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-routine-register-schedule-cycle.md`: 追加、+106 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-routine-required.md`: 追加、+93 / -0 行

## 3. 申し送り

- 型の grade（個票の作業内容 No 7）は agent を起動するため executor では流していない。統合の後にオーケストレーターが 3 文書（`bps-routine-required`・`bps-routine-job-run`・`bps-routine-register-schedule-cycle`）の grade を流す。
- executor の判断: 個別プロセス ID はカタログの `overview` にある `P-05-01`・`P-06-01`・`P-14-01`〜`04` を使った。CDFD は領域 ID までしか持たないが、既存の `bps-task-completion`・`bps-deliverable-evaluation` と同じ扱いにそろえた。
- executor の判断: `P-14` の 4 つの個別プロセスは sf-index の注記の割当て（運転要求の確定・競合判定・PDCA 要求の発行・実行状態の追跡）に合わせた。BPS は定期起点に限り、`bes-project-started` を起点とする流れと対話型オーケストレーターの運転は対象外とした（カタログの名前と `overview` が定期起点だけを指すため）。
- executor の判断: ジョブ定義に従う実行は `P-07` に属するとし（sf-index の注記）、`P-06` の BPS には含めなかった。
- PJR-AK5V の照合材料（詳細は個票の「食い違い」）: (1) sf-index の `SF-ORCH-01` は機能一覧と照合表で BPS がずれ（`bps-routine-register-schedule-cycle` と「なし」）、対話型オーケストレーターの起動はどの BPS も扱わない。(2) sf-index は `P-14` の実行状態の追跡を `SF-REG-01`・`SF-VIEW-01` に割り当てるが、実際は routine（`SF-ROUT-01`）と `orchestrator watch-scan`・`orchestrator night` が担い、`SF-ORCH-01` の範囲を越える。(3) 照合表の `SF-ROUT-01`・`SF-ROUT-03` の代表の BPS が `bps-routine-required` で、今回の配置と機能一覧の記載とずれる。(4) CDFD は次回判定の状態を `routines/rtn-*.yaml` が持つとするが、実際の実行状態は端末側にある。(5) CDFD と bes-index は「時期または条件」とするが、定期実行定義は時期だけを持つ。(6) bes-index の `bes-cycle-arrived` の主体と、PM による即時実行に当たる業務イベントがない。(7) 個別プロセス ID が CDFD になくカタログの `overview` だけにある。
- CHANGELOG に書く事項: なし（製品の文書の追加のため）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
