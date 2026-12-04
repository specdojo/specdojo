---
specdojo:
  id: prj-0001:xer-pjr-xqhg-20261204t144336z-9a93546b
  type: exec-result
  task_id: PJR-XQHG
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XQHG/20261204T144336Z-9a93546b/plan.md
  started_at: "2026-12-04T14:43:42.820Z"
  completed_at: "2026-12-04T15:04:45.126Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- PJR-XQHG: wait の後の同期で worktree の個票を取り込み前に戻すようにし、再開の前の同期では実行の記録を stash・取り込みの外に置いてそのまま戻し、個票は状態の欄を統合先に揃えて 3 方向で合わせるようにした。解けない衝突は衝突ファイル名を示して止まる。登録簿の専用ブランチを有効にした統合テスト 6 件で再現と修正を確認（修正前 4 件失敗、修正後 6 件成功）、関連テスト 406 件成功。exec 運用ガイドと個票（CHANGELOG 文案を含む）を更新。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+1 / -1 行
- `src/exec/repo-integration-sync.ts`: 変更、+151 / -58 行
- `src/exec/repo-integration.ts`: 変更、+1 / -0 行
- `src/exec/run/register-resume.ts`: 変更、+23 / -1 行
- `src/exec/run/register-state.ts`: 変更、+60 / -3 行
- `tests/src/exec/register-resume.test.ts`: 変更、+9 / -0 行
- `tests/src/exec/register-resume-register-sync.integration.test.ts`: 追加、+269 / -0 行
- `tests/src/exec/run/register-ticket-merge.integration.test.ts`: 追加、+101 / -0 行

## 3. 申し送り

- 個票の作業内容 No.6 は open のまま: `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証は親 runner の結果を正とする。
- `_ASSUMPTION_:` 観測 2 の「Concurrent register ticket edits conflict」は、wait の後の同期が個票で止まって exec のブランチの個票が古いまま残ったことが原因と判断した。統合だけの再開のテストは修正前も成功しており、統合の段の公開での衝突そのものは再現できていない。再発時は個票・`pipeline-state.json`・exec のブランチの履歴を添えて別項目で扱う。
- CHANGELOG.md は変更していない。区分 Fixed と行の文案は個票の「CHANGELOG に書く事項」に記載した。
- rate limit後に sol-executor から opus-executor へ切り替え、2026-12-04T14:44:46.358Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
