---
specdojo:
  id: prj-0001:pjr-6aae-grade-list-kata-filter
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  difficulty: easy
  registered_at: "2026-11-29T23:09:06Z"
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

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
