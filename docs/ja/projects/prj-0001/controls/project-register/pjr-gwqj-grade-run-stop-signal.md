---
specdojo:
  id: prj-0001:pjr-gwqj-grade-run-stop-signal
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-06T04:38:37Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-06T06:27:20Z"
  conclusion: 実物の grade run（opus、3 本）で 1 本目の評価中に exec stop --grade を出し、1 本目を終えて取り込み（01c07a0796）、残り 2 本を示して終了コード 76 で止まり、worktree と停止の要求が片付くことを確かめた。2 本の試しでは評価中の最後の文書を終えて取り込むことを確かめた（980d747700）
  derived_from:
    - PJR-SG6X
---

# PJR-GWQJ grade run が中断の合図で済んだ文書を取り込んでから止まるようにする

## 1. 概要

grade run（worktree）が exec stop などの中断の合図を見ず、強制終了後は同じ --run-id の再実行が要る。合図を受けたら済んだ文書の分を取り込んでから止まるようにする

## 2. 入力

- SG6X の完了条件のうち、中断の合図で止まったときの取り込みが未実装のまま残った（2026-12-06、SG6X を close して別に起票すると利用者が判断）

## 3. 完了条件

- `grade run`（worktree・in-place の両方）が、文書と文書の間で `exec stop` の停止の要求（exec run と同じ stop-request の仕組み）を確かめる。要求があれば新しい文書の評価を始めず、済んだ文書の分を取り込んでから、exec run と同じ終了コード 76 で終わる。
- `exec queue` の段として流れている grade run は `exec stop --queue` で止まる。単独で流している grade run を止める指定（例: `exec stop --grade <run-id>`）を足すかどうかを決め、理由を個票の対応結果に書く。
- SIGINT・SIGTERM を受けたときも、走っている agent を止め、済んだ文書を取り込んでから終わる。取り込みの途中では止めない。2 回目の合図ではすぐに終わり、残りは同じ `--run-id` で再開する。
- 評価の途中だった文書は結果を残さず、再開のときに最初から評価する。
- 止まった理由と済んだ文書の数を、取り込みの commit のメッセージか停止の記録に残す。
- 統合テスト（実際の Git）で、2 本目の評価中に停止の要求を出すと 1 本目だけが取り込まれ、終了コードが 76 になり、本体の作業ツリーが clean のままであること、同じ run id で再開すると 2 本目が取り込まれること、SIGTERM でも同じに動くことを確かめる。agent は既存のテストの差し替えの形を使う。
- コマンドリファレンスの `grade run`・`exec stop` と、運用のガイドに書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                           | 担当 | 状態 | メモ                                                              |
| --- | ------------------------------------------------------------------------------ | ---- | ---- | ----------------------------------------------------------------- |
| 1   | `exec stop` に grade run の対象（`--grade <run-id>`）と grade run の目印を足す | DEV  | done | `src/exec/stop-request.ts`・`stop-command.ts`・`grade-stop.ts`    |
| 2   | `grade run` が文書と文書の間で停止の要求を読み、取り込んでから 76 で終わる     | DEV  | done | `src/grade/run.ts`・`src/grade/interruption.ts`                   |
| 3   | SIGINT・SIGTERM で agent を止め、2 回目は直ちに終わる（取り込みの途中は待つ）  | DEV  | done | agent の起動に AbortSignal を足した                               |
| 4   | 統合テストと単体テストを足す                                                   | DEV  | done | `tests/src/grade/run-stop.integration.test.ts` ほか               |
| 5   | コマンドリファレンスと exec 運用ガイドに書く                                   | DEV  | done | `grade`・`exec stop` の節と「走っている自動実行を区切りで止める」 |

## 5. 対応結果

### 5.1. 実施内容

- `grade run` は実行中、`exec/.locks/auto-runs/` に `command: grade` の目印（`grade_run_id`、予約の列の段なら `queue_id`）を置く。文書の評価を始める前に毎回、その run に届く停止の要求（`exec stop --grade <run-id>`、または段として流れている列への `exec stop --queue <queue-id>`）を読む。要求があれば新しい文書の評価を始めず（再開で完了済みの文書の commit は続ける）、済んだ文書の分を取り込んでから、`grade run stopped by ...` を出して終了コード 76（exec run と同じ）で終わる。worktree では従来の途中停止と同じく最後の 1 回の取り込みを行う。
- SIGINT・SIGTERM の 1 回目は、走っている agent の process group を SIGTERM（猶予の後 SIGKILL）で止め、その文書を `pending` のまま残して（結果も pipeline の失敗も記録しない）、済んだ文書を取り込んでから 76 で終わる。2 回目は直ちに 128＋番号（130・143）で終わり、残りは同じ `--run-id` で再開する。結果の反映と commit・worktree の取り込みは中断させない区間とし、その間の 2 回目は区間を終えてから終わる。
- agent の起動（`executeAgent`・`runAgentPlan`・`waitForAgentExit`）に AbortSignal を足した。AbortSignal を渡した agent は、時間の上限があるときと同じく自分の process group で起動し、端末の Ctrl-C は runner から group へ送る。止めた実行は `aborted` として返し、rate limit などの検出に掛けない。AbortSignal を渡さない exec run の agent の動きは変わらない。
- 止まった理由と済んだ文書の数は、worktree では取り込みの commit の本文（`Stopped by <理由>`・`Graded <n>, remaining <m>; rerun --run-id <run-id>`）に、in-place では `exec/stops/<日時>-grade-<run-id>.json`（`stopped_by: grade-run`・`graded_documents`・`remaining_documents`）に残す。予約の列への要求は、従来どおり列の runner が記録して要求を消す。review 前の grade（`--isolate-pipeline-state`）は task worktree の commit を runner が持つため記録を書かない。
- worktree で 2 回目の合図により取り込まずに終わった場合と、process が強制終了された場合は、SG6X と同じく worktree が残り、同じ `--run-id` の再実行で取り込む。

