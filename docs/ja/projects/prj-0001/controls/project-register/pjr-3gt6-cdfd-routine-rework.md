---
specdojo:
  id: prj-0001:pjr-3gt6-cdfd-routine-rework
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-12-01T19:23:58Z"
  due_on: "2026-12-10"
  block_reason: "executor reported incomplete: routine 系 CDFD と個票を修正し、major 8 件の対応・根拠を記録した。実行した検査は通過。F002・F003 の文書間整合には業務判断が必要なため未完了。"
  derived_from:
    - PJR-0YZX
  commit_type: docs
  commit_scope: cdfd
---

# PJR-3GT6 プロセスグループ別の CDFD（routine 系）の grade の major を直す

## 1. 概要

cdfd-routine の最新の grade（needs-work）の major の指摘を直す手直しの 1 回目

## 2. 入力

- 夜間の手直しは 2 回までとし、major と明らかな誤りだけを直す（2026-12-01 夜の承認）

## 3. 完了条件

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md` について、grade の結果の `cdfd-routine`（2026-12-02 の review の段で出たもの）の severity が major の指摘を、1 件ずつ直す。minor と note は直さなくてよい。
- 直すときは、業務の事実を捏造しない。実装（`src/`）や関連の文書で確かめられない点は、`_ASSUMPTION_` または `_UNDECIDED_` の目印を付けて残す。
- 指摘ごとに、直した内容、または直さなかった理由を、個票の対応結果に表で書く（指摘の ID・直した内容・確かめた根拠）。
- 図と表（プロセスの一覧、入出力の表）の間で、プロセス ID とデータの名前を食い違わせない。
- ほかのプロセスグループの CDFD、全体概要の CDFD、業務プロセス仕様は変えない。直す必要がある点を見つけたら、個票の対応結果に書く。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。

## 4. 作業内容

| No  | 作業                                 | 担当            | 状態 | メモ                                                                                                                           |
| --- | ------------------------------------ | --------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------ |
| 1   | 最新 grade の major 8 件と根拠の照合 | BA              | done | 2026-12-01T19:06:28.758Z（日本時間 12 月 2 日）の結果を実装・関連文書と照合した。                                              |
| 2   | routine 系 CDFD の修正と指摘別の記録 | BA              | done | 即時実行、再試行境界、監視操作の委譲、中断・記録失敗を修正。不一致と未確定の業務判断は対応結果へ記録した。                     |
| 3   | 整形・executor 検査と引き継ぎ        | BA              | done | Prettier、カタログ検証、履歴リンク検査、登録簿ビューの生成を実施。`npm run lint:md` など指定済みの親検証は runner が実行する。 |
| 4   | 文書間の責務・判定規則の整合確定     | PM・ARC・BA・QE | open | F002・F003 は未解消。業務上の境界・規則の決定と、横断 CDFD・STSD を含む変更範囲の確定が必要なため executor では完了できない。  |

## 5. 対応結果

### 指摘ごとの対応

対象は `docs/ja/projects/prj-0001/execution/grade/results/cdfd-routine.yaml` の major 8 件。grade のサイドカーは更新していない。

| 指摘 ID・観点                             | 直した内容・直さなかった理由                                                                                                                                                                                                                                                            | 確かめた根拠                                                                                                                                                                                                     |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F001・`vp-ba-requirements-completeness`   | `E-05-02` を定時の起動に限定し、即時実行は無効な定義や時期によらず 1 回を選ぶことを図の注記に明示した。周期の流し直し待ちも非起動条件から除いた。                                                                                                                                       | `src/routine/routine.ts` の指定 ID／定時の選択分岐、`src/routine/definition.ts` の `isRoutineEntryDue`。                                                                                                         |
| F002・`vp-arc-cross-document-consistency` | **未解消**。実装どおり routine 内で判定する境界を `_ASSUMPTION_` とし、横断 CDFD との不一致、決定者、確定期限を未決事項へ記録した。実装の所在だけでは業務責務の承認を代替できず、他 CDFD の変更も完了条件の対象外のため、双方の整合を確定したことにはしない。                           | [[cdfd-uc-routine\|routine 系の横断 CDFD]] 第 2・3 章は Orchestrator へ委譲。`src/routine/routine.ts` の実行機会の選択は routine 内。                                                                            |
| F003・`vp-arc-cross-document-consistency` | **文書間の整合は未解消**。busy と対象なしを区別する現行動作を保ち、STSD との不一致を未決事項へ明示した。暦の再選択は「同じ予定時刻から」と断定せず、処理済み時刻を進めずに取りこぼし方針で選び直す記述へ修正した。今回の routine 系 CDFD の修正範囲で STSD の業務規則は変更していない。 | `src/routine/routine.ts` の `settleRoutineSkip`、`src/routine/definition.ts` の `cronOccurrences`・`isRoutineEntryDue` と、[[stsd-routine-run\|定期処理の実行結果のステータス定義]] 第 3.1 節・`T-05` が不一致。 |
| F005・`vp-dev-implementation-readiness`   | 委譲表で Orchestrator の起動元と監視操作の要求先を分けた。監視の要求内容と、その操作の結果・理由を受けて `P-05-03` が集約する条件を明示した。                                                                                                                                           | `docs/ja/projects/prj-0001/routines/rtn-exec-watch-scan.yaml` の監視操作、`src/routine/routine.ts` の `buildSpecdojoActionArgs`・`spawnSelf`・結果集約。                                                         |
| F006・`vp-qe-done-criteria`               | `E-05-05` の待ち回数を 1〜24 回、打ち切りを 25 回目とした。適用対象を「全体の集約結果がスキップ、少なくとも一段が busy」に限定し、取りこぼしを流さない暦の条件を除外した。DC-003 の上限・境界の欠落を補った。                                                                           | `src/routine/routine.ts` の `ROUTINE_BUSY_RETRY_LIMIT = 24` と `settleRoutineSkip` の上限超過判定。                                                                                                              |
| F007・`vp-qe-verifiability`               | 初回を含む連続した busy スキップの試行を単位とし、段数を数えないこと、24 回目は待ち、25 回目は消化して待ち回数を消すこと、busy 以外の結果による連続回数の消去を明示した。                                                                                                               | 同上。既存の `tests/src/routine/busy-skip.test.ts` に上限超過・対象なし・失敗時の仕様がある（テストの実行は親検証）。                                                                                            |
| F008・`vp-qe-omissions-consistency`       | F001 と同じ修正で、`P-05-02` の起動条件、図の非起動注記、`E-05-02` の即時実行の扱いを揃えた。                                                                                                                                                                                           | `src/routine/routine.ts` の指定 ID は有効・無効と時期を判定せず選ぶ分岐。                                                                                                                                        |
| F010・`vp-ops-operability`                | `E-05-08` に試行開始後の中断と結果更新後の記録失敗を追加し、停止範囲、確定結果を戻さないこと、次回判定の現行条件を記載した。STSD の `M-01` へ接続し、確認担当 OPS は仮定、手動復旧の承認・再開条件は未決として記録した。復旧手順の確定は主張しない。                                    | `src/routine/routine.ts` の開始記録→結果更新→履歴追記・失敗記録と外側の例外処理、[[stsd-routine-run\|定期処理の実行結果のステータス定義]] 第 3.2 節・`T-11`・`M-01`。                                            |

明らかな状態名の誤り F009（minor）は状態遷移参照表の状態名の併記を削って修正した。同じ箇所の F004（minor）の再掲も解消する。それ以外の minor を対象とする編集は行っていない。

### 整合・大きさ・検証

- 図とプロセス一覧・入出力表のプロセス ID・名称、およびデータストア名を照合した。4 プロセスとデータストアの名称を維持し、例外は `E-05-08` を追加した。
- 大きさは `wc -c docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md` でファイル全体（空白・表の区切り・図を含む）を計測し、修正前 27,000 バイト、修正後 31,282 バイト。個票に数値上限の指定はない。増加は再試行境界、記録中断の例外、委譲境界と未確定事項に必要な記述であり、状態情報の再掲は削った。
- Prettier、カタログ検証、履歴リンク検査、登録簿ビューの生成を実施。カタログ検証は既存の参照先・sample などの警告があるが終了コード 0。全体の Markdown lint と指定された親検証の合否は、executor 終了後に runner が記録する。

### 残課題・次のアクション

- F002: PM・ARC が実行機会の判定責務を決め、後続設計へ渡す前に本書と横断 CDFD の本文・図・委譲を揃える。他のプロセスグループの CDFD・全体概要・業務プロセス仕様は変更していない。
- F003: BA・ARC・QE が busy と対象なしの区別を採用するか確認し、STSD の第 3.1 節・`T-05` と整合させる。実装確認だけで業務承認済みとは扱わない。
- F010: PM・OPS・ARC・QE が STSD の `M-01` と合わせ、確認担当、証跡、生存不明時の再実行・補正・履歴補完の条件を自動運転の復旧方針確定前に決める。
- 既存の保管先の未決事項は継続する。`src/routine/storage.ts` で次回判定の状態と履歴がローカル状態にあることを確認したが、全体概要は変更対象外のため改訂していない。
- 本 executor は result を編集しない。reporter・runner は本節の指摘別対応、未解消事項、大きさ、検証結果を result へ反映し、指定された親検証を実行する。F002・F003 が未解消のため本タスクは未完了として報告する。新たな grade は起動しておらず、major 全件の解消や再評価の pass は未確認である。

### CHANGELOG に書く事項

なし（内部の業務仕様の手直し。`CHANGELOG.md` は変更していない）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
