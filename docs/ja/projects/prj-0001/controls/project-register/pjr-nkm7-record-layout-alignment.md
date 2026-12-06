---
specdojo:
  id: prj-0001:pjr-nkm7-record-layout-alignment
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-06T11:53:26Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T13:53:46Z"
  conclusion: Job の状態・reports・routines・stops・watch・queue の記録を実行記録と同じ規則にそろえ、移す道具 migrate-record-layout を作った。prj-0001 の記録を移し（875ff91720）、2 回目で試行ごとに記録が分かれた昔の Job の run を検査で通し、3 回目で朝報告を移すときに文書の id を変えないようにした（12 件の id は 89c3dbdad9 で戻した）。記録の置き場と名前の一覧をガイドに書いた
  derived_from:
    - PJR-HXZ9
    - PJR-S3PZ
---

# PJR-NKM7 Job の状態・reports・routines・stops・watch・queue の記録の置き場と名前をそろえる

## 1. 概要

Job の状態の JSON、reports の時刻、routines の failures、stops、watch の event、queue の ID を、実行記録と同じ規則にそろえ、昔の記録を移す道具を作る

## 2. 入力

- specdojo-specdojo を履歴なしで作るため、名前を変える commit を新しいリポジトリに残さないよう、移す前に記録の置き場と名前をそろえる（2026-12-06、利用者）
- 対象は 2026-12-06 の execution の置き場の棚卸しで見つかった 6 つ

## 3. 完了条件

- 次の記録の置き場と名前を、実行記録の規則（項目ごとのディレクトリの下に `<UTC>-<乱数>`、時刻は ISO 8601 の基本形式で秒まで）にそろえる。
  - Job の状態の JSON（`jobs/runs/<run ID>.json`）を、その run のディレクトリ（`runs/job/<job-id>/<UTC>-<ハッシュ>/`）の中へ入れる。
  - reports（`reports/<種類>/<種類>-<時刻>.md`）の時刻を `<UTC>`（例: `20261205T190032Z`）にそろえる。ミリ秒付きと日付だけの形をなくす。文書の id とファイル名の対応は保つ。
  - routines の failures（`routines/failures/<routine-id>/<UUID>.json`）を `<UTC>-<乱数>.json` にする。
  - stops（`exec/stops/<UTC>-<対象>.json`）を対象ごとのディレクトリの下の `<UTC>-<乱数>.json` にする。
  - watch の event（`watch/watch-events.jsonl` への追記）を、1 件ずつのファイル（`watch/events/<UTC>-<乱数>.json` など）にする。
  - queue の ID の付け方（例: `<YYYYMMDD>-<topic>`）を決め、`exec queue add` で検査または案内する。既存の queue の ID は変えない。
- それぞれ、新しく書く処理・読む処理（dashboard・watch・routine・job・exec status など）が新しい置き場で通り、昔の置き場の記録も読めることをテストで確かめる。
- それぞれ、昔の置き場の記録を新しい置き場へ移す道具を作る（`--dry-run` と本番、stage まで、commit はしない）。prj-0001 の記録を実際に移すのは、統合の後にオーケストレーターが元の作業ツリーで行う。executor は worktree の中で記録を移さない。
- 記録の置き場と名前の一覧（置き場・名前の形・中身・新旧の読み方）をガイドに書き、PJR-XFVY の「実行記録の置き場」の範囲とする。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。CHANGELOG に書く事項を個票の対応結果に書く。

- 2 回目（2026-12-06）: 試行ごとに記録のディレクトリが分かれていた昔の Job の run（prj-0001 の 9/8 の job-grade-kata の 2 件、`runs/job/job-grade-kata/20260908T132015Z-af81b6da6930/`・`20260908T133429Z-3af1683afadd/`）は、移した後に状態の JSON（`job-run.json`）だけのディレクトリになり、`exec validate --records-only` が plan・result・evidence の欠けとして止める。状態の JSON だけを持つ Job の run のディレクトリを、試行の記録が別のディレクトリにある昔の形として配置の検査で通す（または移行の道具が状態の JSON を最初の試行のディレクトリへ置く）。どちらにしたかと理由を対応結果に書き、prj-0001 の HEAD で `exec validate --records-only --commit HEAD` が通ることを確かめる（実行中の run の記録を除く）。

- 3 回目（2026-12-06）: `migrate-record-layout` は朝報告の名前をそろえるときに文書の id もファイル名の時刻に合わせて書き換え、BPS からの wikilink（`[[prj-0001:watch-scan-report-20261128]]` など）を切った。ファイル名を変えても文書の id は変えない運用（ドキュメント構成ガイド）に合わせ、朝報告を移すときは id を変えないようにする。ガイドの「記録の置き場と名前の一覧」の朝報告の行を「id は移す前の値を保つ」に直す。移した後も wikilink が解決することをテストで確かめる。prj-0001 の 12 件はオーケストレーターが id を戻した（89c3dbdad9）。新しく書く朝報告の id は今の決まりのままでよい。

