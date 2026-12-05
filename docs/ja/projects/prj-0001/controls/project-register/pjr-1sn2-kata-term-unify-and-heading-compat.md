---
specdojo:
  id: prj-0001:pjr-1sn2-kata-term-unify-and-heading-compat
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-05T00:03:07Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-SV58
  depends_on:
    - PJR-V6SP
---

# PJR-1SN2 「実践の型」「遂行の技」「実践の進め方」の語と雛形の見出しをそろえ、runner に新旧の見出しを読ませる（SV58 の 3）

## 1. 概要

文書・src の書き出しの文言・用語集・exec-templates の見出しを「型」「技」「流（進め方）」にそろえ、見出し「進め方と実践の型の適用」を「進め方と型の適用」に変える。runner は新旧どちらの見出しも読む

## 2. 入力

- 利用者の判断（2026-12-05）: SV58 は案 B。担当は BA、期限は 12/17
- 2026-12-05 の数: docs/ja/specdojo の約 56 ファイルに「実践の型」、48 か所に「遂行の技」「実践の進め方」。見出し「進め方と実践の型の適用」は docs/ja/specdojo/exec-templates の 11 ファイル。src の書き出しの文言は 6 ファイル（src/exec/plans-core.ts・src/exec/results.ts・src/exec/review-kata.ts・src/catalog/build.ts・src/schedule/strategy-profiles.ts・src/schedule/strategy-generate-document.ts）
- src/exec/results.ts は 265・351・918 行付近で見出し「## 4. 進め方と実践の型の適用」を文字列で書き出し・探している
- PJR-T2X5 の決定: v1.0 まで破壊的な変更をしない。消す・変えるときは先に非推奨にして少なくとも 1 つの minor の版のあいだ残す

## 3. 完了条件

- `docs/ja/specdojo`・`templates`・用語集・`src` の書き出しの文言の「実践の型」「遂行の技」「実践の進め方」を、全体概要ガイドの定義（先行の項目で書く）に沿って「型」「技」「流（進め方）」に置き換える。4 種を指す箇所は「型の適用」「型（rulebook・recipe・sample・template）」など、8 種と区別できる言い方にする。`CHANGELOG.md` の過去の版の記述、`docs/ja/projects` の履歴の記録（plan・result・個票）、ガイドの `id` は変えない。
- `exec-templates` の見出し「進め方と実践の型の適用」を「進め方と型の適用」に変える。`src/exec/results.ts` など見出しを書き出す・探す処理は新しい見出しを書き出し、新旧どちらの見出しも読むようにする。古い見出しの読み取りは非推奨として残し、外す予定の版は `_UNDECIDED_` とする。
- 単体テストで、新しい見出しの書き出しと、古い見出しの result を今までどおり読めることを確かめる。既存のテストの期待値は新しい語に直す。
- 置き換えの後に、`docs/ja/specdojo`・`templates`・`src` に「実践の型」「遂行の技」「実践の進め方」が、互換の読み取りと非推奨の説明を除いて残っていないことを検索で確かめ、件数を個票の対応結果に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（見出しの変更と古い見出しの非推奨を含める）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
