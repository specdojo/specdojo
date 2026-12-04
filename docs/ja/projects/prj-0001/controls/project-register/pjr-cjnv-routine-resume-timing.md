---
specdojo:
  id: prj-0001:pjr-cjnv-routine-resume-timing
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: decided
  priority: medium
  owner: DEV
  registered_at: "2026-11-28T13:23:20Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-04T23:22:24Z"
  conclusion: dashboard-refresh・exec-watch-scan・nightly-integration-tests だけ再開し、night-approved-register と exec-cycle は止めたまま orchestrator night で代える
---

# PJR-CJNV 止めた routine をいつ、どれから再開するか

## 1. 確認事項

2026-11-28 に codex の週間上限が近いため止めた 5 つの routine（dashboard-refresh・exec-cycle・exec-watch-scan・night-approved-register・nightly-integration-tests）を、いつ、どれから、どの agent で再開するかを決める

## 2. 入力

- 2026-11-28 に indie の依頼で、有効だった 5 つの routine を enabled: false にした（feature/prj-0001/pause-routines を develop に取り込み）。再開は indie の指示による
- rtn-exec-cycle は `edit_by`・`review_by` が sol（codex）、見張りの診断は watch-diagnoser（codex terra）を使う。codex は 2026-12-01 1:00 JST まで使わない
- 担当 DEV・期限 2026-12-31 は indie の指示（2026-11-28）

## 3. 背景

codex の週間上限が近いため、2026-11-28 に有効だった 5 つの routine を止めた。2026-12-01 以降は codex（sol）をまた使っている。その間、夜の実行はオーケストレーターが `exec queue` や `orchestrator night` で手で組んで流してきた。

routine の出力の commit は PJR-VQZA・PJR-PZBP で決まっている。成果物を変えた job だけを review の後に統合先へ merge し、何も変えなかった job の記録は Git に残さない。再開するかどうかは commit の心配なしに決められる。

## 4. 回答候補

| 候補 | 内容                                                                                                                                                                                                                 | 利点                                                                           | 懸念                                                                                   |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| A    | LLM を使わないか軽い 3 つ（dashboard-refresh・exec-watch-scan・nightly-integration-tests）だけ再開し、night-approved-register と exec-cycle は止めたままにする。夜の項目の実行は `orchestrator night` で代わりに行う | 何が流れるかを人が決められる。統合テストと見張りで、回帰や止まりに朝に気づける | 夜の項目の実行は、人かオーケストレーターが起動する必要がある                           |
| B    | 3 段に分けて 5 つとも再開する                                                                                                                                                                                        | 夜の実行も自動になる                                                           | exec-cycle が schedule の Ready のタスクを意図せず流し、利用枠を大きく使うおそれがある |
| C    | 5 つとも今すぐ再開する                                                                                                                                                                                               | 手間が少ない                                                                   | B の懸念に加え、手で流す夜の実行と重なる                                               |
| D    | 止めたままにする                                                                                                                                                                                                     | 何も流れない                                                                   | 統合テストと見張りが動かず、気づくのが遅れる                                           |

## 5. 回答・結論

候補 A を採る。dashboard-refresh（毎時のまま）・exec-watch-scan・nightly-integration-tests の 3 つを今すぐ再開する。agent は今の定義のまま（dashboard と統合テストは LLM を使わず、見張りの診断は watch-diagnoser）。

night-approved-register と exec-cycle は止めたままにする。夜に項目を流すのは `orchestrator night`（人やオーケストレーターが起動する）で代わりに行う。

dashboard-refresh の作り直しは、routine の履歴 1,191 回で中央値 3 秒・最大 54 秒（2026-11-28 の直前は 22〜33 秒）で、ロックを取らず、Git の管理外の `generated/` にだけ書くため、run と取り合わない。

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

- 根拠: [[prj-0001:pjr-vqza-routine-commit-after-run|PJR-VQZA]]、[[prj-0001:pjr-pzbp-routine-state-outside-git|PJR-PZBP]]、[[specdojo:routine-operation-guide|routine 運用ガイド]]
- 関連: [[prj-0001:pjr-y7ff-nightly-mechanisms-roles|PJR-Y7FF]]
