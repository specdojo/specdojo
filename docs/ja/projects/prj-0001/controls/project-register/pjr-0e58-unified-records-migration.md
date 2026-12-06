---
specdojo:
  id: prj-0001:pjr-0e58-unified-records-migration
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-06T12:42:53Z"
  due_on: "2026-12-17"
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

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
