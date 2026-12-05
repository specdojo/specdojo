---
specdojo:
  id: prj-0001:pjr-xxhp-bps-task
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-11-30T14:33:08Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-AK5V
---

# PJR-XXHP タスク実行（P-07）の BPS を作る

## 1. 概要

業務プロセス領域 P-07 の BPS（bps-task-selection-preparation・bps-task-edit・bps-task-verification・bps-task-judgment-integration）を、今の SpecDojo の動きから復元して作る

## 2. 入力

- indie の判断（2026-11-30）: BPS は AK5V の照合に要る分（案 B）を先に作り、時間が余れば残りにも着手する。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 成果物カタログ（業務モデル／業務プロセス仕様、`dct-business-model-bps`）にある `bps-task-selection-preparation`・`bps-task-edit`・`bps-task-verification`・`bps-task-judgment-integration` を、bps-rulebook に従って作る。置き場はカタログの `base_path` と `path` に従う。業務プロセス領域は P-07 に当たる。
- 中身は、今の SpecDojo のコマンド・runner の動き・ガイドと、登録簿と実行の記録から読み取れる事実で書く（今の動きからの復元）。読み取れない点は推測で埋めず、`_ASSUMPTION_`（仮定）か `_UNDECIDED_`（未決）で示し、根拠のファイルを書く。
- 既にある BPS（`bps-task-completion`・`bps-deliverable-evaluation`）と、システム化機能一覧（sf-index）・業務イベント一覧（bes-index）の領域・イベントの ID と食い違わないようにする。食い違いを見つけたら、作る文書の側で合わせられないものは直さず、個票の対応結果に書く（PJR-AK5V の照合の材料にする）。
- frontmatter の `status` は `draft` とする。成果物カタログ、sf-index、bes-index は変えない。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流す。
- `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の追加のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-12-01）: 統合の後の grade（run-id `bps-b-2026-12-01`、opus-review-executor）で 4 件とも needs-work（90〜92）になった。major は CDFD のプロセス ID の `_ASSUMPTION_` のほかに、`bps-task-verification` の大きさの指標（運用・検証の章が本文の 30%）だけである。共通の正本（ドキュメントメタ情報標準など）の運用の記述の再掲と、文書の品質の検査を業務の検証に入れた記述を、正本への参照に置き換えて 30% を下回るように縮める。ほかの 3 件は変えない。
  - 直すのは grade の major と明らかな誤りだけとする。minor・info は直さなくてよい。直さなかった指摘と理由を個票の対応結果に書く。
  - CDFD のプロセス ID（`P-07-01` などの枝番）の `_ASSUMPTION_` は、詳細の CDFD が無いことによる未決のため解かずに残す（人が決める）。
  - grade の指摘を確かめるときは、grade の結果の YAML（文書の id と同じ名前）を読む。結果の YAML は変えない。
  - 直した後も `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 2 回目の実行（2026-12-06、型の grade の指摘への対応。利用者の判断）:
  - 型の grade（2026-12-05 夜、opus-review-executor）が needs-work とした `bps-task-selection-preparation`（88 点、`docs/ja/projects/prj-0001/execution/grade/results/bps-task-selection-preparation.yaml`） の指摘を 1 件ずつ確かめ、直すか、直さない理由を個票の対応結果に表（指摘・判断・直した箇所）で書く。grade の結果のファイルは変えない。
  - PJR-AV2X の parallel の 4 本が参照する段（S-06 など）の番号と意味は、変えるなら AV2X の文書とそろうよう、変えた点を対応結果に表で書く。
  - pass した BPS の文書と、成果物カタログ・sf-index・bes-index は変えない。frontmatter の `status` は `draft` のままにする。
  - 直した文書の型の grade は、統合の後にオーケストレーターが流す。

## 4. 作業内容