## 4. 作業内容

| No  | 作業                                                               | 担当                  | 状態 | メモ                                                                                                                    |
| --- | ------------------------------------------------------------------ | --------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------- |
| 1   | Job の状態の JSON を run のディレクトリの `job-run.json` へ入れる  | DEV                   | done | `src/job/run-state.ts`。昔の `jobs/runs/` も読み、そこにある run は続きもそこへ書く                                     |
| 2   | reports の時刻を `<UTC>` にそろえる                                | DEV                   | done | night-orchestrator・nightly-integration-tests・trace-stale・watch-scan。文書 id も同じ時刻                              |
| 3   | routines の failures を `<UTC>-<乱数>.json` にする                 | DEV                   | done | `run_id` はファイル名と同じ                                                                                             |
| 4   | stops を `exec/stops/<対象>/<UTC>-<乱数>.json` にする              | DEV                   | done | `listStopRecords` が新旧の置き場を読む                                                                                  |
| 5   | watch の event を `watch/events/<UTC>-<乱数>[-<連番>].json` にする | DEV                   | done | `src/exec/watch-events.ts`。watch-scan・`exec watch`・停止と再開の記録が新旧を読む                                      |
| 6   | queue の ID の付け方を決め、`exec queue add` で案内する            | DEV                   | done | `<YYYYMMDD>-<topic>`。形に合わない ID は作ったうえで標準エラーで案内する。既存の ID は変えない                          |
| 7   | 昔の置き場の記録を移す道具を作る                                   | DEV                   | done | `src/migrations/migrate-record-layout.ts`（`--dry-run` と本番、stage まで、commit しない）                              |
| 8   | テストを足す・直す                                                 | DEV                   | done | unit と integration（移行の道具・watch・stops・Job・reports・queue）                                                    |
| 9   | ガイドに記録の置き場と名前の一覧と移し方を書く                     | DEV                   | done | plan-result ライフサイクルガイドの「記録の置き場と名前の一覧」「記録の置き場と名前の移行」ほか                          |
| 10  | prj-0001 の記録を新しい置き場へ移す                                | specdojo-orchestrator | open | executor は worktree の中で移さない。統合の後にオーケストレーターが元の作業ツリーで移す（対応結果の据え置き・申し送り） |
| 11  | `npm test` 相当（test-unit・test-integration・typecheck）を通す    | specdojo-orchestrator | open | 親の検証が流す。result の evidence で通ったことを確かめてから done にする                                               |
| 12  | 2 回目: 状態の JSON だけの昔の Job の run を配置の検査で通す       | DEV                   | done | `src/exec/validate-records.ts`・`src/exec/validate-records-commit.ts`。テストを足し、prj-0001 の HEAD で確かめた        |
| 13  | 3 回目: 朝報告を移すときに文書の id を変えない                     | DEV                   | done | `src/migrations/migrate-record-layout.ts`。ガイドの一覧の朝報告の行を直し、移した後も id で引けることをテストで確かめた |

## 5. 対応結果

実施内容:

