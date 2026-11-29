---
specdojo:
  id: prj-0001:pjr-9m35-repos-missing-path-in-ci
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  registered_at: "2026-11-29T03:35:11Z"
---

# PJR-9M35 CI で project の repos の置き場がないと、設定の読み込みで exec validate が止まる

## 1. 課題内容

prj-0002 の repos（../specdojo-lp・../specdojo-assets）が CI に無く、設定の検証で Check execution record layout が prj-0002 の develop で毎回失敗する

## 2. 入力

- 由来: prj-0002 のオーケストレーターの対応中に見つけた（2026-11-29）。prj-0001 の同期の設定が prj-0002 を知らないため --from は使えない。
- GitHub の Check execution record layout（exec validate --project prj-0001 --records-only）が、project/prj-0002/develop への push で 2026-11-24 から 8 回すべて失敗している。project/prj-0001/develop では通っている。
- エラーは src/shared/specdojo-config.ts の repos の検証で出る: projects.prj-0002.repos[0].path "../specdojo-lp" does not exist、projects.prj-0002.repos[1].path "../specdojo-assets" does not exist（job 141200207107、commit 6402d586fc）。
- `external_projects` の置き場がない場合の同種の問題は PJR-PS0R で、置き場がないことは警告にとどめ使うときだけエラーにする案 B で直した。repos は PS0R の範囲に入っていない。
- 直し方（対象の project だけ確かめる、--records-only では確かめない、PS0R と同じく警告にする、workflow で必要なリポジトリを checkout する、など）は prj-0001 で決める。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
