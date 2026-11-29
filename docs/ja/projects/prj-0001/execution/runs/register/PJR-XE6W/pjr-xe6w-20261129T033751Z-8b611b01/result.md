---
specdojo:
  id: prj-0001:xer-pjr-xe6w-20261129t033751z-8b611b01
  type: exec-result
  task_id: PJR-XE6W
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XE6W/pjr-xe6w-20261129T033751Z-8b611b01/plan.md
  started_at: "2026-11-29T03:37:59.811Z"
  completed_at: "2026-11-29T04:01:24.371Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 対象の 11 本を今の CLI（`--help` と隠しコマンド）、`src/` のコード、prj-0001 の routines・jobs・devcontainer と照らした。直す点（約 45 件）、ガイドどうしの食い違いと重複、修正の todo に分ける案（6 件）、判断した点、「CHANGELOG に書く事項: なし」を個票の対応結果に書いた。ガイドとほかの文書は変えていない。変更したのは個票 pjr-xe6w-guides-audit-exec.md だけ。最初のヘルプ書き出しのスクリプトは無限にたどったため、裏で動く時間の上限で止められた。書き直した dump-help2.mjs で取り直したので結果に影響はない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判断: `--help` に Internal compatibility entry と出る隠しコマンド（`register build`・`dashboard build`）は今の入口ではないため直す点に数えた。互換と出ない隠しコマンド（`exec trial`・`exec slots`・`exec scheduler`・`agent`）は数えなかった。
- 判断: 番号のない見出しと番号の重複（plan-result-lifecycle-guide、routine-operation-guide）は古い記述ではないが、同じ todo で直せるため表に入れた。
- 判断: 2026-09 時点の件数などの計測値は根拠として残す意図もありうるため、直し方を「削るか注記する」の 2 案で書いた。
- 未確認: 段落ごとの細かい振る舞い（ロックの待ち方、計測項目、統合の競合の解き方など）はコードと全件を照らしていない。`grade apply` が今も大きさの指標を測る入口かも未確認（review-guide 表 No 3）。
- ガイドの外の気づき: docs/ja/specdojo/samples/job-sequence.yaml の register 段の `succeeded: [review, closed]` の `closed` は、登録簿の項目の状態にない値に見える。sample を直すかは別の項目で判断する。
- prj-0001 の routine 定義はすべて `enabled: false` で、routine-operation-guide の「毎日1時・5時」などの記述と合わない。無効にしてある意図は未確認。
- 次のアクション: orchestrator が個票の「修正の todo に分ける案」から修正の todo を起票し、indie に見せる（作業内容 No 4 は open のまま）。
- CLI は npx specdojo が解決する CLI（0.10.0、main checkout の dist）の `--help` で確かめた。作業用のスクリプトと出力は tmp/xe6w/ に置いた（commit 対象外）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