- 名前の部品を `src/shared/record-names.ts` にまとめた（`<UTC>-<乱数 8 桁>`、秒までの UTC、朝報告の時刻、時間帯の日の始まりの UTC、上書きしない書き込み）。
- Job の状態の JSON を `runs/job/<Job の定義の ID>/<UTC>-<ハッシュ>/job-run.json` に書く。`deriveJobState`・run ID の再利用・no-op の破棄・worktree の Job が新旧両方の置き場を読む。昔の `jobs/runs/<run ID>.json` にある run は、続きを流しても同じファイルへ書く。`JobPaths.runsPath` は `runs/job/` を指し、昔の置き場は `legacyRunsPath` に分けた。
- reports の名前を `<種類>-<UTC>.md`（秒まで）にし、文書 id も同じ時刻の小文字にした。watch-scan の朝報告は 1 日 1 文書を書き直す形のまま、名前を登録簿の時間帯でのその日の始まりの UTC（例: `watch-scan-20261205T150000Z.md`）にした。
- routines の failures を `<routine-id>/<UTC>-<乱数>.json` にし、`run_id` をファイル名と同じにした。
- stops を `exec/stops/<対象>/<UTC>-<乱数>.json` にした。`listStopRecords` が新旧の置き場を読む。commit の範囲は `exec/stops/` の配下のままで通る。
- watch の event を `watch/events/<UTC>-<乱数>[-<連番>].json` に 1 件ずつ書く。連番は同じ秒の中で書いた順で、読むときは時刻・連番・乱数の順に並べる（同じ秒の 2 回の見張りでも順が入れ替わらない）。watch-scan・`exec watch`・見張りの停止と再開は、昔の `watch-events.jsonl` の行を前の記録として読む。`exec watch` は待ち始めたときのファイルと昔の記録の終わりを覚え、その後の event だけを返す。`WatchScanOutcome.logPath` は `eventsPath`（`watch/events/`）にした。
- queue の ID の付け方を `<YYYYMMDD>-<topic>` に決めた。`exec queue add` は形に合わない ID でも列を作り、日付を頭に付けた ID を標準エラーで案内する。既存の ID と `run`・`status`・`cancel` は変えない（拒否にしなかったのは、オーケストレーターの手順と既存の列の ID を壊さないため）。
- 移行の道具 `dist/migrations/migrate-record-layout.js` を足した。`--dry-run` で `moves`・`splits`・`skipped` を示し、本番で追跡済みは `git mv`、追跡していないものは rename で移して stage する。`watch-events.jsonl` は 1 件ずつのファイルに分けて元を `git rm` する。乱数は移す元のパスのハッシュから決め、`--dry-run` と本番で同じ名前になる。2 回目は移すものが 0 件になる。ログ・evidence・個票の本文に残る昔のパスと文書 id は書き換えない（PJR-HXZ9 と同じ扱い。wikilink で引いている箇所は無い）。
- prj-0001 で `--dry-run` だけを流した（記録は動かしていない）。移すのは Job の状態 124 件、朝報告 12 件、routine の失敗 1 件、止めた記録 2 件、`watch-events.jsonl` から 306 件、`skipped` は 0 件。移し先の最長のパスは 117 文字。
- テスト: `tests/src/shared/record-names.test.ts`・`tests/src/migrations/migrate-record-layout.integration.test.ts` を足し、移す前後で Job の状態・止めた記録・見張りの event の読み取り結果が同じことを確かめる。watch・stops・Job・reports・queue・routine の既存のテストを新しい置き場に合わせ、昔の置き場も読めることを確かめるテストを足した。

2 回目（2026-12-06）:

- 状態の JSON（`job-run.json`）だけを持つ Job の run のディレクトリを、試行の記録が別のディレクトリにある昔の形として配置の検査で通すことにした。条件は、`runs/job/` 配下で `plan.md`・`result.md`・`pipeline-state.json`・`evidence.json` がどれもなく、`job-run.json` の `plan_ref`・`result_ref`・`attempts[].result_ref` のいずれかが同じ Job の別 run のディレクトリにある既存のファイルを指すこと。参照のない・参照先のない・自分を指す状態の JSON は、これまでどおり欠けとして止める。
- 移行の道具で状態の JSON を最初の試行のディレクトリへ置く案は採らなかった。理由: 状態の JSON は run ID（`job-grade-kata-20260908T132015Z-af81b6da6930`）からディレクトリを引く（`jobRunStatePath`・`listJobRunIds`）ため、試行のディレクトリ（`20260908T132015662Z-aa7d0a4f` など）へ置くと run ID とディレクトリ名がずれ、続きの run・冪等キーの照合・`job` の一覧が読めなくなる。また prj-0001 は既に移した後で、置き場を変えると移し直しが要る。
- `exec validate --records-only --commit` は commit の tree を書き出して検査するため、`job-run.json` の中身も書き出すようにした（これまでは `result.md` と `pipeline-state.json` だけ）。
- テスト: `tests/src/exec/validate-records.test.ts` に、参照のある 2 件（`plan_ref`・`result_ref` と `attempts[].result_ref`）を通し、参照なし・参照先なし・自分を指す 3 件を止める例と、`job` 以外の出どころでは通さない例を足した。`tests/src/exec/validate-records-commit.integration.test.ts` に、commit の tree の状態の JSON で判定し作業ツリーを読まない例を足した。2 ファイルは worktree で通った。
- prj-0001 の HEAD で `exec validate --project prj-0001 --records-only --commit HEAD` を流し、9/8 の 2 件（`20260908T132015Z-af81b6da6930`・`20260908T133429Z-3af1683afadd`）は通った。残った欠けは実行中の本 run（`runs/register/PJR-NKM7/20261206T131808Z-d64c68ae/evidence.json`）だけで、完了条件の除外の範囲にあたる。
- 1 回目の作業内容・対応結果・関連ドキュメントは、統合の後の `exec(register): publish response` の commit（`9c4edf53c9`）で雛形に戻っていたため、1 回目の commit（`f728b22c04`）の内容を戻したうえで 2 回目を足した。

3 回目（2026-12-06）:

