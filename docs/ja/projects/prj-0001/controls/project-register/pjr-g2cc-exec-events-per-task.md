---
specdojo:
  id: prj-0001:pjr-g2cc-exec-events-per-task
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
  registered_at: "2026-12-06T11:53:14Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T14:10:40Z"
  conclusion: exec の event を exec/events/`<タスク ID>`/`<UTC>-<乱数>.json` に置き、by と type を名前から外し、昔の置き場も読めるようにし、移す道具 exec move-events を作った。2 回目で、専用ブランチを有効にした project では専用ブランチの worktree で移して stage するようにし、案内を直し、入口（PJR-0E58）の deferred の手順と両立させた。prj-0001 の 4,001 件は専用ブランチで移した（8eec8fbdfc）
  derived_from:
    - PJR-HXZ9
    - PJR-S3PZ
---

# PJR-G2CC exec の event を events/`<タスク ID>`/`<UTC>-<乱数>.json` に置き、昔の event を移す道具を作る

## 1. 概要

exec の event を実行記録と同じ規則（項目 ID のディレクトリの下に時刻と乱数）で置き、by と type を名前から外して長さの問題をなくし、昔の 4,001 件を移す道具を作る

## 2. 入力

- specdojo-specdojo を履歴なしで作るため、名前を変える commit を新しいリポジトリに残さないよう、移す前に記録の置き場と名前をそろえる（2026-12-06、利用者）
- event の名前から by と type を外し、タスク ID はディレクトリにする（2026-12-06、利用者）

## 3. 完了条件

- 新しく書く exec の event を `<execution_path>/exec/events/<タスク ID>/<UTC>-<乱数 8 桁>[-<連番>].json` に置く。`by` と `type` はファイルの中身だけに持つ。実行記録の `runs/<出どころ>/<項目 ID>/<UTC>-<乱数>/` と同じ規則（項目 ID のディレクトリの下に時刻と乱数）にする。
- 読む処理・タスクの状態の組み立て・並び順・`exec validate --records-only`（PJR-FDSH の名前の検査を含む）・専用ブランチ（`sync/exec-events`）の記帳・commit の範囲が、新しい置き場で通ることをテストで確かめる。昔の置き場（`exec/events/` の直下、`<UTC>_<by>_<task>_<type>_<乱数>.json`）の event も読めることをテストで確かめる。
- 昔の置き場の event を新しい置き場へ移す道具を作る（`--dry-run` で移す元と先を示し、本番で移して stage する。commit はしない）。移した後もタスクの状態と並び順が変わらないことを、移す前後の `exec status` 相当の比べでテストで確かめる。昔の 4 桁の乱数の名前もそのまま移せる。
- prj-0001 の記録を実際に移すのは、統合の後にオーケストレーターが元の作業ツリーで行う。executor は worktree の中で記録を移さない。
- 記録のイベントの版と移行ガイドと plan-result のガイドの名前の規則に、新しい置き場と event をタスクごとに探す方法を書く。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。CHANGELOG に書く事項を個票の対応結果に書く。

- 2 回目（2026-12-06）: exec-events の専用ブランチ（`sync` か `register_sync`）を有効にした project では、統合ブランチで event を移すと `register-branch-guard` が commit を止める。`exec move-events` は、専用ブランチを有効にした project では専用ブランチの worktree で移して stage する（または移す先を案内する）ようにし、案内の文言（「統合ブランチで commit して」）を直す。専用ブランチの worktree で移して commit・`register branch-push`・`register branch-merge` で取り込む流れが通ることを統合テストで確かめる。prj-0001 ではオーケストレーターがこの流れで移した（8eec8fbdfc）。
- 2 回目の補足（2026-12-06）: PJR-0E58 の 2 回目で、1 つの入口（`migrate-records.js`）が専用ブランチを有効にした project では統合ブランチの `events` 段を移さず `deferred` に手順を示すようにした（`tests/src/migrations/migrate-records.integration.test.ts` の「with an exec-events sync branch」）。`exec move-events` の直しは、このテストと両立させる。ガイド（plan-result・記録のイベントの版と移行ガイド）の手順は、`exec move-events` の道と入口の道を 1 つの手順にまとめる。

## 4. 作業内容

