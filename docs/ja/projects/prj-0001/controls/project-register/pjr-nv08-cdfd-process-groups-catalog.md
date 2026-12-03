---
specdojo:
  id: prj-0001:pjr-nv08-cdfd-process-groups-catalog
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-01T14:26:47Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T16:15:20Z"
  conclusion: dct-data-flow に、全体概要の 7 つのプロセスグループに対応するプロセスグループ別の CDFD を 7 項目定めた。古いグループ分けの項目はアーカイブのまま残した。
  derived_from:
    - PJR-0YZX
  approach: catalog-planning
  targets:
    - domain:data-flow
---

# PJR-NV08 プロセスグループ別の CDFD をカタログに定める

## 1. 概要

dct-data-flow に、全体概要の 7 つのプロセスグループに対応するプロセスグループ別の CDFD を定め、古いグループ分けのアーカイブの項目を整理する。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 成果物カタログ `dct-data-flow` に、全体概要の CDFD（`cdfd-overview`）の 7 つのプロセスグループに対応するプロセスグループ別の CDFD を、1 グループ 1 項目で定める。`local_id`・名前・置き場（カタログの `base_path` の下）・rulebook（`specdojo:cdfd-rulebook`）・実装の根拠（`evidence_refs`）を書く。`local_id` は短く分かりやすい名前にし、`T-CDFD-PROCESS-GROUPS-<local_id>-<段>` が長くなりすぎないかは気にしなくてよい（長い ID は schedule が短くする）。
- 古いグループ分けの項目（置き場が `/archive/ja/product/trash/` のもの）の扱いを決める。新しい 7 項目と対応するものは置き換え、対応しないものはカタログから外すか、アーカイブのまま残すかを executor が決め、理由を個票の対応結果に書く。ユースケース別の CDFD（`cdfd-uc-*`）と全体概要は変えない。
- 全体概要の CDFD の「詳細 CDFD 一覧」の章を、新しい 7 項目に合わせる（文書の中身はまだ作らない）。
- `npm run validate:catalog`（または `catalog validate`）・`npm run -s lint:md`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の計画のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                                                                                                        | 担当 | 状態 | メモ                                                                                                            |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------------------------- |
| 1   | `catalog plan prompt` の入力（全体概要・ユースケース別 CDFD・既存カタログ・雛形）を読み、7 区分の判定計画を `catalog plan scaffold` で保存し `catalog plan validate` を通す | BA   | done | `pattern-b`、`open_questions` なし                                                                              |
| 2   | `dct-data-flow` に「プロセスグループ別 CDFD」群の 7 項目を定め、旧グループ分けの項目を「旧グループ分け（アーカイブ）」群へまとめる                                          | BA   | done | `catalog scaffold --plan` は全体概要・ユースケース別・アーカイブ項目を落とすため `--force` を使わず手で更新した |
| 3   | 7 項目の `evidence_refs` の参照先を読み、re-export だけのファイルを除いて本体を参照する                                                                                     | BA   | done | `src/exec/exec.ts`・`src/grade/grade.ts` は re-export のため転送先を参照した                                    |
| 4   | 全体概要の「詳細 CDFD 一覧」にプロセスグループ別 CDFD の表を加える                                                                                                          | BA   | done | 文書の中身は作らない                                                                                            |
| 5   | `catalog validate`・`lint:md`・`validate:history-links` を通す                                                                                                              | BA   | done | -                                                                                                               |

## 5. 対応結果

### 5.1. 実施内容

- [[prj-0001:dct-data-flow|成果物カタログ（データフロー）]] の「プロセスグループ別 CDFD」群を、全体概要の 7 区分に 1 項目ずつ対応させた。置き場は `base_path` 直下、rulebook は `specdojo:cdfd-rulebook`。

<!-- prettier-ignore -->
| `local_id` | プロセスグループ | 含む領域 | 主な `evidence_refs` |
| --- | --- | --- | --- |
| `cdfd-project-config` | プロジェクト構成の構築・管理 | `P-01`・`P-12` | `src/commands/init.ts`、`src/shared/specdojo-config.ts`、`src/exec/agent-config.ts`、`src/update/run.ts` |
| `cdfd-register` | register 系 | `P-02` | `src/register/register.ts`、`src/register/transition-commands.ts`、`src/register/epic.ts` |
| `cdfd-schedule` | schedule 系 | `P-03`〜`P-04`・`P-09`〜`P-10` | `src/catalog/catalog.ts`、`src/schedule/build.ts`、`src/dashboard/dashboard.ts`、`src/commands/build.ts` |
| `cdfd-routine` | routine 系 | `P-05`〜`P-06` | `src/routine/routine.ts`、`src/job/job.ts`、`src/job/definition.ts` |
| `cdfd-exec-cycle` | 実行サイクル（実行・評価・完了） | `P-07`〜`P-08`・`P-11` | `src/exec/commands.ts`、`src/exec/run/agent-pipeline.ts`、`src/exec/events.ts`、`src/grade/core.ts`、`src/exec/review-completion.ts` |
| `cdfd-deprecation` | 文書の廃棄（非推奨化・保管） | `P-13` | `src/deliverable/deliverable.ts`、`src/deliverable/trash.ts` |
| `cdfd-orchestrator` | Orchestrator | `P-14` | `src/commands/orchestrator.ts`、`.claude/agents/specdojo-orchestrator.md`、`src/routine/routine.ts` |

