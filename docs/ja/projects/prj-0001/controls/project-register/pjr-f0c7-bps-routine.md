---
specdojo:
  id: prj-0001:pjr-f0c7-bps-routine
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-11-30T14:31:40Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-06T04:21:32Z"
  conclusion: P-05・P-06・P-14 の BPS（bps-routine-required・bps-routine-job-run・bps-routine-register-schedule-cycle） を作り、型の grade で全本が pass した。残る minor は最後の手直しとした方針に従い個票の対応結果に記録して止める
  derived_from:
    - PJR-AK5V
---

# PJR-F0C7 定期実行・ジョブ・オーケストレーター（P-05・P-06・P-14）の BPS を作る

## 1. 概要

業務プロセス領域 P-05・P-06・P-14 の BPS（bps-routine-required・bps-routine-job-run・bps-routine-register-schedule-cycle）を、今の SpecDojo の動きから復元して作る

## 2. 入力

- indie の判断（2026-11-30）: BPS は AK5V の照合に要る分（案 B）を先に作り、時間が余れば残りにも着手する。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 成果物カタログ（業務モデル／業務プロセス仕様、`dct-business-model-bps`）にある `bps-routine-required`・`bps-routine-job-run`・`bps-routine-register-schedule-cycle` を、bps-rulebook に従って作る。置き場はカタログの `base_path` と `path` に従う。業務プロセス領域は P-05・P-06・P-14 に当たる。
- 中身は、今の SpecDojo のコマンド・runner の動き・ガイドと、登録簿と実行の記録から読み取れる事実で書く（今の動きからの復元）。読み取れない点は推測で埋めず、`_ASSUMPTION_`（仮定）か `_UNDECIDED_`（未決）で示し、根拠のファイルを書く。
- 既にある BPS（`bps-task-completion`・`bps-deliverable-evaluation`）と、システム化機能一覧（sf-index）・業務イベント一覧（bes-index）の領域・イベントの ID と食い違わないようにする。食い違いを見つけたら、作る文書の側で合わせられないものは直さず、個票の対応結果に書く（PJR-AK5V の照合の材料にする）。
- frontmatter の `status` は `draft` とする。成果物カタログ、sf-index、bes-index は変えない。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流す。
- `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の追加のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-12-06、型の grade の指摘への対応。利用者の判断）:
  - 型の grade（2026-12-05 夜、opus-review-executor）が needs-work とした `bps-routine-job-run`（88 点、`docs/ja/projects/prj-0001/execution/grade/results/bps-routine-job-run.yaml`） の指摘を 1 件ずつ確かめ、直すか、直さない理由を個票の対応結果に表（指摘・判断・直した箇所）で書く。grade の結果のファイルは変えない。
  - pass した BPS の文書と、成果物カタログ・sf-index・bes-index は変えない。frontmatter の `status` は `draft` のままにする。
  - 直した文書の型の grade は、統合の後にオーケストレーターが流す。
- 3 回目の実行（2026-12-06、再 grade の指摘への対応。利用者の判断）: 再 grade で `bps-routine-job-run` が 92 点の needs-work になった。`bps-routine-job-run` だけを直す。
  - 未決事項の `_ASSUMPTION_`（差戻し理由の正本）は、利用者の判断で結論を確定する（2026-12-06）。差し戻しは起案者へ返し、作業が要る場合だけ登録簿へ起票する。根拠は「Job 定義標準の判断と手順の切り分け（手順は script・CLI へ移す）と、作業は登録簿で追う運用」と書き直す（Job 定義標準そのものは登録簿への起票を定めていない）。`_ASSUMPTION_` の目印を外し、確定した事項として本文（出力・`E-01`・`E-02`）に反映し、未決事項の表から外すか、記録先の正本が無いことだけを未決として残す。
  - 運用・検証の章を本文の 20% 未満に縮める。共通の正本（ドキュメントメタ情報標準など）の運用の記述の再掲と、文書の品質の検査を業務の検証に入れた記述を、正本への参照に置き換える。
  - S-03 の「Run」を「job run」に統一する。
  - `T-03` で補った定義を実行サイクルへ返すことを、出力の表の受け手か後続の処理に加える。
  - 既存の定義を変えたとき、手動で実行する参加者へ変更を伝える経路を書く。
  - 主担当の行と同じ判断の言い直し（定義の確定は P-06-01 の主な担当に従う）をまとめて削る。
  - 型の grade の再評価（run-id `g-bps-rework-20261206`、opus-review-executor）の結果の YAML（`docs/ja/projects/prj-0001/execution/grade/results/<文書の id>.yaml`）を読んで指摘を確かめ、直すか、直さない理由を個票の対応結果に表（指摘・判断・直した箇所）で書く。grade の結果のファイルは変えない。
  - 2 回目までに直した点を崩さない。これを最後の手直しとし、残った指摘は個票の対応結果に書いて止める。
  - pass した BPS の文書と、成果物カタログ・sf-index・bes-index は変えない。frontmatter の `status` は `draft` のままにする。
  - 直した後も `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。直した文書の型の grade は、統合の後にオーケストレーターが流す。

