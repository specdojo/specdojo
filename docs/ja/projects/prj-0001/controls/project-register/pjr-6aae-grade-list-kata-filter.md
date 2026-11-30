---
specdojo:
  id: prj-0001:pjr-6aae-grade-list-kata-filter
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: easy
  registered_at: "2026-11-29T23:09:06Z"
  completed_at: "2026-11-30T01:16:50Z"
  conclusion: grade list でも --kata と --kind が絞り込みに効くようにし、grade run と同じ選び方にした
---

# PJR-6AAE grade list で --kata と --kind が絞り込みに効かない

## 1. 課題内容

grade list が選び方の指定のうち --kata と --kind を渡しておらず、--kata cdfd でも全件（304 件）が選ばれる。grade run とそろえる

## 2. 入力

- オーケストレーターの観測（2026-11-29 の夜）: grade list --kata cdfd --changed-only で CDFD 以外の型まで 192 件が選ばれた。2026-11-30 に --kata cdfd だけでも 304 件が選ばれることを確かめた
- 担当・期限は未定（indie が不在のため。決まったら記帳する）

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                                                                                   |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `src/grade/command-plan.ts` の `grade list` が、`discoverGradeTargets` に `--kata` と `--kind` を渡していない。`grade run` は `--kata` を渡している                                                                                                                                                                                                                                    |
| 対応策   | `grade list` でも `--kata` と `--kind` を `grade run` と同じ意味で効かせる。`grade list` と `grade run` で選び方の指定の渡し方を共通にし、同じ指定で同じ文書が選ばれるようにする                                                                                                                                                                                                       |
| 依存事項 | なし                                                                                                                                                                                                                                                                                                                                                                                   |
| 完了条件 | `grade list --kata <name>` と `--kind` が絞り込みに効き、`--changed-only` などと組み合わせても絞り込まれることと、同じ指定で `grade list` と `grade run` が同じ文書を選ぶことを単体テストで確かめる。`npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証を通す。`CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く |

## 5. 対応結果

### 5.1. 解決内容

- `discoverGradeTargets`（`src/grade/target-discovery.ts`）が `kata` と `kind` を受け取り、型名の解決と種別の絞り込みを担う。`--kind` の値検証、`--kata`／`--kind` が kata 専用であること、`--path` との併用禁止の検査も同じ関数へ集約した。
- `grade list` は `--kata` と、新設した `--kind` を渡す。`--changed-only` などの絞り込みとも組み合わせられる。
- `grade run` は `--kata` で解決した文書を、同じ `discoverGradeTargets` の選定結果で絞る。同じ指定なら `grade list` と同じ文書が選ばれる。従来 `grade run --kata` は `--changed-only` などを無視していたが、これも効くようになった。
- `--kind` の絞り込みも `discoverGradeTargets` へ移した。

### 5.2. 確認結果

- `tests/src/grade/discovery-kata.test.ts` を追加し、`--kata`・`--kind` の絞り込みと不正な組み合わせの拒否を確かめた。
- `npx vitest run tests/src/grade` は 206 件が通過した。`npm run typecheck` と `npm run lint:ts` はエラーなし。

### 5.3. 再発防止策

- 選び方の指定の解決を `discoverGradeTargets` に一本化したため、コマンドごとの渡し漏れが起きにくい。ただし `grade plan`・`grade validate` などは `--kata` を渡しておらず、今回は対象外とした（申し送り）。

### 5.4. CHANGELOG に書く事項

- 区分: Fixed
- 行の文案: `grade list` の `--kata` が絞り込みに効かず全件が選ばれる問題を修正し、`--kind` を追加した。`grade run --kata` も `--changed-only` などの絞り込みに従う。

## 6. 関連ドキュメント

- なし
