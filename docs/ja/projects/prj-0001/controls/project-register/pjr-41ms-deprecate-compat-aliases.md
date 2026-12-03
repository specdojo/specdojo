---
specdojo:
  id: prj-0001:pjr-41ms-deprecate-compat-aliases
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-03T21:45:02Z"
  due_on: "2026-12-17"
  block_reason: "parent validation failed: test-unit"
  derived_from:
    - PJR-DWN5
---

# PJR-41MS 互換の別名と古い指定に非推奨の警告を出す（DWN5 の O1）

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- 利用者の判断（2026-12-04）: DWN5 の整理の案のうち、影響の小さい O1・O2・C1・C3 から 1 件ずつ todo にして流す
- 対象は DWN5 の個票のコマンドの表で O1 とした指定（exec run の --agent-config、register wait の --conclusion、build の --scope、grade run の --stage-1-executor、init の --devcontainer-preset none と -、register の --target に参照元を並べる旧入力）

## 3. 完了条件

- DWN5 の個票のコマンドの表で「非推奨 O1」とした指定を使うと、正規の指定と置き換えの例を示す警告を標準エラーに出す。動き（受け付けて同じ結果になること）は変えず、この版では受理を外さない。
- 置き換え先は DWN5 の表のとおりとする（`--agent-config` は `--exec-defaults`、`register wait --conclusion` は `--reason`、`build --scope` は `--only`、`grade run --stage-1-executor` は `--by`、`--devcontainer-preset none` と `-` は `minimal`、`--target` に参照元を並べる旧入力は `--source`）。`register close --conclusion` と `watch --scope` は正規の指定なので警告しない。
- コマンドリファレンスなど利用者向けの文書で、これらの指定を案内している箇所を正規の指定に置き換え、非推奨であることと置き換え先を書く。
- 単体テストで、各指定の警告の文と、正規の指定では警告が出ないことを確かめる。既存のテストが古い指定を使っている場合は、互換を確かめるテストを除いて正規の指定に直す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分（非推奨）と行の文案を書く。受理を外す予定の版は `_UNDECIDED_` とする。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
