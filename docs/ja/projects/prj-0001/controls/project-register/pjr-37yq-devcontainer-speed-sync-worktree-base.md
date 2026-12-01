---
specdojo:
  id: prj-0001:pjr-37yq-devcontainer-speed-sync-worktree-base
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T11:38:32Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T14:08:20Z"
  conclusion: 配る devcontainer で exec の worktree の置き場と node_modules を named volume に置き、登録簿の専用 worktree の既定の置き場を .git の下から worktree_base の下の .sync/ に移した。既存の .git の下の専用 worktree はそのまま使える。
  depends_on:
    - PJR-268C
---

# PJR-37YQ devcontainer の雛形に高速化を入れ、専用 worktree の既定の置き場を worktree_base の下にする

## 1. 概要

配る devcontainer は exec の worktree・node_modules・登録簿の専用 worktree がすべて共有フォルダの上で遅い。worktree と node_modules を named volume に置き、専用 worktree の既定の置き場を .git の下から worktree_base の下へ移す。

## 2. 入力

- prj-0001 の devcontainer では、exec の worktree と `node_modules` を named volume に置き（PJR-TATP）、専用 worktree を `sync_worktree_root` でコンテナの中に置いて、1 件の記帳が 33〜42 秒から 8〜10 秒になった（PJR-P05C）。配る雛形にはどちらも入っていない（2026-12-01 の確認）。
- 専用 worktree の既定の置き場は、exec の worktree と同じ `worktree_base`（既定 ../worktrees）の下にする（2026-12-01 の利用者の判断）。
- v0.12.0 に入れる。PJR-268C（update が devcontainer の配布物も見る）の後に流す（2026-12-01 の利用者の判断）。

## 3. 完了条件

- `init --devcontainer`（と `config scaffold` の devcontainer の生成）で配る devcontainer に、prj-0001 の devcontainer で効いた高速化を入れる。exec の worktree の置き場（`worktree_base`、既定 `../worktrees`）と、リポジトリの `node_modules` を named volume に置き、volume の持ち主の調整と `npm ci` を post-create で行う。volume の名前は、今の雛形と同じくリポジトリごとの接頭辞で分ける。
- 登録簿の専用ブランチの worktree の既定の置き場を、`.git` の下から `worktree_base` の下の専用のディレクトリ（例 `<worktree_base>/.sync/`）に変える。`sync_worktree_root` を設定したときは、今のとおりその設定を使う。
- exec の worktree を片付ける操作（`exec cleanup` など、`worktree_base` の下を消すもの）が、専用 worktree のディレクトリを消さないようにする。
- 既に `.git` の下に専用 worktree がある利用者は、そのまま使い続けられることを確かめる（checkout 済みの worktree を先に探す今の動きを保つ）。新しい置き場へ移す手順をガイドに書く。
- ホストで直接使う場合（devcontainer を使わない場合）の動きは、専用 worktree の置き場が変わることのほかは変えない。
- 空のリポジトリで `init --devcontainer` を流し、生成した `devcontainer.json`・`post-create.sh` に volume と `npm ci` が入ることを確かめる。単体テストまたは統合テストで、専用 worktree の既定の置き場、`sync_worktree_root` を設定したとき、既存の `.git` の下の worktree を使い続けること、片付けで専用 worktree が消えないことを確かめる。
- devcontainer と登録簿の同期のガイド、設定リファレンスを直す。prj-0001 の `.devcontainer` とローカル設定は変えない（保護された設定・利用者の環境のため）。prj-0001 で既定の置き場へ移すかは、案を個票の対応結果に書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。専用 worktree の既定の置き場が変わるため、「利用者から見て動きが変わる点」と移行の注意の文案も書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                     | 担当 | 状態 | メモ                                                                                                              |
| --- | ---------------------------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------------------------- |
| 1   | 配る devcontainer に `worktree_base` と `node_modules` の named volume を入れる          | DEV  | done | `src/devcontainer/scaffold.ts`・`templates/devcontainer/post-create.sh`。`init` は書き込む `worktree_base` を渡す |
| 2   | post-create で volume の持ち主の調整・`npm ci`・`gc.worktreePruneExpire` を行う          | DEV  | done | `npm ci` は `package-lock.json` があり volume が空のときだけ                                                      |
| 3   | 専用 worktree の既定の置き場を `<worktree_base>/.sync/` に変える                         | DEV  | done | `src/shared/register-branch.ts`・`src/shared/worktree-base.ts`（新規）                                            |
| 4   | exec の worktree の片付けが `.sync/` を消さないようにする                                | DEV  | done | `worktreeNameFromTaskId` が `.sync` を拒否。既存の撤去は exec ブランチの worktree だけを消すことを確認            |
| 5   | 単体・統合テストを足す                                                                   | DEV  | done | 既定の置き場・`run.worktree_base`・`.git` の下の既存 worktree・撤去で消えない・volume・`npm ci`                   |
| 6   | 設定リファレンス・コマンドリファレンス・登録簿運用ガイド・常時稼働ホスト運用ガイドを直す | DEV  | done | 移す手順は登録簿運用ガイドの既存の手順へまとめた                                                                  |

