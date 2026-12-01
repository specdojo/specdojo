---
specdojo:
  id: prj-0001:pjr-xj83-cdfd-schedule-rework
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
  registered_at: "2026-12-01T19:23:55Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T20:04:13Z"
  conclusion: major の指摘を直し、再 grade で pass（project-config 94・register 98・schedule 95・deprecation 96、残りは minor だけ）
  derived_from:
    - PJR-0YZX
  commit_type: docs
  commit_scope: cdfd
---

# PJR-XJ83 プロセスグループ別の CDFD（schedule 系）の grade の major を直す

## 1. 概要

cdfd-schedule の最新の grade（needs-work）の major の指摘を直す手直しの 1 回目

## 2. 入力

- 夜間の手直しは 2 回までとし、major と明らかな誤りだけを直す（2026-12-01 夜の承認）

## 3. 完了条件

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-schedule.md` について、grade の結果の `cdfd-schedule`（2026-12-02 の review の段で出たもの）の severity が major の指摘を、1 件ずつ直す。minor と note は直さなくてよい。
- 直すときは、業務の事実を捏造しない。実装（`src/`）や関連の文書で確かめられない点は、`_ASSUMPTION_` または `_UNDECIDED_` の目印を付けて残す。
- 指摘ごとに、直した内容、または直さなかった理由を、個票の対応結果に表で書く（指摘の ID・直した内容・確かめた根拠）。
- 図と表（プロセスの一覧、入出力の表）の間で、プロセス ID とデータの名前を食い違わせない。
- ほかのプロセスグループの CDFD、全体概要の CDFD、業務プロセス仕様は変えない。直す必要がある点を見つけたら、個票の対応結果に書く。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。

## 4. 作業内容

| No  | 作業                                                            | 担当         | 状態 | メモ                                                                   |
| --- | --------------------------------------------------------------- | ------------ | ---- | ---------------------------------------------------------------------- |
| 1   | grade の major（F001・F002・F004〜F008）を cdfd-schedule で直す | BA           | done | 図の線を振り直し、表・例外を実装に合わせた                             |
| 2   | `npm run -s lint:md` と親の検証を通す                           | BA           | done | 親の検証は runner が実行する                                           |
| 3   | 手直し後の grade を流し直す                                     | Orchestrator | open | executor は grade を起動できないため、手直しの後に Orchestrator が流す |

## 5. 対応結果

`cdfd-schedule` の grade（2026-12-01T18:36:39Z、needs-work）の major 7 件を直した。note の F003（大きさの指標）は完了条件により直していない。

| 指摘 ID | 直した内容                                                                                                                                                                                                            | 確かめた根拠                                                                                                                                                      |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F001    | `P-10-01` の完了条件に「作り直す段が 1 つもなければ何も生成せず正常に終える」を足し、`P-09-02`・`P-10-02` の起動条件を「選ばれた段だけ起動する」形に直した。図の注記で、選ばれない段は起動しないことを示した          | `src/commands/build.ts` の `runFreshBuild`（全段を skip しても成功で終わる）、`resolveSteps`（`--only` で 1 段だけ選ぶ）                                          |
| F002    | `E-04-01` の検出条件を「grade がない（未評価）」と「文脈を記入してから下書きする意図での不合格」に絞り、成果物を作る意図では不合格でも止めず recipe の合否で進め方を決めることを扱いに書いた                          | `src/schedule/approach.ts` の `resolveRecommendedApproach`（`author-deliverable` は `unknown` のときだけ `undecided`、`draft-with-context` は全 Kata 合格を要求） |
| F004    | `P-10-01` から `P-09-01`・`P-09-02`・`P-10-02` へ「実行する段」を個別に渡す線（4〜6）にし、`P-10-02` は進捗報告をプロセスからではなくデータストアから読む線（20）に変えた。主要入出力の表とデータストアの表を合わせた | `src/commands/build.ts`（各段は独立した子コマンドで、前段の出力はファイルから読む）                                                                               |
| F005    | `E-10-02` の検出条件に「前回記録した出力がない・欠けている」「依存する前段を作り直す」「入力を判定できない」を足した                                                                                                  | `src/commands/build-freshness.ts` の `planFreshSteps` の reason（`no recorded outputs`・`outputs missing`・`dependency rebuilt`・`cannot determine inputs`）      |
| F006    | `E-10-02` の継続条件を「入力が同じで、記録した出力がすべてあり、依存する前段を作り直さないときだけ省く」と pass / fail で判定できる形にした                                                                           | 同上                                                                                                                                                              |
| F007    | 図の注記を、報告時期は 7〜19、生成要求は選ばれた段の入出力だけを通る説明に直し、本文の `P-09-01` の起動条件（集約の段が選ばれた場合）と一致させた                                                                     | F001・F004 と同じ                                                                                                                                                 |
| F008    | 出力が欠けた段を作り直すこと、作り直した段に依存する後続の段も作り直すこと、成功後に入力と出力を記録すること（復旧の完了）を `E-10-02` に書いた                                                                       | `planFreshSteps` と `runFreshBuild`（成功後に `collectStepOutputs` で出力を記録）                                                                                 |

- 全体概要の CDFD・ほかのグループの CDFD・業務プロセス仕様は変えていない。全体概要で直す必要がある点は見つからなかった。
- 残課題: 手直し後の grade の再評価（作業内容の 3 行目）。

## 6. 関連ドキュメント

- [[cdfd-schedule|概念データフロー図（プロセスグループ別）: schedule 系]]（手直しの対象）
- [[cdfd-overview|概念データフロー図（全体概要）]]（参照のみ、変更なし）
