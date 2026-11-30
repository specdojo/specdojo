---
specdojo:
  id: prj-0001:xer-pjr-av2x-20261130t165140z-7a563534
  type: exec-result
  task_id: PJR-AV2X
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AV2X/20261130T165140Z-7a563534/plan.md
  started_at: "2026-11-30T16:51:45.518Z"
  completed_at: "2026-11-30T17:01:12.949Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- P-07 の並行実行の BPS 4 件（bps-parallel-required・bps-parallel-isolation-work・bps-parallel-sync-integration・bps-parallel-main-promotion）を今の SpecDojo の動きから復元して draft で作り、個票の作業内容・対応結果・関連ドキュメントを更新した。成果物カタログ・sf-index・bes-index・既存の BPS・CHANGELOG.md・保護された設定は変えていない。型の grade は executor では流さず、個票の作業内容 No 5 を open のまま残した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-isolation-work.md`: 追加、+107 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-main-promotion.md`: 追加、+108 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-required.md`: 追加、+110 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-sync-integration.md`: 追加、+110 / -0 行

## 3. 申し送り

- 決めた点: 4 件の個別プロセス ID（P-07-01〜P-07-05）は cdfd-overview に定義がないため、成果物カタログの `overview` に従った（各文書の `_ASSUMPTION_`）。
- 決めた点: 1 件ずつの照合・遂行・検証・統合・記録は既存の `bps-task-*` を正本として参照し、新しい 4 件には並行に固有の判断（枠・変更範囲の予約・順番・同期・後片付け）だけを置いた。
- 決めた点: `bps-parallel-required` はカタログの `overview`「worktree隔離の要否を確定する」ではなく、隔離を前提条件とした。今の --parallel・--join は worktree 実行でしか使えないため。
- 決めた点: 作業場所の用意（worktree・枝・依存・生成物・checkpoint）は `bps-parallel-isolation-work` を正本とした。1 件ずつの BPS に詳細がないため。
- 決めた点: `bps-parallel-main-promotion` はカタログの名称・`overview`（記録・後片付け）に従い、develop から main への昇格を扱わなかった。昇格はどの BPS にもなく、PJR-AK5V で扱いを決める必要がある。
- PJR-AK5V の照合の材料: sf-index の `SF-EXEC-01` は `bps-parallel-required` しか挙げていない。照合表の `SF-EXEC-02` の代表の BPS が `bps-task-selection-preparation` で、機能一覧の `bps-deliverable-evaluation` と一致しない。sf-task-execution は `bps-task-*` と `bps-parallel-*` を「未作成」としたまま。既存の BPS と `bes-task-ready-selected` は `bps-parallel-*` をバッククォートで仮置きしている（wikilink へ置き換えられる）。カタログの `bps-parallel-sync-integration` の `overview` は専用ブランチへの同期に触れていない。
- 次のアクション: 統合の後に、オーケストレーターが型の grade を流す（個票の作業内容 No 5）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
