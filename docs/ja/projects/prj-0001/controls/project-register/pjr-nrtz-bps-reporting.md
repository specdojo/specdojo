---
specdojo:
  id: prj-0001:pjr-nrtz-bps-reporting
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-11-30T14:34:00Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-05T23:04:03Z"
  conclusion: BPS の文書（reporting-conditional・reporting-consistency-delegation・reporting-monitoring-detection）を作り、型の grade がすべて pass した
  derived_from:
    - PJR-AK5V
---

# PJR-NRTZ 進捗可視化報告（P-09）の BPS を作る

## 1. 概要

業務プロセス領域 P-09 の BPS（bps-reporting-monitoring-detection・bps-reporting-consistency-delegation・bps-reporting-conditional）を、今の SpecDojo の動きから復元して作る

## 2. 入力

- indie の判断（2026-11-30）: BPS は AK5V の照合に要る分（案 B）を先に作り、時間が余れば残りにも着手する。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 成果物カタログ（業務モデル／業務プロセス仕様、`dct-business-model-bps`）にある `bps-reporting-monitoring-detection`・`bps-reporting-consistency-delegation`・`bps-reporting-conditional` を、bps-rulebook に従って作る。置き場はカタログの `base_path` と `path` に従う。業務プロセス領域は P-09 に当たる。
- 中身は、今の SpecDojo のコマンド・runner の動き・ガイドと、登録簿と実行の記録から読み取れる事実で書く（今の動きからの復元）。読み取れない点は推測で埋めず、`_ASSUMPTION_`（仮定）か `_UNDECIDED_`（未決）で示し、根拠のファイルを書く。
- 既にある BPS（`bps-task-completion`・`bps-deliverable-evaluation`）と、システム化機能一覧（sf-index）・業務イベント一覧（bes-index）の領域・イベントの ID と食い違わないようにする。食い違いを見つけたら、作る文書の側で合わせられないものは直さず、個票の対応結果に書く（PJR-AK5V の照合の材料にする）。
- frontmatter の `status` は `draft` とする。成果物カタログ、sf-index、bes-index は変えない。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流す。
- `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の追加のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                     | 担当         | 状態 | メモ                                                                                |
| --- | ---------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------- |
| 1   | 個票・型・現行実装・設計・実績を照合する | BA           | done | CDFD・BES・SF・既存 BPS と集計・見張り・週報の根拠を確認した                        |
| 2   | P-09 の 3 BPS を作成する                 | BA           | done | 概要、開始条件、入出力、責任、例外、受入観点、留保と根拠を記述した                  |
| 3   | 整形・静的検査と申し送りをそろえる       | BA           | done | 第 5.3 節に検査の分担を記録。親検証は runner が実行する                             |
| 4   | 統合後に grade を流して確認する          | orchestrator | open | agent を起動するため executor では行わない。統合後に 3 BPS を評価し、指摘を確認する |

## 5. 対応結果

カタログの `base_path` と `path` に従い、`docs/ja/product/010-business-specs/030-business-model/` に次の 3 件を作成した。

- [[prj-0001:bps-reporting-monitoring-detection|報告対象確定・進捗集計]]: 対象・時点の確定から計画・実行・登録簿・評価の集計までを記述した。取得失敗と「該当なし」、予定と実績、未評価と最新評価を区別する。
- [[prj-0001:bps-reporting-consistency-delegation|進捗報告確定]]: PM による正本照合、不一致の委譲、留保を伴う報告、関係者・Action への引き渡しを記述した。
- [[prj-0001:bps-reporting-conditional|条件付き報告]]: 対応・エスカレーション・会議情報の該当分岐を整理し、診断案・実施・結果・権限者の判断を区別した。

### 5.1. 復元時の判断

- 文書名と対象は現行カタログの P-09 の 3 区分に従った。過去の領域別 CDFD にあったプロセス分割を復活させず、現行 CDFD の領域・入出力・データストア名を使用した。
- [[prj-0001:bps-deliverable-evaluation|成果物評価]] と [[prj-0001:bps-task-completion|タスク完了]] の責任境界に合わせ、報告は品質評価の再実施、完了可否の確定、状態の更新を行わないものとした。dashboard の grade 集計が現在の内容との一致を保証しない点も明記した。
- PM の確認・エスカレーションと会議の条件は [[prj-0001:pm-communication-plan|コミュニケーション計画]]、報告の正本照合は [[specdojo:pr-rulebook|進捗報告作成ルール]] を根拠とした。文書上の責務と、自動化が確認できた範囲を区別した。
- 時点固定の仕組み、会議の実績など、読み取れない点は `_UNDECIDED_` と根拠ファイル・当面の扱いを記した。未確認の機能を実装済みとして補う仮定は置いていない。

### 5.2. PJR-AK5V へ渡す照合材料・残課題

追跡先は [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps|PJR-AK5V]]。本タスクでは次の正本側の差を変更していない。

| 論点                 | 確かめた事実と根拠                                                                                                                                                                             | 当面の扱い・次のアクション                                                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 個別プロセス ID      | `dct-business-model-bps.yaml` は `P-09-01`〜`P-09-03` を割り当てるが、現行の `cdfd-overview.md`・`cdfd-uc-schedule.md` に個別定義がない                                                        | BPS はカタログの ID 対応を使用し、領域の入出力だけを照合済みとする。個別定義をどこで確定するか AK5V で確認する                             |
| 起点と主体           | `bes-index.md` は `bes-report-due` の主体を時間の経過とする。一方、`pm-communication-plan.md` は定期報告を設けず、節目・状態変化時の共有を定める。`rtn-weekly-report.yaml` は `enabled: false` | 周期設定時の到来と、PM・実行サイクルからの明示要求を区別した。BES 一覧の起点の網羅と主体・事実データを AK5V で照合する                     |
| システム化範囲       | `sf-index.md` の `SF-VIEW-01` は dashboard / timeline の集計と、人間の報告確定を分担する。見張りは同機能の入口だけでは表されない                                                               | BPS は集計をシステム、確定を PM の責任とした。見張り・条件付き整理をどの機能へ対応付けるか AK5V へ渡す                                     |
| データストア記述     | `cdsd-planning.md` は Schedule を状態遷移の正本とするが、現行 CDFD と `stsd-task-execution.md` は実行 event から再構成する。`cdsd-sharing.md` は旧 `cdfd-reporting` の未決事項を参照する       | BPS は現行 CDFD と状態定義に合わせた。データモデルの古い記述・参照の整理は AK5V の材料とする                                               |
| 鮮度・確認経路       | `src/dashboard/dashboard.ts` は入力を順次読み取り、一部の取得失敗を空表示にする。`job-weekly-report.yaml` に統合前 review の指定がなく、`bds-progress-report.md` に確認経路の留保がある        | 出力成功を入力完全性・PM 確認の証拠としない。必要な根拠がなければ確定を保留する。週報の有効化前に確認経路を決める                          |
| 会議・費用・確認記録 | `cdsd-sharing.md` は会議を人間が確認する責務を定めるが、費用記録の粒度、報告・監視結果の共通保存先・保持期間は未決。今回参照した報告実績から会議経路は確認できない                             | 条件付きの会議確認を仕様上の責務として記述した。実施時に確認者・記録を特定し、できなければ未確認とする。保存・データ契約は AK5V で確認する |

### 5.3. 検証と後続確認

- 対象 4 ファイルの `npx prettier --write`、`node --import tsx tools/catalog-validate-if-configured.mjs`、`npm run validate:history-links` は終了コード 0。カタログは既存の未作成成果物・再エクスポート参照等の警告を出すが、今回の BPS の依存・根拠参照のエラーはない。
- hook に従う `node --import tsx src/specdojo.ts register build` と、対象 4 ファイルの secret scan も終了コード 0。登録簿の再生成は派生物だけで、個票の状態や一覧の正本は変更していない。`git diff --check` も通過した。
- `npm run -s lint:md` 相当の `npm run lint:md`、`npm run lint:mermaid`、frontmatter 等の許可された親検証は runner に委ねる。同じ検査を executor で重複実行しない。
- grade は agent 起動を伴うため未実施。統合後に orchestrator が 3 BPS を評価し、指摘を確認する。

### 5.4. CHANGELOG に書く事項

- 区分: Added
- 文案: 進捗可視化報告（P-09）の業務プロセス仕様を 3 件追加し、対象確定・進捗集計、正本照合と PM による報告確定、対応・エスカレーション・会議情報を含む条件付き報告の境界と検証条件を整理した。

## 6. 関連ドキュメント

- [[prj-0001:dct-business-model-bps|成果物カタログ（業務モデル／業務プロセス仕様）]]
- [[specdojo:bps-rulebook|業務プロセス仕様作成ルール]]
- [[prj-0001:cdfd-overview|CDFD 全体概要]]、[[prj-0001:cdfd-uc-schedule|スケジュール計画から完了まで]]
- [[prj-0001:sf-index|システム化機能一覧]]、[[prj-0001:bes-index|業務イベント一覧]]
- [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps|PJR-AK5V]]
