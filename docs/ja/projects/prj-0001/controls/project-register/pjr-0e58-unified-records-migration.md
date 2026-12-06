---
specdojo:
  id: prj-0001:pjr-0e58-unified-records-migration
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
  registered_at: "2026-12-06T12:42:53Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T14:35:28Z"
  conclusion: 記録の移行を 1 つの入口 migrate-records.js（run-records → run-dirs → item-named-runs → events → record-layout → trial-records の 6 段）にまとめ、0.15.0 の移行のお知らせ records-migration-0-15 を作った。2 回目で専用ブランチを使う project の events 段を deferred にし、3 回目で evidence だけの組を missing に出すようにし、項目 ID をそのまま名前にした run を `<UTC>-<識別子>` へ移す段を足した。prj-0001 の 256 件を移した（b45b6ff7cc）
  derived_from:
    - PJR-G2CC
    - PJR-NKM7
    - PJR-4N8Z
    - PJR-XDAY
---

# PJR-0E58 版を上げたときの記録の移行を 1 つの入口にまとめ、0.15.0 の移行のお知らせを作る

## 1. 概要

記録の移行の道具 5 つを決まった順番で流す 1 つの入口を作り、お知らせの条件を足して 0.15.0 の移行のお知らせを作る

## 2. 入力

- 2026-12-06 の置き場の変更で移行の道具が 5 つになり、順番・入口の形・お知らせ・お知らせの条件が足りないと分かった（利用者の指摘）
- G の前に終える必要はない。v0.15.0 を出す前に終える（2026-12-06、利用者が承認）

## 3. 完了条件

- 版を上げたときの記録の移行の入口を 1 つ作る（例: `dist/migrations/migrate-records.js`）。次の段を決まった順番で流す: `migrate-run-records`（古い `exec/plans`・`results`・`evidence`）→ `exec shorten-run-dirs`（run のディレクトリ名と Job の配置）→ `exec move-events`（event をタスクのディレクトリへ）→ `migrate-record-layout`（Job の状態・reports・routines・stops・watch）→ `migrate-trial-records`（trials）。各段は何度流しても同じ結果になり、`--dry-run` は段ごとの移すもの・書き換えるもの・移せないもの（missing・skipped）をまとめて示す。本番は stage までで commit はしない。ある段が失敗したらそこで止まり、止まった段を示す。
- 0.10 の形（古い `exec/plans` など）と 0.14 の形（`JBR-` の Job の run、直下の event、`jobs/runs`、古い reports の名前、古い trials）の記録を持つ fixture で、1 回流すと `exec validate --records-only` が通り、2 回目の `--dry-run` が空になることをテストで確かめる。
- 移行のお知らせの条件（`notice.schema.yaml`）に、ディレクトリの直下にファイルがあるか、名前の形（glob など）に合うファイルがあるかを足す。0.15.0 の移行のお知らせを 1 件作り、当てはまる条件・1 つの入口での手順・確かめ方・同じ project を扱う全員の CLI の版をそろえる注意（PJR-G2CC）を書く。`run-records-relocation` はこのお知らせにまとめる。移し終えた project には当てはまらないことをテストで確かめる。
- 個々の道具を残すか 1 つの入口だけにするかを決め、理由を個票の対応結果に書く。plan-result のガイドと記録のイベントの版と移行ガイドの移行の節を、1 つの入口の手順にまとめる。
- prj-0001 で 1 つの入口を流して移すものが無いことを確かめるのは、統合の後にオーケストレーターが行う。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。CHANGELOG に書く事項を個票の対応結果に書く。

