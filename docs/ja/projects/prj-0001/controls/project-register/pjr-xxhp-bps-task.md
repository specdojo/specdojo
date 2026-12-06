---
specdojo:
  id: prj-0001:pjr-xxhp-bps-task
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
  registered_at: "2026-11-30T14:33:08Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-06T04:21:42Z"
  conclusion: P-07 の BPS（bps-task-selection-preparation・bps-task-edit・bps-task-verification・bps-task-judgment-integration） を作り、型の grade で全本が pass した。残る minor は最後の手直しとした方針に従い個票の対応結果に記録して止める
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
- 3 回目の実行（2026-12-06、再 grade の指摘への対応。利用者の判断）: 再 grade で `bps-task-selection-preparation` が 88 点の needs-work になった。`bps-task-selection-preparation` だけを直す。
  - 未決事項の `_ASSUMPTION_`（範囲指示による選択 `T-02` を schedule 系だけに当てはめた）は、利用者の判断で次のように直す（2026-12-06）。前提の「register 系は複数の項目を明示して指示する」は事実と違う（`exec run --register-filter` が type・優先度・状態・件数で登録簿の項目を範囲で選び、夜間の実行もこれを使う）。`T-02` の発生元と受領情報に register の filter による選択を加える。業務イベント `bes-task-ready-selected` の適用は schedule 系に限る（1.1、2026-12-05 に indie が決定）ことは変えず、register 系の範囲選択をどの業務イベントで扱うかを `_UNDECIDED_` として未決事項に残す。`_ASSUMPTION_` の目印は外す。根拠は `exec run --help` の `--register-filter` と、Job 定義標準の登録簿 filter（`types`・`priorities`・`statuses`・`limit`）で確かめる。
  - 文書を短くする: 本文を宣言された sample の 1.5 倍以下、運用・検証の章を本文の 20% 未満にする。同じ判断の言い直し（25 行目の「候補がない場合は…例外ではない」、13 行目の終了点）を出力の表への参照にまとめ、共通の正本の再掲を参照に置き換える。
  - stsd-task-execution の T-05 に合わせ、S-03 と E-01 のロールの照合を「タスクと実行者の双方がロールを指定した場合だけ照合する」にそろえる。
  - job 系の正常な非起動（処理の対象なし、同じ実行機会の記録済みの結果を返す）を、出力の表と検証・受入観点の行に加える。job run の照合・再利用の検証の行も加える。
  - 実行指示の利用目的と `T-01` の受領情報に、競合時（busy 時）の扱いを加える。
  - S-01〜S-05 の担当の表記を、主担当の行の表記にそろえる。
  - job 系の Job 計画の記録を、cdfd-exec-cycle（P-07-01）と食い違わないように S-02 か対象外のどちらかに書く。未決事項の register 系の行の影響する章に「概要」を加える。
  - PJR-AV2X の parallel の 4 本が参照する段（S-06 など）の番号と意味は変えない。変える場合は変えた点を対応結果に表で書く。
  - 型の grade の再評価（run-id `g-bps-rework-20261206`、opus-review-executor）の結果の YAML（`docs/ja/projects/prj-0001/execution/grade/results/<文書の id>.yaml`）を読んで指摘を確かめ、直すか、直さない理由を個票の対応結果に表（指摘・判断・直した箇所）で書く。grade の結果のファイルは変えない。
  - 2 回目までに直した点を崩さない。これを最後の手直しとし、残った指摘は個票の対応結果に書いて止める。
  - pass した BPS の文書と、成果物カタログ・sf-index・bes-index は変えない。frontmatter の `status` は `draft` のままにする。
  - 直した後も `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。直した文書の型の grade は、統合の後にオーケストレーターが流す。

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
| 10  | 2026-12-06: `bps-task-selection-preparation` の型の grade の指摘（F001〜F014）を 1 件ずつ確かめ、直すか理由を書く                                                                                     | BA                 | done | 対応結果の「2026-12-06 の実行」の表                                                                                                     |
| 11  | 2026-12-06: 直した文書の型の grade を流す                                                                                                                                                             | オーケストレーター | open | agent を起動するため executor では流さない。統合の後にオーケストレーターが流す                                                          |
| 12  | 3 回目: 再 grade の指摘（F001〜F012）と利用者の判断に沿って `bps-task-selection-preparation` を直し、短くする                                                                                         | BA                 | done | 対応結果の「3 回目の実行」の表。sample 比 1.62 倍から 1.48 倍、運用・検証の章 20% から 16%                                              |
| 13  | 3 回目: 直した文書の型の grade を流す                                                                                                                                                                 | オーケストレーター | open | agent を起動するため executor では流さない。統合の後にオーケストレーターが流す                                                          |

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
8. bes-index との ID の食い違いはない。`P-07` の起点イベント `bes-task-execution-requested` と、その詳細化の `bes-task-ready-selected` を `bps-task-selection-preparation` のトリガーに使った。`bes-task-ready-selected` が適用を schedule 系に限るため、当初は範囲指示（`T-02`）を schedule 系だけに当てはめた。3 回目の実行で、register 系の filter による範囲選択を `T-02` に加え、どの業務イベントで扱うかを未決とした（「3 回目の実行」）。
9. sf-index の `SF-ROUT-02`（ジョブの実行、`P-07`）の注記は、ジョブ定義に従う実行を `bps-task-edit` に属するとしている。`bps-task-edit` はこの注記どおり job 系の分岐を持つ。食い違いはない。

### 5.4. 2 回目の実行（grade の手直し）

grade（run-id `bps-b-2026-12-01`）の結果の YAML を読み、major だけを直した。

- `bps-task-verification` の F003（大きさの指標、運用・検証の章が 30%）: 「検証・受入観点」の入力条件・期待する業務成果を、主語の繰り返しや例外の表との言い直しを削って縮め、「未決事項」の論点と当面の扱いを、根拠のファイルを残したまま縮めた。grade と同じ数え方で、運用・検証の章は 1,467 字（本文 4,967 字の 30%）から 1,276 字（同 4,776 字の 27%）になった。minor の上限 20% はまだ超えるが、残りは rulebook が求める受入観点の行と未決事項であり、指示の範囲（30% を下回る）で止めた。
- F008（CDFD のプロセス ID の `_ASSUMPTION_`）: 詳細の CDFD が無いことによる未決のため、指示どおり解かずに残した（人が決める）。ほかの 3 件の同じ major も変えていない。
- 直さなかった minor: F001・F002（同じ判断の言い直し）、F004（再開で保存済みの結果を再利用する経路の受入の行がない）、F005（適用外の理由の記録先が出力と受入で一致しない）、F006（`E-02` の検出条件が読み取りにくい）、F007（「owner ロール」と「task owner」の呼び分け）。指示が major と明らかな誤りだけを直すとしているため。F005 と F007 は意味に関わるため、次に手直しするときの候補とする。
- `bps-task-selection-preparation`・`bps-task-edit`・`bps-task-judgment-integration` は変えていない。

### 5.5. 2026-12-06 の実行（型の grade の指摘への対応）

`docs/ja/projects/prj-0001/execution/grade/results/bps-task-selection-preparation.yaml`（88 点）の指摘を確かめ、`bps-task-selection-preparation` だけを直した。grade の結果のファイル、pass した BPS、成果物カタログ・sf-index・bes-index は変えていない。`status` は `draft` のままである。

| 指摘                                             | 判断                                                                                                                                                                                                         | 直した箇所                                            |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| F001（minor、受入の判断者の `_UNDECIDED_`）      | 直した。cdfd-exec-cycle の `P-07-01` の主な担当「PM（自動実行は runner）」で決まるため、行を閉じた。`P-07-01` の定義なしの `_ASSUMPTION_` は今の本文に無い                                                   | 概要の主担当、未決事項の行を削除                      |
| F002（minor、mode・実行方式・状態追跡の入手元）  | 直した                                                                                                                                                                                                       | `T-01` の受領情報、入力の実行指示の利用目的           |
| F003（minor、job run の照合・生成・再利用）      | 直した。cdfd-exec-cycle の `P-07-01` の完了条件に合わせた                                                                                                                                                    | 処理の注記（job 系の着手）                            |
| F004（minor、ロールの照合）                      | 直した。cdfd-exec-cycle の `E-07-01` に合わせ、実行主体の割り当ての段で確かめる                                                                                                                              | `S-03` の活動、`E-01` の検出条件                      |
| F005（minor、job 系の非起動）                    | 直した。`E-07-08`・`E-07-09` は正常な非起動、`E-07-07`（busy）は `E-04` に対応付けた                                                                                                                         | 処理の注記、`E-04` の検出条件                         |
| F006（minor、前提条件と処理・例外の二重の判断）  | 直した                                                                                                                                                                                                       | 前提条件の実行計画と競合の 2 行を削除                 |
| F007（minor、`S-06` と注記の二重の説明）         | 直した。注記の側に残した                                                                                                                                                                                     | `S-06` の活動                                         |
| F008（minor、本文が sample の 1.63 倍）          | 直していない。F002〜F005 の追記と F006・F007・F001 の削除で、本文はわずかに減った（executor の概算で約 1% 減）。1.5 倍を下回るには受入観点や例外の行を削る必要があり、ほかの指摘の対応と両立しないため止めた | なし                                                  |
| F009（minor、運用・検証の章が 24%）              | 一部直した。未決事項の 1 行を閉じ、executor の概算で約 20% になった                                                                                                                                          | 未決事項                                              |
| F010（minor、「選択の記録」が出力にない）        | 直した。記録の名前を実行記録に合わせ、`S-01` の完了条件に選んだ対象の記録を加えた                                                                                                                            | `S-01` の出力・完了条件、受入観点の「範囲指示の選択」 |
| F011（minor、承認の確認がない）                  | 直した。人の承認の確認は cdfd-exec-cycle の `E-07-01` にも今の動きにも読み取れないため、`E-02` から外した                                                                                                    | `E-02` の検出条件と再開条件                           |
| F012（minor、「task owner」の表記）              | 直した                                                                                                                                                                                                       | `T-01` の発生元                                       |
| F013・F014（major、register 系の実行計画の仮定） | 直した。「`P-04` が生成するとみなす」の仮定をやめ、runner が開始時に生成するという今の動きを `S-02` に書いた。どのプロセスが生成するかは CDFD が定めていないため、`_UNDECIDED_` として残した（人が決める）   | `S-02` の活動、概要の対象外、未決事項の行             |

PJR-AV2X の parallel の 4 本が参照する段（`bps-parallel-required`・`bps-parallel-isolation-work` の `S-05` など）と例外の番号・意味は変えていない。

| 段・例外       | 変えた点                                                                | AV2X の文書への影響 |
| -------------- | ----------------------------------------------------------------------- | ------------------- |
| `S-01`〜`S-06` | 番号・意味は変えていない。`S-01`・`S-02`・`S-03`・`S-06` の記述を補った | なし                |
| `E-01`〜`E-04` | 番号・意味は変えていない。`E-01`・`E-02`・`E-04` の検出条件を直した     | なし                |

### 5.6. 3 回目の実行（2026-12-06、再 grade の指摘への対応）

`docs/ja/projects/prj-0001/execution/grade/results/bps-task-selection-preparation.yaml`（88 点、major 2・minor 10）の指摘を確かめ、`bps-task-selection-preparation` だけを直した。grade の結果のファイル、ほかの BPS、成果物カタログ・sf-index・bes-index は変えていない。`status` は `draft` のままである。大きさは grade と同じ数え方（`src/grade/size-metrics.ts`）で測り、本文 6,191 字（sample 比 1.62 倍）から 5,648 字（1.48 倍）、運用・検証の章 1,257 字（20%）から 919 字（16%）になった。

| 指摘                                                    | 判断                                                                                                                                                                                                                                                                                                           | 直した箇所                                     |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| F011・F012（major、`T-02` の `_ASSUMPTION_`）           | 直した（利用者の判断）。`exec run --help` の `--register-filter`、Job 定義標準の登録簿 filter（`types`・`priorities`・`statuses`・`limit`）、登録簿運用ガイドの sweep の記述で確かめ、`T-02` の発生元に定期実行、受領情報と開始条件に登録簿の filter を加えた。業務イベントの対応は `_UNDECIDED_` に置き換えた | `T-02`、`S-01` の活動、未決事項の 2 行目       |
| F001（minor、未決事項の影響する章に概要がない）         | 直した                                                                                                                                                                                                                                                                                                         | 未決事項の 1 行目                              |
| F002（minor、busy 時の扱いが入力にない）                | 直した                                                                                                                                                                                                                                                                                                         | `T-01` の受領情報、入力の実行指示の利用目的    |
| F003（minor、job 系の Job 計画の記録）                  | 直した。cdfd-exec-cycle の `P-07-01` の出力（Job 計画）に合わせ `S-02` に置いた                                                                                                                                                                                                                                | `S-02` の活動                                  |
| F004（minor、ロールの照合）                             | 直した。stsd-task-execution の `T-05` に合わせ、双方がロールを指定した場合だけ照合する                                                                                                                                                                                                                         | `S-03` の活動、`E-01` の検出条件               |
| F005（minor、同じ判断の言い直し）                       | 直した。`T-02` の後の「候補がない場合は…例外ではない」を削り、終了点を「出力」への参照にした                                                                                                                                                                                                                   | 概要の終了点、トリガーの注記                   |
| F006・F007（minor、大きさの指標）                       | 直した。導入の根拠の段落、`S-02`・`S-04` の活動、出力の注記、検証・受入観点の行をまとめた                                                                                                                                                                                                                      | 全体                                           |
| F008（minor、job run の照合・再利用と非起動の受入の行） | 直した                                                                                                                                                                                                                                                                                                         | 検証・受入観点の「非起動」「job run の再利用」 |
| F009（minor、job 系の非起動が出力にない）               | 直した。「対象なしの記録」を「非起動の記録」にし、job 系の対象なし・記録済みを含めた                                                                                                                                                                                                                           | 出力、処理の注記                               |
| F010（minor、担当の表記）                               | 直した。`S-01`〜`S-05` を主担当と同じ「PM（自動実行は runner）」にそろえた                                                                                                                                                                                                                                     | 処理の担当                                     |

短くするため、検証・受入観点の例外 4 行（`E-01`〜`E-04`）を「例外の表の処置と再開条件のとおりになる」の 1 行に、単発と人の担当の 2 行を 1 行にまとめた。例外ごとの入力条件は例外の表の検出条件を参照する形になったため、次の grade で検証可能性の指摘が出る余地がある（sample 比の上限との両立のため）。2 回目までに直した点（承認の確認を `E-02` から外した、選んだ対象の記録、`P-04` の仮定の削除）は残した。

PJR-AV2X の parallel の 4 本が参照する段と例外の番号・意味は変えていない。

| 段・例外       | 変えた点                                                                                                               | AV2X の文書への影響 |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `S-01`〜`S-06` | 番号・意味は変えていない。`S-01`（register の filter）・`S-02`（Job 計画）・`S-03`（ロールの照合の条件）の記述を補った | なし                |
| `E-01`〜`E-04` | 番号・意味は変えていない。`E-01` のロールの条件を直した                                                                | なし                |

### 5.7. 残課題

- 型の grade（作業内容の 8 行目・11 行目・13 行目）は統合の後にオーケストレーターが流す。
- register 系の範囲選択を扱う業務イベント（`bps-task-selection-preparation` の未決事項）は、`bes-task-ready-selected` の適用範囲の変更要求として人が決める。これを最後の手直しとし、次の grade で残る指摘は本個票に書いて止める。
- register 系の実行計画を作るプロセス（`bps-task-selection-preparation` の未決事項）は CDFD の側で決める。食い違い 6 と同じ論点として PJR-AK5V の照合で扱う。
- 上の食い違い 1〜7 は PJR-AK5V の照合で扱う。

### 5.8. CHANGELOG に書く事項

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