## 4. 作業内容

| No  | 作業                                                                                                                                           | 担当               | 状態 | メモ                                                                           |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------ |
| 1   | カタログ・rulebook・template・既存 BPS・CDFD・bes-index・sf-index と、routine・job・夜間実行・見張りのガイド・定義を読み、復元の材料をそろえる | BA                 | done | 根拠は対応結果の「復元の根拠」に記載                                           |
| 2   | `bps-routine-job-run`（`P-06`）を作る                                                                                                          | BA                 | done | -                                                                              |
| 3   | `bps-routine-required`（`P-05`）を作る                                                                                                         | BA                 | done | -                                                                              |
| 4   | `bps-routine-register-schedule-cycle`（`P-14`）を作る                                                                                          | BA                 | done | -                                                                              |
| 5   | sf-index・bes-index・CDFD・カタログとの食い違いを洗い出して記録する                                                                            | BA                 | done | 対応結果の「食い違い」に記載。正本側は変えていない                             |
| 6   | 整形と静的検査（prettier、markdownlint、`npm run validate:history-links`）                                                                     | BA                 | done | `npm run -s lint:md`・`npm run lint:mermaid` を含む親の検証は runner が流す    |
| 7   | 3 文書の型の grade                                                                                                                             | オーケストレーター | open | agent を起動するため executor では流さない。統合の後にオーケストレーターが流す |

## 5. 対応結果

### 5.1. 実施内容

- カタログ `dct-business-model-bps` の `path` に従い、`docs/ja/product/010-business-specs/030-business-model/` に [[bps-routine-job-run|ジョブ定義]]・[[bps-routine-required|定期実行定義]]・[[bps-routine-register-schedule-cycle|定期起点の PDCA 運転]] を `status: draft` で作った。章立ては bps-template に従い、3 文書とも未決事項の章を持つ。
- `based_on` はカタログの `depends_on` のうち、存在して内容を確かめた文書だけにした（`bes-routine-due` は未作成のため外した）。
- 成果物カタログ、sf-index、bes-index、CDFD は変えていない。

### 5.2. 復元の根拠

- `P-06`: `docs/ja/specdojo/standards/job-definition-standard.md`、`docs/specdojo/schemas/v1/job.schema.yaml`、`docs/ja/projects/prj-0001/jobs/job-*.yaml`。
- `P-05`: `docs/ja/specdojo/guides/routine-operation-guide.md`、`docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md`、`docs/ja/projects/prj-0001/routines/rtn-*.yaml`（2026-11-28 から全定義が `enabled: false`）。
- `P-14`: 上記に加え、`docs/ja/specdojo/guides/register-operation-guide.md` の夜間実行と見張りの節、`docs/ja/product/010-business-specs/020-data-model/stsd-job-run.md`、`docs/ja/product/010-business-specs/050-system-functions/sf-index.md` の `P-14` の割当て。

### 5.3. executor が決めたこと

- 個別プロセス ID は、カタログの `overview` にある `P-05-01`・`P-06-01`・`P-14-01`〜`04` を使った。CDFD は領域 ID までしか持たないが、既存の `bps-task-completion`・`bps-deliverable-evaluation` と同じ扱いにそろえた。
- `P-14` の 4 つの個別プロセスを、sf-index の注記の割当てに合わせて「運転要求の確定（期日の判定）」「競合判定」「PDCA 要求の発行」「実行状態の追跡」とした。`P-14-04` には PM が朝報告から次の行動を決める段（`S-05`）も含めた。
- `P-14` の BPS は「定期起点」に限り、プロジェクトの開始（`bes-project-started`）を起点とする流れと対話型オーケストレーターの運転は対象外とした。カタログの名前と `overview` が定期起点だけを指すため。
- ジョブ定義に従う実行そのものは `P-07` に属するとし（sf-index の注記）、`P-06` の BPS には含めなかった。
- 現行の SpecDojo から読み取れない点は、各文書の「未決事項」に `_ASSUMPTION_` / `_UNDECIDED_` と根拠のファイルを書いた（定義の確定者・有効化の判断者、条件による起動、実行状態の置き場、中断の復旧、全体の重複起動）。