- 2 回目（2026-12-06）: exec-events の専用ブランチを有効にした project では、1 つの入口の `events` の段が統合ブランチの index に event の移動を stage すると、`register-branch-guard` が commit を止める。専用ブランチを有効にした project では、`events` の段を専用ブランチの worktree で行う（または段を分けて手順を示す）ようにし、案内の文言を直す。PJR-G2CC の 2 回目の直しと同じ扱いにそろえ、専用ブランチを有効にした fixture でテストする。
- 3 回目（2026-12-07、coderdojo-lessons-specdojo の 0.14.0 への移行の申し送り）:
  - plan も result も無く evidence（`integrate.log` など）だけがある組（例: `exec/evidence/PJR-BR5A/20261024T113909750Z-5a0bf557/`）を、`migrate-run-records`（と入口の `run-records` 段）が `missing` に出さずに移し、移した後の `exec validate --records-only` が plan・result・evidence の欠けで止まった。plan と result のどちらも無い evidence だけの組も `missing` に理由とともに出し、古い置き場に残す。移さないことと、2 回目の `--dry-run` で `moves` に出ないことをテストで確かめる。
  - run ID がタスク ID と同じ（時刻を持たない）昔の schedule の run が、`runs/schedule/<タスク ID>/<タスク ID>/` に移り、項目 ID を繰り返すディレクトリになる（申し送りで 7 件、prj-0001 にも 256 件ある）。run ID の規則（`<項目 ID>-<UTC>-<識別子>`）に合わせ、こうした run のディレクトリを `<UTC>-<識別子>`（時刻は result の `started_at` などの記録から、識別子は昔の名前から決まった形で作る）へ移す段を入口に足し、参照を書き換えて stage する。昔の名前でも読めることと、何度流しても同じ結果になることをテストで確かめる。prj-0001 の 256 件を移すのは、統合の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                                                                                   | 担当               | 状態 | メモ                                                                                                                              |
| --- | ---------------------------------------------------------------------------------------------------------------------- | ------------------ | ---- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 記録の移行の 1 つの入口 `src/migrations/migrate-records.ts`（`dist/migrations/migrate-records.js`）を作る              | DEV                | done | 5 段を決まった順番で流す。`--dry-run`・stage まで・失敗した段で止まる                                                             |
| 2   | `migrate-record-layout` が `JBR-` の Job の状態を先に移さないようにする                                                | DEV                | done | `skipped` に理由を出して残す。`run-dirs` 段が改名してから移す                                                                     |
| 3   | 0.10 と 0.14 の形の記録を持つ fixture で、1 回で移り 2 回目の `--dry-run` が空になることをテストする                   | DEV                | done | `tests/src/migrations/migrate-records.integration.test.ts`                                                                        |
| 4   | お知らせの条件に `dir_has_direct_files`・`files_match` を足し、0.15.0 のお知らせを作る                                 | DEV                | done | `records-migration-0-15`。`run-records-relocation` はまとめて消した                                                               |
| 5   | 個々の道具を残すかを決め、plan-result のガイド・記録のイベントの版と移行ガイド・CLI リファレンスなどを入口の手順にする | DEV                | done | 残す。理由は対応結果                                                                                                              |
| 6   | prj-0001 で入口を流し、移すものが無いことを確かめる                                                                    | オーケストレーター | open | 統合の後にオーケストレーターが行う（完了条件）。この worktree の prj-0001 にはまだ 0.14 の形の記録が残っている                    |
| 7   | `npm test` 相当（test-unit・test-integration・typecheck）を確かめる                                                    | DEV                | open | 親の検証で確かめる（完了条件）。executor は関係するテストだけを流して通った                                                       |
| 8   | 2 回目: exec-events の専用ブランチを有効にした project で `events` の段を専用ブランチの worktree で流すようにする      | DEV                | done | 統合ブランチでは `deferred` に手順を出す。専用ブランチを有効にした fixture で guard・`branch-push`・`branch-merge` まで通した     |
| 9   | 3 回目: plan も result も無い evidence だけの組を `missing` に出して古い置き場に残す                                   | DEV                | done | `missing: plan-and-result`。入口の fixture で移さないこと・検査が通ること・2 回目の `--dry-run` で `moves` に出ないことを確かめた |
| 10  | 3 回目: 項目 ID をそのまま名前にした run を `<UTC>-<識別子>` へ移す段 `item-named-runs` を入口に足す                   | DEV                | done | 昔の名前で読めること・2 回目の `--dry-run` が空であることをテストした。お知らせに条件を足した                                     |
| 11  | 3 回目: prj-0001 の 256 件の項目 ID をそのまま名前にした run を移す                                                    | オーケストレーター | open | 統合の後にオーケストレーターが行う（完了条件）                                                                                    |

## 5. 対応結果

