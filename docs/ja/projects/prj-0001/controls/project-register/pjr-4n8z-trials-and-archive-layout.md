---
specdojo:
  id: prj-0001:pjr-4n8z-trials-and-archive-layout
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-06T12:02:38Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-NKM7
    - PJR-S3PZ
---

# PJR-4N8Z 比較実験の記録の置き場をそろえ、archive を trash の決まりにそろえる

## 1. 概要

exec/trials を `<項目 ID>`/`<UTC>-<乱数>`/ の形にそろえて移す道具を作り、リポジトリ直下の archive/ を deliverable trash の決まりの trash/ にそろえるための確かめとガイドの修正をする

## 2. 入力

- 2026-12-06 の置き場の再確認で、exec/trials の形と、直下の archive/ が CLI の trash/ の決まりとずれていると分かった。プロジェクトの trash/ は正しい（利用者の指摘）
- archive は trash の決まりにそろえる（2026-12-06、利用者）。移す前に終え、新しいリポジトリに名前を変える履歴を残さない

## 3. 完了条件

- 比較実験の記録（`exec/trials/<項目 ID>-<ミリ秒付きの時刻>-<乱数>/trials/<agent の組>/`）を、`exec/trials/<項目 ID>/<UTC>-<乱数>/<agent の組>/` にそろえる。`trials` の二重と独自の時刻の書き方をなくす。新しく書く処理と読む処理（比較の結果の表示など）が新しい置き場で通り、昔の置き場も読めることをテストで確かめる。
- 昔の置き場の trials を新しい置き場へ移す道具を作る（`--dry-run` と本番、stage まで、commit はしない）。prj-0001 の記録を実際に移すのは、統合の後にオーケストレーターが元の作業ツリーで行う。executor は worktree の中で記録を移さない。
- リポジトリ直下の `archive/`（`archive/ja/product/trash/`・`archive/ja/specdojo/trash/`）を、`specdojo deliverable trash` の決まりの `docs/ja/product/trash/`・`docs/ja/specdojo/trash/` にそろえるための確かめをする。11/7（e99db1519b）に archive へ置いた理由を調べ、`trash/` に置いても文書サイトに出ないこと・カタログ・grade・wikilink の解決（`archive/ja/product/trash/links.json` の旧 ID の対応を含む）が同じに扱えることを確かめ、足りない処理があれば直す。ファイルを実際に移すのは、統合の後にオーケストレーターが行う。
- ドキュメント構成ガイドの「公開しない旧文書の保管」の節を、`trash/` の決まりの説明に直す。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
