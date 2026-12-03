---
specdojo:
  id: prj-0001:pjr-t8ep-grade-commit-pipeline-deletion
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-03T13:41:14Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-2QBJ
---

# PJR-T8EP grade run --commit が、消した途中の状態のファイルの削除を commit に入れない

## 1. 概要

grade run --commit は grade の結果を commit するが、終わって消した途中の状態のファイル（execution/grade/pipeline の json）が git に入っていると、その削除を commit に入れず、作業ツリーに削除が残る。--commit の対象に、その文書の途中の状態のファイルの削除を含める

## 2. 入力

- 2026-12-03 の cdfd-mermaid の grade（run id hfr7-kata-r4-2026-12-03）で、結果は 0b32f249c9 で commit されたが、cdfd-mermaid-rulebook-030c7311d187.json の削除が作業ツリーに残った。オーケストレーターが 97c895fd4b で手で commit した
- 途中の状態のファイルは、前に手で commit したときなどに git に入っていた（pipeline には 6 件が追跡されていた）
- 利用者の判断（2026-12-03）: v0.12.0 には入れない。担当 DEV、期限 2026-12-31

## 3. 完了条件

- `grade run --commit` が、grade を終えて消した途中の状態のファイル（grade の pipeline の json）が git に入っている場合に、その削除を同じ commit に含める。git に入っていない場合は今までどおり何もしない。
- ほかの文書の途中の状態のファイルや、作業ツリーのほかの変更は commit に入れない（文書ごとに、その文書のファイルだけに限る）。
- 単体テストまたは統合テストで、追跡されている途中の状態のファイルの削除が commit に入り、作業ツリーに削除が残らないことを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
