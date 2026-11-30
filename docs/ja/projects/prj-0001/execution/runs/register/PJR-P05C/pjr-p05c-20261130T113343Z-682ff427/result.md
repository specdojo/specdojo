---
specdojo:
  id: prj-0001:xer-pjr-p05c-20261130t113343z-682ff427
  type: exec-result
  task_id: PJR-P05C
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-P05C/pjr-p05c-20261130T113343Z-682ff427/plan.md
  started_at: "2026-11-30T11:33:48.636Z"
  completed_at: "2026-11-30T11:49:19.118Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- ローカル設定 `sync_worktree_root` で同期ブランチの専用 worktree の置き場を変えられるようにした（実装・テスト・文書は前回の試行で済み）。今回は再開の指示に従い、個票の作業内容の測定の行を open のまま残し、対応結果の測定の小節に統合後にオーケストレーターが本物の環境で測ると書いた。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/register-operation-guide.md`: 変更、+11 / -2 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/references/specdojo-config-reference.md`: 変更、+21 / -2 行
- `src/register/branch-push.ts`: 変更、+13 / -0 行
- `src/shared/local-config.ts`: 変更、+31 / -5 行
- `src/shared/register-branch.ts`: 変更、+30 / -6 行
- `src/shared/specdojo-config.ts`: 変更、+3 / -0 行
- `tests/src/shared/local-config.test.ts`: 変更、+28 / -0 行
- `tests/src/register/sync-worktree-root.integration.test.ts`: 追加、+274 / -0 行

## 3. 申し送り

- 本物の環境（Dev Container の bind mount の上の prj-0001）での置き場を変えた前後の `register update --commit` 1 件の時間は、統合の後にオーケストレーターが測り、個票の「本物の環境の測定（統合後にオーケストレーターが測る）」と作業内容の表の 5 行目に書く。変更前は 2026-11-30 に 1 件 33〜42 秒。手順: (1) 主の作業ツリーの `.specdojo/specdojo.local.config.json` に `"sync_worktree_root": "/home/node/.cache/specdojo-sync"` を足す (2) `specdojo register branch-push --project prj-0001 --dry-run` で未公開の記帳が無いことを確かめ、`project/prj-0001/sync/register` と `project/prj-0001/sync/exec-events` の古い専用 worktree を `git worktree remove` で消す (3) `time npx specdojo register update ... --commit` を数件流し、初回と 2 件目以降を分けて記録する。
- prj-0001 で置き場を変える案（保護された設定のため executor は変えていない）: 主の作業ツリーの `.specdojo/specdojo.local.config.json` に `"sync_worktree_root": "/home/node/.cache/specdojo-sync"` を足す。コンテナを作り直すと置き場は消えるが、次の同期がブランチから作り直す。
- 決めたこと: キーはローカル設定のトップレベル `sync_worktree_root`（絶対パスだけ）。速い置き場はマシンのファイルシステムで決まり、共有の設定に書くと CI やほかの環境にも同じパスを強いるため。主の作業ツリーの中はエラー。ロックは Git 共通ディレクトリに残す。Git 共通ディレクトリのパスの sha256 先頭 16 桁でリポジトリを分ける。移す手順は `git worktree move` ではなく remove して作り直す方式。`config show` には表示するが executor evidence の `local_config_overrides` には記録しない。
- CHANGELOG に書く事項（区分 Added）: `.specdojo/specdojo.local.config.json` の `sync_worktree_root` で、登録簿・exec-events の専用ブランチの専用 worktree をコンテナの中など速い場所へ置けるようにした。ロックは Git 共通ディレクトリに残り、既存の worktree は `git worktree remove` するまで使い続ける。`register branch-push` は古い置き場の worktree に移し方を添える（PJR-P05C）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
