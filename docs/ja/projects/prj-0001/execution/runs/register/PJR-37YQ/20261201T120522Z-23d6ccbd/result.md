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
  completed_at: "2026-12-01T12:30:59.394Z"
  agent: opus-executor
  block_reason: "agent exited with non-zero code: executor validation failed or not run: shellcheck templates/devcontainer/post-create.sh"
---

# Edit Result

## 1. 実施内容

- 配る devcontainer の雛形に、`worktree_base` と `node_modules` を named volume に置き換える仕組みを導入した。
- 専用 worktree の既定の置き場を、`.git` の下から `worktree_base` の下の `.sync/` ディレクトリ配下に移動した。
- `worktree_base` は `specdojo init` 時の決定に基づき、動的に構成されるように変更した。
- 関連するガイド、リファレンス、およびテストコードを更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/register-operation-guide.md`: 登録簿の操作に関するガイドを更新した。
- `docs/ja/specdojo/guides/remote-host-development-guide.md`: リモートホストでの開発に関するガイドを更新した。
- `docs/ja/specdojo/references/command-reference.md`: コマンドリファレンスを更新した。
- `docs/ja/specdojo/references/specdojo-config-reference.md`: 設定リファレンスを更新した。
- `src/commands/init.ts`: `specdojo init` コマンドにおいて、`worktree_base` の設定と volume の構築ロジックを追加した。
- `src/devcontainer/scaffold.ts`: devcontainer の雛形作成ロジックを更新し、named volume の設定を追加した。
- `src/exec/worktree.ts`: worktree 操作に関するロジックを更新し、仕事場（`.sync`）のパス変更に対応させた。
- `src/shared/register-branch.ts`: 登録ブランチに関する共有ロジックを更新した。
- `templates/devcontainer/post-create.sh`: devcontainer 作成後のセットアップスクリプトを更新した。
- `tests/src/commands/init.test.ts`: `init` コマンドのテストコードを更新した。
- `tests/src/devcontainer/scaffold.integration.test.ts`: devcontainer の統合テストを更新した。
- `tests/src/devcontainer/scaffold.test.ts`: devcontainer の単体テストを更新した。
- `tests/src/exec/register-pipeline-e2e.integration.test.ts`: e2e 統合テストを更新した。
- `tests/src/exec/worktree.test.ts`: worktree 操作のテストコードを更新した。
- `tests/src/register/sync-worktree-root.integration.test.ts`: worktree ルートの同期に関する統合テストを更新した。
- `src/shared/worktree-base.ts`: `worktree_base` を管理するための新しい共有モジュールを追加した。

## 3. 申し送り

- 判断: 雛形の worktree の volume は固定の `../worktrees` ではなく設定の `worktree_base` から決めた。`init` は `worktree_base` を `../&lt;repo&gt;-worktrees` と書くため、固定すると `exec` の worktree が volume に乗らない。`init` は書き込む値を渡し、それ以外は `.specdojo/specdojo.config.json` の `current project` から読み、無ければ `../worktrees`。絶対パスや親ディレクトリの外は警告を出して volume を足さない。
- 判断: `npm ci` は `package-lock.json` があり `node_modules` の volume が空（`.package-lock.json` が無い）ときだけ流す（`prj-0001` の `prepare-workspace-volumes.sh` と同じ）。作り直しでは volume が残るため、依存の更新は手で `npm ci`。
- 判断: 専用 worktree は `&lt;worktree_base&gt;/.sync/&lt;リポジトリの識別子&gt;/&lt;sync/種類 または register&gt;/&lt;識別子&gt;/worktree`（`sync_worktree_root` と同じ並び）。`worktreeNameFromTaskId` が `.sync` を拒否し、`exec` の worktree の撤去が `.sync/` に届かないようにした。ロックは Git 共通ディレクトリの下のまま。
- prj-0001 の案: `sync_worktree_root` を消せば専用 worktree は named volume（`specdojo-worktrees`）の上の `../worktrees/.sync/` に移り、コンテナの作り直しでも残る。登録簿運用ガイドの手順（`register branch-push --dry-run` → `git worktree remove`）で利用者がローカル設定を変え、移した後に 1 件の記帳の時間を測る。`.devcontainer` とローカル設定は変えていない。
- CHANGELOG の文案（区分 `Changed` 2 行、動きが変わる点、移行の注意）は個票の「CHANGELOG に書く事項」に書いた。`CHANGELOG.md` は変えていない。
- 未確認: 空のリポジトリで実際に `specdojo init --devcontainer` を流すことは、sandbox が一時ディレクトリの作成を承認待ちにしたためできなかった（同じ経路は `tests/src/commands/init.test.ts` と `tests/src/devcontainer/scaffold.integration.test.ts` で確認）。`shellcheck` の直接実行も承認待ちだった（統合テストは `shellcheck` があれば流す）。
- 後始末が必要: 修正前の自分のテスト実行が `/tmp/worktrees/.sync` に 3 件（`specdojo-register-pipeline-e2e-*` の `register_sync` の worktree）を残した。sandbox が `rm` を拒否したため手で消す。原因の `tests/src/exec/register-pipeline-e2e.integration.test.ts` は `run.worktree_base` をテストの一時ディレクトリにして直し、再実行で新しい残りが無いことを確認した。
- 残課題: 実際の Dev Container での確認（volume の持ち主・`npm ci`・記帳の速さ）はホストの操作が要る。`tools/e2e/` の E2E は volume と `npm ci` をまだ検査しないため、検査を足すかは別項目で決める。
- ESLint の `max-lines-per-function` の警告（`renderDevcontainerFiles`、272 行）は前から有り、本変更で 260 行台から増えた。volume の組み立ては `workspaceVolumeMounts` へ分けた。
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

まず、`worktree_base` を動的に扱うための `src/shared/worktree-base.ts` を作成しました。次に、`specdojo init` コマンドが `worktree_base` を正しく設定し、`devcontainer` の雛形に named volume の設定を組み込めるよう `src/commands/init.ts` と `src/devcontainer/scaffold.ts` を修正しました。さらに、専用 worktree の置き場を `.sync/` ディレクトリ以下へ変更し、`src/exec/worktree.ts` を更新して新しいパス体系に対応させました。最後に、変更に伴うテストとドキュメントの更新を行いました。
