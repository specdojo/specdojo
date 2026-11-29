---
specdojo:
  id: prj-0001:xer-pjr-8tpf-20261129t004951z-2f1e68af
  type: exec-result
  task_id: PJR-8TPF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8TPF/pjr-8tpf-20261129T004951Z-2f1e68af/plan.md
  started_at: "2026-11-29T00:49:57.524Z"
  completed_at: "2026-11-29T00:58:11.798Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- exec smoke now runs a [smoke:merge] stage (same intake as register branch-merge) between reopen and exec run when `sync/register_sync` is enabled; skipped when disabled; merge failure stops before exec run with exit 1. Tests, command reference and ticket updated.

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+4 / -2 行
- `src/exec/smoke.ts`: 変更、+72 / -15 行
- `tests/src/exec/smoke.test.ts`: 変更、+89 / -2 行

## 3. 申し送り

- 作業内容 3（統合と build の後に JSEY で runner の動きを確かめる）は実 agent の起動が要るため open のまま。orchestrator が統合と build の後に exec smoke --register PJR-JSEY で確かめる。
- 決めた点: reopen を飛ばす場合（open / review）も取り込みを行う。対象 ID の追記の commit も専用ブランチへ入るため。
- 決めた点: 子プロセスの register branch-merge ではなく、同じ関数 `mergeRegisterBranch` を直接呼ぶ。失敗の原因を段の名前と一緒に出せるため。
- 決めた点: 無効な project の --dry-run には取り込みの段を出さない（今までどおり）。現在のブランチが専用ブランチなら register branch-merge と同じく取り込まずに進む。
- 決めた点: verify の基準 event（`before`）は取り込みの後に読む。前に読むと reopen の event が今回の run の分に入り verify が止まるため。
- CHANGELOG 文案（Fixed）: `exec smoke` が、`sync`（`register_sync`）の有効な project で、reopen の後に記帳の専用ブランチを取り込んでから `exec run` を始めるようにした。done のままと判定されて run が止まらなくなった。取り込めないときは `[smoke:merge]` で止まる（PJR-8TPF）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
