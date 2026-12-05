---
specdojo:
  id: prj-0001:pjr-3zt2-sync-worktree-docs-lint-bin
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T10:52:24Z"
  due_on: "2026-12-17"
  block_reason: "parent validation failed: test-integration"
---

# PJR-3ZT2 登録簿の同期用 worktree で、本家の pre-commit の markdownlint が道具を見つけられず commit が止まる

## 1. 課題内容

外部の project から本家の prj-0001 へ `register add --commit` で起票すると、同期用の worktree での commit が `markdownlint-cli is not installed (needed for markdownlint)` で止まる。`specdojo-docs-lint.js` の `packageBin` が自分の置き場所から上の階層だけを探し、リポジトリの外の `<worktree_base>/.sync/` にある worktree では `node_modules` が見つからない

## 2. 入力

- 利用側（coderdojo-lessons-specdojo、specdojo 0.13.0）から、`external_projects` で本家の prj-0001 へ `register add --project specdojo --commit` を流した（2026-12-05）。個票とイベントは `/workspaces/coderdojo-lessons-workspace/worktrees/.sync/<hash>/sync/register/<hash>/worktree` に書かれたが、commit が失敗し、`Register commit failed for PJR-CX0J: git commit failed: … Error: markdownlint-cli is not installed (needed for markdownlint)` と出た。
- 失敗したのは本家の `lefthook.yml` の Markdown の段（`node packages/docs-lint/bin/specdojo-docs-lint.js markdownlint {staged_files}`）。`packageBin` は `packageRoot` から親の階層へ `node_modules/<package>/package.json` を探し、ルートまで見つからないと例外にする。本家の主の作業ツリー（`../specdojo`）には `node_modules/markdownlint-cli` がある。
- 0.12.0（PJR-37YQ）で同期用の worktree の既定の置き場が `<worktree_base>/.sync/` へ移り、リポジトリの外になったため、親をたどっても主の作業ツリーの `node_modules` に届かない。0.11.0（PJR-NTWB）で利用者に配る pre-commit の入口には主の作業ツリーの `node_modules` を探す修正が入ったが、本家自身の hook の `specdojo-docs-lint.js` には当たっていない。
- 利用側は、同期用の worktree に本家の `node_modules` への symlink を置いて commit し、`register branch-push --project prj-0001 --sync register` で送って回避した。手当てをしない間は、止まった記帳の復旧を終えるまで次の `register add` も `A previous register sync failed with unpublished bookkeeping` で拒まれる。

## 3. 影響範囲

| 観点         | 影響                                                                                                                           |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| スコープ     | `packages/docs-lint/bin/specdojo-docs-lint.js` の `packageBin` と、本家の `lefthook.yml` の pre-commit から呼ぶ docs-lint の段 |
| スケジュール | 期限 12/17。外の project からの起票のたびに止まるため、早めに直す。v0.13.1 に含める見込み                                      |
| コスト       | 道具の探し方の追加と統合テスト                                                                                                 |
| 品質         | 同期用の worktree（リポジトリの外の `<worktree_base>/.sync/`）でも、本家の pre-commit が止まらない                             |
| 関係者       | DEV、外の project のオーケストレーター（coderdojo-lessons-specdojo など）                                                      |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                        |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `packageBin` が自分の置き場所から親の階層だけを探す。0.12.0（PJR-37YQ）で同期用の worktree がリポジトリの外へ移り、主の作業ツリーの `node_modules` に届かなくなった。0.11.0（PJR-NTWB）の直しは利用者に配る入口だけに入った |
| 対応策   | 親の階層で見つからないとき、Git の共通ディレクトリ（`git rev-parse --git-common-dir`）から主の作業ツリーを求め、その `node_modules` を探す。PJR-NTWB と同じ考え方にそろえる                                                 |
| 依存事項 | なし                                                                                                                                                                                                                        |
| 完了条件 | 下の一覧                                                                                                                                                                                                                    |

完了条件:

- `packages/docs-lint/bin/specdojo-docs-lint.js` の `packageBin` が、親の階層で見つからないとき、主の作業ツリーの `node_modules` を探すようにする。入口は Node 標準だけで動く形（TypeScript 実装ルールの「hook や `prepare` の入口」）を保ち、Git が使えない・主の作業ツリーが求まらないときは今と同じ誤りを出す。PJR-NTWB で入れた直しの実装を探し、共通にできるかを確かめて、判断を書く。
- 同じ問題を持つほかの hook の入口（`lefthook.yml` の pre-commit から呼ぶ道具）が無いかを洗い出し、表にして対応結果に書く。直せる小さなものは直す。
- リポジトリの外に置いた linked worktree（同期用の worktree と同じ形）から docs-lint の markdownlint を呼ぶと道具が見つかることを、実際の Git の統合テストで確かめる。`node_modules` が親の階層にある通常の場合の動きは変わらないことも確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
