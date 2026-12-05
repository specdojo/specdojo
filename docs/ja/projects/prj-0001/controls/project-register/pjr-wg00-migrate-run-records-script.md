---
specdojo:
  id: prj-0001:pjr-wg00-migrate-run-records-script
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T11:00:09Z"
  due_on: "2026-12-17"
  block_reason: "parent validation failed: test-integration"
  derived_from:
    - PJR-FWBW
---

# PJR-WG00 古い置き場の実行記録を今の置き場へ移す移行のスクリプトを用意する

## 1. 概要

execution/exec/plans・results・evidence に残る古い置き場の実行記録を、今の置き場（execution/runs/）へ git mv する移行のスクリプトを dist/migrations/ に用意し、npm で入れた specdojo から流せるようにする。CLI のコマンドには足さない

## 2. 入力

- 利用者の判断（2026-12-05）: 古い置き場の実行記録は prj-0002 だけでなくほかの project にも残っているため、移す手段を用意する。specdojo のコマンドにせず、別のスクリプトにする。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-05）: prj-0002 には古い置き場の記録が 166 ファイル（plan 36・result 37・evidence 93）残り、prj-0001 は 0。検査（exec validate）は古い置き場を対象から外しているが、exec status・dashboard など普段の読み取りは新しい置き場しか見ないため、古い履歴が出ない
- 経緯: 0.8 系で exec migrate-records を足し（PJR-9BY9）、0.10.0 で移行用のコマンドとして消した（PJR-GV43、CHANGELOG は「代わるコマンドはなく、旧記録は git mv で移す」）。その後 PJR-ZXC8 で実行記録のパスを短くしたため、消した実装は今の置き場の規則と合わない
- 配り方: package.json の files には dist は入るが tools・scripts は入らない。dist/migrations/ に出せば package.json を変えずに配れる

## 3. 完了条件

- 古い置き場（`execution/exec/plans`・`execution/exec/results`・`execution/exec/evidence`）の実行記録を、今の置き場の規則（PJR-ZXC8 の短いパスを含む）で `execution/runs/<出どころ>/<項目>/<run>/` へ `git mv` する移行のスクリプトを `src/migrations/migrate-run-records.ts` に作る。build で `dist/migrations/migrate-run-records.js` に出し、`specdojo` の CLI のコマンドには足さない。0.10.0 で消した `exec migrate-records`（`3feda73539` の 1 つ前の commit の `src/exec/migrate-records.ts` とテスト）の対応の規則を手本にする。
- 置き場の規則は `src/shared/run-records.ts` など本体の実装を import して使い、写さない。
- `--dry-run` で、移す元と先の一覧と、移せない記録（項目や run を決められないもの）を理由つきで出す。`--project <id>` で対象の project を選び、`--help` で使い方を出す。
- 移す前に、行き先が既にある、対象の run の worktree が残っている、Git の index に書けない、のどれかに当たれば何も動かさずに止まる。
- 移した後に、`exec status`・dashboard など普段の読み取りに古い履歴が出て、`exec validate --records-only` が通る。
- 単体テストと、実際の Git を使う統合テスト（prj-0002 の古い記録と同じ形の fixture。plan・result・evidence の組、evidence だけ、result だけ、の場合を含む）で確かめる。
- npm で入れた specdojo から `node node_modules/specdojo/dist/migrations/migrate-run-records.js --dry-run` で流せることを、`npm pack` の tarball を空のリポジトリに入れて確かめる手順を書く（オーケストレーターが確かめる）。
- 使い方は移行の手順のガイド（関係するガイドを探し、無ければ置き場を決めて理由を書く）に書く。CHANGELOG の 0.10.0 の「代わるコマンドはなく、旧記録は `git mv` で移す」に対する案内も、対応結果の「CHANGELOG に書く事項」に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 2 回目の実行（2026-12-05、オーケストレーターの確かめで見つかった点）:
  - prj-0002 の作業ツリー（prj-0001 の実行記録 18,000 ファイルほどを含む）で `--project prj-0002 --dry-run` を流すと、移す元と先（166 件）を出した後に `git ls-files failed: spawnSync git ENOBUFS` で止まった。`src/migrations/migrate-run-records.ts` の `git ls-files -z` がリポジトリ全体を対象にし、`spawnSync` の既定の `maxBuffer` を超えた。対象を移す元の置き場（その project の `execution/exec/`）に限り、`maxBuffer` を十分に取る（`src/exec/validate-records-commit.ts` の `GIT_MAX_BUFFER` と同じ考え方）。ほかの `git` の呼び出しも同じ点を確かめる。
  - 出力の長いリポジトリ（`git ls-files` の出力が 1MB を超える量のファイル）で `--dry-run` が終わることを、統合テストで確かめる。
  - prj-0002 の `pjr-g4qn-20261011T082829Z-0c63`（plan が無い記録）が `missing` として出た。移せない記録をどう扱うか（そのまま残す、result と evidence だけを移す、など）と、利用者がすることをガイドに書く。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ                                                                                            |