### 5.4. 食い違い（PJR-AK5V の照合の材料）

作る文書の側で合わせられないため、正本側は直していない。

1. sf-index の `SF-ORCH-01` は「機能一覧」の業務プロセス仕様が `bps-routine-register-schedule-cycle`、「業務領域・テスト対象との照合」の代表の BPS が「なし」で、表の間でずれている。また `SF-ORCH-01` が担う対話型オーケストレーターの起動は、定期起点の BPS の対象外にあたり、どの BPS も扱っていない。
2. sf-index は `P-14` の「実行状態の追跡」を `SF-REG-01`（登録簿の状態遷移）と `SF-VIEW-01`（集計表示）に割り当てる。現行で定期実行の実行状態と実行履歴を記録するのは `routine`（`SF-ROUT-01`）、止まった実行の見張りと夜間実行の朝報告は `orchestrator` コマンド（`orchestrator watch-scan`・`orchestrator night`）で、`SF-ORCH-01` の「起動と許可するリポジトリの限定だけ」という範囲を越える。
3. sf-index の照合表で `SF-ROUT-01`（`P-05`・`P-14`）の代表の BPS は `bps-routine-required` だが、期日の判定と起動は今回 `bps-routine-register-schedule-cycle` に置いた。`SF-ROUT-03`（`P-06`）の代表も `bps-routine-required` で、機能一覧の `bps-routine-job-run` と異なる（`Q-02` の方針による可能性がある）。
4. CDFD 全体概要の「データストア」は、次回判定に使う状態を「定期実行定義 / routine」（`routines/rtn-*.yaml`）が持つとするが、現行の実行状態・実行履歴はリポジトリ外の端末側（`$XDG_STATE_HOME/specdojo/...`）にあり、Run を伴わない失敗だけが `execution/routines/failures/` に残る。BPS では実行記録として扱い、`_ASSUMPTION_` とした。
5. CDFD と bes-index の `bes-routine-need-identified`・`bes-cycle-arrived` は「時期または条件」を挙げるが、現行の定期実行定義は経過時間と暦上の予定時刻だけを持ち、条件はジョブの事前判定が担う。`P-05` の BPS で `_UNDECIDED_` とした。
6. bes-index の `bes-cycle-arrived` の主体は「時間の経過または条件の成立」だが、現行で期日の判定を起こすのは外部スケジューラ（devcontainer の cron が毎時）で、PM による特定 ID の即時実行も同じ流れを起動する。即時実行に当たる業務イベントは bes-index にない。
7. CDFD とカタログは個別プロセス ID（`P-05-01` など）を CDFD に持たず、カタログの `overview` だけにある。既存の BPS も同じである。

### 5.5. 残課題

- 3 文書の型の grade（作業内容の No 7）。
- 上記の食い違いの扱いは PJR-AK5V の照合で決める。

### 5.6. 2 回目の実行: 型の grade の指摘への対応（`bps-routine-job-run`）

対象は `bps-routine-job-run` のみ。grade の結果ファイル、pass した他の BPS、成果物カタログ、sf-index、bes-index は変えていない。`status` は `draft` のまま。