| No  | 作業                                                                                              | 担当               | 状態 | メモ                                                                                           |
| --- | ------------------------------------------------------------------------------------------------- | ------------------ | ---- | ---------------------------------------------------------------------------------------------- |
| 1   | 新しい event を `exec/events/<タスク ID>/<UTC>-<乱数 8 桁>[-<連番>].json` に書く                  | DEV                | done | `src/exec/event-paths.ts`・`src/exec/events.ts`                                                |
| 2   | 読む処理・並び順・`exec validate --records-only`・パス長・`exec watch` を両方の置き場に対応させる | DEV                | done | 同じ秒の並びは昔の名前に読み替えて比べる                                                       |
| 3   | 昔の event を移す `exec move-events` を作る                                                       | DEV                | done | `src/exec/move-events.ts`。`--dry-run` で元と先を示し、本番で移して stage する                 |
| 4   | テストを足し、昔の置き場に依存したテストを直す                                                    | DEV                | done | 移す前後の比べは prj-0001 の 4,001 件の写しでも確かめた                                        |
| 5   | 記録のイベントの版と移行ガイド・plan/result ライフサイクルガイドほかに書く                        | DEV                | done | 新しい置き場、タスクごとの探し方、移す手順                                                     |
| 6   | prj-0001 の記録を実際に移す                                                                       | オーケストレーター | done | オーケストレーターが専用ブランチの worktree で移した（8eec8fbdfc）。executor は移していない    |
| 7   | 2 回目: 専用ブランチを有効にした project では `exec move-events` が専用ブランチの worktree で移す | DEV                | done | `src/exec/move-events.ts`。worktree が無いときは作るコマンドを示して止まる                     |
| 8   | 2 回目: 記録の移行の入口の `events` 段は専用ブランチを有効にした project では移さず案内する       | DEV                | done | PJR-0E58 の 2 回目で入った `src/migrations/migrate-records.ts` のまま。本 run では変えていない |
| 9   | 2 回目: worktree で移して commit・`branch-push`・`branch-merge` で取り込む流れの統合テストと文書  | DEV                | done | `tests/src/exec/move-events-sync.integration.test.ts`、ガイド 2 本とコマンドリファレンス       |

## 5. 対応結果

実施内容:

- 新しく書く exec の event は `<execution_path>/exec/events/<タスク ID>/<UTC>-<乱数 8 桁>[-<連番>].json` に置く。`by` と `type` は中身だけに持つ。タスク ID のディレクトリ名は昔の名前と同じ slug（空白を `-`、`A-Za-z0-9._-` 以外を `_`、80 文字まで）。
- 読む処理は昔の置き場（`exec/events/` の直下の `<UTC>_<by>_<task>_<type>_<乱数>.json`）とタスクのディレクトリの両方を読む。同じ秒・同じ種別の順の event は、タスクのディレクトリのものを昔の名前へ読み替えて比べるため、移す前後で並び順と状態が変わらない。
- `exec validate --records-only`（作業ツリーと `--commit`）は、タスクのディレクトリと `ts` に合う名前（乱数 8 桁または 4 桁）と、直下の昔の名前の両方を通す。それ以外（別のタスクのディレクトリ、昔の名前をディレクトリに置く、新しい名前を直下に置く、深い階層）は `[event-filename]`。
- パス長の過去の記録の判定は新しい名前（`<UTC>-`）も読む。`exec watch` は events を下のディレクトリまで見る。専用ブランチの記帳・記帳の commit の範囲・checkpoint の除外はパスの接頭辞で判定しているため、変更なしで新しい置き場を扱えることをテストで確かめた。
- `specdojo exec move-events [--project <id>] [--dry-run]` を足した。直下の昔の名前の event を移し、移した元（追跡済みのもの）と先を stage する。commit はしない。昔の名前の規則に合わないファイルと移す先が既にあるものは移さず、理由を出す。専用ブランチが有効な project では、統合ブランチで移した commit を `register branch-refresh --sync exec-events` で取り込む旨を出す。

テスト:

- 単体: `tests/src/exec/events.test.ts`（新しい置き場への書き込み、両方の置き場の混在読み）、`tests/src/exec/event-records.test.ts`（新しい置き場の名前の検査、prj-0001 の読み替えの列挙を昔の名前で照合）、`tests/src/exec/validate-records.test.ts`（`--records-only` が新しい置き場を通す）、`tests/src/exec/move-events.test.ts`（移す元と先、4 桁の乱数、移さない理由、移す前後の並び順とタスクの状態の一致、prj-0001 の 4,001 件の写しで全件を移して一致）。
- 統合: `tests/src/exec/move-events.integration.test.ts`（`--dry-run` は何も変えない、本番は改名を stage して commit しない、2 回目は 0 件）、`tests/src/register/sync-branches.integration.test.ts`・`tests/src/register/register-branch.integration.test.ts`（`sync/exec-events` に新しい置き場で記帳）、`tests/src/exec/trailing-records.integration.test.ts`（記帳の commit の範囲）、`tests/src/exec/validate-records-commit.integration.test.ts`（commit の tree の検査）。
- 昔の置き場を `readdirSync` で直接読んでいたテスト（reopen・release・watch-scan・pipeline の e2e・`tools/e2e/exec-run-e2e.ts`）を、`readEventFilesFromDirectory` で中身から探す形へ直した。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。

CHANGELOG に書く事項:

- 変更: exec の event を `exec/events/<タスク ID>/<UTC>-<乱数>.json` に書くようにした。`by` と `type` はファイル名から外し、中身だけに持つ。昔の置き場の event もそのまま読む（PJR-G2CC）。
- 追加: `specdojo exec move-events` で昔の置き場の event をタスクのディレクトリへ移せる（`--dry-run` で元と先を示す。stage まで行い commit はしない）。
- 移行の注意: この版より前の CLI はタスクのディレクトリの event を読めるが（下のディレクトリまで読む）、`exec validate --records-only` の名前の検査で `[event-filename]` になる。同じ project を扱う全員の CLI を揃えてから使う。exec-events の専用ブランチ（`sync`・`register_sync`）が有効な project では、`exec move-events` が専用ブランチの worktree で移して stage する。その worktree で commit し、`register branch-push --sync exec-events` で送り、統合ブランチで `register branch-merge` を流して取り込む。記録の移行の入口の `events` 段は、この場合は移さずに `exec move-events` を案内する。

