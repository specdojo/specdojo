---
specdojo:
  id: prj-0001:xer-pjr-gwqj-20261206t045301z-37113eb0
  type: exec-result
  task_id: PJR-GWQJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GWQJ/20261206T045301Z-37113eb0/plan.md
  started_at: "2026-12-06T04:53:07.238Z"
  completed_at: "2026-12-06T05:11:31.254Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- grade run が exec stop（--grade の新しい対象と --queue）と SIGINT・SIGTERM を受けると、新しい文書の評価を始めず、済んだ文書の分を取り込んでから終了コード 76 で止まり、同じ --run-id で再開できるようにした。2 回目の合図は直ちに終わる（取り込みの途中を除く）。テスト・コマンドリファレンス・exec 運用ガイド・個票の対応結果を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+2 / -0 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+21 / -8 行
- `src/exec/agent-plan.ts`: 変更、+3 / -0 行
- `src/exec/run/agent-timeout.ts`: 変更、+42 / -11 行
- `src/exec/run/agent.ts`: 変更、+6 / -2 行
- `src/exec/run/shared.ts`: 変更、+2 / -0 行
- `src/exec/stop-command.ts`: 変更、+20 / -9 行
- `src/exec/stop-request.ts`: 変更、+46 / -14 行
- `src/grade/run.ts`: 変更、+128 / -40 行
- `src/shared/agent-plan.ts`: 変更、+26 / -0 行
- `src/specdojo.ts`: 変更、+2 / -0 行
- `tests/src/exec/run/agent-timeout.test.ts`: 変更、+31 / -0 行
- `tests/src/exec/stop-request.test.ts`: 変更、+70 / -1 行
- `tests/src/grade/integration-message.test.ts`: 変更、+36 / -0 行
- `src/exec/grade-stop.ts`: 追加、+87 / -0 行
- `src/grade/interruption.ts`: 追加、+106 / -0 行
- `tests/src/grade/interruption.test.ts`: 追加、+71 / -0 行
- `tests/src/grade/run-stop.integration.test.ts`: 追加、+235 / -0 行

## 3. 申し送り

- 完了条件の統合テストの文面（2 本目の評価中に停止の要求を出すと 1 本目だけが取り込まれる）と、文書と文書の間で要求を確かめる完了条件が食い違う。`exec stop` の要求では評価中の文書を終えて取り込む動き（exec run と同じ）にし、テストは 3 文書で 1・2 本目が取り込まれ 3 本目が評価されないことを確かめた。1 本目だけが取り込まれる動きは SIGTERM のテストで確かめた。要求でも評価中の文書を捨てる動きにするかは review で判断してほしい（個票の対応結果の「完了条件のテストの読み替え（判断）」）。
- 単独の grade run を止める指定として `exec stop --grade &lt;run-id&gt;` を足した。project 全体と `--track` の指示は `exec run --auto`・`exec cycle` 向けのままで grade run を止めない（要求ファイルの共有と古い要求の削除による取り違えを避けるため。理由は個票の対応結果に記載）。
- CHANGELOG に書く事項（区分「追加」）: `grade run` が `exec stop --grade &lt;run-id&gt;`（予約の列の段では `exec stop --queue &lt;queue-id&gt;`）と SIGINT・SIGTERM を受けて区切りで止まるようにした。新しい文書の評価を始めず、済んだ文書の分を取り込んでから終了コード 76 で終わり、同じ `--run-id` で残りから再開できる。止まった理由と済んだ文書の数は、worktree では取り込みの commit に、in-place では `exec/stops/` に残る。2 回目の合図では直ちに終わる（PJR-GWQJ）。区分「変更」: `exec stop` の対象を 2 つ以上同時に指定したときのエラーを「Use only one of --track, --queue and --grade」に改めた（PJR-GWQJ）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
