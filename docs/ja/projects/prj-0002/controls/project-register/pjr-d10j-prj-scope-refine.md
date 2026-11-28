---
specdojo:
  id: prj-0002:pjr-d10j-prj-scope-refine
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: PM
  registered_at: "2026-11-28T22:39:22Z"
  derived_from:
    - PJR-F41K
  depends_on:
    - PJR-F41K
  approach: fully-guided
  targets:
    - prj-0002:prj-scope
  target_path: docs/ja/projects/prj-0002/020-project-definition/prj-scope.md
  target_rulebook: specdojo:prj-scope-rulebook
---

# PJR-D10J prj-0002 のプロジェクトスコープを型に沿って磨く

## 1. 概要

PJR-F41K で下書きしたプロジェクトスコープを、prj-scope の型に照らして構造・用語・表の整合を磨く

## 2. 入力

- PJR-F41K の下書きの後に行う。新しい事実は加えない（indie の依頼、2026-11-29）。

## 3. 完了条件

- PJR-F41K の下書きを、prj-scope-rulebook・recipe・sample に照らして、構造・用語・表の整合を磨く。
- 新しい調査や事実の追加はしない。`_UNDECIDED_` の箇所は、事実が本個票の入力か prj-0002 の登録簿にない限り残す。
- In・Out と境界の判断が、運用メモの「prj-0001 との分担」の章と矛盾しない。
- rulebook の禁止事項に当たる記述がない。
- 磨いた点と残した `_UNDECIDED_` の一覧を、本個票の対応結果と報告の `handoff` に書く。
- `npm run lint:md:changed` と `npm run lint:fm:changed` が通る。

## 4. 作業内容

| No  | 作業                                  | 担当 | 状態 | メモ |
| --- | ------------------------------------- | ---- | ---- | ---- |
| 1   | 型に照らして構造・用語・表を磨く      | PM   | open | -    |
| 2   | 残した `_UNDECIDED_` を一覧にして書く | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