### 5.2. 単独の grade run を止める指定の判断

`exec stop --grade <run-id>` を足した。project 全体（`exec stop --msg`）と `--track` の指示は `exec run --auto`・`exec cycle` 向けのままとし、`grade run` は止めない。

- 理由 1: project 全体の指示を grade run にも効かせると、1 つの要求ファイルを auto run と grade run が共有する。先に抜けた側が要求を消すと、まだ抜けていない側は「取り消された」と読んで続けてしまう。
- 理由 2: auto run は開始前の古い project の要求を消す（`discardStaleStopRequests`）。grade run が同じ要求を扱うと、走っている auto run への指示を後から起動した grade run が消すおそれがある。
- 理由 3: grade run は project ごとに 1 本（grade の `run.lock`）で、run id で一意に指せるため、対象を取り違えない。

予約の列の段として流れている grade run は、既存の `exec stop --queue <queue-id>` で止まる（段は 76 で `pending` に戻り、同じ `exec queue run` で同じ run id から再開する）。

### 5.3. 完了条件のテストの読み替え（判断）

完了条件の統合テストは「2 本目の評価中に停止の要求を出すと 1 本目だけが取り込まれる」としている。一方で動きの完了条件は「文書と文書の間で停止の要求を確かめ、新しい文書の評価を始めない」で、exec run の `exec stop` も走っているタスクを終えてから止まる。このため停止の要求では走っている評価を終えて取り込む動きにした。テストは 3 文書で組み、2 本目の評価中に要求を出すと 1・2 本目だけが取り込まれ、3 本目は評価されないことを確かめた。「1 本目だけが取り込まれる」形は SIGTERM のテストで確かめた（2 本目の評価中に SIGTERM を受けると 1 本目だけが取り込まれる）。要求でも評価中の文書を捨てる動きにしたい場合は、別の項目での変更を検討する。

### 5.4. 検証

- `tests/src/grade/run-stop.integration.test.ts`（実際の Git、agent は既存テストと同じく `executePlan` の差し替え）
  - worktree で 2 本目の評価中に `exec stop --grade` を出すと、1・2 本目が 1 件の commit で取り込まれる。3 本目は評価されず、終了コードは 76。本体の作業ツリーは流している間も後も clean で、要求は消える。同じ run id で再開すると 3 本目が取り込まれる。
  - 予約の列の段（`SPECDOJO_EXEC_QUEUE_ID`）では `exec stop --queue` で 76 で止まり、列の要求は残る。project 全体の指示は grade run を止めない（`Nothing to stop`）。
  - in-place（`--commit`）では `exec/stops/` に `grade-run` の記録が残る。
  - worktree で 2 本目の評価中に SIGTERM を受けると、agent に中断が渡る。1 本目だけが取り込まれ、終了コードは 76 で、本体の作業ツリーは clean のまま。同じ run id で再開すると 2 本目が取り込まれ、signal の listener は元に戻る。
- 単体テスト: `GradeRunInterruption`（1 回目の中断、2 回目の 130・143、中断させない区間の後の終了、`dispose`）、`waitForAgentExit` の中断、`usesAgentProcessGroup`、`parseStopTarget` の `--grade`、grade の目印と要求の対象、取り込みのメッセージの停止の行。
- `npx tsc -b`・ESLint（変更したファイル）・上記の Vitest（単体と統合の該当ファイル）を executor で通した。`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` は親の検証で流す。

### 5.5. 残課題

- なし（5.3 の読み替えの妥当性は review で確かめる）。

### 5.6. CHANGELOG に書く事項

区分は「追加」。

- `grade run` が `exec stop --grade <run-id>`（予約の列の段では `exec stop --queue <queue-id>`）と SIGINT・SIGTERM を受けて区切りで止まるようにした。新しい文書の評価を始めず、済んだ文書の分を取り込んでから終了コード 76 で終わり、同じ `--run-id` で残りから再開できる。止まった理由と済んだ文書の数は、worktree では取り込みの commit に、in-place では `exec/stops/` に残る。2 回目の合図では直ちに終わる（PJR-GWQJ）。

区分「変更」に次の 1 行も書く。

- `exec stop` の対象を 2 つ以上同時に指定したときのエラーを「Use only one of --track, --queue and --grade」に改めた（PJR-GWQJ）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLI コマンドリファレンス]]（`grade` の `grade run` の中断、`exec stop --grade`）
- [[specdojo:exec-operation-guide|exec 運用ガイド]]（走っている自動実行を区切りで止める）
- [[prj-0001:pjr-sg6x-grade-commit-batch|PJR-SG6X]]（worktree の取り込みと途中停止の前提）
