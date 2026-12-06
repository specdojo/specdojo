---
specdojo:
  id: prj-0001:pjr-g2cc-exec-events-per-task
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
  registered_at: "2026-12-06T11:53:14Z"
  due_on: "2026-12-17"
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

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