| No  | 作業                                                                                                                                                                                                  | 担当               | 状態 | メモ                                                                                                                                    |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ---- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | bps-rulebook・template・既存 BPS（`bps-task-completion`・`bps-deliverable-evaluation`・`bps-routine-job-run`）・cdfd-overview・sf-index・bes-index・成果物カタログを読み、P-07 の範囲と ID を確かめる | BA                 | done | 個別プロセス ID は保管庫の旧 `cdfd-do` にだけある（対応結果の食い違い 1）                                                               |
| 2   | exec の運用・設定・worktree のガイド、`sf-task-execution`、状態定義から今の動きを読み取る                                                                                                             | BA                 | done | 根拠は各文書の冒頭と未決事項に書いた                                                                                                    |
| 3   | `bps-task-selection-preparation`（`P-07-01`）を作る                                                                                                                                                   | BA                 | done | `status: draft`                                                                                                                         |
| 4   | `bps-task-edit`（`P-07-02`）を作る                                                                                                                                                                    | BA                 | done | `status: draft`                                                                                                                         |
| 5   | `bps-task-verification`（`P-07-03`）を作る                                                                                                                                                            | BA                 | done | `status: draft`                                                                                                                         |
| 6   | `bps-task-judgment-integration`（`P-07-04`・`P-07-05`）を作る                                                                                                                                         | BA                 | done | `status: draft`                                                                                                                         |
| 7   | `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通す                                                                                                                 | BA                 | done | executor は対象ファイルの markdownlint・remark と `validate:history-links` を流した。`lint:md`・`lint:mermaid` の全体は親 runner が流す |
| 8   | 型の grade を流す                                                                                                                                                                                     | オーケストレーター | open | agent を起動するため executor では流さない。統合の後にオーケストレーターが流す                                                          |
| 9   | 2 回目: `bps-task-verification` の運用・検証の章を 30% 未満に縮める（grade の major）                                                                                                                 | BA                 | done | 30% から 27% にした（対応結果の「2 回目の実行」）                                                                                       |

## 5. 対応結果

### 5.1. 実施内容

成果物カタログ `dct-business-model-bps` のタスク実行（P-07）の BPS 4 件を、bps-rulebook と bps-template に従って作った。置き場は `docs/ja/product/010-business-specs/030-business-model/`、`status` は `draft` とした。中身は exec の運用・設定・worktree のガイド、`sf-task-execution`、状態定義から読み取れる今の動きで書き、読み取れない点は各文書の「未決事項」に `_ASSUMPTION_`・`_UNDECIDED_` と根拠のファイルで示した。

| 成果物                                                    | CDFD プロセス        | 扱う流れ                                                                 |
| --------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------ |
| [[bps-task-selection-preparation\|実行受入]]              | `P-07-01`            | 実行指示から、対象・実行計画・実行主体・隔離方法を確定し、着手を記録する |
| [[bps-task-edit\|タスク遂行]]                             | `P-07-02`            | 作業場所への引き渡し、成果候補の作成、遂行報告と証跡、遂行の停止判定     |
| [[bps-task-verification\|成果検証]]                       | `P-07-03`            | 作業の主体の外で流す検査、申告との照合、統合可否の判定                   |
| [[bps-task-judgment-integration\|成果統合・実行結果記録]] | `P-07-04`・`P-07-05` | 結果の記述、統合、実行状態の記録、作業場所の片付け                       |

成果物カタログ、sf-index、bes-index、`CHANGELOG.md`、保護された設定は変えていない。

### 5.2. executor の判断

- 個別プロセス ID（`P-07-01`〜`P-07-05`）は、現行の cdfd-overview に定義がないため、成果物カタログの `overview` と保管庫の旧 CDFD（`archive/ja/product/trash/cdfd-do.md`）に従った。既存の BPS も `P-08-01`・`P-11-01` のように同じ扱いをしている。
- 並行実行の BPS（`bps-parallel-*`、未作成）との境界は、本 4 件を 1 タスクの流れ（そのタスクの隔離した作業場所の統合と片付けを含む）とし、複数タスクの変更範囲の予約・順番待ち・統合の順番を `bps-parallel-*` に残した。各文書の「対象外」に書いた。
- 結果の記述（reporter）は、`sf-task-execution` の対応表に合わせて `bps-task-judgment-integration` の `P-07-05` に置いた。現行では結果を成果物と同じまとまりで統合するため、記述を統合の前に置いた（同書の未決事項）。
- 検証（`P-07-03`）と受入（`P-07-01`）の担当は旧 CDFD の担当（owner ロール、PM）を残し、runner を支援とした。現行の動きでは runner が機械的に照合しており、人の判断の記録はない（各文書の未決事項）。
- `based_on` は成果物カタログの `depends_on` のうち、存在して直接の根拠にした `bes-index` と前段の BPS に限った。`bps-planning-schedule-event-update` は未作成のため含めていない。

### 5.3. 食い違い（PJR-AK5V の照合の材料）

作る文書の側で合わせられないため直していない。

1. 現行の cdfd-overview は `P-07` の個別プロセス（`P-07-01`〜`P-07-05`）を定義していない。定義は保管庫の旧 `cdfd-do` にだけあり、成果物カタログ、`br-task-selection-strategy`、`sf-task-execution` の個票（PJR-BCAQ）がこの ID を使っている。cdfd-overview か詳細 CDFD に個別プロセスを置くかを決める必要がある。
2. sf-index の照合表で、`SF-EXEC-02`（業務プロセス領域 `P-08`）の代表の BPS が `bps-task-selection-preparation` になっている。`P-08` の BPS は `bps-deliverable-evaluation` である。
3. 成果物カタログ（`dct-business-model-br`）で `br-review-verdict`（レビューの判定）の `depends_on` が `bps-task-verification` になっている。レビューの判定（完了可否）は `P-11` の `bps-task-completion` が扱い、`bps-task-verification` は扱わない（同書の未決事項）。
4. cdfd-overview のデータストアの保管先（実行計画 `<project-id>/execution/exec/plans/`、実行記録 `<project-id>/execution/exec/results/` など）が、今の配置（`<project-id>/execution/runs/<出どころ>/<項目 ID>/<run ID>/`）と合っていない。
5. register 系の統合後のレビューで登録項目を完了まで自動で遷移させる経路（exec運用ガイドの「register統合後のreviewと自動close」）が、完了可否を人が判断するとする `bps-task-completion` と食い違う。`bps-task-judgment-integration` は審査待ちへの遷移までを扱った。
6. cdfd-overview では実行計画を `P-04` が作るが、今の runner は register 系と job 系で実行の開始時に実行計画を作る。`bps-task-selection-preparation` では `P-04` の計画生成を呼ぶものとみなした（同書の未決事項）。
7. `sf-task-execution` の「業務プロセス・画面との対応」と未決事項が、本 4 件を「未作成」としている。本タスクの範囲外のため直していない。
8. bes-index との ID の食い違いはない。`P-07` の起点イベント `bes-task-execution-requested` と、その詳細化の `bes-task-ready-selected` を `bps-task-selection-preparation` のトリガーに使った。`bes-task-ready-selected` が適用を schedule 系に限るため、範囲指示（`T-02`）は schedule 系だけに当てはめた。
9. sf-index の `SF-ROUT-02`（ジョブの実行、`P-07`）の注記は、ジョブ定義に従う実行を `bps-task-edit` に属するとしている。`bps-task-edit` はこの注記どおり job 系の分岐を持つ。食い違いはない。

### 5.4. 2 回目の実行（grade の手直し）

grade（run-id `bps-b-2026-12-01`）の結果の YAML を読み、major だけを直した。

- `bps-task-verification` の F003（大きさの指標、運用・検証の章が 30%）: 「検証・受入観点」の入力条件・期待する業務成果を、主語の繰り返しや例外の表との言い直しを削って縮め、「未決事項」の論点と当面の扱いを、根拠のファイルを残したまま縮めた。grade と同じ数え方で、運用・検証の章は 1,467 字（本文 4,967 字の 30%）から 1,276 字（同 4,776 字の 27%）になった。minor の上限 20% はまだ超えるが、残りは rulebook が求める受入観点の行と未決事項であり、指示の範囲（30% を下回る）で止めた。
- F008（CDFD のプロセス ID の `_ASSUMPTION_`）: 詳細の CDFD が無いことによる未決のため、指示どおり解かずに残した（人が決める）。ほかの 3 件の同じ major も変えていない。
- 直さなかった minor: F001・F002（同じ判断の言い直し）、F004（再開で保存済みの結果を再利用する経路の受入の行がない）、F005（適用外の理由の記録先が出力と受入で一致しない）、F006（`E-02` の検出条件が読み取りにくい）、F007（「owner ロール」と「task owner」の呼び分け）。指示が major と明らかな誤りだけを直すとしているため。F005 と F007 は意味に関わるため、次に手直しするときの候補とする。
- `bps-task-selection-preparation`・`bps-task-edit`・`bps-task-judgment-integration` は変えていない。

### 5.5. 残課題

- 型の grade（作業内容の 8 行目）は統合の後にオーケストレーターが流す。
- 上の食い違い 1〜7 は PJR-AK5V の照合で扱う。

### 5.6. CHANGELOG に書く事項

- なし（製品の文書の追加のため）。

## 6. 関連ドキュメント

- [[bps-task-selection-preparation|実行受入]]
- [[bps-task-edit|タスク遂行]]
- [[bps-task-verification|成果検証]]
- [[bps-task-judgment-integration|成果統合・実行結果記録]]
- [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps|PJR-AK5V]]（照合の追跡先）
- [[prj-0001:dct-business-model-bps|成果物カタログ（業務モデル／業務プロセス仕様）]]
- [[sf-index|システム化機能一覧]]
- [[bes-index|業務イベント一覧]]
- [[sf-task-execution|システム化機能（タスク実行）]]
