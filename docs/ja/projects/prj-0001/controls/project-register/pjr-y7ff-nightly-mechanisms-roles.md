---
specdojo:
  id: prj-0001:pjr-y7ff-nightly-mechanisms-roles
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: decided
  priority: low
  owner: DEV
  registered_at: "2026-11-16T11:00:25Z"
  due_on: null
  completed_at: "2026-12-04T23:22:50Z"
  conclusion: "候補 B': 3 つとも残し、routine（いつ）・job（何を・記録と統合）・orchestrator night（承認済み項目の実行と朝報告）の層として決め、ガイドに書く"
  derived_from:
    - PJR-C5AF
  commit_type: docs
  commit_scope: routine
---

# PJR-Y7FF 夜間の仕組み（orchestrator night・routine・job）の役割をどう分けるか

## 1. 確認事項

夜間に項目を流す仕組みとして `orchestrator night`（人が承認した todo・issue を流して朝報告を書く）、`routine run`（定期の処理）、`job`（job の定義を流す）の 3 つがある。どれを正にし、ほかを残すか・まとめるか・内部用にするかを決める。

## 2. 入力

- PJR-C5AF で、夜間に項目を流す仕組みが orchestrator night・routine run・job の 3 つあり、役割が重なっていることが分かった。どれを正にし、ほかをどう整理するかを決める
- PJR-T2X5 の決定（2026-11-25）: v1.0 まで破壊的な変更をしない。CLI・設定・記録の形・型（kata の id と rulebook の必須の章）・生成物の場所を壊さず、消す・変えるときは先に非推奨にして少なくとも 1 つの minor の版のあいだ残す

## 3. 背景

0.8.0 までにコマンドを機能ごとに足してきた結果、22 系統・サブコマンド 92 個になった。利用者が覚える範囲と、実装・保守と不具合の面が広がっている（2026-11-16、利用者の指摘）。 コマンドの棚卸し（PJR-C5AF）で、夜間の仕組みが重なっていることが分かった。

## 4. 回答候補

| 候補 | 内容                                                                                                                                                                                                                      | 利点                                                                                                                              | 懸念                                                                                                                                          |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| A    | routine を正にし、orchestrator night と job は routine から呼ぶ部品にする                                                                                                                                                 | 定期の実行の入口が 1 つになる                                                                                                     | 手で `orchestrator night` を呼ぶ使い方を非推奨にする必要があり、PJR-T2X5 により少なくとも 1 つの minor の版のあいだ残すため、すぐには減らない |
| B    | 3 つとも残し、役割の違いをガイドで明確にする                                                                                                                                                                              | 互換性を壊さない                                                                                                                  | 重なりと保守の負担が残る                                                                                                                      |
| B'   | B を基に、3 つを層として決める。routine は「いつ流すか」、job は「何を流し、記録・commit・review・統合をどうするか」、orchestrator night は「承認済みの項目を流して朝報告を書く中身」とし、ガイドに層の図と使い分けを書く | 実装は今の形（`job-night-approved-register` が `orchestrator night` を呼ぶ）のままで、重なりの誤解を解ける。PJR-T2X5 にも反しない | ガイドの反映の todo が 1 件要る                                                                                                               |

## 5. 回答・結論

候補 B' を採る。3 つとも残し、役割を次の層として決める。

- routine: いつ流すか（cron・間隔・取りこぼしと重なりの扱い）。
- job: 何を流すか。記録・commit・review・統合を受け持つ。
- orchestrator night: 承認済みの todo・issue を流して朝報告を書く中身。job（`job-night-approved-register`）から呼ばれ、人やオーケストレーターが手で一晩流すときにも直接使う。

手で流すときは `orchestrator night` か `exec queue`、定期の実行は routine を使う。この層と使い分けを、routine の運用ガイドなど利用者向けのガイドに書く（反映は別の todo で行う）。PJR-CJNV の決定により、prj-0001 では night-approved-register の routine は止めたまま、夜の項目の実行は `orchestrator night` で行う。

## 6. 承認

| 項目     | 内容                                                         |
| -------- | ------------------------------------------------------------ |
| 回答者   | indie                                                        |
| 回答日   | 2026-12-05                                                   |
| 承認方式 | commit                                                       |
| 証跡     | この項目を decided にした登録簿の commit（`register close`） |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- [[prj-0001:pjr-c5af-command-inventory]]
