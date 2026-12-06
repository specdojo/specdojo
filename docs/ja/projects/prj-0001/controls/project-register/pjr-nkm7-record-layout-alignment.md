---
specdojo:
  id: prj-0001:pjr-nkm7-record-layout-alignment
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
  registered_at: "2026-12-06T11:53:26Z"
  due_on: "2026-12-17"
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

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
