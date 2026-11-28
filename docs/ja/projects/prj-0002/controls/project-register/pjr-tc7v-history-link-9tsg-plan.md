---
specdojo:
  id: prj-0002:pjr-tc7v-history-link-9tsg-plan
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  registered_at: "2026-11-28T14:25:04Z"
  block_reason: "integrate failed: uncommitted=1; log=docs/ja/projects/prj-0002/execution/runs/register/PJR-TC7V/pjr-tc7v-20261128T143432Z-b41e58b6/integrate.log; files=docs/ja/projects/prj-0002/execution/runs/register/PJR-TC7V/pjr-tc7v-20261128T142913Z-6629249c/plan.md"
  derived_from:
    - PJR-9GB9
---

# PJR-TC7V PJR-9TSG の plan のラベル付きリンクを autolink に直す

## 1. 概要

prj-0002 の PJR-9TSG の plan に外部 URL のラベル付きリンクが 1 件あり、npm run validate:history-links と npm run check が develop で失敗するため、記法を autolink に直す

## 2. 入力

- 2026-11-28 の PJR-9GB9 の実行で、executor の npm run validate:history-links が exit 1 になった。原因は pjr-9tsg-20261102T110745Z-28a990e7-plan.md の 38 行目の、表示名 SpecDojo と URL <https://specdojo.org/> のラベル付きリンクで、9GB9 とは関係がない（specdojo-orchestrator が develop で確かめた）。

## 3. 完了条件

- PJR-9TSG の plan（`pjr-9tsg-20261102T110745Z-28a990e7-plan.md`）の「個票の入力（前提）」にある外部 URL のラベル付きリンクを、表示名と autolink（`<https://...>`）の形に直す。文の意味は変えない。
- ほかの行とほかのファイルは変えない。
- `npm run validate:history-links` が exit 0 で通る。
- `npm run lint:md:changed` が通る。
- 2 回目の実行（2026-11-28）: 1 回目の実行の plan（`pjr-tc7v-20261128T142913Z-6629249c` の run の `plan.md`）は、起票時の入力に書き写されたラベル付きリンクを含むため、同じ形に直す。直すのはその 1 行だけとする。入力は 2 回目の前に specdojo-orchestrator が直した。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | plan のラベル付きリンクを autolink に直す    | DEV  | open | -    |
| 2   | 履歴のリンクの検査と Markdown の lint を流す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
