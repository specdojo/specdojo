---
specdojo:
  id: prj-0001:pjr-b0tv-empty-executor-run-success
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-04T12:45:05Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-04T15:51:16Z"
  conclusion: edit の executor が終了コード 0 でも、変更が 0 件で最後のメッセージも空なら waiting にし、理由を block_reason に書くようにした。executor と reporter の stderr を終了コードによらず記録に残す。単体テストと統合テストで確かめ、統合後の実際の run（ZPT3・AK5V・XQHG・53TK）が今までどおり成功で進むことを確かめた
  derived_from:
    - PJR-X0TD
---

# PJR-B0TV executor が何もせず出力も空で終わったのを成功とし、stderr を記録に残さない

## 1. 概要

edit の executor が何も変えず出力も空で終了コード 0 を返した実行を、runner が成功として review へ進めないようにし、executor と reporter の stderr を終了コードによらず実行の記録に残す。agy の headless 実行が権限の自動拒否で何もせず終わり、その理由が stderr にしか出ないまま捨てられたため。

## 2. 入力

- 2026-12-04、PJR-X0TD の 3 回目を agy の neon-executor で流すと、executor は 26 秒で終了コード 0 を返し、変更は 0 件、`final_message` と executor.log は空だった。runner は stage を succeeded とし、項目を review に進めた。reporter（hydrogen-reporter）は変更が無いことを正しく報告した
- オーケストレーターの再現: 同じ plan を agy に渡すと、stderr に「jetski: no output produced — a tool required the "command" permission that headless mode cannot prompt for, so it was auto-denied」と出た。run の executor.log にはこの stderr が残っていなかった
- 利用者の判断（2026-12-04）: 起票する。担当 DEV、期限 2026-12-17

## 3. 完了条件

- edit の executor が終了コード 0 で終わっても、変更が 0 件で最後のメッセージ（final_message）も空のときは、成功とせず waiting にし、理由（変更も出力も無い）を block_reason に書く。変更が 0 件でも、最後のメッセージで「変える必要が無かった」と報告した場合は、今までどおり reporter に渡す。
- executor と reporter の stderr を、終了コードによらず実行の記録（`executor.log` など）に残す。認証情報を含みうる行の扱いは、今の evidence の秘密情報の検査に合わせる。
- provider ごとの「出力が無い」ことを示す既知の stderr（agy の「no output produced」など）を、理由の文に含めて示す。
- 単体テストまたは統合テストで、変更 0 件・出力空の終了コード 0 が waiting になること、stderr が記録に残ることを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                         | 担当 | 状態 | メモ                                                                                   |
| --- | ---------------------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 終了コード 0 の executor の stderr を捨てずに返す                            | DEV  | done | `src/exec/run/agent.ts` の `executeAgent`                                              |
| 2   | 変更 0 件・`final_message` 空の edit 実行を waiting にする判定を加える       | DEV  | done | `emptyExecutorRunFailure`。register・schedule（worktree・in-place）の 3 経路に組み込む |
| 3   | 成功した reporter の stderr を記録に残す                                     | DEV  | done | `recordReporterStderrOutput`                                                           |
| 4   | 単体テスト・統合テストを追加する                                             | DEV  | done | 統合テストの fixture に `exec-silent` を追加                                           |
| 5   | exec 設定ガイドに挙動を追記する                                              | DEV  | done | [[specdojo:exec-config-guide\|exec設定ガイド]]                                         |
| 6   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証を通す | DEV  | done | 親の runner が実行する。executor では対象のテスト群と `src` の型検査を確認した         |

## 5. 対応結果

### 5.1. 実施内容

- 原因: `executeAgent` が終了コード 0 のとき stderr を空文字にして返していたため、`executor.log`（stdout と stderr を合わせて書く）に stderr が残らず、権限の拒否の検出にも stderr が渡っていなかった。成功時も stderr を返すよう直した。
- `src/exec/executor-outcome-checks.ts` に `emptyExecutorRunFailure` と `knownNoOutputLines` を追加した。edit の実行で、この試行の変更（`attempt_changes`、無ければ `changes`）が 0 件かつ `final_message` が空なら、`executor produced no changes and no output` で始まる理由を返す。agy の `no output produced` の行があれば理由に含め、無ければ `no known provider stderr` と書く。`final_message` があれば変更 0 件でも従来どおり reporter へ進む。
- register の pipeline（`agent-pipeline.ts`）、schedule の worktree 実行（`schedule-task.ts`）、in-place 実行（`in-place.ts`）で、この理由を evidence の `block_reason` と `completion_status: incomplete` に書き、executor を `blocked`（register は `waiting`）にする。
- reporter: `runReporterWithFormatRetry` が成功時も各回の出力を返すようにし、`recordReporterStderrOutput` で空でない stderr を `reporter-attempt-<n>.stderr.log` に保存して evidence の `log_refs` に加える。秘匿処理と大きさの上限は既存の `boundedLog`（`redactSensitiveText`）を使う。
- テスト: `tests/src/exec/executor-outcome-checks.test.ts`（判定の単体テスト）、`tests/src/exec/evidence.test.ts`（成功時の stderr の記録と秘匿処理）、`tests/src/exec/register-pipeline-e2e-repos.integration.test.ts`（`exec-silent` が waiting になり、`executor.log` に agy の stderr が残ること）。

### 5.2. 検証

- 対象の単体テスト（`tests/src/exec`・`tests/src/grade`、124 ファイル 2292 件）と、追加した統合テストを含む `register-pipeline-e2e-repos` の該当 4 件が通った。`src` の型検査（`tsc -p tsconfig.build.json --noEmit`）と変更ファイルの Prettier も通った。
- `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run test:integration` は親の runner の検証で確認する。

### 5.3. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `exec run` で、edit の executor が何も変えず最後のメッセージも空のまま終了コード 0 で終わった実行を成功とせず、項目を waiting にして理由（agy の「no output produced」など既知の stderr を含む）を `block_reason` に記録するようにした。executor と reporter の stderr は終了コードによらず実行の記録に残す。

### 5.4. 残課題

- `exec trial` の reporter 経路（`trial-commands.ts`）は成功時の reporter の stderr を記録しない。trial は試行用のため対象外とした。
- 既知の「出力が無い」stderr は agy の 1 件だけを登録した。ほかの provider の文言は観測した時点で `NO_OUTPUT_STDERR_PATTERNS` に足す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-x0td-restore-antigravity-provider]]（起票の元になった実行）
- [[prj-0001:pjr-qqrh-runner-false-success]]（executor の偽の成功を検出する既存の判定）
- [[specdojo:exec-config-guide|exec設定ガイド]]（runner の挙動の説明を更新）
