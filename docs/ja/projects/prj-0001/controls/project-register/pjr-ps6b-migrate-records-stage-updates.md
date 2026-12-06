---
specdojo:
  id: prj-0001:pjr-ps6b-migrate-records-stage-updates
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-06T07:00:38Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T07:43:13Z"
  conclusion: migrate-run-records の本実行が参照の書き換えも stage するようにし（git status に RM などが残らないことを統合テストで確認）、--help・お知らせ run-records-relocation の手順と確かめ（dashboard の build と 2 回目の --dry-run、exec status は使わない）・ガイド・リファレンスを直した
  derived_from:
    - PJR-XDAY
---

# PJR-PS6B 実行記録の移行の道具が参照の書き換えも stage し、お知らせの確かめの手順を直す

## 1. 概要

migrate-run-records が書き換えた参照を stage せず git status に RM が残る点と、移行の確かめに exec status を使えない点を直す（OpenFisca-Japan-specdojo の 0.14.0 移行の申し送り）

## 2. 入力

- OpenFisca-Japan-specdojo の prj-0001 を 0.10.0 から 0.14.0 に上げた申し送り（2026-12-06）: moves 228・updates 137・missing 1・skipped 0、137 件の参照の書き換えが index に載らず git status で RM になり、commit の前に git add が要った
- 同じ申し送り: 依頼文の手順 4「exec status に古い履歴が出ることを確かめる」は、schedule の無い register の run だけの project では確かめられなかった（依頼文の誤り。ガイドは dashboard と 2 回目の --dry-run で確かめる）

## 3. 完了条件

- `dist/migrations/migrate-run-records.js` を本実行した後、参照を書き換えたファイル（`updates`）も index に載ることを統合テストで確かめる。`git status --porcelain` に、移したファイルと書き換えたファイルが 作業ツリーにだけある変更（`RM`・`AM`・`MM` など 2 文字目が空白でない状態）が残らない。
- `--help` と実行時の説明（`stages moves; does not commit` など）を、書き換えも stage する動きに合わせて直す。commit はしないままとする。
- お知らせ `templates/notices/run-records-relocation.yaml` の手順と確かめに、書き換えも stage されること、`npx specdojo build --only dashboard --project {project_id}` で実行記録の一覧を確かめること、もう一度 `--dry-run` を流して `moves` が空になることを入れる。`exec status` を確かめの手段にしない。
- [[specdojo:plan-result-lifecycle-guide]] の移行の手順（参照の書き換えも stage してから commit する箇所）とコマンドリファレンスの説明を、新しい動きに合わせて直す。
- `npm test` が通る。
- CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                                                              | 担当 | 状態 | メモ                                                                          |
| --- | --------------------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | `applyRecordMigration` が書き換えたファイルを `git add` し、`--help` の説明を直す | DEV  | done | `src/migrations/migrate-run-records.ts`                                       |
| 2   | 統合テストに本実行後の `git status --porcelain` で未 stage が残らない検査を追加   | DEV  | done | `tests/src/migrations/migrate-run-records.integration.test.ts`                |
| 3   | お知らせ `run-records-relocation` の手順・確かめを直す                            | DEV  | done | dashboard の build と 2 回目の `--dry-run` で確かめ、`exec status` は使わない |
| 4   | ライフサイクルガイドとコマンドリファレンスを直す                                  | DEV  | done | 節 2.3.2 の手順 3・5、お知らせ表の説明                                        |

## 5. 対応結果

移行スクリプトの本実行が、`git mv` に加えて参照を書き換えたファイルも stage するようにした。commit はしない。統合テスト・お知らせ・ガイド・リファレンスを合わせて直した。残課題なし。

CHANGELOG に書く事項:

- `migrate-run-records.js` の本実行が、参照を書き換えたファイルも stage する（git status に `RM` が残らない）。`--help` の説明も更新。
- お知らせ `run-records-relocation` の確かめを、dashboard の build と 2 回目の `--dry-run`（`moves` が空）に変更。`exec status` は確かめの手段にしない。

## 6. 関連ドキュメント

- [[specdojo:plan-result-lifecycle-guide]]