## 5. 対応結果

### 5.1. 実施内容

- 配る devcontainer（`init --devcontainer` と `devcontainer scaffold`、`update` の比較も同じ組み立てを使う）の `mounts` に、`<リポジトリ名>-specdojo-worktrees`（`worktree_base` のコンテナの中のパス）と `<リポジトリ名>-specdojo-node-modules`（`/workspaces/<親名>/${localWorkspaceFolderBasename}/node_modules`）を足した。
- `worktree_base` は、`init` では書き込む設定の値（`../<リポジトリ名>-worktrees`）を、それ以外は `.specdojo/specdojo.config.json` の current project の `run.worktree_base` を読み、無ければ `../worktrees` とする。絶対パスや親ディレクトリの外を指すときは警告を出して volume を足さない。
- `post-create.sh` に、volume の置き場の持ち主の調整（中身は辿らない）、`gc.worktreePruneExpire never`、空の volume への `npm ci --no-audit --no-fund`（lock が無く `package.json` だけなら `npm install`）を足した。provider の導入処理はその手前に入れる。
- 専用 worktree の既定の置き場を `<worktree_base>/.sync/<リポジトリの識別子>/<sync/種類 または register>/<識別子>/worktree` に変えた。`sync_worktree_root` を設定したときと、checkout 済みの worktree を先に探す動きは変えていない。ロックは Git 共通ディレクトリの下のまま。
- `worktree_base` の解決を `src/shared/worktree-base.ts` へ移し、`src/exec/worktree.ts` は再 export する（`src/shared` から `src/exec` を import しない規則のため）。

### 5.2. 確認したこと

- 単体テスト: 生成した `devcontainer.json` の volume（既定・指定・設定から読む・外を指すとき）、provider の導入処理の位置、`.sync` の task ID の拒否、`init --devcontainer` の生成物（volume と `post-create.sh` の `WORKTREE_DIR`・`npm ci`）。
- 統合テスト: 空のリポジトリで scaffold した `post-create.sh` を流し、volume の `mkdir`・`chown`・`gc.worktreePruneExpire`・`npm ci` が呼ばれること。専用 worktree の既定の置き場、`run.worktree_base` に従うこと、`.git` の下の既存 worktree を使い続けること、同じ `worktree_base` の exec の worktree を撤去・`git worktree prune` しても専用 worktree が残ること。
- 実際の `specdojo init --devcontainer` を空のリポジトリで手で流すことは、sandbox で一時ディレクトリを作れずできなかった。同じ経路は `init.test.ts` の `--devcontainer` のテストで確かめている。

### 5.3. 判断したこと

