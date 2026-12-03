---
specdojo:
  id: prj-0001:pjr-1j3x-remove-noop-options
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
  registered_at: "2026-12-03T21:45:05Z"
  due_on: "2026-12-17"
  block_reason: "parent validation failed: test-unit"
  derived_from:
    - PJR-DWN5
---

# PJR-1J3X 働きのないオプションを外す（DWN5 の O2）

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- 利用者の判断（2026-12-04）: DWN5 の整理の案のうち、影響の小さい O1・O2・C1・C3 から 1 件ずつ todo にして流す
- 対象は DWN5 の個票で O2 とした kata list / show / status の --dry-run と、config scaffold / exec scaffold の --global

## 3. 完了条件

- `kata list`・`kata show`・`kata status` の `--dry-run` は、受け付けたまま「働きがなく、次の互換を変えられる版で外す」という警告を出す。ヘルプからは隠す。
- `config scaffold` と `exec scaffold` の `--global` は、どの provider でも失敗する指定のため、ヘルプと利用者向けの文書の案内から外す。指定されたときは、今と同じく失敗し、利用者の設定（user-level）の生成には対応していないことと、リポジトリの設定を作る指定を示す。
- 生成する設定・配る雛形・ほかのコマンドからこれらの指定を呼んでいないことを確かめ、呼んでいれば外す。
- 単体テストで、警告・失敗の文とヘルプの出力を確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
