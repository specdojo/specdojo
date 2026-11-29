---
specdojo:
  id: prj-0002:pjr-b3w9-exec-defaults
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  owner: OPS
  registered_at: "2026-10-11T09:20:10Z"
  block_reason: run.parent_validations は共有の親の検証へ追記するだけで減らせないため、project ごとに置き換える仕組みを本体で用意する方針（案 B）を利用者が選んだ。prj-0001 の PJR-P14M の実装を待つ
---

# PJR-B3W9 prj-0002 の run の親の検証を、specdojo-lp の検証と prj-0002 の作業に合わせる

## 1. 概要

specdojo.config.json の prj-0002 の run に、specdojo-lp で流す親の検証を足し、要らない本体の検証を外す。CLI の起動方法は prj-0001 の PJR-37Z0 へ切り出した

CLI の起動方法（本体の checkout で `npx specdojo` が、その checkout の dist を使わない件）は本体の課題のため、prj-0001 の PJR-37Z0 へ切り出した（indie の判断、2026-11-29）。

## 2. 完了条件

- `.specdojo/specdojo.config.json` の `projects.prj-0002.run` に、indie が承認した `parent_validations`（specdojo-lp で流す検証）と `parent_validations_exclude` を書く。共有の `.specdojo/exec-defaults.yaml` は変えない。
- 設定は保護された設定のため、indie の承認のもと specdojo-orchestrator が `feature/prj-0002/<topic>` で直し、develop へ `--no-ff` で取り込む。
- `exec run --register --dry-run` が設定のエラーなく通り、統合の後に prj-0002 の項目を 1 件 `exec run --register` で流して、specdojo-lp の検証が親の検証として流れることを確かめる。
- 運用メモの「止まったときの再開」の、LP の検査を `requires_human` で記録する回避策を、設定の後の動きに合わせて書き直す。

## 3. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 4. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 5. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
