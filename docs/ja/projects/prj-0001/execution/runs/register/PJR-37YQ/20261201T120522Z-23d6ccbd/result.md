---
specdojo:
  id: prj-0001:xer-pjr-37yq-20261201t120522z-23d6ccbd
  type: exec-result
  task_id: PJR-37YQ
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-37YQ/20261201T120522Z-23d6ccbd/plan.md
  started_at: "2026-12-01T12:05:29.544Z"
  completed_at: "2026-12-01T12:28:13.343Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: shellcheck templates/devcontainer/post-create.sh"
---

# Edit Result

## 1. 実施内容

- 配る devcontainer の雛形に、`worktree_base` と `node_modules` を named volume に置く設定を追加しました。
- 専用 worktree の既定の置き場を `&lt;worktree_base&gt;/.sync/` 配下に移動し、`specdoo` の exec 操作による自動撤去から保護する仕組みを導入しました。
- これに伴い、`specdojo init` コマンドおよび関連する各種ガイド、リファレンス、テストコードを更新しました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/register-operation-guide.md`: devcontainer 雛形におけるボリューム管理と worktree 配置の変更に関する情報を更新しました。
- `docs/ja/specdojo/guides/remote-host-development-guide.md`: 開発環境における worktree 配置の変更について追記しました。
- `docs/ja/specdojo/references/command-reference.md`: `specdojo init` に関する詳細な仕様を更新しました。
- `docs/ja/specdojo/references/specdojo-config-reference.md`: `specdojo config` における `worktree_base` の扱いや、volume 設定に関する情報を更新しました。
- `src/commands/init.ts`: `specdojo init --devcontainer` 実行時の、`worktree_base` や volume 設定の生成ロジックを追加しました。
- `src/devcontainer/scaffold.ts`: devcontainer 用のファイル群（`post-create.sh` 等）を生成するロジックを、新しいボリューム構成に対応するよう修正しました。
- `src/exec/worktree.ts`: 専用 worktree の配置先が `.sync/` 配下であることを考慮し、`worktreeNameFromTaskId` による識別ロジックを更新しました。
- `src/shared/register-branch.ts`: ブランチ登録に関する共有ロジックを更新しました。
- `templates/devcontainer/post-create.sh`: devcontainer 開始時に `node_modules` の存在を確認し、必要に応じて `npm ci` を実行するスクリプトを追加しました。
- `tests/src/commands/init.test.ts`: `init` コマンドの生成物に関するテストを追加しました。
- `tests/src/devcontainer/scaffold.integration.test.ts`: devcontainer の雛形生成に関する統合テストを更新しました。
- `tests/src/devcontainer/scaffold.test.ts`: devcontainer の生成ロジックに関する単体テストを更新しました。
- `tests/src/exec/register-pipeline-e2e.integration.test.ts`: ワークツリーのパス管理に関する統合テストを更新しました。
- `tests/src/exec/worktree.test.ts`: ワークツリー操作に関する単体テストを更新しました。
- `tests/src/register/sync-worktree-root.integration.test.ts`: 専用ワークツリーのルート移動に関する統合テストを追加しました。
- `src/shared/worktree-base.ts`: ワークツリーのベースディレクトリを扱うための新しい仕組みを導入しました。

## 3. 申し送り

- 判断: 雛形の worktree の volume は固定の `../worktrees` ではなく設定の `worktree_base` から決めるようにしました。`init` は `../&lt;repo&gt;-worktrees` と書き出すため、固定すると exec の worktree が volume に乗らなくなります。`init` は書き込む値を渡し、それ以外は `.specdojo/specdojo.config.json` の current project から読み、無ければ `../worktrees` を使用します。絶対パスや親ディレクトリの外は警告を出して volume を足さないようにしています。
- 判断: `npm ci` は `package-lock.json` があり `node_modules` の volume が空（`.package-lock.json` が無い）のときだけ流します（prj-0001 の `prepare-workspace-volumes.sh` と同様の挙動）。作り直しでは volume が残るため、依存の更新は手動で `npm ci` を行う必要があります。
- 判断: 専用 worktree は `&lt;worktree_base&gt;/.sync/&lt;リポジトリの識別子&gt;/&lt;sync/種類 または register&gt;/&lt;識別子&gt;/worktree` （`sync_worktree_root` と同じ並び）になります。`worktreeNameFromTaskId` が `.sync` を拒否し、exec の worktree の撤去が `.sync/` に届かないようにしています。ロックは Git 共通ディレクトリの下のままです。
- prj-0001 の案: `sync_worktree_root` を消せば専用 worktree は named volume (`specdojo-worktrees`) の上の `../worktrees/.sync/` に移り、コンテナの作り直しでも残ります。登録簿運用ガイドの手順（`register branch-push --dry-run` → `git worktree remove`）で利用者がローカル設定を変え、移した後に 1 件の記帳の時間を測ります。`.devcontainer` とローカル設定は変えていません。
- CHANGELOG の文案（区分 Changed 2 行、動きが変わる点、移行の注意）は個票の「CHANGELOG に書く事項」に記載しました。`CHANGELOG.md` 自体は変更していません。
- 未確認: 空のリポジトリで実際に `specdojo init --devcontainer` を流すことは、sandbox が一時ディレクトリの作成を承認待ちにしたためできませんでした（同じ経路は `tests/src/commands/init.test.ts` と `tests/src/devcontainer/scaffold.integration.test.ts` で確認済みです）。`shellcheck` の直接実行も承認待ちでした（統合テストは `shellcheck` があれば流す構成になっています）。
- 後始末が必要: 修正前のテスト実行が `/tmp/worktrees/.sync` に 3 件（`specdojo-register-pipeline-e2e-*` の `register_sync` の worktree）を残しました。sandbox が `rm` を拒否したため手動で削除する必要があります。原因である `tests/src/exec/register-pipeline-e2e.integration.test.ts` は `run.worktree_base` をテストの一時ディレクトリにして直し、再実行で新しい残りが無いことを確認しました。
- 残課題: 実際の Dev Container での確認（volume の持ち主・`npm ci`・記帳の速さ）はホストの操作が必要です。`tools/e2e/` の E2E は volume と `npm ci` をまだ検査していないため、検査を足すかは別項目で決める必要があります。
- ESLint の `max-lines-per-function` の警告（`renderDevcontainerFiles`、272 行）は以前から存在しており、本変更で 260 行台から増加しました。volume の組み立ては `workspaceVolumeMounts` へ分割しています。
- 判断: 雛形の worktree の volume は固定の ../worktrees ではなく設定の `worktree_base` から決めた。init は `worktree_base` を ../&lt;repo&gt;-worktrees と書くため、固定すると exec の worktree が volume に乗らない。init は書き込む値を渡し、それ以外は .specdojo/specdojo.config.json の current project から読み、無ければ ../worktrees。絶対パスや親ディレクトリの外は警告を出して volume を足さない。
- 判断: npm ci は package-lock.json があり `node_modules` の volume が空（.package-lock.json が無い）ときだけ流す（prj-0001 の prepare-workspace-volumes.sh と同じ）。作り直しでは volume が残るため、依存の更新は手で npm ci。
- 判断: 専用 worktree は `&lt;worktree_base&gt;/.sync/&lt;`リポジトリの識別子&gt;/&lt;sync/種類 または register&gt;/&lt;識別子&gt;/worktree（`sync_worktree_root` と同じ並び）。`worktreeNameFromTaskId` が .sync を拒否し、exec の worktree の撤去が .sync/ に届かないようにした。ロックは Git 共通ディレクトリの下のまま。
- prj-0001 の案: `sync_worktree_root` を消せば専用 worktree は named volume（specdojo-worktrees）の上の ../worktrees/.sync/ に移り、コンテナの作り直しでも残る。登録簿運用ガイドの手順（register branch-push --dry-run → git worktree remove）で利用者がローカル設定を変え、移した後に 1 件の記帳の時間を測る。.devcontainer とローカル設定は変えていない。
- CHANGELOG の文案（区分 Changed 2 行、動きが変わる点、移行の注意）は個票の「CHANGELOG に書く事項」に書いた。CHANGELOG.md は変えていない。
- 未確認: 空のリポジトリで実際に `specdojo init --devcontainer` を流すことは、sandbox が一時ディレクトリの作成を承認待ちにしたためできなかった（同じ経路は tests/src/commands/init.test.ts と tests/src/devcontainer/scaffold.integration.test.ts で確認）。shellcheck の直接実行も承認待ちだった（統合テストは shellcheck があれば流す）。
- 後始末が必要: 修正前の自分のテスト実行が /tmp/worktrees/.sync に 3 件（`specdojo-register-pipeline-e2e-*` の `register_sync` の worktree）を残した。sandbox が rm を拒否したため手で消す。原因の tests/src/exec/register-pipeline-e2e.integration.test.ts は `run.worktree_base` をテストの一時ディレクトリにして直し、再実行で新しい残りが無いことを確認した。
- 残課題: 実際の Dev Container での確認（volume の持ち主・npm ci・記帳の速さ）はホストの操作が要る。tools/e2e/ の E2E は volume と npm ci をまだ検査しないため、検査を足すかは別項目で決める。
- ESLint の max-lines-per-function の警告（renderDevcontainerFiles、272 行）は前から有り、本変更で 260 行台から増えた。volume の組み立ては workspaceVolumeMounts へ分けた。

## 4. 進め方

devcontainer の起動速度向上のため、`worktree` と `node_modules` を named volume に配置する設定を `specdojo init --devcontainer` により生成できるようにしました。また、専用 worktree の置き場を `worktree_base` 配下の `.sync/` ディレクトリに変更することで、`specdojo exec` による自動的なワークツリー削除の影響を受けないように変更しました。