- `depends_on` は 6 項目が `cdfd-overview`、`cdfd-orchestrator` が他の 6 項目とした（Orchestrator が 6 区分へ要求を出すため）。
- [[cdfd-overview|概念データフロー図（全体概要）]] の「詳細 CDFD 一覧」を「プロセスグループ別 CDFD」と「ユースケース別 CDFD」の 2 表に分け、前者に 7 項目を載せた（各領域がちょうど一つの文書に対応する）。ユースケース別の表は変えていない。
- 判定計画は `docs/ja/projects/prj-0001/010-deliverables-catalog/plans/dct-plan-data-flow.yaml` に保存した。

### 5.2. 旧グループ分けの項目の扱い

- 置き換え: `cdfd-routine`・`cdfd-deprecation`・`cdfd-orchestrator` は新しい区分と責務が同じため、同じ `local_id` のまま新しい項目（置き場は `base_path` 直下）で置き換えた。
- アーカイブのまま残す: 残る 14 項目（`cdfd-init`・`cdfd-register-operation`・`cdfd-register-lifecycle`・`cdfd-catalog-planning`・`cdfd-task-execution`・`cdfd-multi-project`・`cdfd-agent-config-operation`・`cdfd-derived-content`・`cdfd-reporting`・`cdfd-onboarding`・`cdfd-plan`・`cdfd-do`・`cdfd-check`・`cdfd-action`）は内容を変えず、「旧グループ分け（アーカイブ）」群へまとめた。理由は次のとおり。
  - 新しい 7 区分と 1 対 1 に対応しない（例: `cdfd-check` は実行サイクルの `P-08` と schedule 系の `P-09`〜`P-10` にまたがる）。
  - 変えない対象の `cdfd-uc-register`・`cdfd-uc-deliverable` が `depends_on` で `cdfd-plan`・`cdfd-do`・`cdfd-check`・`cdfd-action` を参照しており、外すと依存が切れる。
  - 完了済みの `sch-strategy-data-flow`・`sch-strategy-data-flow-pdca` が `scope.local_ids` で参照しており、外すと `schedule build` が「カタログに無い」で失敗する。過去のタスク ID とも対応を保つ。
- 全体概要（`cdfd-overview`）とユースケース別の項目（`cdfd-uc-*`）のカタログの記述は変えていない。

### 5.3. 決めた点と残課題

- `local_id` は rulebook の `cdfd-<group>` に従い、プロジェクト構成の構築・管理を `cdfd-project-config`、実行サイクルを `cdfd-exec-cycle` とした（全体概要の図のノード名に合わせた）。
- 置き換えた 3 項目は旧 track（`data-flow`・`data-flow-pdca`）の完了済みタスクと `local_id` を共有する。ダッシュボードで旧タスクのリンク先が新しい置き場になる。新しい track は接頭辞が異なるためタスク ID は衝突しない。
- `catalog validate` の WARN のうち、ユースケース別・アーカイブ項目の `evidence_refs` が re-export だけの `src/exec/exec.ts` を指す件は既存のもので、本項目では変えていない（ユースケース別は変えない条件のため）。新しい 7 文書が未作成である WARN は文書の作成で解消する。
- 次は子 todo の strategy-planning で track `cdfd-process-groups` の strategy を作り、7 項目を `scope.local_ids` に指定する。

### 5.4. CHANGELOG に書く事項

- なし（製品の文書の計画のみで、利用者に見える変更はない）。

## 6. 関連ドキュメント

- [[prj-0001:dct-data-flow|成果物カタログ（データフロー）]]: 7 項目を定め、旧項目を整理した。
- [[cdfd-overview|概念データフロー図（全体概要）]]: 「詳細 CDFD 一覧」を更新した。
- [[specdojo:cdfd-overview-rulebook|全体概要 CDFD 作成ルール]]: 詳細 CDFD の ID と一覧の表の根拠。
- [[prj-0001:pjr-0yzx-cdfd-process-groups|PJR-0YZX プロセスグループ別の CDFD を作る]]: 親 epic。