- `migrate-record-layout` が朝報告を移すときに文書の id を書き換える処理を外し、名前だけを変えるようにした。ファイル名を変えても文書の id は変えない運用（ドキュメント構成ガイド）に合わせ、BPS などからの wikilink が切れないようにするため。新しく書く朝報告の id は今の決まり（`<project>:<種類>-report-<UTC を小文字>`）のまま。
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]の「記録の置き場と名前の一覧」の朝報告の行を「移した記録の id は移す前の値を保つ」に、「記録の置き場と名前の移行」の朝報告の説明を同じ内容に直した。
- テスト: `tests/src/migrations/migrate-record-layout.integration.test.ts` の移した後の id の期待値を移す前の値に直し、移した後に文書の索引（`collectDocIndexEntries`）が移す前の id を移した先のファイルへ引くこと（wikilink が解決すること）を確かめる例を足した。worktree で通った。
- prj-0001 の 12 件はオーケストレーターが id を戻している（`89c3dbdad9`）ため、記録の書き換えはしていない。

CHANGELOG に書く事項:

- Changed: Job の状態の JSON を run のディレクトリの `job-run.json`（`runs/job/<Job の定義の ID>/<UTC>-<ハッシュ>/job-run.json`）に書くようにした。`job paths` の `runs:` は `runs/job/` を示し、昔の置き場を `legacy runs:` に出す。
- Changed: 朝報告（night-orchestrator・nightly-integration-tests・trace-stale・watch-scan）の名前と文書 id の時刻を `<UTC>`（秒まで）にそろえた。watch-scan の朝報告は `watch-scan-<その日の始まりの UTC>.md`。
- Changed: routine の失敗記録を `routines/failures/<routine-id>/<UTC>-<乱数>.json`、止めた記録を `exec/stops/<対象>/<UTC>-<乱数>.json` にした。
- Changed: 見張りの event を `watch/events/<UTC>-<乱数>[-<連番>].json` に 1 件ずつ書くようにした（`watch-events.jsonl` へは足さない）。
- Added: `exec queue add` が、`<YYYYMMDD>-<topic>` の形でない queue の ID に、日付を頭に付けた ID を案内する。
- Added: 移行の道具 `dist/migrations/migrate-record-layout.js`（`--dry-run` と本番、stage まで、commit しない）。朝報告は名前だけを変え、文書の id は移す前の値を保つ。
- Fixed: `exec validate --records-only` が、試行の記録が別のディレクトリにある昔の Job の run（状態の JSON だけのディレクトリ）を欠けとして止めないようにした。
- Compatibility: 昔の置き場の記録（`jobs/runs/`、ミリ秒付き・日付だけの朝報告、UUID の routine の失敗、`exec/stops/<UTC>-<対象>.json`、`watch-events.jsonl`、既存の queue の ID）は移さなくても読める。

据え置き・申し送り:

- prj-0001 の記録を移すこと（作業内容 No.10）は、本 task を統合した後にオーケストレーターが元の作業ツリーで行う。
  1. 見張り・自動実行・予約の列が止まっていることを確かめる。
  2. `npm run build` の後、`node dist/migrations/migrate-record-layout.js --project prj-0001 --dry-run` で件数（Job の状態 124、朝報告 12、routine の失敗 1、止めた記録 2、event 306 前後。統合までに増えた分を含む）と `skipped` が空であることを確かめる。
  3. `--dry-run` を外して流し、`specdojo exec validate --project prj-0001 --records-only` が通ることと、もう一度の `--dry-run` で `moves` と `splits` が空であることを確かめて commit する。
- 作業内容 No.11（`npm test` 相当）は、親の検証の `test:unit`・`test:integration`・`typecheck` の結果を result の evidence で確かめてから done にする。
- PJR-G2CC（exec の event の置き場）が同じ時期に plan-result ライフサイクルガイドを直している。統合で同じ章がぶつかった場合は、両方の記述を残してまとめる。
- ほかの project 向けの移行のお知らせ（`templates/notices/`）は足していない。昔の置き場は読めるため急がず、PJR-XFVY の「実行記録の置き場」の整理でまとめて決める。

## 6. 関連ドキュメント

- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]: 「記録の置き場と名前の一覧」と「記録の置き場と名前の移行」を足し、Job の状態の置き場の記述を直した。2 回目で、検査で止めない記録に試行の記録が別のディレクトリにある昔の Job の run を足した。3 回目で、朝報告を移しても id を保つことを一覧と移行の説明に書いた。PJR-XFVY の「実行記録の置き場」の範囲とする。
- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 見張りの event と watch-scan の朝報告の置き場を直した。
- [[specdojo:command-reference|CLIコマンドリファレンス]]: 止めた記録・`exec watch` の読む置き場・queue の ID の付け方を直した。
- [[specdojo:routine-operation-guide|routine運用ガイド]]: routine の失敗記録の名前を直した。
- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]]: `jobs/runs/` を配置の図から外した。
