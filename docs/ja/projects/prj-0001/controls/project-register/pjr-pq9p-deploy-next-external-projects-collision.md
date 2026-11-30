---
specdojo:
  id: prj-0001:pjr-pq9p-deploy-next-external-projects-collision
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  registered_at: "2026-11-28T22:50:38Z"
  completed_at: "2026-11-28T23:15:00Z"
  conclusion: deploy.yml の開発中の版のビルドで external_projects.prj-0002 を外した（0c0a6cf53a）。site/next の公開の run 46199121936 が build・deploy とも成功した
---

# PJR-PQ9P site/next の公開で prj-0002 が external_projects と衝突してビルドが止まる

## 1. 課題内容

deploy.yml の開発中の版のビルドが prj-0002 を projects に足し、external_projects の同じ ID と衝突して設定の検査で止まった

## 2. 入力

- 観測（2026-11-29）: site/next の push（a836b941f0）で Deploy VitePress site の run 46196755457 が docs:generate の loadConfig で `external_projects.prj-0002` collides with local project id prj-0002 により失敗した。開発中の版は 11-25 の版のまま
- 対応: feature/prj-0001/deploy-next-external-projects（0c0a6cf53a）で、重ねるビルドの設定の複製から `external_projects.prj-0002` を外し、develop へ取り込んだ（39f567b5c0）。手元で設定の書き換えを再現し、旧は衝突、新は読み込めることを確かめた
- close は、修正を含む site/next の公開の workflow が成功してから行う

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