| 指摘       | 判断                                                                                                                                                            | 直した箇所                                                                                |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| F001       | 妥当。CDFD の `P-06` は register 系・schedule 系への要求を含む Job を定義すると定める。扱う範囲を明記した                                                       | 処理 `S-01`（要求先と対象の指定を入力、要求の結果を成功条件に含める）                     |
| F002       | 妥当。実行サイクルからの定義要求がトリガーになかった                                                                                                            | トリガーに `T-03` を追加                                                                  |
| F003       | 妥当。受領と補完後の返却先の対応付けが要る                                                                                                                      | `T-03` と、`T-02`・`T-03` の補足（返却先は `T-02` が定期実行定義、`T-03` が実行サイクル） |
| F004       | 妥当。既存の定義の変更が参照側へ及ぶ影響の確認がなかった                                                                                                        | 前提条件（呼出条件を確認し、参照の更新を定期実行定義の担当へ引き渡す）                    |
| F005       | F002・F003 と同じ原因。`T-03` の追加で CDFD と一致した                                                                                                          | `T-03`                                                                                    |
| F006       | F001 と同じ原因。`S-01` で範囲を確定した                                                                                                                        | 処理 `S-01`                                                                               |
| F007       | 妥当。`T-02` 起点と `E-02` の受入行がなかった                                                                                                                   | 検証・受入観点に 2 行（実行サイクルからの定義要求、定義の型への不適合）を追加             |
| F008       | F007 と同じ。`T-02`・`T-03` 起点の行を加えた                                                                                                                    | 検証・受入観点の「実行サイクルからの定義要求」                                            |
| F009       | F007 と同じ。`E-02` の確定停止・差戻し・`S-04` 再開を確認できるようにした                                                                                       | 検証・受入観点の「定義の型への不適合」                                                    |
| F010       | 妥当。`S-04` は `E-03` の対象でもある                                                                                                                           | `S-04` の例外欄を `E-02`、`E-03` に                                                       |
| F011       | 妥当。再開先は例外ごとに異なる                                                                                                                                  | 出力「差戻し理由」の後続処理を例外別の再開先に                                            |
| F012       | 妥当。CDFD は「job run」で統一                                                                                                                                  | `S-02` と受入観点の「Run」を「job run」に                                                 |
| F013・F014 | 直さない。`_ASSUMPTION_` は現行の SpecDojo に差戻しの専用の正本がないことを示す意図的な記録で、未決事項に根拠を書いている。推測で埋めない方針（完了条件）に従う | なし                                                                                      |

### 5.7. 3 回目の実行: 再 grade の指摘への対応（`bps-routine-job-run`、92 点）

対象は `bps-routine-job-run` のみ。grade の結果ファイル、pass した他の BPS、成果物カタログ、sf-index、bes-index は変えていない。`status` は `draft` のまま。

| 指摘       | 判断                                                                                                                               | 直した箇所                                                                                                  |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| F001       | 妥当。主担当の行と同じ判断の言い直しだった                                                                                         | 概要の主担当の行へ CDFD の `P-06-01` 参照を移し、本文の言い直しを削除                                       |
| F002       | 妥当。運用・検証の章が 20% を超えていた                                                                                            | 検証・受入観点を 8 行から 5 行に統合・短縮し、期待する業務成果と記録の記述を削減                            |
| F003       | 妥当。手動で実行する参加者への伝達経路がなかった                                                                                   | 前提条件に、PM が変更点を手動で実行する参加者へ直接伝えることを追加                                         |
| F004       | 妥当。返却先が出力表になかった                                                                                                     | 出力「検証済みのジョブ定義」の受け手に要求元（`T-03` では実行サイクル）を追加                               |
| F005       | 妥当                                                                                                                               | `S-03` の「Run」を「job run」に統一                                                                         |
| F006・F007 | 利用者の判断（2026-12-06）で差戻し理由の扱いを確定。`_ASSUMPTION_` を外し、記録先の正本が無いことだけを `_UNDECIDED_` として残した | 未決事項の表、出力の正本（差戻し（起案者への返却））。根拠は Job 定義標準の切り分けと登録簿で作業を追う運用 |

残った指摘: 未決事項の `_UNDECIDED_`（差戻し理由の記録先の正本がない）は、利用者の指示により残した。最後の手直しとして、これ以上は対応しない。型の grade は統合の後にオーケストレーターが流す。

### 5.8. CHANGELOG に書く事項

- なし（製品の文書の追加のため）。

## 6. 関連ドキュメント

- 成果物: [[bps-routine-job-run|ジョブ定義]]、[[bps-routine-required|定期実行定義]]、[[bps-routine-register-schedule-cycle|定期起点の PDCA 運転]]
- 照合先: [[sf-index|システム化機能一覧]]、[[bes-index|業務イベント一覧]]、[[cdfd-overview|概念データフロー図（全体概要）]]、[[cdfd-uc-routine|概念データフロー図（定期処理・自動運転）]]
- 追跡先: [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps|PJR-AK5V]]
