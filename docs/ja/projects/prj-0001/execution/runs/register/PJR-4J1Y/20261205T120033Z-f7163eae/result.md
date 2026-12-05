---
specdojo:
  id: prj-0001:xer-pjr-4j1y-20261205t120033z-f7163eae
  type: exec-result
  task_id: PJR-4J1Y
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4J1Y/20261205T120033Z-f7163eae/plan.md
  started_at: "2026-12-05T12:00:49.420Z"
  completed_at: "2026-12-05T12:06:27.442Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- Node 標準だけの入口 `tools/hook-tool.mjs`（`prettier`・`lint-mermaid`・`lint-d2`）を追加した。依存は、この作業ツリーと親の階層を先に、主の作業ツリーを最後に探す。ESM の解決は `--import` のフック、CJS の解決は `NODE_PATH` で補う。外の linked worktree の形と主の作業ツリーでの動きを、実 Git の統合テスト 6 件で確かめた。個票の対応結果に、確認結果の表、`lefthook.yml` の変更案、CHANGELOG の文案を書いた。`lefthook.yml` 自体は変えていない。

## 2. 変更ファイル

- `tests/tools/hook-tool.integration.test.ts`: 追加、+150 / -0 行
- `tools/hook-tool-fallback-hooks.mjs`: 追加、+19 / -0 行
- `tools/hook-tool-fallback-register.mjs`: 追加、+8 / -0 行
- `tools/hook-tool.mjs`: 追加、+118 / -0 行

## 3. 申し送り

- 保護された設定: `lefthook.yml` の `format` の `run` を `node tools/hook-tool.mjs prettier --write {staged_files}` に、`markdown` の `run` を `node tools/hook-tool.mjs prettier --write {staged_files} && node packages/docs-lint/bin/specdojo-docs-lint.js markdownlint {staged_files} && node tools/hook-tool.mjs lint-mermaid {staged_files} && node tools/hook-tool.mjs lint-d2 {staged_files}` に変える案。全文は個票の対応結果にある。反映は利用者の承認のもとオーケストレーターが行う。これを反映するまで、外の同期用 worktree の pre-commit は直らない。
- 確認結果の表（個票の対応結果）で、直す前に止まるとした行は、依存の置き場と各入口の解決方法のコード上の読みから導いた。直す前の実機での失敗の再現は取っていない。
- D2 の図ありの検査は D2 の CLI を要するため、新しい統合テストに含めていない。外の worktree で確認したのは、`markdown-it` を主の作業ツリーから読んで D2 の検査が動くところまでである。
- CHANGELOG に書く事項（区分 Fixed）: pre-commit の Prettier・Mermaid・D2 の検査が、リポジトリの外の同期用 worktree でも主の作業ツリーの依存を見つけて動くようにした。個票の対応結果に文案がある。`CHANGELOG.md` は変えていない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
