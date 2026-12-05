---
specdojo:
  id: prj-0002:pjr-7qr8-prj-0002-config-primary
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: OPS
  registered_at: "2026-12-05T04:35:37Z"
  due_on: "2026-12-17"
  block_reason: "executor validation failed or not run: npx specdojo config show"
---

# PJR-7QR8 prj-0002 の develop の設定を、prj-0002 を主にし prj-0001 を外部の project とする形に直す

## 1. 概要

prj-0002 の develop の .specdojo/specdojo.config.json が current_project を prj-0001 のままにし、prj-0001 を同じリポジトリの project として定義している。prj-0002 を主にし、prj-0001 を external_projects として宣言する形に直す

## 2. 入力

- 利用者の判断（2026-12-05）: 別の Windows の端末で、本体の作業ツリー（specdojo）に project/prj-0002/develop を checkout して prj-0002（specdojo-lp）の開発を続け、prj-0001 は必要なときに worktree（../specdojo-prj-0001）で置く。そのために prj-0002 の develop の設定を直す。担当は OPS、期限は 12/17
- オーケストレーターの調べ（2026-12-05）: prj-0002 の develop の設定は projects に prj-0001 と prj-0002 の両方を定義し、`current_project` が prj-0001、`external_projects` は無い。prj-0001 の develop の設定は projects に prj-0001 だけを定義し、`external_projects.prj-0002`（path ../specdojo-prj-0002）を宣言している。prj-0002 の作業ツリーで --project を付け忘れると prj-0001 を対象に動き、prj-0002 の作業ツリーにある古い prj-0001 の記録を相手にするおそれがある
- オーケストレーターの確認（2026-12-05）: prj-0002 の develop の設定に、手元の設定で `external_projects.prj-0001` を足すと「`external_projects.prj-0001` collides with local project id prj-0001」で止まった
- prj-0001 の側では、手元の設定を worktree ごとに持てるようにする todo（prj-0001:PJR-QX7H）を起票した

## 3. 完了条件

- prj-0002 の develop の `.specdojo/specdojo.config.json` の `current_project` を `prj-0002` にする。
- `projects` から prj-0001 の定義を外し、`external_projects.prj-0001`（`project_id: prj-0001`、`path` は既定の置き場 `../specdojo-prj-0001`）を宣言する。
- 外す前に、prj-0002 の側で prj-0001 の定義に頼っているもの（文書サイトのビルド・型の参照・`index`・routine・job・CI・`package.json` の scripts・オーケストレーターの起動の scripts など）を洗い出し、表にして個票の対応結果に書く。頼っているものがあれば、外部の project としての参照に直すか、直し方の案を書く。
- 直した後に、prj-0002 の作業ツリーで `config show`、`register build --project prj-0002`、`register add --dry-run`（prj-0002）が通り、`--project` を付けないときに prj-0002 を対象に動くことを確かめる。
- `.specdojo/` は保護された設定のため、executor が直すのではなく、変更の全文の案を個票の対応結果に書き、pipeline では報告の `handoff` にも書く。反映は利用者の承認のもとオーケストレーターが feature ブランチで行う。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