- 雛形の worktree の volume は固定の `../worktrees` ではなく、設定の `worktree_base` から決めた。`init` は `worktree_base` を `../<リポジトリ名>-worktrees` と書くため、固定すると exec の worktree が volume に乗らないため。
- `npm ci` は volume が空のときだけ流す（prj-0001 の `prepare-workspace-volumes.sh` と同じ）。作り直しのたびに流すと時間がかかり、mount の置き場そのものは消せないため。
- 専用 worktree のディレクトリ名は `.sync` とし、exec の task ID から作る名前で `.sync` を拒否した。exec の撤去は exec ブランチを checkout した worktree だけを消し、作成失敗の後始末だけがパスを直接消すため、名前の衝突を止めれば足りると判断した。
- `sync_worktree_root` と同じ並び（リポジトリの識別子の下）にした。複数のリポジトリが同じ `worktree_base` を共有しても衝突しないため。
- ホストで直接使うときの違いは専用 worktree の置き場だけで、ホストの `worktree_base` の下に `.sync/` ができる。

### 5.4. prj-0001 で既定の置き場へ移す案

- prj-0001 はローカル設定の `sync_worktree_root`（`/home/node/.cache/specdojo-sync`）を使っており、この変更の後もそのまま動く。`.devcontainer` とローカル設定は変えていない。
- 案: prj-0001 の `worktree_base` は named volume（`specdojo-worktrees`）の上にあるため、`sync_worktree_root` を消せば専用 worktree は `../worktrees/.sync/` へ移り、コンテナの作り直しでも消えない置き場になる。移すときは登録簿運用ガイドの手順（`register branch-push --dry-run` で未公開が無いことを確かめ、古い worktree を `git worktree remove` する）で、利用者がローカル設定を変える。速さは同じ volume の上のため PJR-P05C と同程度を見込むが、移した後に 1 件の記帳の時間を測って確かめる。

### 5.5. CHANGELOG に書く事項

- 区分 Changed: 「`init --devcontainer` と `devcontainer scaffold` が生成する Dev Container は、exec の worktree の置き場（`worktree_base`）とリポジトリの `node_modules` を named volume に置き、`post-create.sh` で持ち主をそろえて空の volume に `npm ci` を流すようにしました（PJR-37YQ）。」
- 区分 Changed: 「登録簿の同期ブランチの専用 worktree の既定の置き場を、Git 共通ディレクトリの下から `<worktree_base>/.sync/` の下へ移しました。`sync_worktree_root` を設定している場合は変わりません（PJR-37YQ）。」
- 利用者から見て動きが変わる点: 「`sync_worktree_root` を設定していない環境では、新しく作る専用 worktree が `<worktree_base>/.sync/` にできます。ホストで直接使う場合も同じです。`.sync` という名前になる task ID は exec の worktree に使えなくなりました。」
- 移行の注意: 「既に `.git` の下に専用 worktree がある場合は、それをそのまま使い続けます。新しい置き場へ移すには、`specdojo register branch-push --project <project-id> --dry-run` で未公開の記帳が無いことを確かめてから古い worktree を `git worktree remove` で外します（登録簿運用ガイドの手順）。以前の雛形で作った Dev Container は volume を持たないため、`devcontainer scaffold --force` で作り直すか、`mounts` と `post-create.sh` を手で合わせます。作り直す前に、ホストの `worktree_base` の下の未統合の worktree を統合・撤去してください。」

### 5.6. 残課題

- 実際の Dev Container を作っての確認（volume の持ち主・`npm ci`・記帳の速さ）は、ホストでの操作が要るため未実施。常時稼働ホスト運用ガイドの「生成した Dev Container をホストで実地確認する」の `tools/e2e/` の E2E で確かめる。この E2E は volume の持ち主と `npm ci` をまだ検査しないため、検査を足すかは別の項目で決める。

## 6. 関連ドキュメント

- [[specdojo:specdojo-config-reference|設定リファレンス]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
- [[specdojo:command-reference|コマンドリファレンス]]
- [[specdojo:remote-host-development-guide|常時稼働ホスト運用ガイド]]
- [[prj-0001:pjr-tatp-devcontainer-named-volumes]]
- [[prj-0001:pjr-p05c-sync-worktree-location]]
- [[prj-0001:pjr-268c-update-review-hooks-workflows-devcontainer]]