| --- | -------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------- |
| 1   | 移行スクリプトの実装       | DEV  | done | 本体のパス生成を使用。事前確認後に `git mv` し、構造化された参照を更新する                      |
| 2   | 単体・Git 統合テストの追加 | DEV  | done | 短いパス、組・evidence のみ・human result のみ、衝突・worktree・index・再実行を検証する fixture |
| 3   | 使い方と配布物の確認手順   | DEV  | done | ライフサイクルガイドに移行手順と tarball を空リポジトリへ導入する手順を追記                     |
| 4   | build と executor 側の確認 | DEV  | done | 配布先 JS の生成と `--help`、旧記録のない prj-0001 の `--dry-run` を確認                        |

## 5. 対応結果

### 実施内容と成果物

- `src/migrations/migrate-run-records.ts` を追加した。build で `dist/migrations/migrate-run-records.js` となり、既存の npm 配布範囲に入る。CLI の登録と `package.json` の変更はない。
- 削除前の `3feda73539^:src/exec/migrate-records.ts` とテストを参照し、checkpoint の参照優先、共有する組を最新の checkpoint に寄せる規則、参照フィールドだけの書き換え、共通規約のリンクの付け替えを踏襲した。保存先は `src/shared/run-records.ts` の `taskRecordPaths` を使用し、PJR-ZXC8 の短いパスにも従う。
- `--project`・`--help`・`--dry-run` を用意した。判定できない記録は `skipped` に理由を記載し、バッチ全体の移動を止める。行き先、残存 worktree、全移行元の追跡状態、index の書き込み可否を移動前に調べる。計画後に作られた run ディレクトリも本実行直前に検出し、全件を動かさず止める。既存の index lock は消さない。
- `tests/src/migrations/` に単体・統合テストを追加した。prj-0002 と同じ階層の fixture を実際の Git で移し、通常の記録取得・dashboard の一覧と `exec validate --records-only`、参照・ログ・本文の保存、移動しない dry-run、再実行時の移動 0 件を確かめる構成とした。
- 既存の [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]] が旧配置と短い run 名の移行を説明しているため、ここに使い方と tarball の導入確認手順をまとめた。新しいガイドは作っていない。

### 検証と申し送り

- 再開後に既存変更を完了条件と削除前の実装・テストに照合した。executor では build、配布先 JS の `--help`、prj-0001 の `--dry-run`（移動・更新・判定できない記録がすべて 0 件）、npm pack の dry-run による配布先 JS の収録、整形、Markdown、履歴リンク、カタログの検査を確認した。検証結果は executor evidence に記録する。
- `typecheck`・`lint:ts`・`test:unit`・`test:integration`・Markdown など指定済みの親検証は、pipeline の指定に従い runner が実行する。executor では重ねて実行しない。result の記入も reporter と runner が行う。
- 個票で指定された tarball の導入確認は、ガイドの「npm tarball からの導入確認（オーケストレーター）」に従ってオーケストレーターが実施する。executor では npm install を伴う配布物の導入は行っていない。
- 不完全な元記録を補う処理は行わない。孤立した evidence や、human 以外の result だけの記録を移した場合は、既存の配置検査が欠落を報告する。元の記録を確認して補うか、対象外として保管するかを判断する。

### CHANGELOG に書く事項

- 区分: Added
- 行の文案: npm 配布物に旧実行記録を移す独立スクリプト `dist/migrations/migrate-run-records.js` を追加した。`--dry-run` と `--project` で対象を確認し、`execution/exec/plans`・`results`・`evidence` を本体と同じ短い `execution/runs/` の配置へ `git mv` できる。使い方は plan/resultライフサイクルガイドを参照。
- 移行の注意の文案: 0.10.0 の「代わるコマンドはなく、旧記録は `git mv` で移す」に対し、npm 導入先で `node node_modules/specdojo/dist/migrations/migrate-run-records.js --dry-run` を使える。`exec migrate-records` は復活させない。

## 6. 関連ドキュメント

- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]
- [[bdd-exec-plan-result|業務データ辞書（実行計画・実行結果）]]
