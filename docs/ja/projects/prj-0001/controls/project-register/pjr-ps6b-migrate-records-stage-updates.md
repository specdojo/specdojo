---
specdojo:
  id: prj-0001:pjr-ps6b-migrate-records-stage-updates
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-06T07:00:38Z"
  due_on: "2026-12-17"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
