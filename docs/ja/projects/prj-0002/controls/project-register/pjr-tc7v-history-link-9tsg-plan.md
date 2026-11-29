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
  block_reason: 直す 2 つの plan は runner が守る履歴の記録で、executor の変更は統合で外される（9TSG の plan の直しは prj-0001 の PJR-0GPZ の不具合で黙って失われた）。exec では完了できないため、利用者の承認のもとで specdojo-orchestrator が直接直す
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                              |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------- |
| 1   | plan のラベル付きリンクを autolink に直す    | DEV  | done | 9TSG の plan と 1 回目の run の plan の計 2 行                    |
| 2   | 履歴のリンクの検査と Markdown の lint を流す | DEV  | done | validate:history-links を実行。lint:md:changed は親 runner が実行 |

## 5. 対応結果

- exec の 2 回の実行で executor が直した 2 行は、plan が runner の守る記録のため統合で外された（9TSG の plan の直しは prj-0001 の PJR-0GPZ の不具合で黙って失われた）。
- indie の承認（2026-11-29）のもと、specdojo-orchestrator が develop で直接直した（`fd5a11ee31`）。
  - 9TSG の plan の 38 行目を `本番の SpecDojo（<https://specdojo.org/>）は` にした。
  - 1 回目の run の `plan.md` の 36 行目は、リンクを説明する文のため「表示名 SpecDojo と URL `<https://specdojo.org/>` のラベル付きリンク」と書き直した。
- 検証: `npm run validate:history-links` が exit 0 で通り、2 つのファイルは Prettier の検査に通った。
- 残課題なし。

## 6. 関連ドキュメント

- `PJR-9TSG`、`PJR-9GB9`