- 1 つの入口 `node node_modules/specdojo/dist/migrations/migrate-records.js --project <id> [--dry-run]` を作った。段は `run-records`（`migrate-run-records`）→ `run-dirs`（`exec shorten-run-dirs`）→ `events`（`exec move-events`）→ `record-layout`（`migrate-record-layout`）→ `trial-records`（`migrate-trial-records`）。出力は JSON で、段ごとに `moves`・`updates`・`missing`・`skipped`・`notes` を示す。本番は各段を移して stage まで行い、commit はしない。段が失敗したら `failed`（段と理由）と標準エラー出力 `blocked: stage <段> failed: ...` を出し、終了コード 1 で止まる。
- `exec shorten-run-dirs` は作業ツリーの rename だけで stage しないため、入口では移す前に追跡していたファイルを控え、移した後にその移動と書き換えを stage するようにした（ignore されたログは移すだけ）。次の段が `git mv` と `ls-files` で正しい index を見るため。専用ブランチの project では、`.env` を読まないよう設定の JSON から exec のイベントの置き場を求めて書き換えから外す。
- `migrate-record-layout` は `jobs/runs/JBR-*.json` を `skipped` に出して残すようにした。先に移すと `run-dirs` 段の改名の前提（`jobs/runs/<JBR>.json`）が崩れるため。
- 判断: 個々の道具は残す。理由は、1 つの段だけを調べ直す・流し直すときに使えること、各道具に既存のテストと利用者向けの記述があり消す利点が小さいこと。ガイド・お知らせ・CLI リファレンスは、版を上げたときの移行を入口だけで案内し、個々の道具は段の詳しい扱いとして書いた。
- お知らせの条件に `dir_has_direct_files`（直下にファイルがある）と `files_match`（区切りごとの `*`・`?`・`[...]` と `**` の glob に合う普通のファイルがある。symlink は辿らない）を足した。0.15.0 のお知らせ `records-migration-0-15`（`versions.min: 0.15.0`）を作り、0.10 の形と 0.14 の形の条件・入口での手順・確かめ方・同じ project を扱う全員の CLI の版をそろえる注意（PJR-G2CC）を書いた。`run-records-relocation` はこのお知らせにまとめて消した。統合テストで、移す前は当てはまり、移し終えた後は当てはまらないことを確かめた。
- _ASSUMPTION_: register の項目 ID を繰り返す run の条件は `pjr-*Z-????????` と `pjr-*Z-????????-review` に絞った。`pjr-xxxx-<UTC>-<rand>-post-review` は `run-dirs` 段が移さずに残すため、`pjr-*` だけにすると移し終えた project にも当てはまり続ける（prj-0001 で確かめた）。
- _ASSUMPTION_: `--dry-run` は各段を今の作業ツリーで見積もる。前の段が移すと後の段の件数が変わるため、その段の `notes` に書き出す。前の段の結果を前提にした正確な見積もりは、作業ツリーの写しで流す必要があり、今回は入れていない。
- 変更した文書: plan-result のガイドの「既存記録の移行」を入口の手順と段の表にまとめ、段ごとの節を段の扱いに直した。記録のイベントの版と移行ガイドの「昔の置き場から移す」「移行の道具」「移行のお知らせ」を入口とお知らせの新しい条件に合わせた。CLI リファレンスのお知らせの条件と表、`exec shorten-run-dirs`・`exec move-events` の行、exec 運用ガイドの比較記録の移行を入口へ向けた。
- CHANGELOG に書く事項（0.15.0）:
  - 追加: 版を上げたときの記録の移行の入口 `dist/migrations/migrate-records.js` を追加した。5 つの移行の道具を決まった順番で流し、`--dry-run` で段ごとの移すもの・書き換えるもの・移せないものを示す。本番は stage まで行い commit しない。失敗した段で止まり、その段を示す（PJR-0E58）。
  - 追加: 移行のお知らせの条件に `dir_has_direct_files` と `files_match`（glob）を追加した（PJR-0E58）。
  - 追加: 0.15.0 の移行のお知らせ `records-migration-0-15` を追加し、`run-records-relocation` をまとめた（PJR-0E58）。
  - 変更: `migrate-record-layout.js` は `JBR-` の Job の状態を移さず `skipped` に出す（`exec shorten-run-dirs` が先に改名する）（PJR-0E58）。
  - 変更: exec-events の専用ブランチを有効にした project では、`migrate-records.js` は統合ブランチで `events` の段を移さず `deferred` に手順を示し、専用ブランチの worktree で流したときだけ `events` の段を移す（`register-branch-guard` に止められないため）（PJR-0E58）。
  - 移行の注意: 0.15.0 へ上げたら、同じ project を扱う全員の CLI を 0.15.0 以上にそろえてから `migrate-records.js` を流す。`notice:run-records-relocation` で起票済みの project にも新しいお知らせが出る。