2 回目（2026-12-06）:

- `exec move-events` は、exec-events の専用ブランチ（`sync`・`register_sync`）を有効にした project では、統合ブランチから流しても専用ブランチを checkout した worktree（`registerBranchWorktree`）で移して stage する。専用ブランチ自身の上で流したときはその場で移す。worktree が無いときは何も移さず、作る `specdojo register branch-push --project <id> --sync exec-events` を示して終了コード 1 で止まる。rebase が止まった worktree でも止まる。
- 案内の文言を「その worktree で commit し、`register branch-push --sync exec-events` で送り、統合ブランチで `register branch-merge` で取り込む」に直した（昔の「統合ブランチで commit・push して `branch-refresh`」をやめた）。
- 記録の移行の入口（`migrate-records.js`）の `events` 段は、PJR-0E58 の 2 回目で入った形（専用ブランチを有効にした project では統合ブランチで移さず、`deferred` に手順を示す）のまま変えていない。`exec move-events` の直しはこれと両立させた。
- 2 回目の最初の run（20261206T133254Z-a22cac2c）は統合で `plan-result-lifecycle-guide.md` が PJR-0E58 の変更と衝突して取り込まれなかったため、今の develop の上でやり直した。
- テスト: `tests/src/exec/move-events-sync.integration.test.ts`（worktree が無いときは止まって何も変えない、統合ブランチから流すと専用ブランチの worktree に改名が stage され統合ブランチは変わらない、`register branch-guard --staged` が通る、commit・`branch-push`・`branch-merge` で統合ブランチに新しい置き場が入り event が読める、`branch-guard --range` が通る、もう一度 `--dry-run` で 0 件）、`tests/src/migrations/migrate-records.integration.test.ts`（PJR-0E58 のテスト。変更せず通ることを確かめた）、`tests/src/exec/move-events.test.ts`（案内の文言）。専用ブランチの上で流したときにその場で移すことも確かめる。対象の 4 ファイルは手元で通した。全件は親の検証で確かめる。
- 文書: [[specdojo:record-event-versioning-guide|記録のイベントの版と移行ガイド]] の「昔の置き場から移す」、[[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]] の「専用ブランチを有効にした project」（入口の手順の中に `exec move-events` の道を足し、1 つの手順にした）、[[specdojo:command-reference|CLIコマンドリファレンス]] の `exec move-events`。
- `exec move-events` は、専用ブランチの設定が解決できない（remote が無いなど）ときに、統合ブランチで移さずに止まるようにした（以前は案内を出さずに統合ブランチで移していた）。

申し送り:

- prj-0001 の記録は、オーケストレーターが専用ブランチの worktree で移した（8eec8fbdfc）。下の手順は 1 回目に書いたもので、統合ブランチで移す部分は 2 回目の流れ（専用ブランチの worktree で移して `branch-push`・`branch-merge`）に置き換わった。
- prj-0001 の記録を移す手順（オーケストレーター、統合の後に元の作業ツリーで）: `npx specdojo exec move-events --project prj-0001 --dry-run` で 4,001 件の元と先と skipped 0 を確かめ、本番で移して stage し、記録の commit にする。`npx specdojo exec validate --project prj-0001 --records-only` が通ること、もう一度 `--dry-run` で移す件数が 0 になることを確かめる。prj-0001 は `sync` が有効なため、develop を push した後に `register branch-refresh --sync exec-events` で専用ブランチへ取り込む。取り込むまでは専用ブランチ側の昔の置き場が読まれる（読めるので状態は変わらない）。
- _ASSUMPTION_: 記録のイベントの版と移行ガイドは「ファイル名や置き場の規則を変える場合は `v` を上げる」としていた。今回は中身の形を変えず、読み手が両方の置き場を読み、移す道具を用意するため、`v: 1` のまま置き場だけを変え、同ガイドの版を上げる変更の規則をそのように書き換えた。レビューで規則の変更を確かめる。
- 古い CLI は新しい置き場の event を読めるが、`exec validate --records-only` では `[event-filename]` になる。CI（Check execution record layout）と pre-push の検査は同じリポジトリの CLI で動くため影響しない。

## 6. 関連ドキュメント

- [[specdojo:record-event-versioning-guide|記録のイベントの版と移行ガイド]]: 新しい置き場とファイル名、タスクごとの探し方、`exec move-events` で移す手順、v1 の読み替えの表。
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]: 命名規則の「exec のイベント」。
- [[specdojo:exec-operation-guide|exec運用ガイド]]・[[specdojo:command-reference|CLIコマンドリファレンス]]・[[specdojo:schedule-operation-guide|Schedule運用ガイド]]・[[specdojo:docs-structure-guide|ドキュメント構成ガイド]]: 置き場の記述と `exec move-events` を更新した。
