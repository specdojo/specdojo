---
specdojo:
  id: prj-0001:xer-pjr-xqhg-20261204t152152z-0f9531e8
  type: exec-result
  task_id: PJR-XQHG
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XQHG/20261204T152152Z-0f9531e8/plan.md
  started_at: "2026-12-04T15:22:06.372Z"
  completed_at: "2026-12-04T15:33:46.026Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- PJR-ZPT3 の 2 回目の停止（統合の段の「Concurrent register ticket edits conflict」）を統合テストで再現し、直した。原因: `--resume` が worktree を統合先と同期した後で、登録簿の専用ブランチを統合先へ取り込んでいた。このため exec の HEAD の個票は、登録簿へ移した記録を含まなかった。修正: `register-resume.ts` で、どの段の再開でも、同期の前に登録簿の専用ブランチを取り込む（`intakeRegisterBranchBeforeResume`）。テスト・exec 運用ガイド・個票も更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+1 / -1 行
- `src/exec/run/register-resume.ts`: 変更、+30 / -0 行
- `tests/src/exec/register-pipeline-e2e.integration.test.ts`: 変更、+8 / -4 行
- `tests/src/exec/register-resume-register-sync.integration.test.ts`: 変更、+51 / -1 行

## 3. 申し送り

- 準備の段の再開（`target.stage === "prepare"`）も、新しい取り込みを worktree の同期より前に通る。ただし準備の段で止める統合テストは作っていない。追加したテストは executor からの再開で確かめた。
- CHANGELOG の文案（区分 Fixed、未反映）は個票の「CHANGELOG に書く事項」に追記した。`--resume` が worktree を統合先と同期する前に登録簿の専用ブランチを取り込み、waiting の間に登録簿へ入った個票の記録と executor の編集が統合の段で衝突しなくなったこと。
- 個票の作業内容の 6 行目（`typecheck`・`lint:ts`・`test:unit` と親の検証）は、親 runner が実行するため `open` のまま残した。
- rate limit後に sol-executor から opus-executor へ切り替え、2026-12-04T15:23:07.685Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