- 2 回目（2026-12-06）: exec-events の専用ブランチ（`sync` か `register_sync`）を有効にした project では、入口が今のブランチで段を分けるようにした。統合ブランチでは `events` の段を移さず、移すものがあれば `deferred`（専用ブランチの名前と `steps`）に手順を出す。`moves` は残っている移動を示すため、その段は空にならない。専用ブランチの worktree で流すと `events` の段だけを移して stage し、ほかの段は `deferred` で統合ブランチを示す。手順は「統合ブランチで他の段を commit → 専用ブランチの worktree（無ければ `register branch-refresh --sync exec-events` で用意）で入口を流す → その worktree で commit して `register branch-push --sync exec-events` → 統合ブランチで `register branch-merge`」で、PJR-G2CC の 2 回目でオーケストレーターが prj-0001 で行った流れ（8eec8fbdfc）にそろえた。`deferred` の手順に出す入口のパスは流した入口の絶対パスにし、専用ブランチの worktree に `node_modules` が無くても統合ブランチの作業ツリーの入口で流せるようにした。
- 2 回目のテスト: `tests/src/migrations/migrate-records.integration.test.ts` に専用ブランチを有効にした fixture（bare の remote、`sync/register`・`sync/exec-events`）を足した。統合ブランチの `--dry-run` で `events` の段だけが `deferred` になること、本番の後に event が stage されず `checkRegisterGuard`（staged）が違反なしで commit できること、専用ブランチの worktree で `events` の段だけが動き stage が `exec/events/` の中だけであること、commit・`pushSyncBranchesForProject`（`branch-push`）・`mergeRegisterBranch`（`branch-merge`）の後に `exec validate --records-only` 相当が通り、お知らせが当てはまらず、2 回目の `--dry-run` が空で `deferred` も無いことを確かめた。
- 2 回目の案内の文言: 入口の `events` の段の note（「統合ブランチで commit・push して `branch-refresh` で取り込む」）を消し、`deferred` の手順に置き換えた。お知らせ `records-migration-0-15` の手順・確かめ方、plan-result のガイドの「専用ブランチを有効にした project」、記録のイベントの版と移行ガイドの「昔の置き場から移す」、CLI リファレンスのお知らせの表を同じ流れに直した。
- _ASSUMPTION_: `exec move-events` を単独で流したときの案内（`src/exec/move-events.ts` の note）は PJR-G2CC の 2 回目の範囲として、この項目では変えていない。G2CC の 2 回目の直しが入ったら、入口の `deferred` の手順と文言が食い違わないかを確かめる。
- 3 回目（evidence だけの組）: `migrate-run-records`（入口の `run-records` 段）は、どのそろった plan・result の組にも結び付かない evidence の組を移さず、`missing`（`missing: plan-and-result`、`files` と理由 `Missing plan and result (evidence only); ...`）に出して古い置き場に残すようにした。同じ組の古い checkpoint の evidence は、これまでどおり別の run として移す（移した先で `exec validate --records-only` の「同じ項目のそろった組がある」例外に当たるため）。入口の統合テストに `exec/evidence/PJR-BR5A/20261024T113909750Z-5a0bf557/integrate.log` だけの組を足し、移さないこと・移した後の配置検査が通ること・2 回目の `--dry-run` で全段の `moves` が空で `missing` に同じ組が出ることを確かめた。`migrate-run-records` の統合テストの evidence だけの run の期待も `missing` に直した。
- 3 回目（項目 ID をそのまま名前にした run）: 入口に `item-named-runs` 段（`src/migrations/migrate-item-named-runs.ts`）を `run-dirs` の後・`events` の前に足し、段は 6 つになった。`runs/<register か schedule>/<項目 ID>/<項目 ID>/` を `<UTC>-<識別子>` へ作業ツリーで移し、`run-dirs` 段と同じく execution 配下の `runs/<出どころ>/<項目>/<run>` の参照を書き換えて、追跡していたファイルの移動と書き換えを stage する。時刻は `result.md` の `started_at`（無ければ `completed_at`）を秒の UTC に、識別子は昔の名前の SHA-256 の先頭 8 桁にした（`itemNamedRunDirectory`）。時刻が読めない run・移す先がある run・作業中の exec worktree の run は `skipped` に出して残す。専用ブランチの範囲（exec のイベント）は書き換えず `notes` に件数を出す。
- 昔の名前で読む: `resolveRunRecordRef` と `runRecordPaths`（`taskRecordPaths` でタスク ID を run ID にした読み出し）が、昔の `<項目 ID>/<項目 ID>/` が無く、昔の名前から作った識別子の `<UTC>-<識別子>` が 1 つだけあるときに移した先を返す。`isRunDirectoryOf` もこの対応を認める。統合テストで、移した後に昔のパスと `taskRecordPaths` が移した先を返すこと、結果の `plan_ref` が書き換わり stage されたこと、2 回目の `--dry-run` で全段が空になることを確かめた。
- お知らせ `records-migration-0-15` に `runs/schedule/*/[!0-9]*/*` と `runs/register/*/PJR-????/*` の条件を足した（移した後の run のディレクトリは数字で始まるため）。移し終えた fixture では当てはまらず、移していない項目 ID の名前の run を足すと当てはまることをテストした。prj-0001 の今の作業ツリーで、この 2 つの条件に当たるのは移す対象の 256 件と `run-dirs` 段が移す 1 件だけであることを確かめた。手順の段の順番と `missing` の説明も直した。
- 3 回目の文書: plan-result のガイドの段の表に `item-named-runs` を足し、節「項目 ID をそのまま名前にした run」を新しく置き、`missing` に evidence だけの組を足した。CLI リファレンスのお知らせの表の当てはまる条件を直した。
- _ASSUMPTION_: `item-named-runs` は `register` と `schedule` の出どころだけを対象にした。Job の run の名前は `run-dirs` 段（PJR-HXZ9）が扱う。`<項目 ID>-review` など項目 ID に接尾辞の付いた名前は prj-0001 に無いため対象にしていない。段だけを流す道具は作らず、入口だけで流す。
- CHANGELOG に書く事項（3 回目の追加）:
  - 変更: `migrate-run-records.js`（入口の `run-records` 段）は、plan も result も無い evidence だけの組を移さず、`missing`（`plan-and-result`）に出して古い置き場に残す（PJR-0E58）。
  - 追加: 入口 `migrate-records.js` に `item-named-runs` 段を足し、項目 ID をそのまま名前にした run（`runs/schedule/<タスク ID>/<タスク ID>/` など）を `<UTC>-<識別子>` へ移して参照を書き換え、stage する。昔の名前のパスは読むときに移した先へ読み替える（PJR-0E58）。
- 残課題: prj-0001 の 256 件の項目 ID をそのまま名前にした run を入口で移す（統合の後にオーケストレーター）。
- 残課題: prj-0001 で入口を流して移すものが無いことを確かめる（統合の後にオーケストレーター）。この worktree の prj-0001 には 0.14 の形の記録（直下の event・`jobs/runs`・`exec/stops` の直下・昔の名前の reports と routines の failures・`watch-events.jsonl`・古い trials）が残っており、お知らせが当てはまる。移す必要がある。`npm test` 相当は親の検証で確かめる。

## 6. 関連ドキュメント

- [[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]]: 「既存記録の移行」を 1 つの入口の手順にまとめた。
- [[specdojo:record-event-versioning-guide|記録のイベントの版と移行ガイド]]: 移行の道具とお知らせの節を入口とお知らせの新しい条件に合わせた。
- [[specdojo:command-reference|CLIコマンドリファレンス]]・[[specdojo:exec-operation-guide|exec運用ガイド]]: お知らせの条件と表、移行の道具の案内を更新した。
- 追跡元: PJR-G2CC・PJR-NKM7・PJR-4N8Z・PJR-XDAY。
