---
specdojo:
  id: prj-0001:pjr-fdsh-event-schema-migration-path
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
  registered_at: "2026-12-06T09:36:17Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T10:12:56Z"
  conclusion: exec のイベントの形を exec-event.schema.yaml に定め（type ごとの遷移・meta・ファイル名の規則・v1 で読み替える 4 つの昔の形）、exec validate --records-only（--commit を含む）がイベントを schema とファイル名で検査するようにした。版を上げるときの移行の道を記録のイベントの版と移行ガイドに書いた。prj-0001 の全イベントが schema を通り、読み替えに頼るものが cancel 10 件と 4 桁のファイル名 700 件に閉じることをテストで確かめた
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

| No  | 作業                                                                                                  | 担当 | 状態 | メモ                                                              |
| --- | ----------------------------------------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------- |
| 1   | exec のイベントの schema（`exec-event.schema.yaml`）を書き、type ごとの meta と v1 の読み替えを記す   | DEV  | done | 既存 4,001 件の集計から作った                                     |
| 2   | `exec validate --records-only`（作業ツリーと `--commit`）にイベントの schema とファイル名の検査を足す | DEV  | done | `src/exec/event-records.ts`                                       |
| 3   | 既存のイベントが schema を通り、読み替えの対象が列挙のとおりであることをテストで確かめる              | DEV  | done | `tests/src/exec/event-records.test.ts`                            |
| 4   | 版を上げるときの移行の道と、移す前後の照合をガイドに書き、リファレンスを直す                          | DEV  | done | 記録のイベントの版と移行ガイドを新設                              |
| 5   | test-unit・test-integration・typecheck を確かめる                                                     | DEV  | open | 親の検証で確かめる。executor は関係するテストファイルだけを流した |

## 5. 対応結果

- exec のイベントの形を `docs/specdojo/schemas/v1/exec-event.schema.yaml` に定めた。`type` ごとの状態遷移、CLI が `meta` に書くキーの型（`ClaimMeta`・`BlockMeta`・`UnblockMeta`・`ReleaseMeta`）、ファイル名の規則、v1 で読み替える昔の形を書いた。`--meta` が任意のキーを足すため、`meta` は schema にないキーも通す。
- v1 の読み替えは 4 つ。doing・blocked からの `cancel`（prj-0001 で 10 件、すべて `release` が入る 2026-06-29 より前）、4 桁の乱数のファイル名（700 件、2026-09 まで）、文字列の `take_over`、同じ秒のイベントの並べ方。
- `exec validate --records-only` が、作業ツリーと `--commit <rev>` の tree のイベントを schema とファイル名の規則で検査し、`[invalid-event]`・`[event-filename]` で終了コード 1 にする。CI の Check execution record layout（`node --import tsx src/specdojo.ts exec validate --all-projects --records-only`）と同じコマンドを流し、prj-0001 の 4,001 件でイベントの違反が 0 件だった。出た違反は、実行中の本 run の evidence がまだ無いことだけだった。
- テスト `tests/src/exec/event-records.test.ts` は、prj-0001 の全イベントが schema とファイル名の規則を通ること、読み替えに頼るものが列挙した 10 件の `cancel` と 700 件の 4 桁のファイル名に閉じることを確かめる。記録を移した後（PJR-S3PZ）は置き場が無く、このテストを飛ばす。
- 移行の道を [[specdojo:record-event-versioning-guide|記録のイベントの版と移行ガイド]] に書いた。v を上げる変更と上げない変更、旧版の読み取りをお知らせの `versions.below` の版まで残すこと、道具 `dist/migrations/migrate-<record>-v<n>.js`（`--dry-run`・fold の一致を確かめる）、お知らせ `templates/notices/<record>-v<n>.yaml` の書き方、移す前後で（ファイル名・blob の ID）の組の集合と登録簿の event の `id` で照合する手順を含む。
- CHANGELOG に書く事項（追加）: `exec validate --records-only`（`--commit` を含む）が exec のイベントを `exec-event.schema.yaml` とファイル名の規則で検査し、違反を `[invalid-event]`・`[event-filename]` で報告するようにした。イベントの形・昔の形の読み替え・版を上げるときの移行の道・移す前後の照合を「記録のイベントの版と移行ガイド」に書いた（PJR-FDSH）。
- CHANGELOG に書く事項（移行の注意）: 手で書いた・手で直したイベントでファイル名が `ts`・`by`・`task_id`・`type` と合わないものは、`--records-only` と pre-push の検査で止まるようになる。名前を規則に合わせて直す。
- 残課題: test-unit・test-integration・typecheck は親の検証で確かめる（作業内容の 5）。

## 6. 関連ドキュメント

- [[specdojo:record-event-versioning-guide|記録のイベントの版と移行ガイド]]
- [[specdojo:exec-operation-guide|exec運用ガイド]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
