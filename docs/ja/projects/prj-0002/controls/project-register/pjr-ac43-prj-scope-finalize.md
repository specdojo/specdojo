---
specdojo:
  id: prj-0002:pjr-ac43-prj-scope-finalize
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: PO
  registered_at: "2026-11-28T22:40:04Z"
  completed_at: "2026-11-28T23:40:07Z"
  conclusion: prj-scope を確定し status を ready にした。In・Out は了承、対象期間は終わりを設けず初期を specdojo v1.0.0 のリリースまでとし、based_on はプロジェクト概要を作るまで外す
  derived_from:
    - PJR-D10J
  depends_on:
    - PJR-D10J
  approach: finalize
  targets:
    - prj-0002:prj-scope
  target_path: docs/ja/projects/prj-0002/020-project-definition/prj-scope.md
  target_rulebook: specdojo:prj-scope-rulebook
---

# PJR-AC43 prj-0002 のプロジェクトスコープを確定する

## 1. 概要

磨いたプロジェクトスコープを indie が確かめ、残った判断を決めて status を ready に上げる

## 2. 入力

- 人の確定の段。indie が行う（indie の承認、2026-11-29）。

## 3. 完了条件

- indie が、プロジェクトスコープの In・Out と境界の判断の仕方を確かめ、残った `_UNDECIDED_` を決めるか、決めないまま確定してよいかを判断している。
- 未反映の `_CONTEXT_:` と `_TODO_` が残っていない。
- 確定したら、成果物の `status` を `ready` に上げている。

## 4. 作業内容

| No  | 作業                                             | 担当  | 状態 | メモ                                                                         |
| --- | ------------------------------------------------ | ----- | ---- | ---------------------------------------------------------------------------- |
| 1   | In・Out と境界の判断を確かめる                   | indie | done | 2026-11-29 に indie が In・Out を了承した                                    |
| 2   | `_UNDECIDED_` を決め、`status` を ready に上げる | indie | done | 終わりを設けず、初期の対象期間を v1.0.0 までとした。`status` を ready にした |

## 5. 対応結果

- 2026-11-29 に indie が prj-scope の In・Out と境界の判断の仕方を了承した。
- 対象期間の `_UNDECIDED_` 2 点を indie が決めた。prj-0002 に終わりは設けない（LP は継続的に変えるため）。初期の対象期間は specdojo の v1.0.0 のリリースまでとし、その後は継続改善として扱う。
- `based_on` は、プロジェクト概要（`prj-0002:prj-overview`）を作るまで外したままにする（indie の判断、A 案）。
- specdojo-orchestrator が対象期間を反映し、`status` を `ready` に上げた（commit 7d2e77e605、develop への merge 904f2d3116）。`_TODO_`・`_UNDECIDED_`・`_CONTEXT_:` が残っていないこと、Prettier・markdownlint・frontmatter の検査が通ることを確かめた。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
