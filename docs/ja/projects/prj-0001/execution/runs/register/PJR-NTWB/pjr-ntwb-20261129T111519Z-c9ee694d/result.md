---
specdojo:
  id: prj-0001:xer-pjr-ntwb-20261129t111519z-c9ee694d
  type: exec-result
  task_id: PJR-NTWB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NTWB/pjr-ntwb-20261129T111519Z-c9ee694d/plan.md
  started_at: "2026-11-29T11:15:38.344Z"
  completed_at: "2026-11-29T11:20:55.154Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- pre-commit の入口に toolRoot() を追加し、作業ツリーに `node_modules` が無ければ主の作業ツリーの道具を使うようにした。統合テスト 3 件とガイド追記、個票の更新を行った。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/register-operation-guide.md`: 変更、+2 / -0 行
- `templates/lefthook/tools/specdojo-pre-commit.mjs`: 変更、+27 / -7 行
- `tests/templates/lefthook/tools/specdojo-pre-commit.integration.test.ts`: 変更、+64 / -1 行

## 3. 申し送り

- 判断: 主の作業ツリーは git rev-parse --git-common-dir の親とし、今の作業ツリーに `node_modules` があれば常にそちらを優先した。どちらにも無い場合の出力は既存の unavailable の 1 行を維持した。
- CHANGELOG に書く事項（区分: Changed）: 配る pre-commit の入口が、作業ツリーに `node_modules` が無いとき主の作業ツリーの `node_modules` から道具を探す。専用 worktree で npm ci は不要。
- 保護された設定の変更は不要だった。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
