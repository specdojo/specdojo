---
specdojo:
  id: prj-0001:pjr-etz7-product-wikilink-unqualified
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-02T13:15:04Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T14:19:57Z"
  conclusion: product の文書の project 付きの wikilink 109 件を project を付けない ID に直した。docs:dev の未解決は 94 件から 5 件になり、残る生成のページの 5 件と原因の共通の規約の直しは PJR-MGCB へ引き継いだ
---

# PJR-ETZ7 product の文書の wikilink を project を付けない ID に直す

## 1. 概要

docs/ja/product の文書の ID は project を付けない形（cdfd-overview）だが、12-01 に作った BPS などが `[[prj-0001:cdfd-overview]]` の形でリンクしており、docs:dev で 94 件が解決できない。正しい ID に直し、原因を調べる

## 2. 入力

- 2026-12-02 の docs:dev の起動で、[external-links] unresolved wikilink が 94 件出た（多いのは prj-0001:cdfd-overview 10 件、prj-0001:bes-index 9 件、prj-0001:cdfd-uc-schedule 8 件）
- v0.12.0 に入れる（2026-12-02 の利用者の判断）

## 3. 完了条件

- `docs/ja/product/` の下の文書（`generated/` を除く）で、`[[prj-0001:<id>]]` と `[[prj-0001:<id>|表示名]]` の形の wikilink のうち、`<id>` が project を付けない ID の product の文書に当たるものを、`[[<id>]]`・`[[<id>|表示名]]` に直す。表の中の `\|` の書き方は保つ。
- project の文書（`docs/ja/projects/prj-0001/` の下）への `prj-0001:` 付きのリンクは変えない。直した後も解決しないリンク（まだ無い文書への参照など）は、文書ごとに個票の対応結果に書き、捏造して作らない。
- なぜ project を付けた形で書かれたか（型の rulebook・sample・recipe の指示、plan の規約など）を調べ、原因と、再発を防ぐ直しの案を個票の対応結果に書く。型や規約の直しは、この項目では行わない。
- 直した件数と、直す前後の未解決の件数を、個票の対応結果に書く。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。`docs:dev` での未解決の件数の確かめは、統合の後にオーケストレーターが行う。
- `CHANGELOG.md` は変えない。利用者向けの変更ではないため、「CHANGELOG に書く事項」は「なし」と書く。

## 4. 作業内容

| No  | 作業                                                          | 担当 | 状態 | メモ                                                              |
| --- | ------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------- |
| 1   | product の `prj-0001:` 付き wikilink を project なしへ直す    | BA   | done | 17 文書・109 件                                                   |
| 2   | 直後も解決しない参照と、原因・再発防止案の整理                | BA   | done | 下記の対応結果に記載                                              |
| 3   | `docs:dev` での未解決件数の確認（統合後にオーケストレーター） | BA   | done | 94 件から 5 件に減った。残る 5 件は生成のページで PJR-MGCB で扱う |

## 5. 対応結果

### 5.1. 直した件数

- 対象は `docs/ja/product/`（`generated/` を除く）の `[[prj-0001:<id>]]` 186 件。うち `<id>` が product の文書に当たる 109 件（17 文書）を `[[<id>]]`・`[[<id>|表示名]]` に直した。表中の `\|` は保った。
- 直した後も `prj-0001:` 付きで残る 77 件は、project の文書（`docs/ja/projects/prj-0001/` 下）への参照であり、変更していない。
- 直す前の product 側の未解決は 109 件（`generated/` を除く本文）。直した後は 0 件。`docs:dev` 全体の件数確認は統合後にオーケストレーターが行う。

### 5.2. 直した後も解決しない参照

- `prj-0001:cdfd-reporting`（`cdsd-sharing.md`）: 該当する product の文書（`cdfd-reporting`）がまだ存在しない。捏造せず残した。`sld-specdojo.md` はバッククォートの仮置きで解決対象外。
- 上記以外の残り 76 件は project の文書への参照で、解決先は project 側にある（個別の存在確認は `docs:dev` で行う）。

### 5.3. 原因と再発防止案

- 原因: `docs/ja/specdojo/exec-templates/xp-common-conventions-template.md` が「`id` は project 修飾 doc id」と書き、plan の共通規約に注入されるため、executor が product の文書にも `prj-0001:` を付けた。product の文書の ID は project を付けない。
- 案: 共通規約に「project の文書は `prj-0001:<id>`、product の文書は `<id>`（project を付けない）」と区別を書く。あわせて、bps の rulebook・sample・recipe に同じ区別を足し、unresolved wikilink を exec 後の検査に入れる。型や規約の直しは本項目では行わない。

### 5.4. CHANGELOG に書く事項

- なし（利用者向けの変更ではない）。

## 6. 関連ドキュメント

- `xp-common-conventions-template`（原因の記載元）
