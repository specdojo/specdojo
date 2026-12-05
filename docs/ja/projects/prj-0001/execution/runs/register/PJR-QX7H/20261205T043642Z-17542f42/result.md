---
specdojo:
  id: prj-0001:xer-pjr-qx7h-20261205t043642z-17542f42
  type: exec-result
  task_id: PJR-QX7H
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QX7H/20261205T043642Z-17542f42/plan.md
  started_at: "2026-12-05T04:36:51.109Z"
  completed_at: "2026-12-05T05:07:36.370Z"
  agent: carbon-executor
---

# Edit Result

## 1. 実施内容

- PJR-QX7H の対応を完了しました。linked worktree ごとに .specdojo/specdojo.local.config.json を主の作業ツリーのファイルの上に重ねて読めるようにし（環境変数 `SPECDOJO_LOCAL_CONFIG` を最優先、`sync_worktree_root` は主の作業ツリーのファイルのみ許可）、runner のタスク用 worktree には起動元の有効設定を渡してタスク内のファイルを読まないようにしました。あわせて `config show` の出どころ表示、単体・実 Git worktree 統合テスト、設定リファレンス・Git ブランチ運用標準・ブランチワークフローガイド、および個票（CHANGELOG 文案を含む）を更新しました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更、+4 / -4 行
- `docs/ja/specdojo/references/specdojo-config-reference.md`: 変更、+13 / -13 行
- `docs/ja/specdojo/standards/git-branching-standard.md`: 変更、+1 / -1 行
- `packages/docs-site/.vitepress/external-links.ts`: 変更、+14 / -10 行
- `packages/docs-site/.vitepress/product-repos.ts`: 変更、+45 / -10 行
- `src/exec/run/agent-pipeline.ts`: 変更、+1 / -0 行
- `src/exec/run/agent.ts`: 変更、+5 / -0 行
- `src/exec/run/job.ts`: 変更、+2 / -0 行
- `src/exec/worktree-command.ts`: 変更、+2 / -2 行
- `src/exec/worktree-ops-lifecycle.ts`: 変更、+2 / -2 行
- `src/exec/worktree-yaml-pages.ts`: 変更、+20 / -7 行
- `src/exec/worktree.ts`: 変更、+23 / -12 行
- `src/shared/local-config.ts`: 変更、+434 / -221 行
- `src/shared/specdojo-config.ts`: 変更、+32 / -14 行
- `tests/packages/docs-site/product-repos.test.ts`: 変更、+44 / -0 行
- `tests/src/shared/local-config.integration.test.ts`: 変更、+221 / -9 行
- `tests/src/shared/local-config.test.ts`: 変更、+177 / -9 行
- `tests/src/shared/reference-directories.test.ts`: 変更、+60 / -12 行

## 3. 申し送り

- なし

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
