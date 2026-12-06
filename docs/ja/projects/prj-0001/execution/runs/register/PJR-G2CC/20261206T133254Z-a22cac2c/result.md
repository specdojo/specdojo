---
specdojo:
  id: prj-0001:xer-pjr-g2cc-20261206t133254z-a22cac2c
  type: exec-result
  task_id: PJR-G2CC
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-G2CC/20261206T133254Z-a22cac2c/plan.md
  started_at: "2026-12-06T13:33:25.520Z"
  completed_at: "2026-12-06T13:42:16.314Z"
  agent: opus-executor
  block_reason: "integrate failed: git merge failed: CONFLICT (content): Merge conflict in docs/ja/specdojo/guides/plan-result-lifecycle-guide.md"
---

# Edit Result

## 1. 実施内容

- exec-events の専用ブランチ（`sync`・`register_sync`）を有効にした project では、`exec move-events` が専用ブランチの worktree で event を移して stage するようにし、案内を「worktree で commit → `branch-push --sync exec-events` → 統合ブランチで `branch-merge`」に直した。worktree が無いときは作るコマンドを示して止まる。完了条件の範囲外だが、記録の移行の入口の `events` 段も同じ形にし、専用ブランチが有効なら移さずに `exec move-events` を案内する。worktree で移して commit・`branch-push`・`branch-merge` で取り込む流れを統合テストで確かめた。文書（ガイド 2 本・コマンドリファレンス）と個票（作業内容・対応結果・CHANGELOG の注意）を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/record-event-versioning-guide.md`: 変更、+4 / -1 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+25 / -25 行
- `src/exec/move-events.ts`: 変更、+67 / -19 行
- `src/migrations/migrate-records.ts`: 変更、+15 / -6 行
- `tests/src/exec/move-events.test.ts`: 変更、+6 / -2 行
- `tests/src/migrations/migrate-records.integration.test.ts`: 変更、+23 / -0 行
- `tests/src/exec/move-events-sync.integration.test.ts`: 追加、+188 / -0 行

## 3. 申し送り

- 個票の作業内容 6 行目（prj-0001 の記録を移す）は、完了条件の 2 回目に書かれたオーケストレーターの移動（8eec8fbdfc）をもとに `done` にした。executor は記録を移していない。
- 記録の移行の入口（`migrate-records.js`）の `events` 段は、専用ブランチが有効な project では移さずに `notes` で `exec move-events` を案内する。完了条件の範囲外の変更で、統合ブランチで stage すると入口の commit 全体が `register-branch-guard` で止まるため。レビューで扱いを確かめてほしい。
- CHANGELOG に書く事項の「移行の注意」を、専用ブランチの worktree で移して `branch-push`・`branch-merge` で取り込む流れに直した（個票の対応結果）。
- cspell は sandbox で承認が要ったため実行していない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
