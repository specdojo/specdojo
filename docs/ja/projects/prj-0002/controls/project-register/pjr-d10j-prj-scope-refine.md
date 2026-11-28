---
specdojo:
  id: prj-0002:pjr-d10j-prj-scope-refine
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: PM
  registered_at: "2026-11-28T22:39:22Z"
  completed_at: "2026-11-28T22:52:45Z"
  conclusion: prj-scope を型（rulebook・recipe・sample）に照らし、直す点がないことを確かめた。_UNDECIDED_ は対象期間の 2 点が残る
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

| No  | 作業                                  | 担当 | 状態 | メモ                               |
| --- | ------------------------------------- | ---- | ---- | ---------------------------------- |
| 1   | 型に照らして構造・用語・表を磨く      | PM   | done | 型と照らした結果、直す点はなかった |
| 2   | 残した `_UNDECIDED_` を一覧にして書く | PM   | done | 対象期間の 2 点を対応結果に書いた  |

## 5. 対応結果

- 実施内容: `prj-scope.md` を prj-scope-rulebook・recipe・sample に照らして確認した。章構成（対象業務・対象システム・対象期間・スコープ外・境界の判断基準・スコープ変更方針）、表の列（対象・内容・境界／対象（Out）・理由・補足／項目・内容）、H1、frontmatter（`id`・`rulebook`）、禁止事項（設計詳細・スコープ外の未記載・どの業務も支えない対象システムの行・個人情報・受入条件の詳細化）は適合しており、本文の修正は不要と判断した。In・Out と境界の判断は、運用メモの「prj-0001 との分担」を正とする記述になっており矛盾しない。新しい事実は加えていない。
- 磨いた点: なし（既存記述を維持）。
- 残した `_UNDECIDED_`（対象期間の章、2 件）: prj-0002 の終わりを決める日付またはイベント、初期の対象期間と継続改善の区切りの有無。いずれも PO が成功基準を決めるときに決める。事実が入力にも登録簿にもないため残した。
- 申し送り: `based_on` に `prj-0002:prj-overview` を置くかは、plan に `based_on` なしとあるため見送った。必要なら別途判断する。

## 6. 関連ドキュメント

- [[prj-0002:prj-scope]]
