---
specdojo:
  id: prj-0001:pjr-fdsh-event-schema-migration-path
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
  registered_at: "2026-12-06T09:36:17Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-XFVY
    - PJR-9KF7
---

# PJR-FDSH exec のイベントの schema と、event の版を上げるときの移行の道を定める

## 1. 概要

PJR-XFVY の材料（PJR-9KF7）で見つかった v0.20.0 の前に足りない約束ごと: exec のイベントの schema と、event の版を上げるときの移行の道

## 2. 入力

- PJR-9KF7 の約束ごとの一覧で、形を確かめる手段か移行の道が足りないと分かった（2026-12-06）
- specdojo-cli と specdojo-specdojo へ移す（PJR-S3PZ）前に進めたい（2026-12-06、利用者）

## 3. 完了条件

- exec のイベント（`execution/exec/events/*.json`、`v: 1`）の形を `docs/specdojo/schemas/v1/` の schema に定める。`type` ごとのキー（claim・complete・block・cancel など）と、今も読み替えている昔の形（`src/exec/events.ts` の互換の分岐、昔の `cancel` の状態依存など）を、どの版でどう読むかとともに書く。
- prj-0001 の既存の exec のイベント（約 4,000 件）が schema を通るか、通らないものは読み替えの対象として列挙されていることをテストで確かめる。
- 登録簿の event（`register-events.schema.yaml`、`v: 1`）と exec のイベントの両方について、版（`v`）を上げるときの移行の道（読み替えを残す範囲、移行の道具、移行のお知らせ `templates/notices/`）を決め、ガイドに書く。
- `exec validate --records-only`（または同等の検査）がイベントを schema で検査し、CI の Check execution record layout で通ることを確かめる。
- 記録を 2 つのリポジトリへ移す PJR-S3PZ の前に終える。移す前後でイベントの件数と内容が照合できる形（ID・ファイル名の規則）をガイドに書く。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。
- コマンドリファレンスとガイドを直し、CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
