---
specdojo:
  id: prj-0001:pjr-3zt2-sync-worktree-docs-lint-bin
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  registered_at: "2026-12-05T10:52:24Z"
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

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
