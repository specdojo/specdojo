---
specdojo:
  id: prj-0001:xer-pjr-5bpk-20261204t234054z-a6ad8266
  type: exec-result
  task_id: PJR-5BPK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-5BPK/20261204T234054Z-a6ad8266/plan.md
  started_at: "2026-12-04T23:41:00.705Z"
  completed_at: "2026-12-04T23:45:32.443Z"
  agent: neon-executor
---

# Edit Result

## 1. 実施内容

- git-branching-standard に project ごとの常設の作業ツリー（3.2 節）と ../worktrees/ を一時 worktree 専用とする理由を追記し、branch-workflow-guide の「8. 複数projectを並行する」に作成手順と `external_projects`（`path`・`project_id`）の設定例を追記した。個票 PJR-5BPK の作業内容・対応結果（CHANGELOG に書く事項を含む）・関連ドキュメントを更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更、+19 / -0 行
- `docs/ja/specdojo/standards/git-branching-standard.md`: 変更、+9 / -0 行

## 3. 申し送り

- CHANGELOG に書く事項（区分: 型と文書）: `git-branching-standard` と `branch-workflow-guide` に、同じリポジトリで複数の project を並行するときの project ごとの常設の作業ツリー（`../&lt;repo&gt;-&lt;project-id&gt;`）の置き場・作成手順・`external_projects` の設定と、`../worktrees/` を一時 worktree 専用とする理由を追記しました（PJR-5BPK）。
- エージェント sandbox のコマンド実行サーバー接続エラー（connecting to sandbox server: read unix @-&gt;@: recvmsg: connection reset by peer）により、`npx prettier --write`・`npm run validate:catalog`・`npm run validate:history-links` を sandbox 内で実行できなかった。親 runner の検証および commit 前フック（または手元実行）で確認すること。
- 人の確認が必要: `npx prettier --write docs/ja/specdojo/standards/git-branching-standard.md docs/ja/specdojo/guides/branch-workflow-guide.md docs/ja/projects/prj-0001/controls/project-register/pjr-5bpk-project-worktree-placement.md`（sandbox コマンド実行サーバーの接続エラー（connection reset by peer）により実行不可。親 runner または手元で整形確認が必要。）
- 人の確認が必要: `npm run validate:catalog`（sandbox コマンド実行サーバーの接続エラー（connection reset by peer）により実行不可。親 runner または手元で実行確認が必要。）
- 人の確認が必要: `npm run validate:history-links`（sandbox コマンド実行サーバーの接続エラー（connection reset by peer）により実行不可。親 runner または手元で実行確認が必要。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
