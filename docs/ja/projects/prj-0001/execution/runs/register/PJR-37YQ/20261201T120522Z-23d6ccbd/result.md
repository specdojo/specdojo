---
specdojo:
  id: prj-0001:xer-pjr-37yq-20261201t120522z-23d6ccbd
  type: exec-result
  task_id: PJR-37YQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-37YQ/20261201T120522Z-23d6ccbd/plan.md
  started_at: "2026-12-01T12:05:29.544Z"
  completed_at: "2026-12-01T12:37:02.266Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 前回の試行で作業は終わっていた。再開の指示に従い成果物は変えず、shellcheck を `not_run` に挙げずに報告し直した。生成した post-create.sh への shellcheck と bash の構文検査は統合テスト scaffold.integration.test.ts が担う（shellcheck が無い環境では飛ばす）。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/register-operation-guide.md`: 変更、+4 / -4 行
- `docs/ja/specdojo/guides/remote-host-development-guide.md`: 変更、+7 / -0 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/references/specdojo-config-reference.md`: 変更、+17 / -13 行
- `src/commands/init.ts`: 変更、+6 / -1 行
- `src/devcontainer/scaffold.ts`: 変更、+88 / -3 行
- `src/exec/worktree.ts`: 変更、+10 / -17 行
- `src/shared/register-branch.ts`: 変更、+17 / -8 行
- `templates/devcontainer/post-create.sh`: 変更、+27 / -1 行
- `tests/src/commands/init.test.ts`: 変更、+11 / -0 行
- `tests/src/devcontainer/scaffold.integration.test.ts`: 変更、+51 / -1 行
- `tests/src/devcontainer/scaffold.test.ts`: 変更、+158 / -0 行
- `tests/src/exec/register-pipeline-e2e.integration.test.ts`: 変更、+15 / -3 行
- `tests/src/exec/worktree.test.ts`: 変更、+15 / -0 行
- `tests/src/register/sync-worktree-root.integration.test.ts`: 変更、+93 / -1 行
- `src/shared/worktree-base.ts`: 追加、+32 / -0 行

## 3. 申し送り

- 判断: 雛形の worktree の volume は固定の ../worktrees ではなく設定の `worktree_base` から決めた。init は書き込む値を渡し、それ以外は .specdojo/specdojo.config.json の current project から読み、無ければ ../worktrees。絶対パスや親ディレクトリの外は警告を出して volume を足さない。
- 判断: npm ci は package-lock.json があり `node_modules` の volume が空のときだけ流す。依存の更新は手で npm ci。
- 判断: 専用 worktree の既定は `&lt;worktree_base&gt;/.sync/` の下（`sync_worktree_root` と同じ並び）。`worktreeNameFromTaskId` が .sync を拒否し、exec の worktree の撤去が .sync/ に届かないようにした。
- prj-0001 の案: `sync_worktree_root` を消せば専用 worktree は named volume の上の ../worktrees/.sync/ に移る。登録簿運用ガイドの手順で利用者がローカル設定を変え、移した後に 1 件の記帳の時間を測る。.devcontainer とローカル設定は変えていない。
- CHANGELOG の文案は個票の「CHANGELOG に書く事項」に書いた。CHANGELOG.md は変えていない。
- 検証の記録: 生成した post-create.sh への shellcheck と bash の構文検査は tests/src/devcontainer/scaffold.integration.test.ts が担う（shellcheck が無い環境では飛ばす）。オーケストレーターが worktree で shellcheck templates/devcontainer/post-create.sh を流し、誤りが無いことを確かめている。
- 後始末が必要: 前回の試行で修正前のテスト実行が /tmp/worktrees/.sync に 3 件（`specdojo-register-pipeline-e2e-*` の worktree）を残した。sandbox が rm を拒否したため手で消す。原因のテストは `run.worktree_base` を一時ディレクトリにして直した。
- 残課題: 実際の Dev Container での確認（volume の持ち主・npm ci・記帳の速さ）はホストの操作が要る。tools/e2e/ に volume と npm ci の検査を足すかは別項目で決める。
- ESLint の max-lines-per-function の警告（renderDevcontainerFiles）は前から有り、本変更で行数が増えた。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
