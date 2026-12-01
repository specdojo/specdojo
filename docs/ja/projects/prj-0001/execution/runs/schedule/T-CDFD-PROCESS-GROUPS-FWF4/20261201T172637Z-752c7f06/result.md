---
specdojo:
  id: prj-0001:xer-t-cdfd-process-groups-fwf4-20261201t172637z-752c7f06
  type: exec-result
  task_id: T-CDFD-PROCESS-GROUPS-FWF4
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-CDFD-PROCESS-GROUPS-FWF4/20261201T172637Z-752c7f06/plan.md
  started_at: "2026-12-01T17:26:47.044Z"
  completed_at: "2026-12-01T17:34:31.965Z"
  agent: opus-executor
  execution: agent
  approach: retrofit
  targets:
    - cdfd-orchestrator
---

# Edit Result

## 1. 実施内容

- 判断として「新設」を選択し、`docs/ja/product/010-business-specs/010-data-flow/cdfd-orchestrator.md` を作成した。
- Orchestrator グループ（`P-14`）を 4 つのプロセス（`P-14-01`〜`04`）に分割し、対話型運転と自動運転が共通の要求発行プロセス（`P-14-03`）で処理されることを定義した。
- データストアとして稼働構成・Kata の参照、登録簿の参照・更新、実行記録の参照を定義し、6 つのプロセスグループへの要求はグループ外委譲として識別した。
- 主要例外 `E-14-01`〜`05` にロック競合、要求先の失敗、承認待ちなどの検出条件と再開条件を記述した。
- 実装エビデンス 3 件（`src/commands/orchestrator.ts`、`.claude/agents/specdojo-orchestrator.md`、`src/routine/routine.ts`）に基づき現在動作を反映した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-orchestrator.md`: Orchestrator グループ（`P-14`）の詳細仕様を定義する概念データフロー図を新設した。

## 3. 申し送り

- 乖離: 全体概要（`cdfd-overview`）の図に `orchestrator` -&gt; `config`「承認済構成」への線があるが、`cdfd-project-config` の `P-12-04` に従い、本書では稼働構成を参照のみとし、書き込みは行わないこととした。本件を未決事項に記載しており、全体概要の図を修正するか `P-14` の責務とするかは ARC の判断を仰ぎたい。
- 乖離: 実装（`.claude/agents/specdojo-orchestrator.md`）ではオーケストレーターが Kata（agent 向けの skill）を参照しているが、全体概要の図 5.3 には参照線がない。本書のデータストアには Kata（参照）を追加した。全体概要への線追加については後続の review で確認されたい。
- 未決（引き継ぎ）: 実行機会の判定（時期・取りこぼし・busy）を routine 系と Orchestrator のどちらの責務とするかについて、`cdfd-routine` に合わせ routine 系に配置した。決定時期は「本書の確定時」で、決定者は PM・ARC としている。決定内容によりカタログの `src/routine/routine.ts` の目的定義を見直す可能性がある。
- 未確認範囲: `orchestrator.ts` から登録される `night-orchestrator.ts`、`orchestrator-handoff.ts`、`watch-scan.ts`、`nightly-integration-tests.ts` および外部スケジューラの設定は `evidence_refs` 外のため確認していない。自動運転の起動元と停止・再開の定め方を未決事項に記載した。
- 未確認範囲: D2 図の構文確認について、手元でのコンパイルが不能であったため、親 runner による `npm run lint:d2` の結果を正としている。
- 乖離: 全体概要（cdfd-overview）の「Orchestrator による PDCA の調整」の図には orchestrator -&gt; config「承認済構成」の線がある。一方 cdfd-project-config では、反映は P-12-04（担当: 人・対話型 Orchestrator）が行う。本書は稼働構成を参照だけとし、未決事項に載せた。全体概要の図を直すか、P-14 の責務とするかは ARC が判断する。
- 乖離: 実装（.claude/agents/specdojo-orchestrator.md）ではオーケストレーターが Kata（agent 向けの skill）を読む。全体概要の図 5.3 には Kata の参照の線がない。本書のデータストアには Kata（参照）を入れた。全体概要へ線を足すかどうかは後続の review で確かめる。
- 未決（引き継ぎ）: cdfd-routine の未決事項にある、実行機会の判定（時期・取りこぼし・busy）を routine 系と Orchestrator のどちらの責務とするかを本書で決めず、cdfd-routine に合わせて routine 系に置いた。決定時期は「本書の確定時」で、決定者は PM・ARC。カタログでは src/routine/routine.ts の evidence の目的が「自動運転での定期実行の due 判定と起動」となっており、決定に応じてカタログの `evidence_refs` の目的も見直す候補になる。
- 未確認範囲: orchestrator.ts から登録される night-orchestrator.ts・orchestrator-handoff.ts・watch-scan.ts・nightly-integration-tests.ts は `evidence_refs` の外にあり、読んでいない。定時の起動を出す外部スケジューラの設定も確認していない。自動運転の起動元と停止・再開の定め方は未決事項に載せた。
- 未確認範囲: D2 の図は手元でコンパイルできていない（tmp を使う複合コマンドが承認制限で実行できなかった）。図の構文は親 runner の npm run lint:d2 の結果を正とする。
- 適用外の検証: `npm run validate:history-links`（変更は docs/ja/product 配下の成果物だけで、plan・result・個票は変更していない）
- 適用外の検証: `npm run validate:catalog`（変更は docs/ja/product 配下だけで、docs/ja/projects/ 配下の成果物は変更していない）

## 4. 進め方と実践の型の適用

retrofit
